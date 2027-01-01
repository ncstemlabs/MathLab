import { arcInfo, type Pt } from "@/lib/geometry";
import { formatNumber } from "@/lib/geometry";
import { formatValue, type AcuteAngleName, type SideKey } from "@/lib/trig";

/** Fixed bright palette for dark SVG canvases. */
export const TRIG_CANVAS = {
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  text: "#eef3ff",
  halo: "#0b1322",
  opposite: "#ffb547",
  adjacent: "#5fa8ff",
  hypotenuse: "#3ddc97",
  theta: "#ff8fab",
  right: "#3ddc97",
} as const;

export type TrigHighlight = {
  opposite?: boolean;
  adjacent?: boolean;
  hypotenuse?: boolean;
};

export interface RightTriangleDiagramProps {
  /** Vertical leg BC, opposite angle A. Must be positive. */
  a: number;
  /** Horizontal leg CA, adjacent to angle A. Must be positive. */
  b: number;
  reference?: AcuteAngleName;
  /** Label overrides for the sides; undefined shows the computed length, null hides the label. */
  sideText?: Partial<Record<SideKey, string | null>>;
  /** Label overrides for acute angles A and B; undefined shows the computed degree value, null hides it. */
  angleText?: Partial<Record<AcuteAngleName, string | null>>;
  highlight?: TrigHighlight;
  width?: number;
  height?: number;
  className?: string;
  ariaLabel: string;
  dimUnhighlighted?: boolean;
  vertexLabels?: Partial<Record<"A" | "B" | "C", string | null>>;
  showRightLabel?: boolean;
  /**
   * View-box units per math unit. When set, the triangle is drawn at this exact
   * scale instead of being fitted to the canvas. Pair figures pass the same
   * value to both triangles (computed from the larger one) so that relative
   * sizes are drawn to scale.
   */
  fixedScale?: number;
  /** Where to place the triangle when a fixed scale is used. Defaults to centered. */
  anchor?: "center" | "bottom-left";
}

/** Largest uniform scale that fits a right triangle with legs a and b in the canvas. */
export function fitTriangleScale(a: number, b: number, width: number, height: number): number {
  const availW = width - 66 * 2;
  const availH = height - 56 * 2;
  return Math.min(availW / Math.max(b, 1e-6), availH / Math.max(a, 1e-6));
}

function clampUnit(v: Pt, fallback: Pt): Pt {
  const len = Math.hypot(v.x, v.y);
  if (len < 1e-6) return fallback;
  return { x: v.x / len, y: v.y / len };
}

const Halo = {
  stroke: TRIG_CANVAS.halo,
  strokeWidth: 5,
  strokeLinejoin: "round" as const,
  style: { paintOrder: "stroke" as const },
};

/**
 * A responsive SVG right triangle with the right angle at C (bottom right).
 * A is bottom-left, B is top-right. It can highlight opposite / adjacent /
 * hypotenuse sides relative to the chosen reference angle, and is shared by
 * the lesson sections and the quiz.
 */
export function RightTriangleDiagram({
  a,
  b,
  reference = "A",
  sideText,
  angleText,
  highlight,
  width = 460,
  height = 290,
  className,
  ariaLabel,
  dimUnhighlighted = false,
  vertexLabels,
  showRightLabel = false,
  fixedScale,
  anchor = "center",
}: RightTriangleDiagramProps) {
  const safeA = Number.isFinite(a) && a > 0 ? a : 3;
  const safeB = Number.isFinite(b) && b > 0 ? b : 4;
  const c = Math.hypot(safeA, safeB);
  const angleA = (Math.atan2(safeA, safeB) * 180) / Math.PI;
  const angleB = 90 - angleA;

  const padX = 66;
  const padY = 56;
  const scale = fixedScale && fixedScale > 0 ? fixedScale : fitTriangleScale(safeA, safeB, width, height);
  const usedW = safeB * scale;
  const usedH = safeA * scale;
  const originX = anchor === "bottom-left" ? padX : (width - usedW) / 2;
  const baseY = anchor === "bottom-left" ? height - padY : (height + usedH) / 2;
  // A = bottom-left, C = bottom-right (right angle), B = top-right.
  const Avertex: Pt = { x: originX, y: baseY };
  const Cvertex: Pt = { x: originX + usedW, y: baseY };
  const Bvertex: Pt = { x: originX + usedW, y: baseY - usedH };

  const centroid: Pt = {
    x: (Avertex.x + Bvertex.x + Cvertex.x) / 3,
    y: (Avertex.y + Bvertex.y + Cvertex.y) / 3,
  };

  const oppKey: SideKey = reference === "A" ? "a" : "b";
  const adjKey: SideKey = reference === "A" ? "b" : "a";
  const anyHighlight = Boolean(highlight?.opposite || highlight?.adjacent || highlight?.hypotenuse);

  const sides: {
    key: SideKey;
    from: Pt;
    to: Pt;
    semantic: "opposite" | "adjacent" | "hypotenuse";
    value: number;
  }[] = [
    { key: "a", from: Bvertex, to: Cvertex, semantic: oppKey === "a" ? "opposite" : "adjacent", value: safeA },
    { key: "b", from: Avertex, to: Cvertex, semantic: oppKey === "b" ? "opposite" : "adjacent", value: safeB },
    { key: "c", from: Avertex, to: Bvertex, semantic: "hypotenuse", value: c },
  ];

  const toneFor = (semantic: "opposite" | "adjacent" | "hypotenuse") =>
    semantic === "opposite"
      ? TRIG_CANVAS.opposite
      : semantic === "adjacent"
        ? TRIG_CANVAS.adjacent
        : TRIG_CANVAS.hypotenuse;

  // Keep the angle arc inside small triangles (for example the smaller member of a pair).
  const arcRadius = Math.min(34, Math.max(10, Math.min(usedW * 0.45, usedH * 0.75)));
  const arcGap = Math.min(22, Math.max(9, arcRadius * 0.65));
  const arcA = arcInfo(Avertex, Cvertex, Bvertex, arcRadius, arcGap);
  const arcB = arcInfo(Bvertex, Cvertex, Avertex, arcRadius, arcGap);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`trig-fig${className ? ` ${className}` : ""}`}
      role="img"
      aria-label={ariaLabel}
    >
      {/* Sides */}
      {sides.map((side) => {
        const active = highlight?.[side.semantic] === true;
        const color = active ? toneFor(side.semantic) : TRIG_CANVAS.edge;
        const faded = anyHighlight && !active && dimUnhighlighted;
        return (
          <line
            key={`side-${side.key}`}
            x1={side.from.x}
            y1={side.from.y}
            x2={side.to.x}
            y2={side.to.y}
            stroke={color}
            strokeWidth={active ? 5.5 : 2.8}
            strokeLinecap="round"
            opacity={faded ? 0.4 : 1}
          />
        );
      })}

      {/* Right-angle marker at C */}
      <path
        d={`M ${Cvertex.x - 19} ${Cvertex.y} L ${Cvertex.x - 19} ${Cvertex.y - 19} L ${Cvertex.x} ${Cvertex.y - 19}`}
        fill="none"
        stroke={TRIG_CANVAS.right}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={anyHighlight && dimUnhighlighted ? 0.55 : 1}
      />
      {showRightLabel && (
        <text x={Cvertex.x - 28} y={Cvertex.y - 26} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TRIG_CANVAS.right} {...Halo}>
          90°
        </text>
      )}

      {/* Interior angle arcs */}
      <path
        d={arcA.d}
        fill="none"
        stroke={reference === "A" ? TRIG_CANVAS.theta : TRIG_CANVAS.muted}
        strokeWidth={reference === "A" ? 3.2 : 2}
        strokeLinecap="round"
        opacity={reference === "A" ? 1 : anyHighlight && dimUnhighlighted ? 0.5 : 0.8}
      />
      <path
        d={arcB.d}
        fill="none"
        stroke={reference === "B" ? TRIG_CANVAS.theta : TRIG_CANVAS.muted}
        strokeWidth={reference === "B" ? 3.2 : 2}
        strokeLinecap="round"
        opacity={reference === "B" ? 1 : anyHighlight && dimUnhighlighted ? 0.5 : 0.8}
      />

      {/* Angle labels */}
      {(["A", "B"] as const).map((key) => {
        const arc = key === "A" ? arcA : arcB;
        const override = angleText?.[key];
        const text = override === null ? null : override !== undefined ? override : `${formatNumber(key === "A" ? angleA : angleB, 1)}°`;
        if (text === null) return null;
        const isRef = reference === key;
        return (
          <text
            key={`angle-${key}`}
            x={arc.label.x}
            y={arc.label.y + 4.5}
            textAnchor="middle"
            fontSize={isRef ? 15 : 13}
            fontWeight={isRef ? 750 : 650}
            fill={isRef ? TRIG_CANVAS.theta : TRIG_CANVAS.text}
            opacity={!isRef && anyHighlight && dimUnhighlighted ? 0.5 : 1}
            {...Halo}
          >
            {text}
          </text>
        );
      })}

      {/* Side labels */}
      {sides.map((side) => {
        const override = sideText?.[side.key];
        const text = override === null ? null : override !== undefined ? override : formatValue(side.value, 2);
        if (text === null) return null;
        const mid = { x: (side.from.x + side.to.x) / 2, y: (side.from.y + side.to.y) / 2 };
        let lx: number;
        let ly: number;
        let anchor: "start" | "middle" | "end";
        if (side.key === "a") {
          // Vertical leg: label sits to its right, clear of the hypotenuse even in narrow triangles.
          lx = mid.x + 17;
          ly = mid.y + 5;
          anchor = "start";
        } else if (side.key === "b") {
          // Horizontal leg: label sits below the base.
          lx = mid.x;
          ly = mid.y + 26;
          anchor = "middle";
        } else if (usedW < 60) {
          // Narrow triangle: keep the hypotenuse label clear of the vertical leg.
          lx = Math.min(Avertex.x, Bvertex.x) - 8;
          ly = mid.y + 5;
          anchor = "end";
        } else {
          // Hypotenuse: label sits outside the triangle, away from the centroid.
          const outward = clampUnit({ x: mid.x - centroid.x, y: mid.y - centroid.y }, { x: 0, y: -1 });
          lx = mid.x + outward.x * 24;
          ly = mid.y + outward.y * 24 + 5;
          anchor = "middle";
        }
        const active = highlight?.[side.semantic] === true;
        const faded = anyHighlight && !active && dimUnhighlighted;
        return (
          <text
            key={`side-label-${side.key}`}
            x={lx}
            y={ly}
            textAnchor={anchor}
            fontSize={15}
            fontWeight={active ? 800 : 700}
            fill={active ? toneFor(side.semantic) : TRIG_CANVAS.text}
            opacity={faded ? 0.45 : 1}
            {...Halo}
          >
            {text}
          </text>
        );
      })}

      {/* Vertex dots and labels */}
      {(
        [
          { key: "A" as const, p: Avertex, color: TRIG_CANVAS.adjacent },
          { key: "B" as const, p: Bvertex, color: TRIG_CANVAS.opposite },
          { key: "C" as const, p: Cvertex, color: TRIG_CANVAS.hypotenuse },
        ] as const
      ).map(({ key, p, color }) => {
        const label = vertexLabels?.[key];
        const outward = clampUnit({ x: p.x - centroid.x, y: p.y - centroid.y }, { x: 0, y: 1 });
        return (
          <g key={`vertex-${key}`}>
            <circle cx={p.x} cy={p.y} r={5.5} fill={color} stroke={TRIG_CANVAS.halo} strokeWidth={1.8} />
            {label !== null && (
              <text
                x={p.x + outward.x * 24}
                y={p.y + outward.y * 24 + 5}
                textAnchor="middle"
                fontSize={15}
                fontWeight={750}
                fill={color}
                {...Halo}
              >
                {label ?? key}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
