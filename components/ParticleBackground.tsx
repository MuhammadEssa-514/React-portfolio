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
        const stored = localStorage.getItem('forceEnableEffects');
        if (stored === '0') {
            setEnabled(false);
            return;
        }
        const saveData = (navigator as any).connection && (navigator as any).connection.saveData;
        if (stored === '1' || !saveData) {
            const t = setTimeout(() => setEnabled(true), 150);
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