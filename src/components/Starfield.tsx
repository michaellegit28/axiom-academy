import { useEffect, useRef } from 'react';
import { clampUnit, createParticles, particleCount, stepParticles, type Particle, type Tilt } from '../lib/starfield';

/** Degrees of tilt that count as a full push. */
const FULL_TILT_DEGREES = 30;
const FALLBACK_ACCENT = '#0b7a62';

/**
 * Tiny particles that drift endlessly behind the page. Tilting a phone sends them
 * towards the side it is tipped to. Without motion sensors (desktop), the pointer
 * or a finger steers them instead. The layer ignores all pointer input.
 */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const speed = reduced ? 0.35 : 1;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let particles: Particle[] = [];

    // Where the field is being pushed (target) and where it currently is (tilt).
    const target: Tilt = { x: 0, y: 0 };
    const tilt: Tilt = { x: 0, y: 0 };
    let restBeta: number | null = null;
    let sensorSeen = false;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const count = particleCount(w, h);
      if (particles.length !== count) particles = createParticles(w, h, count);
    };

    // Phone tilt: gamma is left/right, beta is front/back. The first reading after
    // the page loads is treated as level, so the resting phone does not drift.
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma == null || event.beta == null) return;
      sensorSeen = true;
      if (restBeta === null) restBeta = event.beta;
      target.x = clampUnit(event.gamma / FULL_TILT_DEGREES);
      target.y = clampUnit((event.beta - restBeta) / FULL_TILT_DEGREES);
    };

    // Desktop and touch fallback: the offset from the centre of the screen.
    const onPointer = (event: PointerEvent) => {
      if (sensorSeen) return;
      target.x = clampUnit((event.clientX - w / 2) / (w / 2));
      target.y = clampUnit((event.clientY - h / 2) / (h / 2));
    };
    const onPointerLeave = (event: PointerEvent) => {
      if (event.relatedTarget === null) {
        target.x = 0;
        target.y = 0;
      }
    };

    let accent = FALLBACK_ACCENT;
    let last = performance.now();
    let frame = 0;
    let raf = 0;

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = accent;
      for (const p of particles) {
        const twinkle = reduced ? 1 : 0.75 + 0.25 * Math.sin(now * 0.0015 + p.phase);
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      // Frame time in 60 fps frames, capped so a paused tab does not jump.
      const dt = Math.min(2, (now - last) / (1000 / 60));
      last = now;

      // Ease the tilt towards the target, so the motion feels like drifting, not jolting.
      const ease = 1 - Math.pow(0.9, dt);
      tilt.x += (target.x - tilt.x) * ease;
      tilt.y += (target.y - tilt.y) * ease;

      stepParticles(particles, { w, h }, tilt, dt, speed);
      if (frame % 30 === 0) {
        const value = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
        accent = value || FALLBACK_ACCENT;
      }
      frame++;
      draw(now);
      raf = requestAnimationFrame(tick);
    };

    resize();
    draw(last);
    window.addEventListener('resize', resize);
    window.addEventListener('deviceorientation', onOrientation);
    window.addEventListener('pointermove', onPointer);
    window.addEventListener('pointerout', onPointerLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('deviceorientation', onOrientation);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerout', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
