'use client';

import { useEffect, useRef } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    size: number;
}

interface Ripple {
    x: number;
    y: number;
    r: number;
    maxR: number;
    life: number;
}

const MAX_PARTICLES = 50;
const CONNECTION_DISTANCE = 120;
const PARTICLE_LIFETIME = 40;
const INACTIVITY_TIMEOUT = 1200; // ms
const SPAWN_INTERVAL = 20; // ms
const TARGET_FPS = 45;

function hexToRgb(hex: string): string {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '249, 115, 22';
}

export default function SpiderCursor() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const mouseRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0, lastX: 0, lastY: 0, angle: 0 });
    const particlesRef = useRef<Particle[]>([]);
    const ripplesRef = useRef<Ripple[]>([]);
    const rafRef = useRef<number | null>(null);
    const lastMoveRef = useRef<number>(0);
    const spawnAccRef = useRef<number>(0);
    const activeRef = useRef(false);
    const colorsRef = useRef({ line: '249, 115, 22', dot: '251, 146, 60', cursor: '249, 115, 22' });
    const cursorStyleRef = useRef<'web'|'simple'|'crosshair'|'arrow'|'target'|'none'>('web');
    const lastFrameRef = useRef<number>(0);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const forceEnable = localStorage.getItem('forceEnableEffects') === '1';
        // If user prefers reduced motion or has save-data/low memory, disable effects unless forced
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const saveData = (navigator as any).connection && (navigator as any).connection.saveData;
        const deviceMemory = (navigator as any).deviceMemory || 4;
        if (!forceEnable && (prefersReduced || saveData || deviceMemory <= 1.5)) return;

        const canvas = canvasRef.current!;
        const ctx = canvas.getContext('2d')!;

        const setSize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = Math.round(window.innerWidth * dpr);
            canvas.height = Math.round(window.innerHeight * dpr);
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        setSize();

        let mounted = true;

        const spawnParticle = (x: number, y: number, forceX = 0, forceY = 0) => {
            if (particlesRef.current.length >= MAX_PARTICLES) return;
            particlesRef.current.push({
                x: x + (Math.random() - 0.5) * 6,
                y: y + (Math.random() - 0.5) * 6,
                vx: forceX + (Math.random() - 0.5) * 0.8,
                vy: forceY + (Math.random() - 0.5) * 0.8,
                life: PARTICLE_LIFETIME,
                maxLife: PARTICLE_LIFETIME,
                size: Math.random() * 1.6 + 0.8,
            });
        };

        const updateCursor = (x: number, y: number) => {
            const now = Date.now();
            lastMoveRef.current = now;
            activeRef.current = true;
            const dx = x - mouseRef.current.lastX;
            const dy = y - mouseRef.current.lastY;
            const angle = Math.atan2(dy, dx);
            mouseRef.current = { x, y, vx: dx, vy: dy, lastX: x, lastY: y, angle: dx || dy ? angle : mouseRef.current.angle };
            spawnParticle(x, y, dx * 0.08, dy * 0.08);
            if (!rafRef.current) rafRef.current = requestAnimationFrame(loop);
        };

        const onPointerMove = (e: PointerEvent) => {
            if (!mounted) return;
            if (e.isPrimary === false) return;
            updateCursor(e.clientX, e.clientY);
        };

        const onPointerDown = (e: PointerEvent) => {
            if (cursorStyleRef.current === 'none') return;
            ripplesRef.current.push({ x: e.clientX, y: e.clientY, r: 0, maxR: 120, life: 1.0 });
            for (let i = 0; i < 5; i++) spawnParticle(e.clientX, e.clientY, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4);
        };

        const onResize = () => setSize();

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('resize', onResize);

        const syncSettings = () => {
            const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
            const rgb = hexToRgb(primary);
            colorsRef.current = { line: rgb, dot: rgb, cursor: rgb };
            const style = (localStorage.getItem('cursorStyle') as any) || 'web';
            cursorStyleRef.current = style;
            if (style === 'none') document.documentElement.classList.add('show-native-cursor');
            else document.documentElement.classList.remove('show-native-cursor');
        };
        syncSettings();
        window.addEventListener('theme-change', syncSettings);

        function loop() {
            const now = performance.now();
            if (now - lastFrameRef.current < 1000 / TARGET_FPS) {
                rafRef.current = requestAnimationFrame(loop);
                return;
            }
            lastFrameRef.current = now;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (!activeRef.current) { rafRef.current = requestAnimationFrame(loop); return; }

            const style = cursorStyleRef.current;
            if (style === 'none') { rafRef.current = requestAnimationFrame(loop); return; }

            // Ripples
            for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
                const r = ripplesRef.current[i];
                r.r += 4;
                r.life -= 0.02;
                if (r.life <= 0) ripplesRef.current.splice(i, 1);
                else {
                    ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(${colorsRef.current.cursor}, ${r.life * 0.35})`;
                    ctx.lineWidth = 2; ctx.stroke();
                }
            }

            // Spawn trail (throttled)
            spawnAccRef.current += Math.min(16, now - (lastFrameRef.current || now));
            if (spawnAccRef.current >= SPAWN_INTERVAL) {
                spawnAccRef.current = 0;
                const spawnChance = style === 'web' || style === 'simple' ? 0.85 : 0.35;
                if (Math.random() < spawnChance) spawnParticle(mouseRef.current.x, mouseRef.current.y, mouseRef.current.vx * 0.04, mouseRef.current.vy * 0.04);
            }

            // Update particles in-place
            for (let i = particlesRef.current.length - 1; i >= 0; i--) {
                const p = particlesRef.current[i];
                let nx = p.x + p.vx;
                let ny = p.y + p.vy;
                for (let ri = 0; ri < ripplesRef.current.length; ri++) {
                    const r = ripplesRef.current[ri];
                    const dx = nx - r.x; const dy = ny - r.y; const d = Math.sqrt(dx * dx + dy * dy) || 1;
                    if (d < r.r + 20 && d > r.r - 20) { nx += (dx / d) * 2; ny += (dy / d) * 2; }
                }
                p.x = nx; p.y = ny; p.life -= 1; p.vx *= 0.98; p.vy *= 0.98;
                if (p.life <= 0) particlesRef.current.splice(i, 1);
            }

            const { line, dot, cursor } = colorsRef.current;
            const pts = particlesRef.current;
            const speed = Math.sqrt(mouseRef.current.vx ** 2 + mouseRef.current.vy ** 2);

            // Draw connections and particles
            for (let i = 0; i < pts.length; i++) {
                const p = pts[i];
                const ai = p.life / p.maxLife;
                if (style === 'web') {
                    const dcdist = Math.hypot(mouseRef.current.x - p.x, mouseRef.current.y - p.y);
                    if (dcdist < CONNECTION_DISTANCE) {
                        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
                        ctx.strokeStyle = `rgba(${line},${ai * (1 - dcdist / CONNECTION_DISTANCE) * 0.6})`;
                        ctx.lineWidth = 0.8; ctx.stroke();
                    }
                }
                ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (p.life / p.maxLife), 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${dot},${(p.life / p.maxLife) * 0.8})`; ctx.fill();
            }

            // Draw cursor UI
            const cx = mouseRef.current.x, cy = mouseRef.current.y;
            ctx.save(); ctx.translate(cx, cy);
            if (style === 'crosshair') {
                const size = 15 + Math.sin(Date.now() * 0.01) * 2;
                ctx.strokeStyle = `rgba(${cursor}, 0.9)`; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(-size, 0); ctx.lineTo(-5, 0); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(5, 0); ctx.lineTo(size, 0); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(0, -size); ctx.lineTo(0, -5); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(0, size); ctx.stroke();
                ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.setLineDash([2, 2]); ctx.stroke();
            } else if (style === 'arrow') {
                ctx.rotate(mouseRef.current.angle);
                const aSize = 12 + speed * 0.2;
                ctx.fillStyle = `rgba(${cursor}, 0.95)`;
                ctx.beginPath(); ctx.moveTo(aSize, 0); ctx.lineTo(-aSize, -aSize * 0.6); ctx.lineTo(-aSize * 0.6, 0); ctx.lineTo(-aSize, aSize * 0.6); ctx.closePath();
                ctx.fill();
            } else if (style === 'target') {
                const rot = Date.now() * 0.002; ctx.rotate(rot);
                ctx.strokeStyle = `rgba(${cursor}, 0.8)`; ctx.lineWidth = 2;
                for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.arc(0, 0, 15, -0.4, 0.4); ctx.stroke(); }
                ctx.beginPath(); ctx.arc(0, 0, 2, 0, Math.PI * 2); ctx.fillStyle = `rgba(${cursor},1)`; ctx.fill();
            } else {
                const pulse = 1 + Math.sin(Date.now() * 0.01) * 0.08;
                const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, 20 * pulse);
                grd.addColorStop(0, `rgba(${cursor},0.28)`); grd.addColorStop(1, `rgba(${cursor},0)`);
                ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(0, 0, 20 * pulse, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(0, 0, 8 + speed * 0.08, 0, Math.PI * 2); ctx.strokeStyle = `rgba(${cursor}, 0.75)`; ctx.lineWidth = 1.25; ctx.stroke();
                ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fillStyle = `rgba(${dot}, 0.95)`; ctx.fill();
            }
            ctx.restore();

            // Auto-pause when idle
            if (Date.now() - lastMoveRef.current > INACTIVITY_TIMEOUT && particlesRef.current.length === 0 && ripplesRef.current.length === 0) {
                if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
                activeRef.current = false;
                return;
            }

            rafRef.current = requestAnimationFrame(loop);
        }

        rafRef.current = requestAnimationFrame(loop);

        return () => {
            mounted = false;
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('resize', onResize);
            window.removeEventListener('theme-change', syncSettings);
        };
    }, []);

    return <canvas ref={canvasRef} className="fixed inset-0 z-9999 pointer-events-none" aria-hidden="true" />;
}
