// Intercept benign Firestore offline timeout heuristics
if (typeof window !== 'undefined') {
  const origErr = console.error;
  const origWarn = console.warn;
  const isIgnored = (args: unknown[]) => {
    const text = args
      .map((a) => {
        if (typeof a === 'string') return a;
        if (a instanceof Error) return a.message;
        if (typeof a === 'object' && a !== null) {
          try {
            return JSON.stringify(a);
          } catch {
            return String(a);
          }
        }
        return String(a);
      })
      .join(' ');
    return text.includes('Could not reach Cloud Firestore backend') || text.includes("Backend didn't respond within 10 seconds");
  };
  console.error = (...args: unknown[]) => {
    if (isIgnored(args)) return;
    origErr.apply(console, args);
  };
  console.warn = (...args: unknown[]) => {
    if (isIgnored(args)) return;
    origWarn.apply(console, args);
  };
}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/common/ErrorBoundary.tsx';
import { getWindowAccessGuard } from './lib/accessGuard.ts';
import './index.css';

// 1. Mount React App immediately so UI renders with zero blocking
const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
}

// 2. Register PWA service worker safely in production only on verified origins/routes
if (
  typeof window !== 'undefined' &&
  'serviceWorker' in navigator &&
  import.meta.env.PROD &&
  getWindowAccessGuard().allowed
) {
  window.addEventListener('load', () => {
    // Only reload when replacing an existing controller (avoid reloading on first-time SW install)
    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

    import('virtual:pwa-register')
      .then(({ registerSW }) => {
        try {
          const updateSW = registerSW({
            immediate: true,
            onNeedRefresh() {
              console.info('JAMBiX update found. Activating newest version...');
              updateSW(true);
            },
            onOfflineReady() {
              console.info('JAMBiX is ready to work offline.');
            },
          });

          // Check for service worker updates immediately on page load
          navigator.serviceWorker.ready
            .then((registration) => {
              registration.update().catch(() => {});
            })
            .catch(() => {});
        } catch (swErr) {
          console.warn('PWA registerSW error:', swErr);
        }
      })
      .catch((err) => {
        console.warn('PWA virtual module load warning:', err);
      });
  });
}
