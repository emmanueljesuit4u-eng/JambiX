/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, ExternalLink, Lock } from 'lucide-react';
import {
  AccessGuardResult,
  OFFICIAL_APP_URL,
} from '../../lib/accessGuard';

interface UnauthorizedAccessScreenProps {
  result: AccessGuardResult;
  onReturnToPreviewRoot?: () => void;
}

export const UnauthorizedAccessScreen: React.FC<UnauthorizedAccessScreenProps> = ({
  result,
  onReturnToPreviewRoot,
}) => {
  const isPathOrQueryIssue =
    result.reason === 'unauthorized_path' || result.reason === 'unauthorized_query';

  const heading =
    result.reason === 'framed_access'
      ? 'Embedded Access Blocked'
      : isPathOrQueryIssue
      ? 'Unauthorized Path Blocked'
      : 'Unofficial Domain Blocked';

  const description =
    result.reason === 'framed_access'
      ? 'For your security, JAMBiX cannot run inside an embedded frame. Please open the official link directly in your browser.'
      : isPathOrQueryIssue
      ? 'This path is not authorized. JAMBiX can only be accessed through its official link.'
      : 'You are attempting to access JAMBiX from an unrecognized domain or mirror. Please use only the official link below.';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-red-500/30 shadow-2xl p-6 sm:p-8 text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400">
          <ShieldAlert className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-500/10 text-red-300 text-xs font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Access Restricted</span>
          </div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">
            {heading}
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="rounded-xl bg-slate-950/80 border border-slate-800 px-4 py-3 text-xs">
          <span className="text-slate-400 block mb-1">Official Application Link</span>
          <span className="font-mono font-semibold text-emerald-400 break-all">
            {OFFICIAL_APP_URL}
          </span>
        </div>

        <div className="flex flex-col gap-2.5 pt-1">
          <a
            href={OFFICIAL_APP_URL}
            rel="noopener noreferrer"
            target={result.reason === 'framed_access' ? '_top' : '_self'}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-bold shadow-sm transition-colors"
          >
            <span>Open Official JAMBiX</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          {result.isPreviewRuntime && isPathOrQueryIssue && onReturnToPreviewRoot && (
            <button
              type="button"
              onClick={onReturnToPreviewRoot}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              Return to Home
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
