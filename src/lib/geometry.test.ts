import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../data/questions';
import type { TriangleDiagram } from '../types';
import { layoutTriangle, num } from './geometry';

const distance = (p: { x: number; y: number }, q: { x: number; y: number }) => Math.hypot(p.x - q.x, p.y - q.y);

describe('num', () => {
  it('reads the first number in a label', () => {
    expect(num('12 cm')).toBe(12);
    expect(num('30°')).toBe(30);
    expect(num('?')).toBeUndefined();
    expect(num(undefined)).toBeUndefined();
  });
});

describe('layoutTriangle', () => {
  it('places a right triangle from its two legs, with the hypotenuse matching Pythagoras', () => {
    const spec: TriangleDiagram = {
      type: 'triangle',
      caption: 'legs 8 and 6',
      sides: { AB: '?', BC: '8 cm', CA: '6 cm' },
      rightAngleAt: 'C',
    };
    const p = layoutTriangle(spec);
    expect(distance(p.B, p.C)).toBeCloseTo(8);
    expect(distance(p.C, p.A)).toBeCloseTo(6);
    expect(distance(p.A, p.B)).toBeCloseTo(10);
  });

  it('draws a triangle with two angles to scale: sides follow the sine rule', () => {
    // Angles A = 30°, C = 90°, so B = 60°. Then BC/AB = sin 30° / sin 90° = 0.5.
    const spec: TriangleDiagram = {
      type: 'triangle',
      caption: 'A 30 degrees, right angle at C',
      sides: { AB: '10 cm' },
      angles: { A: '30°' },
      rightAngleAt: 'C',
    };
    const p = layoutTriangle(spec);
    const ab = distance(p.A, p.B);
    const bc = distance(p.B, p.C);
    expect(bc / ab).toBeCloseTo(0.5, 5);
    // The angle at C is 90°: CA is perpendicular to CB.
    const cb = { x: p.B.x - p.C.x, y: p.B.y - p.C.y };
    const ca = { x: p.A.x - p.C.x, y: p.A.y - p.C.y };
    expect(cb.x * ca.x + cb.y * ca.y).toBeCloseTo(0, 5);
  });

  it('fills in a missing third angle from the other two', () => {
    const spec: TriangleDiagram = {
      type: 'triangle',
      caption: 'angles 50 and 70',
      sides: {},
      angles: { A: '50°', B: '70°' },
    };
    const p = layoutTriangle(spec);
    // Angle C is 60°. Check the angle at B is 70° via the vectors BA and BC.
    const ba = { x: p.A.x - p.B.x, y: p.A.y - p.B.y };
    const bc = { x: p.C.x - p.B.x, y: p.C.y - p.B.y };
    const cosB = (ba.x * bc.x + ba.y * bc.y) / (Math.hypot(ba.x, ba.y) * Math.hypot(bc.x, bc.y));
    expect((Math.acos(cosB) * 180) / Math.PI).toBeCloseTo(70, 4);
  });

  it('uses the bank triangles without producing NaN coordinates', () => {
    const triangles = QUESTIONS.filter((question) => question.diagram?.type === 'triangle');
    expect(triangles.length).toBeGreaterThan(0);
    for (const question of triangles) {
      const p = layoutTriangle(question.diagram as TriangleDiagram);
      for (const point of Object.values(p)) {
        expect(Number.isFinite(point.x) && Number.isFinite(point.y), question.id).toBe(true);
      }
    }
  });
});
