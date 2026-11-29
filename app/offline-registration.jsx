'use client';

import { useEffect } from 'react';

export function OfflineRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/offline-worker.js').catch(() => {});
    }
  }, []);

  return null;
}
