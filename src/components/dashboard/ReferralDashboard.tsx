/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Check,
  CheckCircle2,
  Copy,
  Hash,
  Share2,
  Users,
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import {
  ReferralData,
  computeDeterministicFiveDigitCode,
  ensureUserReferralCode,
  getAccountActivation,
  getMyReferrals,
  isValidFiveDigitReferralCode,
  readCachedUserReferralCode,
  sanitizeActivationId,
  subscribeToAccountActivation,
  subscribeToMyReferrals,
  syncVerifiedReferralActivation,
} from '../../lib/firestoreService';
import { OfflineTestResult } from '../../lib/offlineStorage';

interface ReferralDashboardProps {
  user: {
    name?: string;
    email?: string;
    identifier?: string;
  };
  userTests: OfflineTestResult[];
  onBack: () => void;
  showToast: (msg: string) => void;
}

export const ReferralDashboard: React.FC<ReferralDashboardProps> = ({
  user,
  userTests,
  onBack,
  showToast,
}) => {
  const { currentUser, studentProfile, setStudentProfile } = useAuth();
  const [referrals, setReferrals] = useState<ReferralData[]>([]);
  const [verifiedActivatedIds, setVerifiedActivatedIds] = useState<Record<string, boolean>>({});
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showPerformance, setShowPerformance] = useState(false);
  const syncedReferralIdsRef = useRef<Set<string>>(new Set());

  const authUid = currentUser?.uid || auth.currentUser?.uid || '';
  const authEmail = (currentUser?.email || auth.currentUser?.email || user.email || '').trim().toLowerCase();

  const initialFiveDigitCode = useMemo(() => {
    if (studentProfile?.referralCode && isValidFiveDigitReferralCode(studentProfile.referralCode)) {
      return studentProfile.referralCode.trim();
    }
    if (authUid) {
      return readCachedUserReferralCode(authUid) || computeDeterministicFiveDigitCode(authUid);
    }
    const seed = (authEmail || user.identifier || user.name || 'student').trim();
    return computeDeterministicFiveDigitCode(seed);
  }, [studentProfile?.referralCode, authUid, authEmail, user.identifier, user.name]);

  const [myReferralCode, setMyReferralCode] = useState<string>(initialFiveDigitCode);

  useEffect(() => {
    setMyReferralCode(initialFiveDigitCode);
  }, [initialFiveDigitCode]);

  // Ensure this account has its permanent, globally unique 5-digit referral code claimed in Firestore
  useEffect(() => {
    if (!authUid) return;
    let active = true;
    ensureUserReferralCode(authUid, authEmail, user.name)
      .then((code) => {
        if (!active || !isValidFiveDigitReferralCode(code)) return;
        setMyReferralCode(code);
        setStudentProfile((prev) =>
          prev && prev.id === authUid && prev.referralCode !== code
            ? { ...prev, referralCode: code }
            : prev
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [authUid, authEmail, user.name, setStudentProfile]);

  // Query across UID, sanitized email ID, and 5-digit code so every referral is always counted
  const candidateReferrerIds = useMemo(() => {
    const ids: string[] = [];
    if (authUid) ids.push(authUid);
    if (authEmail) {
      const emailId = sanitizeActivationId(authEmail);
      if (emailId && !ids.includes(emailId)) {
        ids.push(emailId);
      }
    }
    if (isValidFiveDigitReferralCode(myReferralCode) && !ids.includes(myReferralCode)) {
      ids.push(myReferralCode);
    }
    return ids;
  }, [authUid, authEmail, myReferralCode]);

  const candidateIdsKey = candidateReferrerIds.join('|');

  const referralLink = useMemo(() => {
    return `https://jambi-x.vercel.app/?ref=${encodeURIComponent(myReferralCode)}`;
  }, [myReferralCode]);

  useEffect(() => {
    if ((candidateReferrerIds.length === 0 && !myReferralCode) || !authUid) {
      setReferrals([]);
      return;
    }
    let active = true;
    getMyReferrals(candidateReferrerIds, myReferralCode)
      .then((items) => {
        if (active && items.length > 0) {
          setReferrals(items);
        }
      })
      .catch(() => {});

    const unsubscribe = subscribeToMyReferrals(
      candidateReferrerIds,
      (items) => {
        if (active) {
          setReferrals(items);
        }
      },
      myReferralCode
    );
    return () => {
      active = false;
      unsubscribe();
    };
  }, [authUid, candidateIdsKey, myReferralCode]);

  const pendingReferralKey = useMemo(
    () =>
      referrals
        .filter((r) => !r.basicActivated && r.referredEmail)
        .map((r) => `${r.id}:${r.referredEmail.trim().toLowerCase()}`)
        .sort()
        .join('|'),
    [referrals]
  );

  // Live cross-check pending referrals against accountActivations so every referred activated account counts immediately
  useEffect(() => {
    const pendingItems = referrals.filter((r) => !r.basicActivated && r.referredEmail);
    if (pendingItems.length === 0) return;

    let active = true;
    const handleActivationState = (refId: string, isActivated: boolean) => {
      if (!active) return;
      setVerifiedActivatedIds((prev) => {
        if (Boolean(prev[refId]) === isActivated) return prev;
        const next = { ...prev };
        if (isActivated) {
          next[refId] = true;
        } else {
          delete next[refId];
        }
        return next;
      });
      if (isActivated && !syncedReferralIdsRef.current.has(refId)) {
        syncedReferralIdsRef.current.add(refId);
        syncVerifiedReferralActivation(refId).catch(() => {
          syncedReferralIdsRef.current.delete(refId);
        });
      } else if (!isActivated) {
        syncedReferralIdsRef.current.delete(refId);
      }
    };

    const unsubscribers: Array<() => void> = [];
    pendingItems.forEach((item) => {
      const cleanEmail = item.referredEmail.trim().toLowerCase();
      getAccountActivation(cleanEmail)
        .then((act) => {
          if (act) {
            handleActivationState(item.id, Boolean(act.isActivated));
          }
        })
        .catch(() => {});

      const unsub = subscribeToAccountActivation(cleanEmail, (act) => {
        handleActivationState(item.id, Boolean(act?.isActivated));
      });
      unsubscribers.push(unsub);
    });

    return () => {
      active = false;
      unsubscribers.forEach((u) => u());
    };
  }, [pendingReferralKey]);

  const countedReferrals = useMemo(() => {
    const seen = new Set<string>();
    return referrals.filter((r) => {
      const isCounted = Boolean(r.basicActivated || verifiedActivatedIds[r.id]);
      if (!isCounted) return false;
      const dedupeKey = r.referredUserId || r.id;
      if (seen.has(dedupeKey)) return false;
      seen.add(dedupeKey);
      return true;
    });
  }, [referrals, verifiedActivatedIds]);

  const averagePerformancePct = useMemo(() => {
    if (!userTests || userTests.length === 0) return 0;
    const sumPct = userTests.reduce((acc, test) => {
      if (typeof test.percentage === 'number' && !Number.isNaN(test.percentage)) {
        return acc + test.percentage;
      }
      if (test.totalQuestions > 0) {
        return acc + (test.score / test.totalQuestions) * 100;
      }
      return acc;
    }, 0);
    return Math.round(sumPct / userTests.length);
  }, [userTests]);

  const copyTextToClipboard = async (value: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const input = document.createElement('input');
        input.value = value;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      return true;
    } catch {
      return false;
    }
  };

  const handleCopyCode = async () => {
    const ok = await copyTextToClipboard(myReferralCode);
    if (ok) {
      setCopiedCode(true);
      showToast(`Referral code ${myReferralCode} copied.`);
      setTimeout(() => setCopiedCode(false), 2500);
    } else {
      showToast('Could not copy code. Please copy it manually.');
    }
  };

  const handleCopyLink = async () => {
    const ok = await copyTextToClipboard(referralLink);
    if (ok) {
      setCopiedLink(true);
      showToast('Referral link copied to clipboard.');
      setTimeout(() => setCopiedLink(false), 2500);
    } else {
      showToast('Could not copy link. Please copy it manually.');
    }
  };

  const handleShareLink = async () => {
    const shareText = `Register on JambiX using my referral link (${referralLink}) or 5-digit referral code ${myReferralCode}.`;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Join JambiX',
          text: shareText,
          url: referralLink,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }
    await handleCopyLink();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col transition-colors duration-200 antialiased">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-8 py-3.5 sm:py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <h1 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight">
            Referral Dashboard
          </h1>
          <div className="w-16" aria-hidden="true" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto p-4 sm:p-6 space-y-5">
        {/* Unique 5-Digit Referral Code & Link Card */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Your Unique Referral Code &amp; Link
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Share your link or 5-digit code with a new student to register. Every referred account that gets activated is automatically recorded under your referral list.
            </p>
          </div>

          {/* 5-Digit Referral Code Box */}
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Hash className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Your 5-Digit Referral Code
                </p>
                <p
                  className="text-xl sm:text-2xl font-black tracking-[0.22em] text-slate-900 dark:text-white font-mono select-all"
                  aria-label="Your 5-digit referral code"
                >
                  {myReferralCode}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              readOnly
              value={referralLink}
              onFocus={(e) => e.currentTarget.select()}
              aria-label="Unique referral link"
              className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 font-medium select-all focus:outline-hidden"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
              </button>
              <button
                type="button"
                onClick={handleShareLink}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </section>

        {/* Performance Level Toggle Section */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Performance Level
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Calculated from your average test scores
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPerformance((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <BarChart3 className="w-4 h-4" />
              <span>{showPerformance ? 'Hide Performance Level' : 'View Performance Level'}</span>
            </button>
          </div>

          {showPerformance && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Average Test Score ({userTests.length} completed test{userTests.length === 1 ? '' : 's'})
                </span>
                <span className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {averagePerformancePct}%
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(0, averagePerformancePct))}%` }}
                />
              </div>
            </div>
          )}
        </section>

        {/* Referrals List Card */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Your Referrals
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 tabular-nums">
              Counted: {countedReferrals.length}
            </span>
          </div>

          {countedReferrals.length === 0 ? (
            <div className="py-8 text-center space-y-1">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                No activated referrals yet
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Share your link above. Every referred student whose account is activated counts as 1 and shows their name here automatically.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {countedReferrals.map((item) => (
                <li
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {item.referredName}
                    </p>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>+1 Activated</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
};
