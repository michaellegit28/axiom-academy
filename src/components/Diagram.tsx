import { useId, type ReactNode } from 'react';
import { layoutTriangle, num, unit, type Point, type Vertex } from '../lib/geometry';
import type {
  BarDiagram,
  CircleDiagram,
  CircuitDiagram,
  Diagram as DiagramSpec,
  ForceDiagram,
  LabelledDiagram,
  LineDiagram,
  ProjectileDiagram,
  RectangleDiagram,
  TableDiagram,
  TriangleDiagram,
} from '../types';

/**
 * Renders a question diagram as inline SVG, built from a structured spec.
 * Every drawing is original. Geometry is computed from the spec, so triangles
 * and projectile paths are drawn to scale. Colours come from theme classes, so
 * diagrams follow light and dark mode.
 */
export function Diagram({ diagram }: { diagram: DiagramSpec }) {
  return (
    <figure className="diagram">
      <div className="diagram__frame">{renderBody(diagram)}</div>
      <figcaption className="diagram__caption">{diagram.caption}</figcaption>
    </figure>
  );
}

function renderBody(d: DiagramSpec): ReactNode {
  switch (d.type) {
    case 'bar':
      return <BarChart {...d} />;
    case 'line':
      return <LineGraph {...d} />;
    case 'triangle':
      return <Triangle {...d} />;
    case 'rectangle':
      return <Rectangle {...d} />;
    case 'circle':
      return <Circle {...d} />;
    case 'force':
      return <Force {...d} />;
    case 'projectile':
      return <Projectile {...d} />;
    case 'circuit':
      return <Circuit {...d} />;
    case 'labelled':
      return <Labelled {...d} />;
    case 'table':
      return <Table {...d} />;
  }
}

/* ---------- Shared helpers ---------- */

interface SvgProps {
  width: number;
  height: number;
  label: string;
  children: ReactNode;
  defs?: ReactNode;
}

function Svg({ width, height, label, children, defs }: SvgProps) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="diagram__svg" role="img" aria-label={label}>
      {defs}
      {children}
    </svg>
  );
}

/** Rounds a positive value up to 1, 2, 5 or 10 times a power of ten, for tidy axes. */
function niceCeil(value: number): number {
  if (value <= 0) return 1;
  const exponent = Math.pow(10, Math.floor(Math.log10(value)));
  const fraction = value / exponent;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return nice * exponent;
}

function fmt(value: number): string {
  return String(Number(value.toFixed(2)));
}

/* ---------- Charts ---------- */

function BarChart({ caption, xLabel, yLabel, labels, values }: BarDiagram) {
  const W = 320;
  const H = 240;
  const L = 52;
  const R = 304;
  const T = 14;
  const B = 196;
  const max = niceCeil(Math.max(0, ...values));
  const band = (R - L) / Math.max(1, values.length);
  const barWidth = band * 0.6;
  const yAt = (v: number) => B - (v / max) * (B - T);
  const ticks = [0, 1, 2, 3, 4].map((i) => (max * i) / 4);

  return (
    <Svg width={W} height={H} label={caption}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={R} y1={yAt(t)} y2={yAt(t)} className="diagram__grid" />
          <text x={L - 6} y={yAt(t)} textAnchor="end" dominantBaseline="middle" className="diagram__tick">
            {fmt(t)}
          </text>
        </g>
      ))}
      <line x1={L} x2={L} y1={T} y2={B} className="diagram__axis" />
      <line x1={L} x2={R} y1={B} y2={B} className="diagram__axis" />
      {values.map((v, i) => {
        const cx = L + band * (i + 0.5);
        return (
          <g key={`${labels[i] ?? i}`}>
            <rect x={cx - barWidth / 2} y={yAt(v)} width={barWidth} height={B - yAt(v)} className="diagram__bar" />
            <text x={cx} y={yAt(v) - 5} textAnchor="middle" className="diagram__value">
              {v}
            </text>
            <text x={cx} y={B + 14} textAnchor="middle" className="diagram__tick">
              {labels[i]}
            </text>
          </g>
        );
      })}
      <text x={(L + R) / 2} y={H - 4} textAnchor="middle" className="diagram__label">
        {xLabel}
      </text>
      <text transform={`translate(12 ${(T + B) / 2}) rotate(-90)`} textAnchor="middle" className="diagram__label">
        {yLabel}
      </text>
    </Svg>
  );
}

function LineGraph({ caption, xLabel, yLabel, points }: LineDiagram) {
  const W = 320;
  const H = 240;
  const L = 52;
  const R = 304;
  const T = 14;
  const B = 196;
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const yHi = niceCeil(Math.max(0, ...ys));
  const yLo = Math.min(...ys) < 0 ? -niceCeil(-Math.min(...ys)) : 0;
  const sx = (x: number) => L + ((x - x0) / (x1 - x0 || 1)) * (R - L);
  const sy = (y: number) => B - ((y - yLo) / (yHi - yLo || 1)) * (B - T);
  const yTicks = [0, 1, 2, 3, 4, 5].map((i) => yLo + ((yHi - yLo) * i) / 5);
  const path = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${sx(x)} ${sy(y)}`).join(' ');

  return (
    <Svg width={W} height={H} label={caption}>
      {yTicks.map((t) => (
        <g key={t}>
          <line x1={L} x2={R} y1={sy(t)} y2={sy(t)} className="diagram__grid" />
          <text x={L - 6} y={sy(t)} textAnchor="end" dominantBaseline="middle" className="diagram__tick">
            {fmt(t)}
          </text>
        </g>
      ))}
      <line x1={L} x2={L} y1={T} y2={B} className="diagram__axis" />
      <line x1={L} x2={R} y1={sy(yLo)} y2={sy(yLo)} className="diagram__axis" />
      {points.map(([x]) => (
        <text key={`x-${x}`} x={sx(x)} y={B + 14} textAnchor="middle" className="diagram__tick">
          {fmt(x)}
        </text>
      ))}
      <path d={path} className="diagram__line" fill="none" />
      {points.map(([x, y]) => (
        <circle key={`p-${x}`} cx={sx(x)} cy={sy(y)} r={3} className="diagram__point" />
      ))}
      <text x={(L + R) / 2} y={H - 4} textAnchor="middle" className="diagram__label">
        {xLabel}
      </text>
      <text transform={`translate(12 ${(T + B) / 2}) rotate(-90)`} textAnchor="middle" className="diagram__label">
        {yLabel}
      </text>
    </Svg>
  );
}

/* ---------- Geometry ---------- */

function Triangle(d: TriangleDiagram) {
  const W = 320;
  const H = 200;
  const raw = layoutTriangle(d);
  const xs = Object.values(raw).map((p) => p.x);
  const ys = Object.values(raw).map((p) => p.y);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const bw = Math.max(Math.max(...xs) - minX, 1e-6);
  const bh = Math.max(Math.max(...ys) - minY, 1e-6);
  const scale = Math.min((W - 110) / bw, (H - 64) / bh);
  const ox = (W - bw * scale) / 2 - minX * scale;
  const oy = (H - bh * scale) / 2 - minY * scale;
  const P = (v: Vertex): Point => ({ x: raw[v].x * scale + ox, y: raw[v].y * scale + oy });

  const pts: Record<Vertex, Point> = { A: P('A'), B: P('B'), C: P('C') };
  const centroid = { x: (pts.A.x + pts.B.x + pts.C.x) / 3, y: (pts.A.y + pts.B.y + pts.C.y) / 3 };

  const sideLabel = (p: Vertex, q: Vertex, text: string | undefined, key: string) => {
    if (!text) return null;
    const mid = { x: (pts[p].x + pts[q].x) / 2, y: (pts[p].y + pts[q].y) / 2 };
    const out = unit({ x: mid.x - centroid.x, y: mid.y - centroid.y });
    return (
      <text key={key} x={mid.x + out.x * 22} y={mid.y + out.y * 22} textAnchor="middle" dominantBaseline="middle" className="diagram__label">
        {text}
      </text>
    );
  };

  const vertexLetters = (['A', 'B', 'C'] as Vertex[]).map((v) => {
    const out = unit({ x: pts[v].x - centroid.x, y: pts[v].y - centroid.y });
    return (
      <text key={`v-${v}`} x={pts[v].x + out.x * 14} y={pts[v].y + out.y * 14} textAnchor="middle" dominantBaseline="middle" className="diagram__vertex">
        {v}
      </text>
    );
  });

  const angleLabels = (['A', 'B', 'C'] as Vertex[]).map((v) => {
    const text = d.angles?.[v];
    if (!text) return null;
    const inward = unit({ x: centroid.x - pts[v].x, y: centroid.y - pts[v].y });
    return (
      <text key={`a-${v}`} x={pts[v].x + inward.x * 30} y={pts[v].y + inward.y * 30} textAnchor="middle" dominantBaseline="middle" className="diagram__angle">
        {text}
      </text>
    );
  });

  let rightMark: ReactNode = null;
  if (d.rightAngleAt) {
    const v = d.rightAngleAt;
    const others = (['A', 'B', 'C'] as Vertex[]).filter((o) => o !== v);
    const u1 = unit({ x: pts[others[0] as Vertex].x - pts[v].x, y: pts[others[0] as Vertex].y - pts[v].y });
    const u2 = unit({ x: pts[others[1] as Vertex].x - pts[v].x, y: pts[others[1] as Vertex].y - pts[v].y });
    const s = 11;
    const p1 = { x: pts[v].x + u1.x * s, y: pts[v].y + u1.y * s };
    const p3 = { x: pts[v].x + u2.x * s, y: pts[v].y + u2.y * s };
    const p2 = { x: p1.x + u2.x * s, y: p1.y + u2.y * s };
    rightMark = <path d={`M${p1.x} ${p1.y} L${p2.x} ${p2.y} L${p3.x} ${p3.y}`} className="diagram__right" fill="none" />;
  }

  return (
    <Svg width={W} height={H} label={d.caption}>
      <path
        d={`M${pts.A.x} ${pts.A.y} L${pts.B.x} ${pts.B.y} L${pts.C.x} ${pts.C.y} Z`}
        className="diagram__shape"
      />
      {rightMark}
      {sideLabel('A', 'B', d.sides.AB, 'side-ab')}
      {sideLabel('B', 'C', d.sides.BC, 'side-bc')}
      {sideLabel('C', 'A', d.sides.CA, 'side-ca')}
      {angleLabels}
      {vertexLetters}
    </Svg>
  );
}

function Rectangle({ caption, width, height, diagonal }: RectangleDiagram) {
  const W = 320;
  const H = 200;
  const w = num(width) ?? 2;
  const h = num(height) ?? 1;
  const s = Math.min(200 / Math.max(w, 1e-6), 120 / Math.max(h, 1e-6));
  const rw = w * s;
  const rh = h * s;
  const x0 = (W - rw) / 2;
  const y0 = (H - rh) / 2;
  const cx = x0 + rw / 2;
  const cy = y0 + rh / 2;

  return (
    <Svg width={W} height={H} label={caption}>
      <rect x={x0} y={y0} width={rw} height={rh} className="diagram__shape" />
      <text x={cx} y={y0 + rh + 16} textAnchor="middle" className="diagram__label">
        {width}
      </text>
      <text x={x0 - 8} y={cy} textAnchor="end" dominantBaseline="middle" className="diagram__label">
        {height}
      </text>
      {diagonal && (
        <>
          <line x1={x0} y1={y0} x2={x0 + rw} y2={y0 + rh} className="diagram__dashed" />
          <text x={cx + 10} y={cy - 8} textAnchor="start" className="diagram__label">
            {diagonal}
          </text>
        </>
      )}
    </Svg>
  );
}

function Circle({ caption, diameter }: CircleDiagram) {
  const W = 320;
  const H = 220;
  const cx = W / 2;
  const cy = H / 2;
  const r = 88;
  return (
    <Svg width={W} height={H} label={caption}>
      <circle cx={cx} cy={cy} r={r} className="diagram__shape" fill="none" />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} className="diagram__axis" />
      <circle cx={cx} cy={cy} r={2.5} className="diagram__point" />
      <text x={cx} y={cy - 8} textAnchor="middle" className="diagram__label">
        {diameter}
      </text>
    </Svg>
  );
}

/* ---------- Physics ---------- */

function Force({ caption, body, arrows }: ForceDiagram) {
  const W = 320;
  const H = 180;
  const id = useId().replace(/:/g, '');
  const markerId = `arrow-${id}`;
  const defs = (
    <defs>
      <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" className="diagram__arrowhead" />
      </marker>
    </defs>
  );
  const bx = 120;
  const by = 70;
  const bw = 80;
  const bh = 40;
  const cx = bx + bw / 2;
  const cy = by + bh / 2;

  const arrowLine = (dir: 'up' | 'down' | 'left' | 'right') => {
    switch (dir) {
      case 'right':
        return { x1: bx + bw, y1: cy, x2: 292, y2: cy, lx: 246, ly: cy - 10, anchor: 'middle' as const };
      case 'left':
        return { x1: bx, y1: cy, x2: 28, y2: cy, lx: 74, ly: cy - 10, anchor: 'middle' as const };
      case 'up':
        return { x1: cx, y1: by, x2: cx, y2: 14, lx: cx + 8, ly: 40, anchor: 'start' as const };
      case 'down':
        return { x1: cx, y1: by + bh, x2: cx, y2: 166, lx: cx + 8, ly: 146, anchor: 'start' as const };
    }
  };

  return (
    <Svg width={W} height={H} label={caption} defs={defs}>
      <rect x={bx} y={by} width={bw} height={bh} className="diagram__shape" />
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" className="diagram__label">
        {body}
      </text>
      {arrows.map((arrow, i) => {
        const g = arrowLine(arrow.dir);
        return (
          <g key={`${arrow.dir}-${i}`}>
            <line x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} className="diagram__force" markerEnd={`url(#${markerId})`} />
            <text x={g.lx} y={g.ly} textAnchor={g.anchor} className="diagram__label">
              {arrow.label}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}

function Projectile({ caption, angle }: ProjectileDiagram) {
  const W = 320;
  const H = 200;
  const base = 170;
  const x0 = 40;
  const theta = ((num(angle) ?? 45) * Math.PI) / 180;
  const range = Math.sin(2 * theta);
  const height = (Math.sin(theta) ** 2) / 2;
  const s = Math.min(250 / Math.max(range, 1e-6), 110 / Math.max(height, 1e-6));

  const steps = 48;
  const path = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const x = x0 + t * range * s;
    const y = base - 4 * height * t * (1 - t) * s;
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');

  const r = 34;
  const arcEnd = { x: x0 + r * Math.cos(theta), y: base - r * Math.sin(theta) };
  const labelPos = { x: x0 + 46 * Math.cos(theta / 2), y: base - 46 * Math.sin(theta / 2) };
  const tangentEnd = { x: x0 + 70 * Math.cos(theta), y: base - 70 * Math.sin(theta) };

  return (
    <Svg width={W} height={H} label={caption}>
      <line x1={10} y1={base} x2={310} y2={base} className="diagram__axis" />
      <path d={path} className="diagram__line" fill="none" />
      <line x1={x0} y1={base} x2={tangentEnd.x} y2={tangentEnd.y} className="diagram__dashed" />
      <path d={`M${x0 + r} ${base} A ${r} ${r} 0 0 0 ${arcEnd.x} ${arcEnd.y}`} className="diagram__axis" fill="none" />
      <text x={labelPos.x + 4} y={labelPos.y} textAnchor="start" className="diagram__label">
        {angle}
      </text>
      <circle cx={x0} cy={base} r={3} className="diagram__point" />
    </Svg>
  );
}

/* ---------- Circuits ---------- */

function Circuit({ caption, components }: CircuitDiagram) {
  const W = 320;
  const H = 200;
  const L = 50;
  const R = 270;
  const T = 40;
  const B = 160;
  const horizontal = R - L;
  const vertical = B - T;
  const perimeter = 2 * (horizontal + vertical);

  // Walk the loop clockwise from the top-left corner.
  const at = (s: number): { x: number; y: number; dir: 'h' | 'v' } => {
    if (s < horizontal) return { x: L + s, y: T, dir: 'h' };
    if (s < horizontal + vertical) return { x: R, y: T + (s - horizontal), dir: 'v' };
    if (s < 2 * horizontal + vertical) return { x: R - (s - horizontal - vertical), y: B, dir: 'h' };
    return { x: L, y: B - (s - 2 * horizontal - vertical), dir: 'v' };
  };

  const placed = components.map((component, i) => {
    const s = ((i + 0.5) / components.length) * perimeter;
    return { component, ...at(s) };
  });

  return (
    <Svg width={W} height={H} label={caption}>
      <rect x={L} y={T} width={horizontal} height={vertical} className="diagram__wire" fill="none" />
      {placed.map(({ component, x, y, dir }, i) => {
        const rotation = dir === 'v' ? 90 : 0;
        const labelOffset = labelFor(dir, x, y);
        return (
          <g key={`${component.kind}-${i}`}>
            <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
              <rect x={-22} y={-11} width={44} height={22} className="diagram__mask" />
              <Symbol kind={component.kind} />
            </g>
            {component.label && !(component.kind === 'ammeter' && component.label === 'A') && (
              <text x={labelOffset.x} y={labelOffset.y} textAnchor={labelOffset.anchor} dominantBaseline="middle" className="diagram__label">
                {component.label}
              </text>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

function labelFor(dir: 'h' | 'v', x: number, y: number) {
  if (dir === 'h') {
    // Labels above the top side, below the bottom side.
    const above = y <= 40;
    return { x, y: above ? y - 18 : y + 18, anchor: 'middle' as const };
  }
  // Labels outside the left side, or to the right of the right side.
  const onRight = x >= 270;
  return { x: onRight ? x + 18 : x - 18, y, anchor: (onRight ? 'start' : 'end') as 'start' | 'end' };
}

type SymbolKind = CircuitDiagram['components'][number]['kind'];

function Symbol({ kind }: { kind: SymbolKind }) {
  switch (kind) {
    case 'battery':
      return (
        <g className="diagram__symbol">
          <line x1={-4} y1={-9} x2={-4} y2={9} strokeWidth={2.4} />
          <line x1={4} y1={-5} x2={4} y2={5} />
          <line x1={-14} y1={0} x2={-4} y2={0} />
          <line x1={4} y1={0} x2={14} y2={0} />
        </g>
      );
    case 'resistor':
      return (
        <g className="diagram__symbol" fill="none">
          <polyline points="-18,0 -14,-6 -10,6 -6,-6 -2,6 2,-6 6,6 10,-6 14,0 18,0" />
        </g>
      );
    case 'bulb':
      return (
        <g className="diagram__symbol">
          <circle cx={0} cy={0} r={8} fill="none" />
          <line x1={-5.5} y1={-5.5} x2={5.5} y2={5.5} />
          <line x1={-5.5} y1={5.5} x2={5.5} y2={-5.5} />
        </g>
      );
    case 'ammeter':
      return (
        <g className="diagram__symbol">
          <circle cx={0} cy={0} r={10} fill="none" />
          <text x={0} y={0.5} textAnchor="middle" dominantBaseline="middle" className="diagram__symbol-text">
            A
          </text>
        </g>
      );
    case 'switch':
      return (
        <g className="diagram__symbol">
          <circle cx={-14} cy={0} r={2} />
          <circle cx={14} cy={0} r={2} />
          <line x1={-14} y1={0} x2={10} y2={-8} />
        </g>
      );
  }
}

/* ---------- Labelled drawings and tables ---------- */

function Labelled({ caption, width, height, parts }: LabelledDiagram) {
  return (
    <Svg width={width} height={height} label={caption}>
      {parts.map((part, i) => {
        const shape =
          part.kind === 'ellipse' ? (
            <ellipse cx={part.x + part.w / 2} cy={part.y + part.h / 2} rx={part.w / 2} ry={part.h / 2} style={part.fill ? { fill: part.fill } : undefined} className="diagram__part" />
          ) : (
            <rect x={part.x} y={part.y} width={part.w} height={part.h} style={part.fill ? { fill: part.fill } : undefined} className="diagram__part" />
          );
        const cy = part.y + part.h / 2;
        const labelX = part.side === 'left' ? part.x - 8 : part.x + part.w + 8;
        return (
          <g key={`${part.label || 'part'}-${i}`}>
            {shape}
            {part.label && (
              <>
                <text x={labelX} y={cy} textAnchor={part.side === 'left' ? 'end' : 'start'} dominantBaseline="middle" className="diagram__vertex">
                  {part.label}
                </text>
              </>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

function Table({ head, rows }: TableDiagram) {
  return (
    <div className="diagram__table-wrap">
      <table className="diagram__table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('|')}>
              {row.map((cell, i) => (
                <td key={`${cell}-${i}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
