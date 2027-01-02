import { distanceFromChord, formatNumber, tangentConstruction, type Point } from "@/lib/circles";
import type { GeometryFigure } from "@/lib/quiz";

const W = 440;
const H = 290;

const COLORS = {
  edge: "#dbe6ff",
  muted: "#8ea2c4",
  halo: "#0b1322",
  blue: "#5fa8ff",
  amber: "#ffb547",
  green: "#3ddc97",
  purple: "#c08bff",
};

function polar(center: Point, radius: number, angleDeg: number): Point {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: center.x + radius * Math.cos(rad), y: center.y - radius * Math.sin(rad) };
}

function arcPath(center: Point, radius: number, startDeg: number, endDeg: number): string {
  const span = ((endDeg - startDeg) % 360 + 360) % 360;
  if (span < 1e-6) return "";
  const start = polar(center, radius, startDeg);
  const end = polar(center, radius, endDeg);
  const large = span > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${large} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

/** A small angle arc at a vertex, between rays vertex→p1 and vertex→p2. */
function cornerArcPath(vertex: Point, p1: Point, p2: Point, radius: number): { d: string; mid: Point } {
  const a1 = Math.atan2(p1.y - vertex.y, p1.x - vertex.x);
  const a2 = Math.atan2(p2.y - vertex.y, p2.x - vertex.x);
  let delta = a2 - a1;
  while (delta <= -Math.PI) delta += 2 * Math.PI;
  while (delta > Math.PI) delta -= 2 * Math.PI;
  const sweep = delta > 0 ? 1 : 0;
  const start = { x: vertex.x + radius * Math.cos(a1), y: vertex.y + radius * Math.sin(a1) };
  const end = { x: vertex.x + radius * Math.cos(a2), y: vertex.y + radius * Math.sin(a2) };
  const d = `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  const midAngle = a1 + delta / 2;
  const mid = { x: vertex.x + (radius + 15) * Math.cos(midAngle), y: vertex.y + (radius + 15) * Math.sin(midAngle) };
  return { d, mid };
}

function Text({
  x,
  y,
  children,
  color = COLORS.edge,
  size = 14,
  anchor = "middle",
  weight = 650,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={color}
      stroke={COLORS.halo}
      strokeWidth={5}
      strokeLinejoin="round"
      style={{ paintOrder: "stroke" }}
    >
      {children}
    </text>
  );
}

function Dot({ p, color = COLORS.edge, r = 5 }: { p: Point; color?: string; r?: number }) {
  return <circle cx={p.x} cy={p.y} r={r} fill={color} stroke={COLORS.halo} strokeWidth={1.6} />;
}

function RightAngleMark({
  vertex,
  towardA,
  towardB,
  size = 11,
  color = COLORS.green,
}: {
  vertex: Point;
  towardA: Point;
  towardB: Point;
  size?: number;
  color?: string;
}) {
  const unit = (to: Point) => {
    const len = Math.hypot(to.x - vertex.x, to.y - vertex.y) || 1;
    return { x: (to.x - vertex.x) / len, y: (to.y - vertex.y) / len };
  };
  const u = unit(towardA);
  const v = unit(towardB);
  const p1 = { x: vertex.x + u.x * size, y: vertex.y + u.y * size };
  const p2 = { x: vertex.x + u.x * size + v.x * size, y: vertex.y + u.y * size + v.y * size };
  const p3 = { x: vertex.x + v.x * size, y: vertex.y + v.y * size };
  return (
    <path
      d={`M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} L ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`}
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  );
}

function InscribedFigure({
  arcDegrees,
  angleDegrees,
  unknown,
  ariaLabel,
}: Extract<GeometryFigure, { kind: "circle-inscribed" }>) {
  const center = { x: 220, y: 148 };
  const R = 94;
  const arc = arcDegrees ?? (angleDegrees != null ? angleDegrees * 2 : 116);
  const angle = angleDegrees ?? arc / 2;
  const safeArc = Math.min(200, Math.max(20, arc));
  const half = safeArc / 2;
  const A = polar(center, R, 270 - half);
  const B = polar(center, R, 270 + half);
  const C = polar(center, R, 90);
  const arcLabelPos = polar(center, R + 24, 270);
  const insideArc = arcPath(center, R, 270 - half, 270 + half);
  const arcCorner = cornerArcPath(C, A, B, 34);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="circle-quiz-svg"
      role="img"
      aria-label={
        ariaLabel ??
        `A circle with points A and B on the circle and point C on the circle. The arc AB not containing C is marked ${
          unknown === "arc" ? "x" : `${formatNumber(arc)} degrees`
        }, and the inscribed angle at C is marked ${unknown === "angle" ? "x" : `${formatNumber(angle)} degrees`}.`
      }
    >
      <circle cx={center.x} cy={center.y} r={R} fill="none" stroke={COLORS.muted} strokeWidth={2.4} />
      <line x1={center.x} y1={center.y} x2={A.x} y2={A.y} stroke={COLORS.muted} strokeWidth={1.6} strokeDasharray="5 5" />
      <line x1={center.x} y1={center.y} x2={B.x} y2={B.y} stroke={COLORS.muted} strokeWidth={1.6} strokeDasharray="5 5" />
      <path d={arcPath(center, 38, 270 - half, 270 + half)} fill="none" stroke={COLORS.purple} strokeWidth={2} opacity={0.75} />
      {insideArc && <path d={insideArc} fill="none" stroke={COLORS.amber} strokeWidth={6} strokeLinecap="round" />}
      <line x1={C.x} y1={C.y} x2={A.x} y2={A.y} stroke={COLORS.blue} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={COLORS.blue} strokeWidth={2.8} strokeLinecap="round" />
      <path d={arcCorner.d} fill="none" stroke={COLORS.blue} strokeWidth={3} strokeLinecap="round" />
      <circle cx={center.x} cy={center.y} r={3.5} fill={COLORS.muted} />
      <Text x={center.x + 10} y={center.y + 4} color={COLORS.muted} size={11} anchor="start">O</Text>
      <Dot p={A} color={COLORS.amber} />
      <Dot p={B} color={COLORS.amber} />
      <Dot p={C} color={COLORS.blue} />
      <Text x={A.x - 13} y={A.y + 5} color={COLORS.amber}>A</Text>
      <Text x={B.x + 13} y={B.y + 5} color={COLORS.amber}>B</Text>
      <Text x={C.x + 15} y={C.y + 4} color={COLORS.blue}>C</Text>
      <Text x={arcLabelPos.x} y={arcLabelPos.y + 6} color={COLORS.amber} size={15}>
        {unknown === "arc" ? "x" : `${formatNumber(arc)}°`}
      </Text>
      <Text x={arcCorner.mid.x} y={arcCorner.mid.y + 5} color={COLORS.blue} size={15}>
        {unknown === "angle" ? "x" : `${formatNumber(angle)}°`}
      </Text>
    </svg>
  );
}

function ChordFigure({
  radius,
  chord,
  ariaLabel,
}: Extract<GeometryFigure, { kind: "circle-chord" }>) {
  const center = { x: 196, y: 142 };
  const R = 96;
  const scale = R / radius;
  const d = distanceFromChord(radius, chord) ?? 0;
  const half = Math.min(radius, chord / 2);
  const A = { x: center.x - half * scale, y: center.y + d * scale };
  const B = { x: center.x + half * scale, y: center.y + d * scale };
  const M = { x: center.x, y: center.y + d * scale };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="circle-quiz-svg"
      role="img"
      aria-label={
        ariaLabel ??
        `A circle with centre O. Chord AB has length ${formatNumber(chord)}. The radius is ${formatNumber(
          radius,
        )}. A perpendicular from O meets the chord at its midpoint M, and OM is marked x.`
      }
    >
      <circle cx={center.x} cy={center.y} r={R} fill="none" stroke={COLORS.muted} strokeWidth={2.4} />
      <line x1={center.x} y1={center.y} x2={B.x} y2={B.y} stroke={COLORS.blue} strokeWidth={2.5} strokeLinecap="round" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={COLORS.amber} strokeWidth={3.2} strokeLinecap="round" />
      <line x1={center.x} y1={center.y} x2={M.x} y2={M.y} stroke={COLORS.green} strokeWidth={2.4} strokeDasharray="5 4" />
      <RightAngleMark vertex={M} towardA={A} towardB={center} />
      <Dot p={center} color={COLORS.blue} r={4.5} />
      <Dot p={A} color={COLORS.amber} />
      <Dot p={B} color={COLORS.amber} />
      <Dot p={M} color={COLORS.green} r={4} />
      <Text x={center.x - 14} y={center.y - 8} color={COLORS.blue}>O</Text>
      <Text x={A.x - 4} y={A.y + 22} color={COLORS.amber}>A</Text>
      <Text x={B.x + 4} y={B.y + 22} color={COLORS.amber}>B</Text>
      <Text x={M.x + 12} y={M.y - 8} color={COLORS.green} size={12} anchor="start">M</Text>
      <Text x={(center.x + B.x) / 2 + 12} y={(center.y + B.y) / 2 - 8} color={COLORS.blue}>{formatNumber(radius)}</Text>
      <Text x={(A.x + B.x) / 2} y={A.y + 24} color={COLORS.amber}>{formatNumber(chord)}</Text>
      <Text x={center.x + 15} y={(center.y + M.y) / 2 + 4} color={COLORS.green} size={15} anchor="start">x</Text>
    </svg>
  );
}

function TangentFigure({
  radius,
  externalDistance,
  ariaLabel,
}: Extract<GeometryFigure, { kind: "circle-tangent" }>) {
  const center = { x: 136, y: 148 };
  const R = 72;
  const scale = R / radius;
  const P = { x: center.x + externalDistance * scale, y: center.y };
  const mathCenter = { x: 0, y: 0 };
  const mathP = { x: externalDistance, y: 0 };
  const construction = tangentConstruction(mathCenter, radius, mathP);
  const tPoints = (construction?.tangentPoints ?? []).map((p) => ({
    x: center.x + p.x * scale,
    y: center.y - p.y * scale,
  }));
  const T1 = tPoints[0] ?? { x: center.x, y: center.y - R };
  const T2 = tPoints[1] ?? T1;
  const Tlabel = { x: center.x + 22, y: center.y - 20 };
  const mid = { x: (P.x + T1.x) / 2, y: (P.y + T1.y) / 2 };
  // A tangent from the external point can run off the figure; keep the point inside the canvas.
  const clampedP = { x: Math.min(P.x, W - 52), y: P.y };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="circle-quiz-svg"
      role="img"
      aria-label={
        ariaLabel ??
        `A circle with centre O and radius ${formatNumber(radius)}. External point P is ${formatNumber(
          externalDistance,
        )} units from O. Segments PA and PB are tangent at A and B. Tangent length PA is marked x.`
      }
    >
      <circle cx={center.x} cy={center.y} r={R} fill="none" stroke={COLORS.muted} strokeWidth={2.4} />
      <line x1={center.x} y1={center.y} x2={clampedP.x} y2={clampedP.y} stroke={COLORS.muted} strokeWidth={1.6} strokeDasharray="5 4" />
      <line x1={center.x} y1={center.y} x2={T1.x} y2={T1.y} stroke={COLORS.blue} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={center.x} y1={center.y} x2={T2.x} y2={T2.y} stroke={COLORS.blue} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={clampedP.x} y1={clampedP.y} x2={T1.x} y2={T1.y} stroke={COLORS.amber} strokeWidth={3} strokeLinecap="round" />
      <line x1={clampedP.x} y1={clampedP.y} x2={T2.x} y2={T2.y} stroke={COLORS.amber} strokeWidth={3} strokeLinecap="round" />
      <RightAngleMark vertex={T1} towardA={center} towardB={clampedP} color={COLORS.green} />
      <Dot p={center} color={COLORS.blue} r={4.5} />
      <Dot p={T1} color={COLORS.amber} />
      <Dot p={T2} color={COLORS.amber} />
      <Dot p={clampedP} color={COLORS.purple} r={5} />
      <Text x={center.x - 16} y={center.y - 8} color={COLORS.blue}>O</Text>
      <Text x={T1.x + 4} y={T1.y - 18} color={COLORS.amber}>A</Text>
      <Text x={T2.x + 4} y={T2.y + 22} color={COLORS.amber}>B</Text>
      <Text x={Math.min(clampedP.x + 18, W - 12)} y={clampedP.y + 5} color={COLORS.purple} anchor="end">P</Text>
      <Text x={(center.x + T1.x) / 2 - 14} y={(center.y + T1.y) / 2} color={COLORS.blue}>{formatNumber(radius)}</Text>
      <Text x={(center.x + clampedP.x) / 2} y={center.y - 9} color={COLORS.muted} size={13}>
        {formatNumber(externalDistance)}
      </Text>
      <Text x={(mid.x + clampedP.x) / 2 + 8} y={(mid.y + clampedP.y) / 2 + 14} color={COLORS.amber} size={15}>
        x
      </Text>
      <circle cx={Tlabel.x} cy={Tlabel.y} r={0} fill="none" />
    </svg>
  );
}

function EquationFigure({
  center,
  radius,
  ariaLabel,
}: Extract<GeometryFigure, { kind: "circle-equation" }>) {
  const [h, k] = center;
  const pad = 1.4;
  const xMin = Math.floor(h - radius - pad);
  const xMax = Math.ceil(h + radius + pad);
  const yMin = Math.floor(k - radius - pad);
  const yMax = Math.ceil(k + radius + pad);
  const left = 26;
  const right = W - 26;
  const top = 16;
  const bottom = H - 28;
  const scale = Math.min((right - left) / (xMax - xMin), (bottom - top) / (yMax - yMin));
  const plotW = (xMax - xMin) * scale;
  const plotH = (yMax - yMin) * scale;
  const offsetX = left + (right - left - plotW) / 2;
  const offsetY = top + (bottom - top - plotH) / 2;
  const toSvg = (x: number, y: number): Point => ({
    x: offsetX + (x - xMin) * scale,
    y: offsetY + (yMax - y) * scale,
  });
  const centerSvg = toSvg(h, k);
  const origin = toSvg(0, 0);
  const gridXs: number[] = [];
  const gridYs: number[] = [];
  for (let x = xMin; x <= xMax; x += 1) gridXs.push(x);
  for (let y = yMin; y <= yMax; y += 1) gridYs.push(y);
  const radiusPoint = toSvg(h + radius, k);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="circle-quiz-svg"
      role="img"
      aria-label={
        ariaLabel ??
        `A coordinate plane showing a circle with centre (${formatNumber(h)}, ${formatNumber(
          k,
        )}) and radius ${formatNumber(radius)}.`
      }
    >
      <defs>
        <clipPath id="circle-quiz-grid-clip">
          <rect x={left} y={top} width={right - left} height={bottom - top} rx={10} />
        </clipPath>
      </defs>
      <rect x={left} y={top} width={right - left} height={bottom - top} rx={10} fill="rgba(255,255,255,0.025)" />
      <g clipPath="url(#circle-quiz-grid-clip)">
        {gridXs.map((x) => {
          const p0 = toSvg(x, yMin);
          const p1 = toSvg(x, yMax);
          return (
            <line
              key={`x-${x}`}
              x1={p0.x}
              y1={p0.y}
              x2={p1.x}
              y2={p1.y}
              stroke={x === 0 ? "rgba(255,255,255,0.32)" : "rgba(255,255,255,0.1)"}
              strokeWidth={x === 0 ? 1.6 : 1}
            />
          );
        })}
        {gridYs.map((y) => {
          const p0 = toSvg(xMin, y);
          const p1 = toSvg(xMax, y);
          return (
            <line
              key={`y-${y}`}
              x1={p0.x}
              y1={p0.y}
              x2={p1.x}
              y2={p1.y}
              stroke={y === 0 ? "rgba(255,255,255,0.32)" : "rgba(255,255,255,0.1)"}
              strokeWidth={y === 0 ? 1.6 : 1}
            />
          );
        })}
        <circle
          cx={centerSvg.x}
          cy={centerSvg.y}
          r={radius * scale}
          fill="rgba(95,168,255,0.09)"
          stroke={COLORS.amber}
          strokeWidth={2.8}
        />
        <line
          x1={centerSvg.x}
          y1={centerSvg.y}
          x2={radiusPoint.x}
          y2={radiusPoint.y}
          stroke={COLORS.blue}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </g>
      <Dot p={centerSvg} color={COLORS.amber} />
      <Text x={centerSvg.x - 8} y={centerSvg.y + 20} color={COLORS.amber} size={13} anchor="end">
        ({formatNumber(h)}, {formatNumber(k)})
      </Text>
      <Text x={(centerSvg.x + radiusPoint.x) / 2} y={centerSvg.y - 8} color={COLORS.blue} size={13}>
        r = {formatNumber(radius)}
      </Text>
      {origin.x > left + 8 && origin.x < right - 8 && (
        <>
          <Text x={right - 10} y={Math.min(bottom - 8, Math.max(top + 14, origin.y - 8))} color={COLORS.muted} size={12} anchor="end">
            x
          </Text>
          <Text x={Math.min(right - 12, Math.max(left + 12, origin.x + 10))} y={top + 16} color={COLORS.muted} size={12} anchor="start">
            y
          </Text>
        </>
      )}
    </svg>
  );
}

/** Renders the diagram attached to a circle quiz question. */
export function CircleFigureView({ figure }: { figure: GeometryFigure }) {
  if (figure.kind === "circle-inscribed") return <InscribedFigure {...figure} />;
  if (figure.kind === "circle-chord") return <ChordFigure {...figure} />;
  if (figure.kind === "circle-tangent") return <TangentFigure {...figure} />;
  if (figure.kind === "circle-equation") return <EquationFigure {...figure} />;
  return null;
}

/** Figure kinds that belong to the circles lesson. */
export type CircleGeometryFigure = Extract<
  GeometryFigure,
  { kind: "circle-inscribed" | "circle-chord" | "circle-tangent" | "circle-equation" }
>;

/** True for figure kinds that belong to the circles lesson. */
export function isCircleFigure(figure: GeometryFigure): figure is CircleGeometryFigure {
  return (
    figure.kind === "circle-inscribed" ||
    figure.kind === "circle-chord" ||
    figure.kind === "circle-tangent" ||
    figure.kind === "circle-equation"
  );
}
