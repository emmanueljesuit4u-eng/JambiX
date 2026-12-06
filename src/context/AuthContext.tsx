/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as fbSignOut,
  signInAnonymously,
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import {
  getUserProfile,
  saveUserProfile,
  UserProfileData,
  getOrCreateAccountActivation,
  getPendingReferralCode,
  recordStudentReferral,
} from '../lib/firestoreService';

interface AuthContextType {
  currentUser: User | null;
  studentProfile: UserProfileData | null;
  setStudentProfile: React.Dispatch<React.SetStateAction<UserProfileData | null>>;
  loading: boolean;
  isExplicitlyAuthenticated: boolean;
  setIsExplicitlyAuthenticated: (val: boolean) => void;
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

  useEffect(() => {
    let isInitialBootResolution = true;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      const wasInitialBoot = isInitialBootResolution;
      isInitialBootResolution = false;

      if (user && !user.isAnonymous) {
        setCurrentUser(user);
        try {
          const profile = await Promise.race([
            getUserProfile(user.uid),
            new Promise<null>((resolve) => setTimeout(() => resolve(null), 2000)),
          ]);
          if (profile) {
            setStudentProfile((prev) => {
              // Preserve fresher locally-set profile if it belongs to the same user and has a real name
              if (prev && prev.id === user.uid && prev.fullName && !profile.fullName) {
                return { ...profile, fullName: prev.fullName };
              }
              return profile;
            });
          } else {
            const targetEmail = user.email || 'student@jambix.ng';
            const fallbackProfile: UserProfileData = {
              id: user.uid,
              email: targetEmail,
              fullName: user.displayName || targetEmail.split('@')[0],
              targetScore: 320,
              preferredInstitution: 'University of Lagos (UNILAG)',
              registeredAt: Date.now(),
              isActivated: true,
              isEmailVerified: true,
            };
            // Only populate in-memory fallback if SignUpPage/LogInPage hasn't already set the profile
            setStudentProfile((prev) => (prev && prev.id === user.uid ? prev : fallbackProfile));
          }
        } catch (err) {
          console.warn('Profile load note:', err);
        }

        // If this verified account was restored automatically on app launch, open StudentDashboard directly.
        // For live Sign Up / Log In during a session, SignUpPage/LogInPage sets isExplicitlyAuthenticated after profile sync.
        if (wasInitialBoot) {
          setIsExplicitlyAuthenticated(true);
        }
      } else {
        setCurrentUser(null);
        setStudentProfile(null);
        if (wasInitialBoot) {
          setIsExplicitlyAuthenticated(false);
          setLocalStudentState(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const cloudAct = user.email ? await getOrCreateAccountActivation(user.email) : null;
      const existingProfile = await getUserProfile(user.uid);
      const profile: UserProfileData = {
        id: user.uid,
        email: user.email || '',
        fullName: user.displayName || existingProfile?.fullName || 'UTME Scholar',
        targetScore: existingProfile?.targetScore || 320,
        preferredInstitution: existingProfile?.preferredInstitution || 'University of Lagos (UNILAG)',
        registeredAt: existingProfile?.registeredAt || cloudAct?.registeredAt || Date.now(),
        isActivated: Boolean(existingProfile?.isActivated || cloudAct?.isActivated),
        ...(existingProfile?.paymentReference || cloudAct?.paymentReference
          ? { paymentReference: existingProfile?.paymentReference || cloudAct?.paymentReference }
          : {}),
        ...(existingProfile?.opayAccount || cloudAct?.opayAccount
          ? { opayAccount: existingProfile?.opayAccount || cloudAct?.opayAccount }
          : {}),
      };
      await saveUserProfile(profile);
      const pendingRef = getPendingReferralCode();
      if (pendingRef) {
        await recordStudentReferral(pendingRef, profile.fullName, profile.email);
      }
      setStudentProfile(profile);
      setIsExplicitlyAuthenticated(true);
    } catch (error) {
      console.error('Google sign in error:', error);
      throw error;
    }
  };

  const logOut = async () => {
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
