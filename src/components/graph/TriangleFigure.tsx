import {
  VERTEX_KEYS,
  arcInfo,
  balancedAngles,
  centroid,
  distance,
  fitTriangleToSvg,
  formatAngle,
  pointAlong,
  triangleMetrics,
  unitVector,
  type Pt,
  type Triangle,
  type VertexKey,
} from "@/lib/geometry";

export const GEO_CANVAS = {
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  text: "#eef3ff",
  halo: "#0b1322",
  grid: "rgba(150, 174, 216, 0.12)",
  vertex: { A: "#5fa8ff", B: "#ffb547", C: "#3ddc97" } as Record<VertexKey, string>,
  exterior: "#ff8fab",
};

const NEIGHBORS: Record<VertexKey, [VertexKey, VertexKey]> = {
  A: ["B", "C"],
  B: ["C", "A"],
  C: ["A", "B"],
};

export interface TriangleFigureProps {
  /** Triangle in maths coordinates (y up); it is fitted into the viewBox automatically. */
  points: Triangle;
  width?: number;
  height?: number;
  pad?: number;
  ariaLabel: string;
  className?: string;
  /** Vertex label text; null hides the label. Defaults to A, B, C. */
  vertexLabels?: [string | null, string | null, string | null];
  showAngles?: boolean;
  /** Overrides the measured interior angle text, in [A, B, C] order. */
  angleText?: [string | null, string | null, string | null];
  /** Side labels in [a = BC, b = CA, c = AB] order. */
  sideText?: [string | null, string | null, string | null];
  /** Side names (a, b, c) in [a, b, c] order. */
  sideNameText?: [string | null, string | null, string | null];
  /** Number of equal-length ticks for each side, in [a, b, c] order. */
  ticks?: [number, number, number];
  rightAt?: VertexKey[];
  exteriorAt?: VertexKey[];
  /** Colour overrides for interior angle arcs, keyed by vertex. */
  angleColors?: Partial<Record<VertexKey, string>>;
  /** Highlight a side with a thicker stroke, in [a, b, c] order. */
  highlightedSides?: [boolean, boolean, boolean];
}

function clampUnit(v: Pt, fallback: Pt): Pt {
  const len = Math.hypot(v.x, v.y);
  if (len < 1e-6) return fallback;
  return { x: v.x / len, y: v.y / len };
}

/**
 * A dark-canvas geometry diagram of a triangle with optional angle arcs,
 * side labels, tick marks, right-angle markers and exterior angles.
 */
export function TriangleFigure({
  points,
  width = 460,
  height = 300,
  pad = 54,
  ariaLabel,
  className,
  vertexLabels = ["A", "B", "C"],
  showAngles = false,
  angleText,
  sideText,
  sideNameText,
  ticks,
  rightAt = [],
  exteriorAt = [],
  angleColors,
  highlightedSides,
}: TriangleFigureProps) {
  const tri = fitTriangleToSvg(points, width, height, pad);
  const metrics = triangleMetrics(tri);
  const center = centroid(tri);
  const displayAngles = balancedAngles(metrics.angles);
  const px: Record<VertexKey, Pt> = { A: tri.A, B: tri.B, C: tri.C };

  const nodeList: VertexKey[] = VERTEX_KEYS;
  const sides: { key: "a" | "b" | "c"; from: VertexKey; to: VertexKey; opposite: VertexKey; length: number }[] = [
    { key: "a", from: "B", to: "C", opposite: "A", length: metrics.sides.a },
    { key: "b", from: "C", to: "A", opposite: "B", length: metrics.sides.b },
    { key: "c", from: "A", to: "B", opposite: "C", length: metrics.sides.c },
  ];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`tri-fig${className ? ` ${className}` : ""}`}
      role="img"
      aria-label={ariaLabel}
    >
      {/* Sides */}
      {sides.map((side, index) => {
        const p1 = px[side.from];
        const p2 = px[side.to];
        const highlighted = highlightedSides?.[index] === true;
        return (
          <g key={`side-${side.key}`}>
            <line
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={highlighted ? GEO_CANVAS.vertex[side.opposite] : GEO_CANVAS.edge}
              strokeWidth={highlighted ? 4 : 2.6}
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Side tick marks */}
      {ticks &&
        sides.map((side, index) => {
          const count = ticks[index] ?? 0;
          if (count <= 0) return null;
          const p1 = px[side.from];
          const p2 = px[side.to];
          const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
          const along = unitVector(p1, p2);
          const perp = { x: -along.y, y: along.x };
          return (
            <g key={`ticks-${side.key}`}>
              {Array.from({ length: count }, (_, tickIndex) => {
                const offset = (tickIndex - (count - 1) / 2) * 7;
                const c = { x: mid.x + along.x * offset, y: mid.y + along.y * offset };
                return (
                  <line
                    key={tickIndex}
                    x1={c.x - perp.x * 5}
                    y1={c.y - perp.y * 5}
                    x2={c.x + perp.x * 5}
                    y2={c.y + perp.y * 5}
                    stroke={GEO_CANVAS.edge}
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          );
        })}

      {/* Exterior angles */}
      {exteriorAt.map((key) => {
        const v = px[key];
        const [prev, next] = NEIGHBORS[key];
        const before = px[prev];
        const after = px[next];
        const extLen = Math.max(38, distance(v, before) * 0.45);
        const extPoint = pointAlong(before, v, distance(before, v) + extLen);
        const arc = arcInfo(v, extPoint, after, 24, 16);
        const exteriorValue = 180 - metrics.angles[key];
        return (
          <g key={`ext-${key}`}>
            <line
              x1={v.x}
              y1={v.y}
              x2={extPoint.x}
              y2={extPoint.y}
              stroke={GEO_CANVAS.exterior}
              strokeWidth={2}
              strokeDasharray="5 5"
              strokeLinecap="round"
              opacity={0.85}
            />
            <path d={arc.d} fill="none" stroke={GEO_CANVAS.exterior} strokeWidth={2.4} strokeLinecap="round" />
            <text
              x={arc.label.x}
              y={arc.label.y + 4}
              textAnchor="middle"
              fontSize={12}
              fontWeight={650}
              fill={GEO_CANVAS.exterior}
              stroke={GEO_CANVAS.halo}
              strokeWidth={4}
              strokeLinejoin="round"
              style={{ paintOrder: "stroke" }}
            >
              {formatAngle(exteriorValue)}
            </text>
          </g>
        );
      })}

      {/* Interior angle arcs and labels */}
      {showAngles &&
        nodeList.map((key, index) => {
          const v = px[key];
          const [n1, n2] = NEIGHBORS[key];
          const arc = arcInfo(v, px[n1], px[n2], 28, 15);
          const color = angleColors?.[key] ?? GEO_CANVAS.vertex[key];
          const text =
            angleText?.[index] !== undefined
              ? angleText[index]
              : formatAngle(displayAngles[key]);
          return (
            <g key={`angle-${key}`}>
              <path d={arc.d} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
              {text !== null && (
                <text
                  x={arc.label.x}
                  y={arc.label.y + 4}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={650}
                  fill={color}
                  stroke={GEO_CANVAS.halo}
                  strokeWidth={4}
                  strokeLinejoin="round"
                  style={{ paintOrder: "stroke" }}
                >
                  {text}
                </text>
              )}
            </g>
          );
        })}

      {/* Right-angle markers */}
      {rightAt.map((key) => {
        const v = px[key];
        const [n1, n2] = NEIGHBORS[key];
        const u = unitVector(v, px[n1]);
        const w = unitVector(v, px[n2]);
        const s = 12;
        const a = { x: v.x + u.x * s, y: v.y + u.y * s };
        const b = { x: a.x + w.x * s, y: a.y + w.y * s };
        const c = { x: v.x + w.x * s, y: v.y + w.y * s };
        return (
          <path
            key={`right-${key}`}
            d={`M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y}`}
            fill="none"
            stroke={GEO_CANVAS.vertex[key]}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}

      {/* Side labels */}
      {sides.map((side, index) => {
        const text = sideText?.[index] ?? sideNameText?.[index] ?? null;
        if (text === null) return null;
        const p1 = px[side.from];
        const p2 = px[side.to];
        const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
        const outward = clampUnit({ x: mid.x - center.x, y: mid.y - center.y }, { x: 0, y: 1 });
        const offset = 20;
        const isName = sideText?.[index] === undefined || sideText?.[index] === null;
        const color = GEO_CANVAS.vertex[side.opposite];
        return (
          <text
            key={`side-label-${side.key}`}
            x={mid.x + outward.x * offset}
            y={mid.y + outward.y * offset + 4}
            textAnchor="middle"
            fontSize={isName ? 14 : 12.5}
            fontWeight={isName ? 700 : 650}
            fontStyle={isName ? "italic" : "normal"}
            fill={isName ? color : GEO_CANVAS.text}
            stroke={GEO_CANVAS.halo}
            strokeWidth={4}
            strokeLinejoin="round"
            style={{ paintOrder: "stroke" }}
          >
            {text}
          </text>
        );
      })}

      {/* Vertices */}
      {nodeList.map((key, index) => {
        const p = px[key];
        const label = vertexLabels[index];
        const outward = clampUnit({ x: p.x - center.x, y: p.y - center.y }, { x: 0, y: -1 });
        return (
          <g key={`vertex-${key}`}>
            <circle cx={p.x} cy={p.y} r={5} fill={GEO_CANVAS.vertex[key]} stroke={GEO_CANVAS.halo} strokeWidth={1.6} />
            {label !== null && (
              <text
                x={p.x + outward.x * 20}
                y={p.y + outward.y * 20 + 5}
                textAnchor="middle"
                fontSize={15}
                fontWeight={700}
                fill={GEO_CANVAS.vertex[key]}
                stroke={GEO_CANVAS.halo}
                strokeWidth={4}
                strokeLinejoin="round"
                style={{ paintOrder: "stroke" }}
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
