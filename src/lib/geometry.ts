import type { TriangleDiagram } from '../types';

/** Shared geometry helpers for diagram layout. Pure functions, so they are easy to test. */

export type Point = { x: number; y: number };
export type Vertex = 'A' | 'B' | 'C';

/** Reads the first number in a label such as "12 cm" or "30°". Returns undefined for "?". */
export function num(text: string | undefined): number | undefined {
  if (!text) return undefined;
  const match = /-?\d+(\.\d+)?/.exec(text);
  return match ? Number(match[0]) : undefined;
}

export function unit(v: Point): Point {
  const length = Math.hypot(v.x, v.y);
  return length === 0 ? { x: 0, y: 0 } : { x: v.x / length, y: v.y / length };
}


/**
 * Places a triangle to scale. Sides are named by their opposite vertex:
 * BC is the base, CA the right edge and AB the left edge. Angles come from the
 * spec. A missing third angle is filled in. When only sides are known, a right
 * triangle at C is placed from its two legs.
 */
export function layoutTriangle(d: TriangleDiagram): Record<Vertex, Point> {
  const angle: Partial<Record<Vertex, number>> = {
    A: num(d.angles?.A),
    B: num(d.angles?.B),
    C: num(d.angles?.C),
  };
  if (d.rightAngleAt && angle[d.rightAngleAt] === undefined) angle[d.rightAngleAt] = 90;

  const vertices: Vertex[] = ['A', 'B', 'C'];
  const known = vertices.filter((v) => angle[v] !== undefined);
  if (known.length === 2) {
    const missing = vertices.find((v) => angle[v] === undefined);
    if (missing) angle[missing] = 180 - known.reduce((sum, v) => sum + (angle[v] ?? 0), 0);
  }

  if (vertices.every((v) => angle[v] !== undefined)) {
    // Law of sines with B at the origin and BC along the x-axis.
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const bc = Math.sin(rad(angle.A ?? 0));
    const ab = Math.sin(rad(angle.C ?? 0));
    const angleB = rad(angle.B ?? 0);
    return {
      B: { x: 0, y: 0 },
      C: { x: bc, y: 0 },
      A: { x: ab * Math.cos(angleB), y: -ab * Math.sin(angleB) },
    };
  }

  const legA = num(d.sides.BC);
  const legB = num(d.sides.CA);
  if (d.rightAngleAt === 'C' && legA && legB) {
    return { B: { x: 0, y: 0 }, C: { x: legA, y: 0 }, A: { x: legA, y: -legB } };
  }

  return { A: { x: 0.5, y: 0 }, B: { x: 0, y: 1 }, C: { x: 1, y: 1 } };
}

