'use client';

import { useEffect, useState } from 'react';

export default function EffectsToggle() {
  const [enabled, setEnabled] = useState<boolean>(() => typeof window === 'undefined' || localStorage.getItem('forceEnableEffects') !== '0');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setEnabled(localStorage.getItem('forceEnableEffects') !== '0');
  }, []);

  const toggle = () => {
    const next = !enabled;
    try {
      localStorage.setItem('forceEnableEffects', next ? '1' : '0');
    } catch (e) {}
    // reload so components re-evaluate their mounts and sizing
    window.location.reload();
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      className="fixed bottom-4 left-4 z-50 bg-black/60 text-white text-xs px-3 py-2 rounded-md backdrop-blur-sm"
      title="Toggle visual effects (may impact performance)">
      {enabled ? 'Effects: ON — click to disable' : 'Effects: OFF — click to enable'}
    </button>
  );
}
