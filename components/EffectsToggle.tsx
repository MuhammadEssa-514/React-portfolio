'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function EffectsToggle() {
  const pathname = usePathname();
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

  if (pathname?.startsWith('/vault')) return null;

  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      className="fixed bottom-20 left-2 lg:bottom-3 lg:left-3 z-40 bg-black/75 border border-white/10 text-white/80 hover:text-white font-mono text-[10px] px-2.5 py-1 rounded-md backdrop-blur-sm opacity-75 hover:opacity-100 transition-opacity"
      title="Toggle visual effects (may impact performance)">
      {enabled ? 'Effects: ON — click to disable' : 'Effects: OFF — click to enable'}
    </button>
  );
}
