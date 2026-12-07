/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  updateDoc,
  deleteDoc,
  increment,
  onSnapshot,
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './firebase';

export interface UserProfileData {
  id: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
  targetScore?: number;
  preferredInstitution?: string;
  registeredAt?: number;
  isActivated?: boolean;
  activatedAt?: string | number;
  paymentReference?: string;
  opayAccount?: string;
  isEmailVerified?: boolean;
  referralCode?: string;
  referredByCode?: string;
  whatsappChannelFollowed?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export const NEW_WHATSAPP_CHANNEL_URL =
  'https://whatsapp.com/channel/0029Vb9Nx1J4o7qHWILTVw0g';

export const LEADERBOARD_SESSION_START_MS = 1775010000000;

export interface TestResultData {
  id: string;
  userId: string;
  testTitle: string;
  testType: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  timeSpentSeconds: number;
  jambScore?: number;
  candidateName?: string;
  userEmail?: string;
  sessionEpoch?: number;
  subjectScores?: Array<{
    subject: string;
    score: number;
    total: number;
    correct?: number;
    percentage?: number;
    bookTitle?: string;
  }>;
  createdAt?: unknown;
}

export interface FeedPostData {
  id: string;
  authorId: string;
  authorName: string;
  tag: string;
  title: string;
  content: string;
  likesCount: number;
  commentsCount: number;
  createdAt?: unknown;
}

function isOfflineError(error: unknown): boolean {
  if (!error) return false;
  const str = String(error).toLowerCase();
  const code = (error as { code?: string })?.code;
  return (
    code === 'unavailable' ||
    str.includes('unavailable') ||
    str.includes('the client is offline') ||
    str.includes('failed-precondition')
  );
}

// 1. User Profile Operations
export async function saveUserProfile(profile: UserProfileData): Promise<void> {
  if (!auth.currentUser) {
    console.warn('Firestore saveUserProfile: student not authenticated with Firebase. Preserving locally.');
    return;
  }
  const targetId = auth.currentUser.uid;
  try {
    const userRef = doc(db, 'users', targetId);
    let existing: Record<string, unknown> | null = null;
    try {
      const snap = await getDoc(userRef);
      existing = snap.exists() ? (snap.data() as Record<string, unknown>) : null;
    } catch {
      existing = null;
    }

    const cleanEmail = (profile.email || auth.currentUser.email || 'student@jambix.ng')
      .trim()
      .toLowerCase()
      .slice(0, 120);
    const cleanFullName = (profile.fullName || auth.currentUser.displayName || cleanEmail.split('@')[0] || 'UTME Student')
      .trim()
      .slice(0, 120) || 'UTME Student';

    const payload: Record<string, unknown> = {
      id: targetId,
      email: cleanEmail,
      fullName: cleanFullName,
      updatedAt: serverTimestamp(),
    };

    if (typeof profile.phoneNumber === 'string' && profile.phoneNumber.trim().length > 0) {
      payload.phoneNumber = profile.phoneNumber.trim().slice(0, 30);
    }
    if (typeof profile.targetScore === 'number' && !Number.isNaN(profile.targetScore)) {
      payload.targetScore = Math.min(400, Math.max(0, Math.round(profile.targetScore)));
    }
    if (typeof profile.preferredInstitution === 'string' && profile.preferredInstitution.trim().length > 0) {
      payload.preferredInstitution = profile.preferredInstitution.trim().slice(0, 120);
    }
    if (typeof profile.registeredAt === 'number' && !Number.isNaN(profile.registeredAt)) {
      payload.registeredAt = profile.registeredAt;
    }
    if (typeof profile.isActivated === 'boolean') {
      payload.isActivated = profile.isActivated;
    }
    if (typeof profile.activatedAt === 'number' || typeof profile.activatedAt === 'string') {
      payload.activatedAt = profile.activatedAt;
    }
    if (typeof profile.paymentReference === 'string' && profile.paymentReference.trim().length > 0) {
      payload.paymentReference = profile.paymentReference.trim().slice(0, 120);
    }
    if (typeof profile.opayAccount === 'string' && profile.opayAccount.trim().length > 0) {
      payload.opayAccount = profile.opayAccount.trim().slice(0, 120);
    }
    if (typeof profile.isEmailVerified === 'boolean') {
      payload.isEmailVerified = profile.isEmailVerified;
    }

    // Preserve any previously assigned unique 5-digit referralCode; otherwise save valid incoming code
    const existingCode =
      typeof existing?.referralCode === 'string' && /^\d{5}$/.test(existing.referralCode)
        ? existing.referralCode
        : undefined;
    const incomingCode =
      typeof profile.referralCode === 'string' && /^\d{5}$/.test(profile.referralCode.trim())
        ? profile.referralCode.trim()
        : undefined;
    if (existingCode) {
      payload.referralCode = existingCode;
    } else if (incomingCode) {
      payload.referralCode = incomingCode;
    }

    // Preserve any previously saved referredByCode; otherwise save valid incoming code
    const existingReferredBy =
      typeof existing?.referredByCode === 'string' &&
      /^[a-zA-Z0-9_\-]{3,128}$/.test(existing.referredByCode)
        ? existing.referredByCode
        : undefined;
    const incomingReferredBy =
      typeof profile.referredByCode === 'string' &&
      /^[a-zA-Z0-9_\-]{3,128}$/.test(profile.referredByCode.trim())
        ? profile.referredByCode.trim()
        : undefined;
    if (existingReferredBy) {
      payload.referredByCode = existingReferredBy;
    } else if (incomingReferredBy) {
      payload.referredByCode = incomingReferredBy;
    }

    if (existing?.whatsappChannelFollowed === true || profile.whatsappChannelFollowed === true) {
      payload.whatsappChannelFollowed = true;
    } else if (typeof profile.whatsappChannelFollowed === 'boolean') {
      payload.whatsappChannelFollowed = profile.whatsappChannelFollowed;
    }

    if (existing?.createdAt) {
      payload.createdAt = existing.createdAt;
    } else if (profile.createdAt) {
      payload.createdAt = profile.createdAt;
    } else {
      payload.createdAt = serverTimestamp();
    }

    await setDoc(userRef, payload, { merge: true });
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('Firestore saveUserProfile: cached locally while offline.');
      return;
    }
    console.warn('Firestore saveUserProfile error note:', error);
  }
}

export async function markWhatsappChannelFollowed(
  email?: string,
  fullName?: string
): Promise<void> {
  if (!auth.currentUser) return;
  const targetId = auth.currentUser.uid;
  try {
    const userRef = doc(db, 'users', targetId);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      await updateDoc(userRef, {
        whatsappChannelFollowed: true,
        updatedAt: serverTimestamp(),
      });
    } else {
      const cleanEmail = (email || auth.currentUser.email || 'student@jambix.ng')
        .trim()
        .toLowerCase()
        .slice(0, 120);
      const cleanName = (fullName || auth.currentUser.displayName || cleanEmail.split('@')[0] || 'UTME Student')
        .trim()
        .slice(0, 120) || 'UTME Student';
      await saveUserProfile({
        id: targetId,
        email: cleanEmail,
        fullName: cleanName,
        registeredAt: Date.now(),
        isActivated: true,
        isEmailVerified: true,
        whatsappChannelFollowed: true,
      });
    }
  } catch (error) {
    if (!isOfflineError(error)) {
      console.warn('markWhatsappChannelFollowed note:', error);
    }
  }
}

export async function getUserProfile(userId: string): Promise<UserProfileData | null> {
  if (!auth.currentUser) {
    return null;
  }
  const targetId = auth.currentUser.uid;
  try {
    const userRef = doc(db, 'users', targetId);
    const snap = await getDoc(userRef);
    if (!snap.exists()) return null;
    return snap.data() as UserProfileData;
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('Firestore getUserProfile: offline mode active.');
      return null;
    }
    console.warn('Firestore getUserProfile error note:', error);
    return null;
  }
}

// 2. Test Results Operations
export async function saveTestResult(
  result: Omit<TestResultData, 'createdAt'>
): Promise<void> {
  if (!auth.currentUser) {
    console.warn('Firestore saveTestResult: student not authenticated with Firebase. Test result preserved in offline storage.');
    return;
  }

  // Strict Rule: ONLY 2-hour full CBT mock exams (180 questions: English 60 + 3 others 40 each) are recorded on the live leaderboard
  const isTwoHourFullCbt =
    result.totalQuestions === 180 &&
    (result.testType === 'full' || result.testType === 'full_2hr_cbt');

  if (!isTwoHourFullCbt) {
    console.info('Firestore saveTestResult: Only 2-Hour Full CBT Mock exams (180 Qs) are recorded on the national leaderboard. Saved to local history.');
    return;
  }

  const payload: any = {
    id: result.id,
    userId: auth.currentUser.uid,
    testTitle: result.testTitle,
    testType: result.testType || 'full',
    score: result.score,
    totalQuestions: 180,
    percentage: result.percentage,
    timeSpentSeconds: result.timeSpentSeconds,
    createdAt: serverTimestamp(),
  };

  if (result.candidateName) payload.candidateName = result.candidateName.slice(0, 120);
  if (result.userEmail) payload.userEmail = result.userEmail.slice(0, 120);
  if (typeof result.jambScore === 'number') payload.jambScore = Math.min(400, Math.max(0, result.jambScore));
  if (Array.isArray(result.subjectScores)) payload.subjectScores = result.subjectScores;
  if (typeof result.sessionEpoch === 'number') payload.sessionEpoch = result.sessionEpoch;

  try {
    const testRef = doc(db, 'testResults', payload.id);
    await setDoc(testRef, payload);
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('Firestore saveTestResult: cached locally while offline.');
      return;
    }
    console.warn('Firestore saveTestResult error note:', error);
  }
}

export async function deleteTestResult(testId: string): Promise<void> {
  try {
    const testRef = doc(db, 'testResults', testId);
    await deleteDoc(testRef);
  } catch (err) {
    console.warn('Could not delete test result:', err);
  }
}

/**
 * Deletes all previous test results to start up a fresh national leaderboard
 */
export async function clearAllLeaderboardTestResults(): Promise<number> {
  try {
    const q = query(collection(db, 'testResults'), limit(500));
    const snapshot = await getDocs(q);
    let deletedCount = 0;
    const deletePromises = snapshot.docs.map(async (docSnap) => {
      try {
        await deleteDoc(doc(db, 'testResults', docSnap.id));
        deletedCount++;
      } catch (err) {
        console.warn(`Could not delete testResult ${docSnap.id}:`, err);
      }
    });
    await Promise.all(deletePromises);
    return deletedCount;
  } catch (err) {
    console.warn('clearAllLeaderboardTestResults error:', err);
    return 0;
  }
}

export async function updateTestResultCandidateName(
  testId: string,
  candidateName: string
): Promise<void> {
  if (!auth.currentUser) return;
  try {
    const testRef = doc(db, 'testResults', testId);
    await updateDoc(testRef, { candidateName });
  } catch (err) {
    console.warn('Could not update test result candidateName:', err);
  }
}

export async function getUserTestResults(userId: string): Promise<TestResultData[]> {
  if (!auth.currentUser) {
    return [];
  }
  const targetId = auth.currentUser.uid;
  const path = 'testResults';
  try {
    const q = query(
      collection(db, 'testResults'),
      where('userId', '==', targetId),
      limit(20)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => docSnap.data() as TestResultData);
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('Firestore getUserTestResults: offline mode active.');
    } else {
      handleFirestoreError(error, OperationType.LIST, path);
    }
    return [];
  }
}

// 3. Feed Posts Operations
export async function createFeedPost(
  post: Omit<FeedPostData, 'createdAt' | 'likesCount' | 'commentsCount'>
): Promise<void> {
  if (!auth.currentUser) {
    console.warn('Firestore createFeedPost: student not authenticated with Firebase. Preserving locally.');
    return;
  }
  const payload = {
    ...post,
    authorId: auth.currentUser.uid,
  };
  const path = `posts/${payload.id}`;
  try {
    const postRef = doc(db, 'posts', payload.id);
    await setDoc(postRef, {
      ...payload,
      likesCount: 0,
      commentsCount: 0,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('Firestore createFeedPost: queued offline.');
      return;
    }
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeToFeedPosts(
  onUpdate: (posts: FeedPostData[]) => void
): () => void {
  const path = 'posts';
  try {
    const q = query(collection(db, 'posts'), limit(25));
    return onSnapshot(
      q,
      (snapshot) => {
        const posts = snapshot.docs.map((d) => ({
          ...d.data(),
          id: d.id,
        })) as FeedPostData[];
        onUpdate(posts);
      },
      (error) => {
        if (!isOfflineError(error)) {
          handleFirestoreError(error, OperationType.LIST, path);
        }
      }
    );
  } catch (error) {
    if (!isOfflineError(error)) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
    return () => {};
  }
}

export async function likeFeedPost(postId: string): Promise<void> {
  const path = `posts/${postId}`;
  try {
    const postRef = doc(db, 'posts', postId);
    await updateDoc(postRef, {
      likesCount: increment(1),
    });
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('Firestore likeFeedPost: queued offline.');
      return;
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 4. Cross-Device Account Activation & 1-Hour Countdown Operations
export interface AccountActivationData {
  id: string;
  email: string;
  registeredAt: number;
  isActivated: boolean;
  activatedAt?: number;
  paymentReference?: string;
  opayAccount?: string;
}

export function sanitizeActivationId(email: string): string {
  return email
    .toLowerCase()
    .trim()
    .replace(/[^a-zA-Z0-9_\-]/g, '_')
    .slice(0, 120);
}

/**
 * Loads or initializes the authoritative cross-device activation record for a student email.
 * If this is the student's first time registering on ANY device, sets registeredAt = Date.now().
 * If already registered on another device, returns the original registeredAt so countdown continues seamlessly!
 */
export async function getOrCreateAccountActivation(
  email: string
): Promise<AccountActivationData | null> {
  if (!email) return null;
  const cleanEmail = email.toLowerCase().trim().slice(0, 100);
  const activationId = sanitizeActivationId(cleanEmail);
  if (!activationId) return null;

  try {
    const actRef = doc(db, 'accountActivations', activationId);
    const snap = await getDoc(actRef);

    if (snap.exists()) {
      return snap.data() as AccountActivationData;
    }

    // New registration! Create authoritative cloud record
    const newRecord: AccountActivationData = {
      id: activationId,
      email: cleanEmail,
      registeredAt: Date.now(),
      isActivated: false,
    };

    await setDoc(actRef, newRecord);
    return newRecord;
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('Firestore getOrCreateAccountActivation: offline, operating with local state');
      return null;
    }
    console.warn('AccountActivation cloud sync note:', error);
    return null;
  }
}

/**
 * Checks whether an account activation record already exists in Firestore.
 * Does NOT auto-create a record if one is missing.
 */
export async function getAccountActivation(
  email: string
): Promise<AccountActivationData | null> {
  if (!email) return null;
  const cleanEmail = email.toLowerCase().trim();
  const activationId = sanitizeActivationId(cleanEmail);

  try {
    const actRef = doc(db, 'accountActivations', activationId);
    const snap = await getDoc(actRef);
    if (snap.exists()) {
      return snap.data() as AccountActivationData;
    }
    return null;
  } catch (error) {
    if (isOfflineError(error)) {
      return null;
    }
    console.warn('getAccountActivation note:', error);
    return null;
  }
}

/**
 * Verifies if an email has previously registered/signed up.
 */
export async function isAccountRegistered(email: string): Promise<boolean> {
  if (!email) return false;
  const cleanEmail = email.toLowerCase().trim();
  const activationId = sanitizeActivationId(cleanEmail);
  try {
    const actRef = doc(db, 'accountActivations', activationId);
    const snap = await getDoc(actRef);
    return snap.exists();
  } catch {
    return false;
  }
}

/**
 * Updates activation status to activated across all devices once OPay payment is verified.
 */
export async function updateAccountActivation(
  email: string,
  updates: {
    isActivated: boolean;
    paymentReference: string;
    opayAccount: string;
    activatedAt: number;
  }
): Promise<void> {
  if (!email) return;
  const activationId = sanitizeActivationId(email);

  try {
    const actRef = doc(db, 'accountActivations', activationId);
    await updateDoc(actRef, {
      isActivated: updates.isActivated,
      paymentReference: updates.paymentReference,
      opayAccount: updates.opayAccount,
      activatedAt: updates.activatedAt,
    });
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('Firestore updateAccountActivation: offline, cached locally');
      return;
    }
    console.warn('updateAccountActivation error:', error);
  }
}

/**
 * Real-time listener for cross-device activation updates.
 * If a user completes payment on mobile, their desktop dashboard unlocks immediately!
 */
export function subscribeToAccountActivation(
  email: string,
  onUpdate: (data: AccountActivationData) => void
): () => void {
  if (!email) return () => {};
  const activationId = sanitizeActivationId(email);

  try {
    const actRef = doc(db, 'accountActivations', activationId);
    return onSnapshot(
      actRef,
      (snap) => {
        if (snap.exists()) {
          onUpdate(snap.data() as AccountActivationData);
        }
      },
      (error) => {
        if (!isOfflineError(error)) {
          console.warn('subscribeToAccountActivation error:', error);
        }
      }
    );
  } catch (err) {
    return () => {};
  }
}

// ==========================================
// 5. Exclusive Admin Operations
// ==========================================

export const ADMIN_EMAIL = 'cligragh3@gmail.com';
export const ALLOWED_ADMIN_EMAILS = ['cligragh3@gmail.com', 'emmanueljesuit4u@gmail.com'];

export function isAllowedAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return ALLOWED_ADMIN_EMAILS.includes(email.toLowerCase().trim());
}

/**
 * Ensures the administrator record exists in the /admins collection in Firestore
 */
export async function ensureAdminDocument(uid: string, email: string): Promise<void> {
  if (!uid || !isAllowedAdminEmail(email)) return;
  const path = `admins/${uid}`;
  try {
    const adminRef = doc(db, 'admins', uid);
    await setDoc(
      adminRef,
      {
        id: uid,
        email: email.toLowerCase(),
        role: 'super_admin',
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn('ensureAdminDocument sync note:', err);
  }
}

/**
 * Real-time stream of all registered student profiles for live Admin Dashboard counter & directory
 */
export function subscribeToAllUsers(
  onUpdate: (users: UserProfileData[]) => void
): () => void {
  const path = 'users';
  try {
    const q = query(collection(db, 'users'), limit(500));
    return onSnapshot(
      q,
      (snapshot) => {
        const users = snapshot.docs.map((d) => d.data() as UserProfileData);
        onUpdate(users);
      },
      (error) => {
        if (isOfflineError(error)) {
          console.warn('subscribeToAllUsers offline mode');
          return;
        }
        console.warn('subscribeToAllUsers error:', error);
      }
    );
  } catch (error) {
    console.warn('subscribeToAllUsers catch:', error);
    return () => {};
  }
}

/**
 * Real-time stream of all cross-device activations for live Admin metrics
 */
export function subscribeToAllAccountActivations(
  onUpdate: (activations: AccountActivationData[]) => void
): () => void {
  const path = 'accountActivations';
  try {
    const q = query(collection(db, 'accountActivations'), limit(500));
    return onSnapshot(
      q,
      (snapshot) => {
        const activations = snapshot.docs.map((d) => d.data() as AccountActivationData);
        onUpdate(activations);
      },
      (error) => {
        if (isOfflineError(error)) {
          console.warn('subscribeToAllAccountActivations offline');
          return;
        }
        console.warn('subscribeToAllAccountActivations error:', error);
      }
    );
  } catch (error) {
    console.warn('subscribeToAllAccountActivations catch:', error);
    return () => {};
  }
}

/**
 * Fetches all registered student profiles for the Admin Dashboard
 */
export async function getAllUsers(): Promise<UserProfileData[]> {
  try {
    const q = query(collection(db, 'users'), limit(300));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => d.data() as UserProfileData);
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('getAllUsers: offline mode');
      return [];
    }
    console.warn('getAllUsers error note:', error);
    return [];
  }
}

/**
 * Fetches all cross-device account activations for the Admin Dashboard
 */
export async function getAllAccountActivations(): Promise<AccountActivationData[]> {
  try {
    const q = query(collection(db, 'accountActivations'), limit(300));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => d.data() as AccountActivationData);
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('getAllAccountActivations: offline mode');
      return [];
    }
    console.warn('getAllAccountActivations error note:', error);
    return [];
  }
}

/**
 * Admin override to toggle activation status for any student
 */
export async function adminToggleActivation(
  email: string,
  isActivated: boolean,
  paymentReference: string = 'MANUAL-ADMIN-OVERRIDE'
): Promise<void> {
  const cleanEmail = email.toLowerCase().trim();
  const activationId = sanitizeActivationId(cleanEmail);
  const path = `accountActivations/${activationId}`;
  try {
    const actRef = doc(db, 'accountActivations', activationId);
    const existingSnap = await getDoc(actRef);
    const existingData = existingSnap.exists() ? (existingSnap.data() as AccountActivationData) : null;

    await setDoc(
      actRef,
      {
        id: activationId,
        email: cleanEmail,
        registeredAt: existingData?.registeredAt || Date.now(),
        isActivated,
        activatedAt: isActivated ? Date.now() : 0,
        paymentReference: isActivated ? paymentReference : 'DEACTIVATED-BY-ADMIN',
        opayAccount: 'ADMIN_MANUAL',
      },
      { merge: true }
    );

    // Also synchronize any matching UNIPORT Basic tab submission(s) and collect matched userIds
    const matchedUserIds = new Set<string>();
    const syncedBasicDocIds = new Set<string>();
    try {
      const basicQ = query(collection(db, 'basicRegistrations'), where('email', '==', cleanEmail));
      const basicSnap = await getDocs(basicQ);
      await Promise.all(
        basicSnap.docs.map((docSnap) => {
          syncedBasicDocIds.add(docSnap.id);
          const d = docSnap.data() as BasicRegistrationData;
          if (d.userId) matchedUserIds.add(d.userId);
          else if (docSnap.id.startsWith('basic_')) {
            matchedUserIds.add(docSnap.id.slice('basic_'.length));
          }
          return updateDoc(doc(db, 'basicRegistrations', docSnap.id), {
            isActivated,
            activatedAt: isActivated ? Date.now() : 0,
          });
        })
      );
    } catch (syncErr) {
      console.warn('basicRegistrations email sync note:', syncErr);
    }

    try {
      const userQ = query(collection(db, 'users'), where('email', '==', cleanEmail));
      const userSnap = await getDocs(userQ);
      userSnap.docs.forEach((docSnap) => {
        if (docSnap.id) matchedUserIds.add(docSnap.id);
      });
    } catch (userLookupErr) {
      console.warn('users email lookup note:', userLookupErr);
    }

    // Also sync basicRegistrations/{basic_uid} for matched user IDs whose Basic form email differed from login email
    if (matchedUserIds.size > 0) {
      await Promise.all(
        Array.from(matchedUserIds).map(async (uid) => {
          const basicId = `basic_${uid}`;
          if (syncedBasicDocIds.has(basicId)) return;
          try {
            const basicRef = doc(db, 'basicRegistrations', basicId);
            const basicSnap = await getDoc(basicRef);
            if (basicSnap.exists()) {
              await updateDoc(basicRef, {
                isActivated,
                activatedAt: isActivated ? Date.now() : 0,
              });
            }
          } catch {
            // ignore optional cross-email basic sync failure
          }
        })
      );
    }

    // Also synchronize any matching student referral record(s) for matched UIDs and email
    if (matchedUserIds.size > 0) {
      await Promise.all(
        Array.from(matchedUserIds).map((uid) =>
          syncReferralBasicActivation(uid, cleanEmail, isActivated)
        )
      );
    } else {
      await syncReferralBasicActivation(undefined, cleanEmail, isActivated);
    }
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('adminToggleActivation offline note');
      return;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

/**
 * Real-time stream of all CBT exam & test sessions across all students for Live Leaderboard
 */
export function subscribeToAllTestResults(
  onUpdate: (results: TestResultData[]) => void
): () => void {
  const path = 'testResults';
  try {
    const q = query(collection(db, 'testResults'), limit(300));
    return onSnapshot(
      q,
      (snapshot) => {
        const results = snapshot.docs
          .map((d) => ({
            ...d.data(),
            id: d.id,
          } as TestResultData))
          .filter((t) => {
            // Strictly 2-hour full CBT mock tests only (180 questions across 4 subjects)
            if (t.totalQuestions !== 180) return false;
            const typeLower = (t.testType || '').toLowerCase();
            return typeLower === 'full' || typeLower === 'full_2hr_cbt' || typeLower === 'jamb';
          });
        onUpdate(results);
      },
      (error) => {
        if (isOfflineError(error)) {
          console.warn('subscribeToAllTestResults offline');
          return;
        }
        console.warn('subscribeToAllTestResults error:', error);
      }
    );
  } catch (error) {
    console.warn('subscribeToAllTestResults catch:', error);
    return () => {};
  }
}

/**
 * Fetches all recent CBT test sessions across all students
 */
export async function getAllTestResults(): Promise<TestResultData[]> {
  const path = 'testResults';
  try {
    const q = query(collection(db, 'testResults'), limit(200));
    const snapshot = await getDocs(q);
    return snapshot.docs
      .map((d) => ({
        ...d.data(),
        id: d.id,
      } as TestResultData))
      .filter((t) => {
        if (t.totalQuestions !== 180) return false;
        const typeLower = (t.testType || '').toLowerCase();
        return typeLower === 'full' || typeLower === 'full_2hr_cbt' || typeLower === 'jamb';
      });
  } catch (error) {
    if (!isOfflineError(error)) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
    return [];
  }
}

/**
 * Admin can delete an inappropriate or spam community post
 */
export async function deleteFeedPost(postId: string): Promise<void> {
  const path = `posts/${postId}`;
  try {
    const postRef = doc(db, 'posts', postId);
    await deleteDoc(postRef);
  } catch (error) {
    if (isOfflineError(error)) {
      return;
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Admin can broadcast an official announcement post to all students
 */
export async function createAdminAnnouncement(title: string, content: string): Promise<void> {
  const postId = `admin_broadcast_${Date.now()}`;
  const path = `posts/${postId}`;
  try {
    const postRef = doc(db, 'posts', postId);
    await setDoc(postRef, {
      id: postId,
      authorId: auth.currentUser?.uid || 'super_admin_id',
      authorName: 'JambiX Executive Office (Admin)',
      tag: 'Official JAMB News',
      title,
      content,
      likesCount: 0,
      commentsCount: 0,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    if (isOfflineError(error)) {
      return;
    }
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ==========================================
// 6. UNIPORT Basic Tab Submissions
// ==========================================

export interface BasicRegistrationData {
  id: string;
  userId: string;
  email: string;
  fullName: string;
  submittedAt: number;
  isActivated?: boolean;
  activatedAt?: number;
  createdAt?: unknown;
}

export async function submitBasicRegistration(
  email: string,
  fullName: string
): Promise<BasicRegistrationData> {
  if (!auth.currentUser) {
    throw new Error('Please log in again to submit your details.');
  }

  const cleanEmail = email.trim().toLowerCase().slice(0, 120);
  const cleanName = fullName.trim().slice(0, 120);
  const id = `basic_${auth.currentUser.uid}`;
  const submittedAt = Date.now();
  const path = `basicRegistrations/${id}`;

  const docRef = doc(db, 'basicRegistrations', id);

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      const existingData = existingSnap.data() as BasicRegistrationData;
      await updateDoc(docRef, {
        email: cleanEmail,
        fullName: cleanName,
        submittedAt,
        createdAt: serverTimestamp(),
      });
      return {
        ...existingData,
        id,
        userId: auth.currentUser.uid,
        email: cleanEmail,
        fullName: cleanName,
        submittedAt,
      };
    }

    const payload = {
      id,
      userId: auth.currentUser.uid,
      email: cleanEmail,
      fullName: cleanName,
      submittedAt,
      isActivated: false,
      createdAt: serverTimestamp(),
    };

    await setDoc(docRef, payload);
    return {
      id,
      userId: auth.currentUser.uid,
      email: cleanEmail,
      fullName: cleanName,
      submittedAt,
      isActivated: false,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    throw error;
  }
}

export async function hasSubmittedBasicRegistration(): Promise<boolean> {
  if (!auth.currentUser) return false;
  const id = `basic_${auth.currentUser.uid}`;
  try {
    const snap = await getDoc(doc(db, 'basicRegistrations', id));
    return snap.exists();
  } catch {
    return false;
  }
}

export function subscribeToMyBasicRegistration(
  onUpdate: (data: BasicRegistrationData | null) => void
): () => void {
  if (!auth.currentUser) return () => {};
  const id = `basic_${auth.currentUser.uid}`;
  const path = `basicRegistrations/${id}`;
  try {
    return onSnapshot(
      doc(db, 'basicRegistrations', id),
      (snap) => {
        if (snap.exists()) {
          onUpdate({
            ...snap.data(),
            id: snap.id,
          } as BasicRegistrationData);
        } else {
          onUpdate(null);
        }
      },
      (error) => {
        if (!isOfflineError(error)) {
          console.warn('subscribeToMyBasicRegistration note:', error);
        }
      }
    );
  } catch (error) {
    if (!isOfflineError(error)) {
      handleFirestoreError(error, OperationType.GET, path);
    }
    return () => {};
  }
}

export async function adminToggleBasicActivation(
  registrationId: string,
  email: string,
  isActivated: boolean
): Promise<void> {
  const path = `basicRegistrations/${registrationId}`;
  try {
    await updateDoc(doc(db, 'basicRegistrations', registrationId), {
      isActivated,
      activatedAt: isActivated ? Date.now() : 0,
    });
    const referredUserId = registrationId.startsWith('basic_')
      ? registrationId.slice('basic_'.length)
      : undefined;
    await syncReferralBasicActivation(referredUserId, email, isActivated);
    if (referredUserId) {
      try {
        const userSnap = await getDoc(doc(db, 'users', referredUserId));
        const accountEmail = userSnap.exists()
          ? String((userSnap.data() as UserProfileData).email || '').trim().toLowerCase()
          : '';
        if (accountEmail && accountEmail !== (email || '').trim().toLowerCase()) {
          await syncReferralBasicActivation(referredUserId, accountEmail, isActivated);
        }
      } catch {
        // ignore optional cross-email lookup failure
      }
    }
    if (email) {
      await adminToggleActivation(email, isActivated, 'BASIC-ADMIN-ACTIVATION');
    }
  } catch (error) {
    if (isOfflineError(error)) {
      return;
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
    throw error;
  }
}

export function subscribeToBasicRegistrations(
  onUpdate: (registrations: BasicRegistrationData[]) => void
): () => void {
  const path = 'basicRegistrations';
  try {
    const q = query(collection(db, 'basicRegistrations'), limit(500));
    return onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs
          .map((d) => ({
            ...d.data(),
            id: d.id,
          } as BasicRegistrationData))
          .sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0));
        onUpdate(items);
      },
      (error) => {
        if (isOfflineError(error)) {
          console.warn('subscribeToBasicRegistrations offline');
          return;
        }
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
  } catch (error) {
    if (!isOfflineError(error)) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
    return () => {};
  }
}

export async function getAllBasicRegistrations(): Promise<BasicRegistrationData[]> {
  const path = 'basicRegistrations';
  try {
    const q = query(collection(db, 'basicRegistrations'), limit(500));
    const snapshot = await getDocs(q);
    return snapshot.docs
      .map((d) => ({
        ...d.data(),
        id: d.id,
      } as BasicRegistrationData))
      .sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0));
  } catch (error) {
    if (!isOfflineError(error)) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
    return [];
  }
}

// ==========================================
// 7. Unique 5-Digit Referral Codes & Student Referrals
// ==========================================

export const PENDING_REFERRAL_STORAGE_KEY = 'jambix_pending_referral_uid';
const MY_REFERRAL_CODE_CACHE_PREFIX = 'jambix_my_ref_code_';
let inMemoryPendingReferral: string | null = null;

export interface ReferralData {
  id: string;
  referrerId: string;
  referrerCode?: string;
  referredUserId: string;
  referredName: string;
  referredEmail: string;
  registeredAt: number;
  basicActivated: boolean;
  activatedAt?: number;
  createdAt?: unknown;
}

export interface ReferralCodeRecord {
  id: string;
  code: string;
  ownerId: string;
  createdAt?: unknown;
}

export function isValidFiveDigitReferralCode(val: string | null | undefined): boolean {
  return Boolean(val && /^\d{5}$/.test(val.trim()));
}

/**
 * Computes a stable 5-digit code (10000-99999) from a UID using FNV-1a 32-bit hash.
 * Used as the first candidate before claiming an atomic slot in /referralCodes/{code}.
 */
export function computeDeterministicFiveDigitCode(uid: string): string {
  let hash = 2166136261;
  for (let i = 0; i < uid.length; i++) {
    hash ^= uid.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const unsigned = hash >>> 0;
  const fiveDigit = 10000 + (unsigned % 90000);
  return String(fiveDigit);
}

function generateRandomFiveDigitCode(): string {
  const num = 10000 + Math.floor(Math.random() * 90000);
  return String(num);
}

export function readCachedUserReferralCode(uid: string): string | null {
  if (!uid) return null;
  try {
    const val = localStorage.getItem(`${MY_REFERRAL_CODE_CACHE_PREFIX}${uid}`);
    if (val && /^\d{5}$/.test(val.trim())) {
      return val.trim();
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function cacheUserReferralCode(uid: string, code: string): void {
  if (!uid || !/^\d{5}$/.test(code.trim())) return;
  try {
    localStorage.setItem(`${MY_REFERRAL_CODE_CACHE_PREFIX}${uid}`, code.trim());
  } catch {
    // ignore storage errors
  }
}

/**
 * Guarantees every authenticated student account has a permanent, globally unique 5-digit
 * numeric referral code stored in both /users/{uid}.referralCode and /referralCodes/{code}.
 */
export async function ensureUserReferralCode(
  uid?: string,
  email?: string,
  fullName?: string
): Promise<string> {
  const targetUid = uid || auth.currentUser?.uid || '';
  if (!targetUid) return '';

  const fallbackCode = readCachedUserReferralCode(targetUid) || computeDeterministicFiveDigitCode(targetUid);
  if (!auth.currentUser || auth.currentUser.uid !== targetUid) {
    return fallbackCode;
  }

  try {
    const userRef = doc(db, 'users', targetUid);
    const userSnap = await getDoc(userRef);
    const userData = userSnap.exists() ? (userSnap.data() as UserProfileData) : null;

    // 1. If the account already has a valid 5-digit referralCode on /users/{uid}, ensure registry doc exists and return it
    if (userData?.referralCode && isValidFiveDigitReferralCode(userData.referralCode)) {
      const existingCode = userData.referralCode.trim();
      cacheUserReferralCode(targetUid, existingCode);
      try {
        const codeRef = doc(db, 'referralCodes', existingCode);
        const codeSnap = await getDoc(codeRef);
        if (!codeSnap.exists()) {
          await setDoc(codeRef, {
            id: existingCode,
            code: existingCode,
            ownerId: targetUid,
            createdAt: serverTimestamp(),
          });
        }
      } catch {
        // ignore if already claimed or offline
      }
      return existingCode;
    }

    // 2. Otherwise claim a globally unique 5-digit code atomically in /referralCodes/{code}
    const candidates: string[] = [computeDeterministicFiveDigitCode(targetUid)];
    for (let i = 0; i < 18; i++) {
      const rnd = generateRandomFiveDigitCode();
      if (!candidates.includes(rnd)) candidates.push(rnd);
    }

    let claimedCode = '';
    for (const candidate of candidates) {
      const codeRef = doc(db, 'referralCodes', candidate);
      try {
        const codeSnap = await getDoc(codeRef);
        if (codeSnap.exists()) {
          const codeData = codeSnap.data() as ReferralCodeRecord;
          if (codeData.ownerId === targetUid) {
            claimedCode = candidate;
            break;
          }
          // Already owned by a different account; try next candidate
          continue;
        }
        await setDoc(codeRef, {
          id: candidate,
          code: candidate,
          ownerId: targetUid,
          createdAt: serverTimestamp(),
        });
        claimedCode = candidate;
        break;
      } catch (claimErr) {
        if (isOfflineError(claimErr)) {
          return fallbackCode;
        }
        // Likely simultaneous race on the same 5-digit code; try next candidate
        continue;
      }
    }

    if (!claimedCode) {
      claimedCode = fallbackCode;
    }

    // 3. Persist the claimed 5-digit referralCode onto /users/{uid}
    try {
      if (userSnap.exists()) {
        await updateDoc(userRef, {
          referralCode: claimedCode,
          updatedAt: serverTimestamp(),
        });
      } else {
        const cleanEmail = (email || auth.currentUser.email || 'student@jambix.ng')
          .trim()
          .toLowerCase()
          .slice(0, 120);
        const cleanName = (fullName || auth.currentUser.displayName || cleanEmail.split('@')[0] || 'UTME Student')
          .trim()
          .slice(0, 120) || 'UTME Student';
        await saveUserProfile({
          id: targetUid,
          email: cleanEmail,
          fullName: cleanName,
          registeredAt: Date.now(),
          isActivated: true,
          isEmailVerified: true,
          referralCode: claimedCode,
        });
      }
    } catch (saveErr) {
      if (!isOfflineError(saveErr)) {
        console.warn('ensureUserReferralCode profile save note:', saveErr);
      }
    }

    cacheUserReferralCode(targetUid, claimedCode);
    return claimedCode;
  } catch (error) {
    if (!isOfflineError(error)) {
      console.warn('ensureUserReferralCode note:', error);
    }
    return fallbackCode;
  }
}

/**
 * Resolves a 5-digit referral code (or legacy UID/email referrer ID) to its owner UID.
 */
export async function resolveReferrerByCode(
  rawInput: string
): Promise<{ referrerId: string; referrerCode?: string } | null> {
  const clean = (rawInput || '').trim();
  if (!clean || !/^[a-zA-Z0-9_\-]{3,128}$/.test(clean)) return null;

  if (isValidFiveDigitReferralCode(clean)) {
    try {
      const codeSnap = await getDoc(doc(db, 'referralCodes', clean));
      if (codeSnap.exists()) {
        const data = codeSnap.data() as ReferralCodeRecord;
        if (data.ownerId && /^[a-zA-Z0-9_\-]{3,128}$/.test(data.ownerId)) {
          return { referrerId: data.ownerId, referrerCode: clean };
        }
      }
    } catch {
      // Fallback: still record with referrerCode = clean so the referrer's query matches it
    }
    return { referrerId: clean, referrerCode: clean };
  }

  return { referrerId: clean };
}

export function savePendingReferralCode(referrerId: string): void {
  const clean = referrerId.trim();
  if (!clean || !/^[a-zA-Z0-9_\-]{3,128}$/.test(clean)) return;
  inMemoryPendingReferral = clean;
  try {
    localStorage.setItem(PENDING_REFERRAL_STORAGE_KEY, clean);
  } catch {
    // ignore storage errors
  }
  try {
    sessionStorage.setItem(PENDING_REFERRAL_STORAGE_KEY, clean);
  } catch {
    // ignore storage errors
  }
}

export function getPendingReferralCode(): string | null {
  try {
    const lsVal = localStorage.getItem(PENDING_REFERRAL_STORAGE_KEY);
    if (lsVal && /^[a-zA-Z0-9_\-]{3,128}$/.test(lsVal.trim())) {
      return lsVal.trim();
    }
  } catch {
    // ignore storage errors
  }
  try {
    const ssVal = sessionStorage.getItem(PENDING_REFERRAL_STORAGE_KEY);
    if (ssVal && /^[a-zA-Z0-9_\-]{3,128}$/.test(ssVal.trim())) {
      return ssVal.trim();
    }
  } catch {
    // ignore storage errors
  }
  if (inMemoryPendingReferral && /^[a-zA-Z0-9_\-]{3,128}$/.test(inMemoryPendingReferral)) {
    return inMemoryPendingReferral;
  }
  return null;
}

export function clearPendingReferralCode(): void {
  inMemoryPendingReferral = null;
  try {
    localStorage.removeItem(PENDING_REFERRAL_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  try {
    sessionStorage.removeItem(PENDING_REFERRAL_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function recordStudentReferral(
  referrerInput: string,
  referredName: string,
  referredEmail: string
): Promise<void> {
  if (!auth.currentUser) return;
  const cleanInput = (referrerInput || '').trim();
  const referredUserId = auth.currentUser.uid;
  const cleanName = (referredName || 'UTME Student').trim().slice(0, 120) || 'UTME Student';
  const cleanEmail = (referredEmail || auth.currentUser.email || 'student@jambix.ng')
    .trim()
    .toLowerCase()
    .slice(0, 120);
  const authEmail = (auth.currentUser.email || '').trim().toLowerCase().slice(0, 120);

  if (!cleanInput || !/^[a-zA-Z0-9_\-]{3,128}$/.test(cleanInput)) {
    return;
  }

  // Resolve 5-digit code to owner UID (and keep the 5-digit referrerCode)
  const resolved = await resolveReferrerByCode(cleanInput);
  if (!resolved) return;

  const myCachedCode = readCachedUserReferralCode(referredUserId);
  const selfIds = new Set<string>([
    referredUserId,
    sanitizeActivationId(cleanEmail),
    ...(authEmail ? [sanitizeActivationId(authEmail)] : []),
    ...(myCachedCode ? [myCachedCode] : []),
  ]);

  // Block self-referrals, but NEVER wipe localStorage if the URL still explicitly carries ?ref=
  if (
    selfIds.has(cleanInput) ||
    selfIds.has(resolved.referrerId) ||
    (resolved.referrerCode && selfIds.has(resolved.referrerCode))
  ) {
    return;
  }

  const id = `ref_${referredUserId}`;

  try {
    const refDoc = doc(db, 'referrals', id);
    const existingSnap = await getDoc(refDoc);
    if (existingSnap.exists()) {
      const existingData = existingSnap.data() as ReferralData;
      if (!existingData.basicActivated) {
        await syncMyReferralBasicActivation(referredUserId);
      }
      clearPendingReferralCode();
      return;
    }

    // Check if the student is already activated across basicRegistrations or accountActivations
    let alreadyActivated = false;
    let basicRegEmail = '';
    try {
      const basicSnap = await getDoc(doc(db, 'basicRegistrations', `basic_${referredUserId}`));
      if (basicSnap.exists()) {
        const basicData = basicSnap.data() as BasicRegistrationData;
        basicRegEmail = (basicData.email || '').trim().toLowerCase();
        if (basicData.isActivated) {
          alreadyActivated = true;
        }
      }
    } catch {
      // ignore read check failure
    }

    const emailsToCheck = Array.from(
      new Set([cleanEmail, authEmail, basicRegEmail].filter(Boolean))
    );
    for (const candidateEmail of emailsToCheck) {
      if (alreadyActivated) break;
      try {
        const actData = await getAccountActivation(candidateEmail);
        if (actData?.isActivated) {
          alreadyActivated = true;
        }
      } catch {
        // ignore read check failure
      }
    }

    const basePayload: Record<string, unknown> = {
      id,
      referrerId: resolved.referrerId,
      referredUserId,
      referredName: cleanName,
      referredEmail: cleanEmail,
      registeredAt: Date.now(),
      basicActivated: alreadyActivated,
      createdAt: serverTimestamp(),
    };
    if (resolved.referrerCode) {
      basePayload.referrerCode = resolved.referrerCode;
    }
    if (alreadyActivated) {
      basePayload.activatedAt = Date.now();
    }

    try {
      await setDoc(refDoc, basePayload);
      clearPendingReferralCode();
    } catch (writeErr) {
      if (isOfflineError(writeErr)) {
        console.warn('recordStudentReferral offline note');
        return;
      }
      // Resilience fallback: if server-verified basicActivated: true failed due to a race,
      // still persist the referral link with basicActivated: false and immediately sync activation.
      if (alreadyActivated) {
        const fallbackPayload: Record<string, unknown> = {
          id,
          referrerId: resolved.referrerId,
          referredUserId,
          referredName: cleanName,
          referredEmail: cleanEmail,
          registeredAt: Date.now(),
          basicActivated: false,
          createdAt: serverTimestamp(),
        };
        if (resolved.referrerCode) {
          fallbackPayload.referrerCode = resolved.referrerCode;
        }
        await setDoc(refDoc, fallbackPayload);
        clearPendingReferralCode();
        await syncMyReferralBasicActivation(referredUserId);
      } else {
        throw writeErr;
      }
    }

    // Best-effort backup of referredByCode on /users/{uid}
    try {
      const userRef = doc(db, 'users', referredUserId);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const uData = userSnap.data() as UserProfileData;
        if (!uData.referredByCode) {
          await updateDoc(userRef, {
            referredByCode: resolved.referrerCode || resolved.referrerId,
            updatedAt: serverTimestamp(),
          });
        }
      }
    } catch {
      // ignore optional profile backup failure
    }
  } catch (error) {
    if (isOfflineError(error)) {
      console.warn('recordStudentReferral offline note');
      return;
    }
    console.warn('recordStudentReferral note:', error);
  }
}

export async function syncMyReferralBasicActivation(
  referredUserId?: string
): Promise<void> {
  const uid = referredUserId || auth.currentUser?.uid;
  if (!uid || !auth.currentUser || uid !== auth.currentUser.uid) return;

  try {
    const refId = `ref_${uid}`;
    const refDoc = doc(db, 'referrals', refId);
    const snap = await getDoc(refDoc);
    if (!snap.exists()) return;
    const data = snap.data() as ReferralData;
    if (data.basicActivated) return;

    await updateDoc(refDoc, {
      basicActivated: true,
      activatedAt: Date.now(),
    });
  } catch (error) {
    if (!isOfflineError(error)) {
      console.warn('syncMyReferralBasicActivation note:', error);
    }
  }
}

/**
 * Allows a referrer (or the referred student) to persist basicActivated: true on a referral
 * record once Firestore rules verify the referred student is activated in basicRegistrations
 * or accountActivations.
 */
export async function syncVerifiedReferralActivation(referralId: string): Promise<boolean> {
  if (!auth.currentUser || !referralId || !/^[a-zA-Z0-9_\-]{3,128}$/.test(referralId)) {
    return false;
  }
  try {
    const refDoc = doc(db, 'referrals', referralId);
    await updateDoc(refDoc, {
      basicActivated: true,
      activatedAt: Date.now(),
    });
    return true;
  } catch (error) {
    if (!isOfflineError(error)) {
      console.warn('syncVerifiedReferralActivation note:', error);
    }
    return false;
  }
}

/**
 * Admin helper: if a student has referredByCode saved on /users/{uid} but their /referrals/ref_{uid}
 * doc was somehow never created (e.g. signup network interruption), reconstruct and activate it now.
 */
async function ensureReferralDocFromUserProfileForAdmin(
  referredUserId: string,
  fallbackEmail: string,
  isActivated: boolean
): Promise<boolean> {
  if (!isActivated || !referredUserId || !/^[a-zA-Z0-9_\-]+$/.test(referredUserId)) {
    return false;
  }
  try {
    const userSnap = await getDoc(doc(db, 'users', referredUserId));
    if (!userSnap.exists()) return false;
    const userData = userSnap.data() as UserProfileData;
    const rawRefCode = (userData.referredByCode || '').trim();
    if (!rawRefCode) return false;

    const resolved = await resolveReferrerByCode(rawRefCode);
    if (!resolved || resolved.referrerId === referredUserId) return false;

    const refId = `ref_${referredUserId}`;
    const cleanEmail = (userData.email || fallbackEmail || 'student@jambix.ng')
      .trim()
      .toLowerCase()
      .slice(0, 120);
    const cleanName = (userData.fullName || cleanEmail.split('@')[0] || 'UTME Student')
      .trim()
      .slice(0, 120) || 'UTME Student';

    const payload: Record<string, unknown> = {
      id: refId,
      referrerId: resolved.referrerId,
      referredUserId,
      referredName: cleanName,
      referredEmail: cleanEmail,
      registeredAt: userData.registeredAt || Date.now(),
      basicActivated: true,
      activatedAt: Date.now(),
      createdAt: serverTimestamp(),
    };
    if (resolved.referrerCode) {
      payload.referrerCode = resolved.referrerCode;
    }

    await setDoc(doc(db, 'referrals', refId), payload);
    return true;
  } catch (err) {
    console.warn('ensureReferralDocFromUserProfileForAdmin note:', err);
    return false;
  }
}

export async function syncReferralBasicActivation(
  referredUserId?: string,
  email?: string,
  isActivated: boolean = true
): Promise<void> {
  const cleanEmail = (email || '').trim().toLowerCase();
  const activatedAt = isActivated ? Date.now() : 0;
  const updatedIds = new Set<string>();

  try {
    if (referredUserId && /^[a-zA-Z0-9_\-]+$/.test(referredUserId)) {
      const refId = `ref_${referredUserId}`;
      const refDoc = doc(db, 'referrals', refId);
      const snap = await getDoc(refDoc);
      if (snap.exists()) {
        await updateDoc(refDoc, {
          basicActivated: isActivated,
          activatedAt,
        });
        updatedIds.add(refId);
      } else if (isActivated) {
        const created = await ensureReferralDocFromUserProfileForAdmin(
          referredUserId,
          cleanEmail,
          isActivated
        );
        if (created) {
          updatedIds.add(refId);
        }
      }
    }

    if (cleanEmail) {
      const refQ = query(
        collection(db, 'referrals'),
        where('referredEmail', '==', cleanEmail)
      );
      const refSnap = await getDocs(refQ);
      await Promise.all(
        refSnap.docs
          .filter((d) => !updatedIds.has(d.id))
          .map((d) =>
            updateDoc(doc(db, 'referrals', d.id), {
              basicActivated: isActivated,
              activatedAt,
            })
          )
      );
    }
  } catch (syncErr) {
    console.warn('referrals activation sync note:', syncErr);
  }
}

/**
 * Admin-only background reconciliation: ensures every pending referral whose student is already
 * activated in accountActivations or basicRegistrations is marked basicActivated: true.
 */
export async function reconcileActivatedReferralsForAdmin(
  activations: AccountActivationData[],
  basicRegistrations: BasicRegistrationData[],
  users: UserProfileData[] = []
): Promise<number> {
  if (!auth.currentUser) return 0;

  const activatedEmails = new Set<string>();
  activations.forEach((act) => {
    if (act.isActivated && act.email) {
      activatedEmails.add(act.email.trim().toLowerCase());
    }
  });

  const activatedUserIds = new Set<string>();
  const basicEmailByUid = new Map<string, string>();
  basicRegistrations.forEach((reg) => {
    const uid =
      reg.userId || (reg.id.startsWith('basic_') ? reg.id.slice('basic_'.length) : '');
    const regEmail = (reg.email || '').trim().toLowerCase();
    if (uid && regEmail) {
      basicEmailByUid.set(uid, regEmail);
    }
    if (reg.isActivated) {
      if (uid) activatedUserIds.add(uid);
      if (regEmail) activatedEmails.add(regEmail);
    } else if (uid && regEmail && activatedEmails.has(regEmail)) {
      activatedUserIds.add(uid);
    }
  });

  if (activatedEmails.size === 0 && activatedUserIds.size === 0) {
    return 0;
  }

  let syncedCount = 0;

  try {
    const pendingQ = query(
      collection(db, 'referrals'),
      where('basicActivated', '==', false),
      limit(500)
    );
    const snap = await getDocs(pendingQ);

    await Promise.all(
      snap.docs.map(async (docSnap) => {
        const refData = docSnap.data() as ReferralData;
        const refEmail = (refData.referredEmail || '').trim().toLowerCase();
        const refUid = refData.referredUserId || '';
        const basicEmail = refUid ? basicEmailByUid.get(refUid) || '' : '';

        const isStudentActivated =
          (refUid && activatedUserIds.has(refUid)) ||
          (refEmail && activatedEmails.has(refEmail)) ||
          (basicEmail && activatedEmails.has(basicEmail));

        if (!isStudentActivated) return;

        try {
          await updateDoc(doc(db, 'referrals', docSnap.id), {
            basicActivated: true,
            activatedAt: Date.now(),
          });
          syncedCount += 1;
        } catch (err) {
          console.warn(`reconcileActivatedReferralsForAdmin doc ${docSnap.id} note:`, err);
        }
      })
    );
  } catch (error) {
    if (!isOfflineError(error)) {
      console.warn('reconcileActivatedReferralsForAdmin note:', error);
    }
  }

  // Also ensure any activated user with referredByCode saved on their profile has a /referrals doc
  if (users.length > 0) {
    const referredActivatedUsers = users.filter((u) => {
      if (!u.id || !u.referredByCode) return false;
      const email = (u.email || '').trim().toLowerCase();
      const basicEmail = basicEmailByUid.get(u.id) || '';
      return (
        activatedUserIds.has(u.id) ||
        (email && activatedEmails.has(email)) ||
        (basicEmail && activatedEmails.has(basicEmail))
      );
    });

    await Promise.all(
      referredActivatedUsers.map(async (u) => {
        try {
          const refDoc = doc(db, 'referrals', `ref_${u.id}`);
          const snap = await getDoc(refDoc);
          if (!snap.exists()) {
            const created = await ensureReferralDocFromUserProfileForAdmin(u.id, u.email || '', true);
            if (created) syncedCount += 1;
          }
        } catch {
          // ignore individual failure
        }
      })
    );
  }

  return syncedCount;
}

function normalizeReferrerIds(referrerIds: string | string[]): string[] {
  const list = Array.isArray(referrerIds) ? referrerIds : [referrerIds];
  return Array.from(
    new Set(
      list
        .map((id) => (id || '').trim())
        .filter((id) => /^[a-zA-Z0-9_\-]{3,128}$/.test(id))
    )
  );
}

export async function getMyReferrals(
  referrerIds: string | string[],
  referrerCode?: string
): Promise<ReferralData[]> {
  const validIds = normalizeReferrerIds(referrerIds);
  const cleanCode =
    referrerCode && isValidFiveDigitReferralCode(referrerCode) ? referrerCode.trim() : '';

  if ((validIds.length === 0 && !cleanCode) || !auth.currentUser) {
    return [];
  }
  try {
    const queries = validIds.map((rid) =>
      query(collection(db, 'referrals'), where('referrerId', '==', rid), limit(200))
    );
    if (cleanCode) {
      queries.push(
        query(collection(db, 'referrals'), where('referrerCode', '==', cleanCode), limit(200))
      );
    }

    const snapshots = await Promise.all(
      queries.map((q) => getDocs(q).catch(() => null))
    );

    const merged = new Map<string, ReferralData>();
    snapshots.forEach((snapshot) => {
      if (!snapshot) return;
      snapshot.docs.forEach((d) => {
        merged.set(d.id, {
          ...d.data(),
          id: d.id,
        } as ReferralData);
      });
    });

    return Array.from(merged.values()).sort(
      (a, b) => (b.registeredAt || 0) - (a.registeredAt || 0)
    );
  } catch (error) {
    if (!isOfflineError(error)) {
      console.warn('getMyReferrals note:', error);
    }
    return [];
  }
}

export function subscribeToMyReferrals(
  referrerIds: string | string[],
  onUpdate: (referrals: ReferralData[]) => void,
  referrerCode?: string
): () => void {
  const validIds = normalizeReferrerIds(referrerIds);
  const cleanCode =
    referrerCode && isValidFiveDigitReferralCode(referrerCode) ? referrerCode.trim() : '';

  if ((validIds.length === 0 && !cleanCode) || !auth.currentUser) {
    onUpdate([]);
    return () => {};
  }

  const buckets = new Map<string, ReferralData[]>();
  const emitMerged = () => {
    const merged = new Map<string, ReferralData>();
    buckets.forEach((items) => {
      items.forEach((item) => {
        merged.set(item.id, item);
      });
    });
    const sorted = Array.from(merged.values()).sort(
      (a, b) => (b.registeredAt || 0) - (a.registeredAt || 0)
    );
    onUpdate(sorted);
  };

  const listeners = validIds.map((rid) => ({
    key: `id:${rid}`,
    q: query(collection(db, 'referrals'), where('referrerId', '==', rid), limit(200)),
  }));
  if (cleanCode) {
    listeners.push({
      key: `code:${cleanCode}`,
      q: query(collection(db, 'referrals'), where('referrerCode', '==', cleanCode), limit(200)),
    });
  }

  const unsubscribers: Array<() => void> = [];
  listeners.forEach(({ key, q }) => {
    try {
      const unsub = onSnapshot(
        q,
        (snapshot) => {
          const items = snapshot.docs.map((d) => ({
            ...(d.data() as Record<string, unknown>),
            id: d.id,
          })) as ReferralData[];
          buckets.set(key, items);
          emitMerged();
        },
        (error) => {
          if (!isOfflineError(error)) {
            console.warn(`subscribeToMyReferrals(${key}) note:`, error);
          }
        }
      );
      unsubscribers.push(unsub);
    } catch (error) {
      if (!isOfflineError(error)) {
        handleFirestoreError(error, OperationType.LIST, 'referrals');
      }
    }
  });

  return () => {
    unsubscribers.forEach((u) => u());
  };
}



