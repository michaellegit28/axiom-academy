/**
 * Motion for the space particles. Pure functions, so the behaviour can be
 * tested without a canvas. The canvas component only draws what these return.
 */

export interface Particle {
  x: number;
  y: number;
  /** Depth from 0 (far) to 1 (near). Near particles are larger and move further. */
  z: number;
  /** Slow, personal drift that continues even when the device is still. */
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  /** Phase offset so particles twinkle out of step with each other. */
  phase: number;
}

export interface Tilt {
  x: number;
  y: number;
}

export interface Bounds {
  w: number;
  h: number;
}

/** Pixels per frame that a fully tilted device adds to the nearest particles. */
export const TILT_FORCE = 0.6;
const WRAP_MARGIN = 4;

/** Roughly one particle per 9 000 px², between 36 and 120. */
export function particleCount(w: number, h: number): number {
  return Math.min(120, Math.max(36, Math.round((w * h) / 9000)));
}

export function createParticles(w: number, h: number, count: number, rand: () => number = Math.random): Particle[] {
  const out: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const z = 0.3 + rand() * 0.7;
    out.push({
      x: rand() * w,
      y: rand() * h,
      z,
      vx: (rand() - 0.5) * 0.12,
      vy: (rand() - 0.5) * 0.12,
      size: 0.5 + z * 1.1,
      alpha: 0.25 + z * 0.5,
      phase: rand() * Math.PI * 2,
    });
  }
  return out;
}

/**
 * Advances every particle by one step. The tilt pushes all particles towards the
 * side the device is tipped to, nearer ones faster. Particles that leave one edge
 * re-enter from the opposite edge, so the field never empties.
 *
 * `dt` is the frame time in 60 fps frames (1 = one frame). `speed` scales the
 * whole motion, for example down for reduced motion.
 */
export function stepParticles(particles: Particle[], bounds: Bounds, tilt: Tilt, dt: number, speed: number): void {
  const { w, h } = bounds;
  for (const p of particles) {
    p.x += (p.vx + tilt.x * TILT_FORCE * p.z) * dt * speed;
    p.y += (p.vy + tilt.y * TILT_FORCE * p.z) * dt * speed;
    if (p.x < -WRAP_MARGIN) p.x = w + WRAP_MARGIN;
    else if (p.x > w + WRAP_MARGIN) p.x = -WRAP_MARGIN;
    if (p.y < -WRAP_MARGIN) p.y = h + WRAP_MARGIN;
    else if (p.y > h + WRAP_MARGIN) p.y = -WRAP_MARGIN;
  }
}

/** Clamps a value to the range -1 to 1. */
export function clampUnit(value: number): number {
  return Math.max(-1, Math.min(1, value));
}
