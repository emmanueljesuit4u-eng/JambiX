/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Strict origin, anti-framing, path, and query access guard for JAMBiX.
 * Ensures the application only runs on the official origin (https://jambi-x.vercel.app/)
 * and strictly allowlisted routes, blocking cloned hosts, phishing mirrors,
 * clickjacking iframes, path traversal, and arbitrary URL probing.
 */

export const OFFICIAL_APP_ORIGIN = 'https://jambi-x.vercel.app';
export const OFFICIAL_APP_URL = 'https://jambi-x.vercel.app/';
export const OFFICIAL_HOSTNAME = 'jambi-x.vercel.app';

export type AccessBlockReason =
  | 'unauthorized_origin'
  | 'insecure_protocol'
  | 'framed_access'
  | 'unauthorized_path'
  | 'unauthorized_query';

export interface AccessGuardResult {
  allowed: boolean;
  reason?: AccessBlockReason;
  normalizedPath: string;
  isOfficialProduction: boolean;
  isPreviewRuntime: boolean;
}

export interface GuardLocationLike {
  protocol: string;
  hostname: string;
  pathname: string;
  search: string;
  hash: string;
}

const AI_STUDIO_PREVIEW_HOST_RE =
  /^ais-(dev|pre)-[a-z0-9-]+(\.[a-z0-9-]+)?\.run\.app$/i;
const SAFE_REF_CODE_RE = /^[a-zA-Z0-9_-]{3,128}$/;
const SUSPICIOUS_URL_PATTERN_RE =
  /(\.\.|%2e|%2f|%5c|%00|\\|\/\/|<|>|javascript:|data:|vbscript:)/i;

const ALLOWED_EXACT_PATHS = new Set<string>(['/', '/admin', '/admin/signup']);

export function isOfficialProductionHost(hostname: string): boolean {
  return hostname.toLowerCase() === OFFICIAL_HOSTNAME;
}

export function isAllowedPreviewHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    AI_STUDIO_PREVIEW_HOST_RE.test(lower)
  );
}

export function isAllowedRuntimeOrigin(
  protocol: string,
  hostname: string
): boolean {
  const proto = protocol.toLowerCase();
  if (isOfficialProductionHost(hostname)) {
    return proto === 'https:';
  }
  if (isAllowedPreviewHost(hostname)) {
    return proto === 'https:' || proto === 'http:';
  }
  return false;
}

export function normalizeAppPath(rawPathname: string): string {
  if (!rawPathname || rawPathname === '/index.html') {
    return '/';
  }
  if (rawPathname.length > 1 && rawPathname.endsWith('/')) {
    return rawPathname.slice(0, -1);
  }
  return rawPathname;
}

export function isAllowedAppPath(rawPathname: string): boolean {
  if (!rawPathname) return true;
  if (SUSPICIOUS_URL_PATTERN_RE.test(rawPathname)) return false;

  let decoded: string;
  try {
    decoded = decodeURIComponent(rawPathname);
  } catch {
    return false;
  }

  if (SUSPICIOUS_URL_PATTERN_RE.test(decoded)) return false;
  const normalized = normalizeAppPath(decoded);
  return ALLOWED_EXACT_PATHS.has(normalized);
}

const SAFE_SHARE_TRACKER_KEYS = new Set<string>([
  'fbclid',
  'gclid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'si',
  'igsh',
]);
const SAFE_TRACKER_VALUE_RE = /^[a-zA-Z0-9._\-]{0,128}$/;

export function isSafeQueryAndHash(
  normalizedPath: string,
  search: string,
  hash: string
): boolean {
  if (search && SUSPICIOUS_URL_PATTERN_RE.test(search)) {
    return false;
  }
  if (hash && SUSPICIOUS_URL_PATTERN_RE.test(hash)) {
    return false;
  }
  if (hash && hash !== '#') {
    // Reject unexpected script/URL payloads in hash fragments
    if (/(https?:|javascript:|<|>|["'])/i.test(hash)) {
      return false;
    }
  }

  if (!search || search === '?') {
    return true;
  }

  // Only allow the validated ?ref=<code> referral query parameter (and safe social share trackers) on the official root path
  if (normalizedPath !== '/') {
    return false;
  }

  try {
    const params = new URLSearchParams(search);
    const entries = Array.from(params.entries());
    if (entries.length === 0) return true;
    for (const [key, rawVal] of entries) {
      const val = rawVal.trim();
      if (key === 'ref') {
        if (!SAFE_REF_CODE_RE.test(val)) return false;
      } else if (SAFE_SHARE_TRACKER_KEYS.has(key)) {
        if (!SAFE_TRACKER_VALUE_RE.test(val)) return false;
      } else {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

export function evaluateAccessGuard(
  loc: GuardLocationLike,
  isEmbeddedInFrame: boolean
): AccessGuardResult {
  const protocol = (loc.protocol || '').toLowerCase();
  const hostname = (loc.hostname || '').toLowerCase();
  const rawPathname = loc.pathname || '/';
  const search = loc.search || '';
  const hash = loc.hash || '';

  const isOfficialProduction = isOfficialProductionHost(hostname);
  const isPreviewRuntime = !isOfficialProduction && isAllowedPreviewHost(hostname);

  if (isOfficialProduction && protocol !== 'https:') {
    return {
      allowed: false,
      reason: 'insecure_protocol',
      normalizedPath: '/',
      isOfficialProduction,
      isPreviewRuntime,
    };
  }

  if (!isOfficialProduction && !isPreviewRuntime) {
    return {
      allowed: false,
      reason: 'unauthorized_origin',
      normalizedPath: '/',
      isOfficialProduction,
      isPreviewRuntime,
    };
  }

  // Prevent clickjacking / unauthorized iframe embedding on the official production domain
  if (isOfficialProduction && isEmbeddedInFrame) {
    return {
      allowed: false,
      reason: 'framed_access',
      normalizedPath: '/',
      isOfficialProduction,
      isPreviewRuntime,
    };
  }

  if (!isAllowedAppPath(rawPathname)) {
    return {
      allowed: false,
      reason: 'unauthorized_path',
      normalizedPath: '/',
      isOfficialProduction,
      isPreviewRuntime,
    };
  }

  const normalizedPath = normalizeAppPath(rawPathname);

  if (!isSafeQueryAndHash(normalizedPath, search, hash)) {
    return {
      allowed: false,
      reason: 'unauthorized_query',
      normalizedPath,
      isOfficialProduction,
      isPreviewRuntime,
    };
  }

  return {
    allowed: true,
    normalizedPath,
    isOfficialProduction,
    isPreviewRuntime,
  };
}

export function getWindowAccessGuard(): AccessGuardResult {
  if (typeof window === 'undefined') {
    return {
      allowed: true,
      normalizedPath: '/',
      isOfficialProduction: true,
      isPreviewRuntime: false,
    };
  }

  let isEmbedded = false;
  try {
    isEmbedded = window.self !== window.top;
  } catch {
    isEmbedded = true;
  }

  return evaluateAccessGuard(
    {
      protocol: window.location.protocol,
      hostname: window.location.hostname,
      pathname: window.location.pathname,
      search: window.location.search,
      hash: window.location.hash,
    },
    isEmbedded
  );
}

export function getValidatedReferralFromSearch(search: string): string {
  try {
    const params = new URLSearchParams(search);
    const ref = (params.get('ref') || '').trim();
    return SAFE_REF_CODE_RE.test(ref) ? ref : '';
  } catch {
    return '';
  }
}
