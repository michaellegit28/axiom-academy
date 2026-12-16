import { describe, expect, it } from 'vitest';
import { clampUnit, createParticles, particleCount, stepParticles, type Particle } from './starfield';

const still = (x: number, y: number, z = 1): Particle => ({ x, y, z, vx: 0, vy: 0, size: 1, alpha: 0.5, phase: 0 });

describe('particle count', () => {
  it('stays between 36 and 120 whatever the screen size', () => {
    expect(particleCount(200, 200)).toBe(36);
    expect(particleCount(3000, 3000)).toBe(120);
    expect(particleCount(390, 844)).toBeGreaterThanOrEqual(36);
  });
});

describe('createParticles', () => {
  it('creates the requested number, all inside the screen', () => {
    const ps = createParticles(400, 800, 50, () => 0.5);
    expect(ps).toHaveLength(50);
    for (const p of ps) {
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.x).toBeLessThanOrEqual(400);
      expect(p.z).toBeGreaterThanOrEqual(0.3);
      expect(p.z).toBeLessThanOrEqual(1);
    }
  });
});

describe('stepParticles', () => {
  it('flows in the direction the device is tilted', () => {
    const right = [still(100, 100)];
    stepParticles(right, { w: 400, h: 800 }, { x: 1, y: 0 }, 1, 1);
    expect(right[0]!.x).toBeGreaterThan(100);
    expect(right[0]!.y).toBe(100);

    const up = [still(100, 100)];
    stepParticles(up, { w: 400, h: 800 }, { x: 0, y: -1 }, 1, 1);
    expect(up[0]!.y).toBeLessThan(100);
  });

  it('moves near particles further than far ones', () => {
    const near = [still(100, 100, 1)];
    const far = [still(100, 100, 0.3)];
    stepParticles(near, { w: 400, h: 800 }, { x: 1, y: 0 }, 1, 1);
    stepParticles(far, { w: 400, h: 800 }, { x: 1, y: 0 }, 1, 1);
    expect(near[0]!.x - 100).toBeGreaterThan(far[0]!.x - 100);
  });

  it('wraps particles back in from the opposite edge, so the field never empties', () => {
    const ps = [still(405, 100)];
    stepParticles(ps, { w: 400, h: 800 }, { x: 0, y: 0 }, 1, 1);
    expect(ps[0]!.x).toBeLessThan(0);
    const top = [still(100, -6)];
    stepParticles(top, { w: 400, h: 800 }, { x: 0, y: 0 }, 1, 1);
    expect(top[0]!.y).toBeGreaterThan(800);
  });

  it('slows the whole motion when speed is reduced', () => {
    const fast = [still(100, 100)];
    const slow = [still(100, 100)];
    stepParticles(fast, { w: 400, h: 800 }, { x: 1, y: 0 }, 1, 1);
    stepParticles(slow, { w: 400, h: 800 }, { x: 1, y: 0 }, 1, 0.35);
    expect(slow[0]!.x - 100).toBeCloseTo((fast[0]!.x - 100) * 0.35, 6);
  });
});

describe('clampUnit', () => {
  it('limits values to -1 to 1', () => {
    expect(clampUnit(3)).toBe(1);
    expect(clampUnit(-3)).toBe(-1);
    expect(clampUnit(0.25)).toBe(0.25);
  });
});
