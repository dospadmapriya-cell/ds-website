'use client';

import { useSyncExternalStore } from 'react';

function currentYear() {
  return new Date().getFullYear();
}

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
}

export default function CopyrightYear({ initialYear }: { initialYear: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => initialYear);
}
