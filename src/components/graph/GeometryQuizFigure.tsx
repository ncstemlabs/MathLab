import { TriangleFigure, GEO_CANVAS } from "@/components/graph/TriangleFigure";
import {
  arcInfo,
  degToRad,
  fitPointsToSvg,
  polarSvg,
  triangleFromAngles,
  unitVector,
  type Pt,
} from "@/lib/geometry";
import type { GeometryFigure } from "@/lib/quiz";
import { TrigFigureView } from "@/components/graph/TrigQuizFigure";
import { UnitCircleFigure } from "@/components/graph/UnitCircleFigure";
import { CircleFigureView, isCircleFigure } from "@/components/graph/CircleQuizFigure";

const W = 440;
const H = 280;
const BLUE = GEO_CANVAS.vertex.A;
const AMBER = GEO_CANVAS.vertex.B;
const GREEN = GEO_CANVAS.vertex.C;

const halo = {
  stroke: GEO_CANVAS.halo,
  strokeWidth: 4,
  strokeLinejoin: "round" as const,
  style: { paintOrder: "stroke" as const },
};

function Label({
  x,
  y,
  text,
  color,
  size = 13.5,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  size?: number;
}) {
  return (
    <text x={x} y={y + 4} textAnchor="middle" fontSize={size} fontWeight={680} fill={color} {...halo}>
      {text}
    </text>
  );
}

function VertexLabel({ p, text, color }: { p: Pt; text: string; color: string }) {
  return (
    <text
      x={p.x}
      y={p.y + 5}
      textAnchor="middle"
      fontSize={13.5}
      fontWeight={700}
      fill={color}
      stroke={GEO_CANVAS.halo}
      strokeWidth={5}
      strokeLinejoin="round"
      style={{ paintOrder: "stroke" }}
    >
      {text}
    </text>
  );
}

function VerticalAnglesFigure({
  angle,
  unknown,
  ariaLabel,
}: Extract<GeometryFigure, { kind: "vertical-angles" }>) {
  const cx = 220;
  const cy = 150;
  const center = { x: cx, y: cy };
  const lineHalf = 175;
  const slopeLen = 128;
  const rad = degToRad(angle);
  const upper = { x: cx + slopeLen * Math.cos(rad), y: cy - slopeLen * Math.sin(rad) };
  const lower = { x: cx - slopeLen * Math.cos(rad), y: cy + slopeLen * Math.sin(rad) };

  const r = 42;
  const givenArc = arcInfo(center, polarSvg(center, r, 0), polarSvg(center, r, angle), r, 17);

  let unknownArc;
  let unknownLabel: string;
  if (unknown === "vertical") {
    unknownArc = arcInfo(
      center,
      polarSvg(center, r, 180),
      polarSvg(center, r, angle + 180),
      r,
      17,
    );
    unknownLabel = "x";
  } else {
    unknownArc = arcInfo(
      center,
      polarSvg(center, r, 0),
      polarSvg(center, r, angle + 180),
      r,
      17,
    );
    unknownLabel = "x";
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="geo-quiz-svg"
      role="img"
      aria-label={
        ariaLabel ??
        `Two straight lines cross. One angle is ${angle} degrees. An unknown angle is marked x.`
      }
    >
      <line
        x1={cx - lineHalf}
        y1={cy}
        x2={cx + lineHalf}
        y2={cy}
        stroke={GEO_CANVAS.edge}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <line
        x1={lower.x}
        y1={lower.y}
        x2={upper.x}
        y2={upper.y}
        stroke={GEO_CANVAS.edge}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <path d={givenArc.d} fill="none" stroke={BLUE} strokeWidth={2.6} strokeLinecap="round" />
      <path d={unknownArc.d} fill="none" stroke={AMBER} strokeWidth={2.6} strokeLinecap="round" />
      <Label x={givenArc.label.x} y={givenArc.label.y} text={`${angle}°`} color={BLUE} />
      <Label x={unknownArc.label.x} y={unknownArc.label.y} text={unknownLabel} color={AMBER} size={15} />
      <circle cx={cx} cy={cy} r={3.6} fill={GEO_CANVAS.edge} stroke={GEO_CANVAS.halo} strokeWidth={1.5} />
    </svg>
  );
}

function ParallelAnglesFigure({
  angle,
  relation,
  ariaLabel,
}: Extract<GeometryFigure, { kind: "parallel-angles" }>) {
  const phi = 180 - angle;
  const phiRad = degToRad(phi);
  const topY = 88;
  const bottomY = 192;
  const halfGap = (bottomY - topY) / 2;
  const centerX = 220;
  const shift = halfGap / Math.tan(phiRad);
  const top: Pt = { x: centerX + shift, y: topY };
  const bottom: Pt = { x: centerX - shift, y: bottomY };
  const ext = 46;
  const topExt: Pt = { x: top.x + (shift / halfGap) * ext, y: topY - ext };
  const bottomExt: Pt = { x: bottom.x - (shift / halfGap) * ext, y: bottomY + ext };

  const r = 27;
  // Angle 4: at the top intersection, below the parallel line on the right side.
  const givenArc = arcInfo(top, { x: top.x + r, y: top.y }, bottom, r, 16);

  let unknownArc;
  if (relation === "same-side-interior") {
    // Angle 6: at the bottom intersection, above the parallel line on the right side.
    unknownArc = arcInfo(bottom, { x: bottom.x + r, y: bottom.y }, top, r, 16);
  } else if (relation === "alternate-interior") {
    // Angle 5: at the bottom intersection, above the parallel line on the left side.
    unknownArc = arcInfo(bottom, { x: bottom.x - r, y: bottom.y }, top, r, 16);
  } else {
    // Angle 8: at the bottom intersection, below the parallel line on the right side.
    const below = { x: bottom.x - (shift / halfGap), y: bottomY + 1 };
    unknownArc = arcInfo(bottom, { x: bottom.x + r, y: bottom.y }, below, r, 16);
  }

  const arrow = (x: number, y: number) => (
    <path
      d={`M ${x - 5} ${y - 6} L ${x + 1} ${y} L ${x - 5} ${y + 6}`}
      fill="none"
      stroke={GEO_CANVAS.muted}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="geo-quiz-svg"
      role="img"
      aria-label={
        ariaLabel ??
        `Two parallel lines are cut by a transversal. One angle is ${angle} degrees. An unknown angle is marked x.`
      }
    >
      <line x1={50} y1={topY} x2={390} y2={topY} stroke={GEO_CANVAS.edge} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={50} y1={bottomY} x2={390} y2={bottomY} stroke={GEO_CANVAS.edge} strokeWidth={2.4} strokeLinecap="round" />
      {arrow(68, topY)}
      {arrow(68, bottomY)}
      {arrow(382, topY)}
      {arrow(382, bottomY)}
      <line
        x1={topExt.x}
        y1={topExt.y}
        x2={bottomExt.x}
        y2={bottomExt.y}
        stroke={GEO_CANVAS.edge}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <path d={givenArc.d} fill="none" stroke={BLUE} strokeWidth={2.6} strokeLinecap="round" />
      <path d={unknownArc.d} fill="none" stroke={AMBER} strokeWidth={2.6} strokeLinecap="round" />
      <Label x={givenArc.label.x} y={givenArc.label.y} text={`${angle}°`} color={BLUE} />
      <Label x={unknownArc.label.x} y={unknownArc.label.y} text="x" color={AMBER} size={15} />
      <circle cx={top.x} cy={top.y} r={3.6} fill={GEO_CANVAS.edge} stroke={GEO_CANVAS.halo} strokeWidth={1.5} />
      <circle cx={bottom.x} cy={bottom.y} r={3.6} fill={GEO_CANVAS.edge} stroke={GEO_CANVAS.halo} strokeWidth={1.5} />
    </svg>
  );
}

function TriangleAnglesFigure({
  angles,
  ariaLabel,
}: Extract<GeometryFigure, { kind: "triangle-angles" }>) {
  let knownSum = 0;
  let knownCount = 0;
  for (const value of angles) {
    if (value !== null) {
      knownSum += value;
      knownCount += 1;
    }
  }
  const missing = knownCount === 2 ? 180 - knownSum : 60;
  const full: [number, number, number] = [
    angles[0] ?? missing,
    angles[1] ?? missing,
    angles[2] ?? missing,
  ];
  const tri = triangleFromAngles(full[0], full[1]);
  if (!tri) return null;
  const text: [string, string, string] = [
    angles[0] !== null ? `${angles[0]}°` : "x",
    angles[1] !== null ? `${angles[1]}°` : "x",
    angles[2] !== null ? `${angles[2]}°` : "x",
  ];
  return (
    <TriangleFigure
      points={tri}
      width={W}
      height={H}
      pad={64}
      className="geo-quiz-svg"
      showAngles
      angleText={text}
      ariaLabel={
        ariaLabel ??
        "A triangle with two known interior angles and one unknown angle marked x."
      }
    />
  );
}

function ExteriorAngleFigure({
  a,
  b,
  exterior,
  ariaLabel,
}: Extract<GeometryFigure, { kind: "exterior-angle" }>) {
  const ext = exterior ?? 180 - (180 - a - (b ?? 60));
  const interiorC = 180 - ext;
  const angleB = b ?? 180 - a - interiorC;
  const angleA = a;
  const triangle = triangleFromAngles(angleA, angleB);
  if (!triangle) return null;

  const bcLen = Math.hypot(triangle.C.x - triangle.B.x, triangle.C.y - triangle.B.y);
  const dir = unitVector(triangle.B, triangle.C);
  const D = {
    x: triangle.C.x + dir.x * bcLen * 0.3,
    y: triangle.C.y + dir.y * bcLen * 0.3,
  };

  const fitted = fitPointsToSvg([triangle.A, triangle.B, triangle.C, D], W, H, 62);
  const [A, B, C, Dp] = fitted;

  const arcA = arcInfo(A, B, C, 28, 15);
  const arcB = arcInfo(B, C, A, 28, 15);
  const arcC = arcInfo(C, A, B, 26, 0);
  const arcExt = arcInfo(C, Dp, A, 32, 18);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="geo-quiz-svg"
      role="img"
      aria-label={
        ariaLabel ??
        `A triangle with one side extended past a vertex to form an exterior angle. One interior angle is ${a} degrees and the exterior angle is marked.`
      }
    >
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={GEO_CANVAS.edge} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={GEO_CANVAS.edge} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={C.x} y1={C.y} x2={A.x} y2={A.y} stroke={GEO_CANVAS.edge} strokeWidth={2.6} strokeLinecap="round" />
      <line
        x1={C.x}
        y1={C.y}
        x2={Dp.x}
        y2={Dp.y}
        stroke={GEO_CANVAS.exterior}
        strokeWidth={2.2}
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <path d={arcA.d} fill="none" stroke={BLUE} strokeWidth={2.6} strokeLinecap="round" />
      <path d={arcB.d} fill="none" stroke={AMBER} strokeWidth={2.6} strokeLinecap="round" />
      <path d={arcC.d} fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" />
      <path d={arcExt.d} fill="none" stroke={GEO_CANVAS.exterior} strokeWidth={2.8} strokeLinecap="round" />
      <Label x={arcA.label.x} y={arcA.label.y} text={`${angleA}°`} color={BLUE} />
      <Label x={arcB.label.x} y={arcB.label.y} text={b === null ? "x" : `${angleB}°`} color={AMBER} size={b === null ? 15 : 13.5} />
      <Label x={arcExt.label.x} y={arcExt.label.y} text={exterior === null ? "x" : `${ext}°`} color={GEO_CANVAS.exterior} />
      {[A, B, C].map((p, index) => (
        <circle
          key={index}
          cx={p.x}
          cy={p.y}
          r={5}
          fill={[BLUE, AMBER, GREEN][index]}
          stroke={GEO_CANVAS.halo}
          strokeWidth={1.6}
        />
      ))}
      <VertexLabel
        p={{ x: A.x - 16, y: A.y - 12 }}
        text="A"
        color={BLUE}
      />
      <VertexLabel
        p={{ x: B.x - 16, y: B.y + 14 }}
        text="B"
        color={AMBER}
      />
      <VertexLabel
        p={{ x: C.x + 6, y: C.y + 20 }}
        text="C"
        color={GREEN}
      />
    </svg>
  );
}

/** Renders the diagram attached to a geometry quiz question. */
export function GeometryFigureView({ figure }: { figure: GeometryFigure }) {
  if (figure.kind === "vertical-angles") return <VerticalAnglesFigure {...figure} />;
  if (figure.kind === "parallel-angles") return <ParallelAnglesFigure {...figure} />;
  if (figure.kind === "triangle-angles") return <TriangleAnglesFigure {...figure} />;
  if (figure.kind === "trig-right" || figure.kind === "trig-similar") {
    return <TrigFigureView figure={figure} />;
  }
  if (figure.kind === "unit-circle") {
    return (
      <UnitCircleFigure
        angleDeg={figure.angle}
        showTriangle={figure.showTriangle}
        arcLabel={figure.arcLabel === undefined ? "" : figure.arcLabel}
        showQuadrants={figure.showQuadrants}
        ariaLabel={figure.ariaLabel ?? `A unit circle with point P at ${figure.angle} degrees.`}
        className="uc-quiz-svg"
      />
    );
  }
  if (isCircleFigure(figure)) {
    return <CircleFigureView figure={figure} />;
  }
  return <ExteriorAngleFigure {...figure} />;
}
