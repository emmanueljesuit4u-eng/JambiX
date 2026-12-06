/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { NetworkProvider } from './context/NetworkContext';
import { ActivationProvider } from './context/ActivationContext';
import { AuthContainer } from './components/auth/AuthContainer';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { UnauthorizedAccessScreen } from './components/common/UnauthorizedAccessScreen';
import {
  AccessGuardResult,
  OFFICIAL_APP_URL,
  getValidatedReferralFromSearch,
  getWindowAccessGuard,
  isAllowedAppPath,
  normalizeAppPath,
} from './lib/accessGuard';
import { savePendingReferralCode } from './lib/firestoreService';

const LaunchSplashSync: React.FC = () => {
  const { loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    const dismissSplash = (
      window as unknown as { __JAMBIX_DISMISS_SPLASH__?: (immediate?: boolean) => void }
    ).__JAMBIX_DISMISS_SPLASH__;
    if (typeof dismissSplash === 'function') {
      dismissSplash(false);
    }
  }, [loading]);

  return null;
};

export default function App() {
  const [guardResult, setGuardResult] = useState<AccessGuardResult>(() => {
    const initial = getWindowAccessGuard();
    if (initial.allowed && typeof window !== 'undefined') {
      const refCode = getValidatedReferralFromSearch(window.location.search);
      if (refCode) {
        savePendingReferralCode(refCode);
      }
    }
    return initial;
  });

  const syncAccessGuard = useCallback(() => {
    const next = getWindowAccessGuard();
    if (next.reason === 'insecure_protocol') {
      try {
        window.location.replace(OFFICIAL_APP_URL);
      } catch {
        // Fallback to blocked UI if redirect is prevented
      }
    }
    if (next.allowed) {
      const refCode = getValidatedReferralFromSearch(window.location.search);
      if (refCode) {
        savePendingReferralCode(refCode);
      }
      if (window.location.pathname === '/index.html') {
        window.history.replaceState({}, '', '/' + (window.location.search || ''));
      }
    }
    setGuardResult(next);
  }, []);

  useEffect(() => {
    syncAccessGuard();
    if (!getWindowAccessGuard().allowed) {
      const dismissSplash = (
        window as unknown as { __JAMBIX_DISMISS_SPLASH__?: (immediate?: boolean) => void }
      ).__JAMBIX_DISMISS_SPLASH__;
      if (typeof dismissSplash === 'function') {
        dismissSplash(true);
      }
    }
    window.addEventListener('popstate', syncAccessGuard);
    window.addEventListener('hashchange', syncAccessGuard);
    return () => {
      window.removeEventListener('popstate', syncAccessGuard);
      window.removeEventListener('hashchange', syncAccessGuard);
    };
  }, [syncAccessGuard]);

  const navigateTo = useCallback((path: string) => {
    if (!isAllowedAppPath(path)) {
      window.history.replaceState({}, '', '/');
      setGuardResult(getWindowAccessGuard());
      return;
    }
    const normalized = normalizeAppPath(path);
    window.history.pushState({}, '', normalized);
    setGuardResult(getWindowAccessGuard());
  }, []);

  // Hard block: do not mount auth, dashboard, or data providers on unauthorized origins, iframes, or paths
  if (!guardResult.allowed) {
    return (
      <UnauthorizedAccessScreen
        result={guardResult}
        onReturnToPreviewRoot={
          guardResult.isPreviewRuntime
            ? () => {
                window.history.replaceState({}, '', '/');
                setGuardResult(getWindowAccessGuard());
              }
            : undefined
        }
      />
    );
  }

  const isAdminRoute =
    guardResult.normalizedPath === '/admin' ||
    guardResult.normalizedPath === '/admin/signup';

  return (
    <ThemeProvider>
      <NetworkProvider>
        <AuthProvider>
          <LaunchSplashSync />
          <ActivationProvider>
            {isAdminRoute ? (
              <AdminDashboard onNavigateHome={() => navigateTo('/')} />
            ) : (
              <AuthContainer />
            )}
          </ActivationProvider>
        </AuthProvider>
      </NetworkProvider>
    </ThemeProvider>
  );
}
