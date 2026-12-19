'use client';

import { useCallback, useEffect, useState } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";

export default function AggressiveFireParticles() {
    const [enabled, setEnabled] = useState(false);
    const particlesInit = useCallback(async (engine: any) => {
        await loadSlim(engine);
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const forceEnable = localStorage.getItem('forceEnableEffects') === '1';
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const saveData = (navigator as any).connection && (navigator as any).connection.saveData;
        const deviceMemory = (navigator as any).deviceMemory || 4;
        const smallScreen = window.innerWidth < 768;
        // Allow explicit user override
        if (forceEnable) {
            const t = setTimeout(() => setEnabled(true), 200);
            return () => clearTimeout(t);
        }
        // Only enable on non-small screens, when user hasn't asked to reduce motion/data and device has >=~2GB
        if (!prefersReduced && !saveData && deviceMemory > 1.5 && !smallScreen) {
            const t = setTimeout(() => setEnabled(true), 300);
            return () => clearTimeout(t);
        }
        setEnabled(false);
    }, []);

    if (!enabled) return null;

    return (
        <Particles
            id="fire-particles"
            init={particlesInit}
            className="fixed inset-0 z-0 pointer-events-none"
            options={{
                fullScreen: { enable: false },
                background: { color: { value: 'transparent' } },
                fpsLimit: 40,
                interactivity: {
                    events: { onHover: { enable: false }, onClick: { enable: true, mode: 'push' }, resize: { enable: true } },
                    modes: { push: { quantity: 4, particles: { color: { value: ['#ff6a00', '#ffd000'] }, size: { value: { min: 2, max: 6 } }, opacity: { value: { min: 0.6, max: 1 } }, move: { speed: { min: 3, max: 7 }, direction: 'top', random: true } } } },
                },
                particles: {
                    color: { value: ['#00ff88', '#ff4444'] },
                    shape: { type: 'circle' },
                    opacity: { value: 0.8 },
                    size: { value: { min: 2, max: 4 } },
                    move: { enable: true, speed: { min: 0.2, max: 0.6 }, direction: 'none', random: true, straight: false, outModes: { default: 'bounce' } },
                    number: { value: 30, density: { enable: true, area: 900 } },
                    links: { enable: true, distance: 130, color: '#00ff88', opacity: 0.2, width: 1 },
                },
                detectRetina: false,
            }}
        />
    );
}