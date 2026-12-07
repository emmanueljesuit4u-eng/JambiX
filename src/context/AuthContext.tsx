/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as fbSignOut,
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import {
  getUserProfile,
  saveUserProfile,
  UserProfileData,
  getOrCreateAccountActivation,
  getPendingReferralCode,
  recordStudentReferral,
  ensureUserReferralCode,
  readCachedUserReferralCode,
} from '../lib/firestoreService';

const PROFILE_DISPLAY_CACHE_KEY = 'jambix_profile_display_cache_v1';

function readCachedProfileDisplay(uid: string): { fullName?: string; email?: string } | null {
  try {
    const raw = localStorage.getItem(PROFILE_DISPLAY_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.uid === uid) {
      return { fullName: parsed.fullName, email: parsed.email };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCachedProfileDisplay(uid: string, fullName: string, email: string): void {
  try {
    localStorage.setItem(
      PROFILE_DISPLAY_CACHE_KEY,
      JSON.stringify({ uid, fullName, email })
    );
  } catch {
    // ignore storage errors
  }
}

function clearCachedProfileDisplay(): void {
  try {
    localStorage.removeItem(PROFILE_DISPLAY_CACHE_KEY);
  } catch {
    // ignore storage errors
  }
}

interface AuthContextType {
  currentUser: User | null;
  studentProfile: UserProfileData | null;
  setStudentProfile: React.Dispatch<React.SetStateAction<UserProfileData | null>>;
  loading: boolean;
  isExplicitlyAuthenticated: boolean;
  setIsExplicitlyAuthenticated: (val: boolean) => void;
  setAuthTransitionPending: (busy: boolean) => void;
  loginWithGoogle: () => Promise<void>;
  logOut: () => Promise<void>;
  setLocalStudent: (user: { name: string; email: string; identifier?: string }) => void;
  localStudent: { name: string; email: string; identifier?: string } | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [studentProfile, setStudentProfile] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isExplicitlyAuthenticated, setIsExplicitlyAuthenticated] = useState<boolean>(false);
  const [localStudent, setLocalStudentState] = useState<{
    name: string;
    email: string;
    identifier?: string;
  } | null>(null);

  const authTransitionPendingRef = useRef(false);

  const setAuthTransitionPending = useCallback((busy: boolean) => {
    authTransitionPendingRef.current = busy;
  }, []);

  useEffect(() => {
    let active = true;

    const hydrateVerifiedUser = async (user: User) => {
      if (!active) return;
      setCurrentUser(user);

      const cached = readCachedProfileDisplay(user.uid);
      const targetEmail = user.email || cached?.email || 'student@jambix.ng';
      const fallbackName =
        user.displayName || cached?.fullName || targetEmail.split('@')[0];

      const cachedRefCode = readCachedUserReferralCode(user.uid) || undefined;

      // Immediately hydrate a safe display profile so returning students never wait on slow networks
      const instantFallback: UserProfileData = {
        id: user.uid,
        email: targetEmail,
        fullName: fallbackName,
        targetScore: 320,
        preferredInstitution: 'University of Lagos (UNILAG)',
        registeredAt: Date.now(),
        isActivated: true,
        isEmailVerified: true,
        ...(cachedRefCode ? { referralCode: cachedRefCode } : {}),
      };
      setStudentProfile((prev) => (prev && prev.id === user.uid ? prev : instantFallback));

      // Automatically enter StudentDashboard for any persisted/verified account (unless SignUpPage
      // is mid-submission writing the initial profile & referral).
      if (!authTransitionPendingRef.current) {
        setIsExplicitlyAuthenticated(true);
      }

      try {
        const profile = await Promise.race([
          getUserProfile(user.uid),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 2500)),
        ]);
        if (!active) return;
        if (profile) {
          setStudentProfile((prev) => {
            const preservedWhatsappFollowed = Boolean(
              profile.whatsappChannelFollowed || prev?.whatsappChannelFollowed
            );
            const mergedProfile: UserProfileData = {
              ...profile,
              ...(preservedWhatsappFollowed ? { whatsappChannelFollowed: true } : {}),
            };
            if (prev && prev.id === user.uid && prev.fullName && !mergedProfile.fullName) {
              return { ...mergedProfile, fullName: prev.fullName };
            }
            return mergedProfile;
          });
          writeCachedProfileDisplay(
            user.uid,
            profile.fullName || fallbackName,
            profile.email || targetEmail
          );
        } else {
          writeCachedProfileDisplay(user.uid, fallbackName, targetEmail);
        }

        // Guarantee every account has its permanent unique 5-digit referral code
        const resolvedEmail = profile?.email || targetEmail;
        const resolvedName = profile?.fullName || fallbackName;
        ensureUserReferralCode(user.uid, resolvedEmail, resolvedName)
          .then((assignedCode) => {
            if (!active || !assignedCode) return;
            setStudentProfile((prev) =>
              prev && prev.id === user.uid
                ? { ...prev, referralCode: assignedCode }
                : prev
            );
          })
          .catch(() => {});
      } catch (err) {
        console.warn('Profile load note:', err);
      }
    };

    // Wait for Firebase Auth persistence (IndexedDB / localStorage) to finish initializing
    // before marking loading = false, preventing any premature Sign Up redirect on reload.
    let authReadySettled = false;
    auth
      .authStateReady()
      .then(async () => {
        authReadySettled = true;
        if (!active) return;
        const restored = auth.currentUser;
        if (restored && !restored.isAnonymous) {
          await hydrateVerifiedUser(restored);
        } else {
          setCurrentUser(null);
          setStudentProfile(null);
          setIsExplicitlyAuthenticated(false);
          setLocalStudentState(null);
        }
        if (active) setLoading(false);
      })
      .catch(() => {
        authReadySettled = true;
        if (active) setLoading(false);
      });

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!active) return;
      if (user && !user.isAnonymous) {
        await hydrateVerifiedUser(user);
        if (active) setLoading(false);
      } else if (authReadySettled) {
        setCurrentUser(null);
        setStudentProfile(null);
        setIsExplicitlyAuthenticated(false);
        setLocalStudentState(null);
        setLoading(false);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const loginWithGoogle = async () => {
    setAuthTransitionPending(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const cloudAct = user.email ? await getOrCreateAccountActivation(user.email) : null;
      const existingProfile = await getUserProfile(user.uid);
      const pendingRef = getPendingReferralCode();
      const profile: UserProfileData = {
        id: user.uid,
        email: user.email || '',
        fullName: user.displayName || existingProfile?.fullName || 'UTME Scholar',
        targetScore: existingProfile?.targetScore || 320,
        preferredInstitution: existingProfile?.preferredInstitution || 'University of Lagos (UNILAG)',
        registeredAt: existingProfile?.registeredAt || cloudAct?.registeredAt || Date.now(),
        isActivated: Boolean(existingProfile?.isActivated || cloudAct?.isActivated),
        ...(existingProfile?.referralCode ? { referralCode: existingProfile.referralCode } : {}),
        ...(pendingRef && !existingProfile?.referredByCode ? { referredByCode: pendingRef } : {}),
        ...(existingProfile?.paymentReference || cloudAct?.paymentReference
          ? { paymentReference: existingProfile?.paymentReference || cloudAct?.paymentReference }
          : {}),
        ...(existingProfile?.opayAccount || cloudAct?.opayAccount
          ? { opayAccount: existingProfile?.opayAccount || cloudAct?.opayAccount }
          : {}),
      };
      await saveUserProfile(profile);
      const myCode = await ensureUserReferralCode(user.uid, profile.email, profile.fullName);
      if (myCode) {
        profile.referralCode = myCode;
      }
      writeCachedProfileDisplay(user.uid, profile.fullName, profile.email);
      if (pendingRef) {
        await recordStudentReferral(pendingRef, profile.fullName, profile.email);
      }
      setStudentProfile(profile);
      setIsExplicitlyAuthenticated(true);
    } catch (error) {
      console.error('Google sign in error:', error);
      throw error;
    } finally {
      setAuthTransitionPending(false);
    }
  };

  const logOut = async () => {
    clearCachedProfileDisplay();
    try {
      await fbSignOut(auth);
    } catch {
      // fallback
    }
    setLocalStudentState(null);
    setStudentProfile(null);
    setCurrentUser(null);
    setIsExplicitlyAuthenticated(false);
  };

  const setLocalStudent = (user: { name: string; email: string; identifier?: string }) => {
    setLocalStudentState(user);
    setIsExplicitlyAuthenticated(true);
    if (auth.currentUser?.uid) {
      writeCachedProfileDisplay(auth.currentUser.uid, user.name, user.email);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        studentProfile,
        setStudentProfile,
        loading,
        isExplicitlyAuthenticated,
        setIsExplicitlyAuthenticated,
        setAuthTransitionPending,
        loginWithGoogle,
        logOut,
        setLocalStudent,
        localStudent,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
