"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import { Math as Tex } from "@/components/ui/Math";
import {
  UC_CANVAS,
  unitCircleArcPath,
  unitCircleSvgPoint,
  referenceWedgeAngles,
} from "@/components/graph/UnitCircleFigure";
import {
  EXPLORE_CHALLENGES,
  LAB_MAX_DEG,
  LAB_MIN_DEG,
  SPECIAL_ANGLES,
  cleanZero,
  formatDegLabel,
  formatUnitNumber,
  nearestCoterminalDeg,
  normalizeDeg,
  parseAngleInput,
  quadrantDetail,
  radiansTexFromDegrees,
  referenceRule,
  toRadians,
  trigSnapshot,
  turnsAndRemainder,
  type AngleUnit,
  type QuadrantId,
  type QuadrantKey,
  type Sign,
  type TrigSnapshot,
} from "@/lib/unitCircle";
import { SignChip, sliderStyle } from "./ui";

const W = 560;
const H = 560;
const CX = 280;
const CY = 280;
const R = 196;

const DEG_PRESETS = [0, 30, 45, 60, 90, 180, 270, 360];
const RAD_PRESETS: { deg: number; label: string; input: string }[] = [
  { deg: 0, label: "0", input: "0" },
  { deg: 30, label: "π/6", input: "pi/6" },
  { deg: 45, label: "π/4", input: "pi/4" },
  { deg: 60, label: "π/3", input: "pi/3" },
  { deg: 90, label: "π/2", input: "pi/2" },
  { deg: 180, label: "π", input: "pi" },
  { deg: 270, label: "3π/2", input: "3pi/2" },
  { deg: 360, label: "2π", input: "2pi" },
];
const SPECIAL_DOTS = SPECIAL_ANGLES.filter((item) => item.deg < 360);

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function radianInputForDeg(deg: number): string {
  if (!Number.isFinite(deg)) return "0";
  const rounded = Math.round(deg);
  if (Math.abs(deg - rounded) > 1e-9 || Math.abs(rounded) > 100000) {
    return formatUnitNumber(toRadians(deg), 4);
  }
  if (rounded === 0) return "0";
  const sign = rounded < 0 ? "-" : "";
  const n = Math.abs(rounded);
  const g = gcd(n, 180);
  const num = n / g;
  const den = 180 / g;
  if (den === 1) return num === 1 ? `${sign}pi` : `${sign}${num}pi`;
  return `${sign}${num === 1 ? "" : num}pi/${den}`;
}

function inputForAngle(deg: number, unit: AngleUnit): string {
  return unit === "deg" ? formatUnitNumber(deg, 2) : radianInputForDeg(deg);
}

function snapParsed(deg: number): number {
  const rounded = Math.round(deg);
  if (Math.abs(deg - rounded) < 1e-9) return rounded === 0 ? 0 : rounded;
  return cleanZero(deg, 1e-9);
}

function signWord(sign: Sign): string {
  if (sign === "+") return "positive";
  if (sign === "−") return "negative";
  if (sign === "0") return "zero";
  return "undefined";
}

function turnNote(angleDeg: number): string | null {
  const { turns, remainder } = turnsAndRemainder(angleDeg);
  if (turns === 0) return null;
  const rem = Math.abs(remainder);
  const base = `${Math.abs(turns)} full ${Math.abs(turns) === 1 ? "turn" : "turns"} ${turns > 0 ? "counterclockwise" : "clockwise"}`;
  if (rem < 0.05) return base;
  return `${base} + ${formatUnitNumber(rem, 1)}° ${remainder > 0 ? "counterclockwise" : "clockwise"}`;
}

interface LabBoardProps {
  angleDeg: number;
  snapshot: TrigSnapshot;
  dragging: boolean;
  svgRef: RefObject<SVGSVGElement | null>;
  onHandlePointerDown: (event: ReactPointerEvent<SVGGElement>) => void;
  onHandleKeyDown: (event: ReactKeyboardEvent<SVGGElement>) => void;
  onPointerMove: (event: ReactPointerEvent<SVGSVGElement>) => void;
  onPointerUp: (event: ReactPointerEvent<SVGSVGElement>) => void;
}

function LabBoard({
  angleDeg,
  snapshot,
  dragging,
  svgRef,
  onHandlePointerDown,
  onHandleKeyDown,
  onPointerMove,
  onPointerUp,
}: LabBoardProps) {
  const safe = Number.isFinite(angleDeg) ? angleDeg : 0;
  const norm = normalizeDeg(safe);
  const { turns, remainder } = turnsAndRemainder(safe);
  const x = Math.abs(snapshot.x) < 1e-9 ? 0 : snapshot.x;
  const y = Math.abs(snapshot.y) < 1e-9 ? 0 : snapshot.y;
  const point = { x: CX + x * R, y: CY - y * R };
  const foot = { x: CX + x * R, y: CY };

  const mainArc = Math.abs(remainder) > 0.05 ? unitCircleArcPath(CX, CY, R * 0.3, 0, remainder) : null;
  const arcLabelPos = unitCircleSvgPoint(CX, CY, R * 0.48, remainder / 2);

  const wedge = referenceWedgeAngles(safe);
  const refArc = wedge ? unitCircleArcPath(CX, CY, R * 0.52, wedge[0], wedge[1]) : null;
  const refLabelPos = wedge ? unitCircleSvgPoint(CX, CY, R * 0.37, (wedge[0] + wedge[1]) / 2) : null;

  const triangleUsable = Math.abs(x) > 0.035 && Math.abs(y) > 0.035;
  const legVisible = Math.abs(x) > 0.025 && Math.abs(y) > 0.025;
  const ux = Math.cos(toRadians(safe));
  const uy = -Math.sin(toRadians(safe));
  const radiusMid = { x: (CX + point.x) / 2, y: (CY + point.y) / 2 };
  const radiusLabelPos = { x: radiusMid.x + uy * 20, y: radiusMid.y - ux * 20 + 5 };
  const badge = turnNote(safe);
  const badgeWidth = badge ? Math.min(510, Math.max(140, badge.length * 6.55 + 26)) : 0;

  const pointAnchor: "start" | "middle" | "end" = ux > 0.25 ? "start" : ux < -0.25 ? "end" : "middle";
  const pointLabelX = point.x + ux * 22;
  const pointLabelY = point.y + uy * 22 + (uy > 0.35 ? 16 : 5);

  const showXLabel = legVisible && Math.abs(x) * R > 46;
  const showYLabel = legVisible && Math.abs(y) * R > 46;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      className={`uc-fig uc-lab-board${dragging ? " is-dragging" : ""}`}
      role="group"
      aria-label={`Interactive unit circle board. Angle theta is ${formatDegLabel(safe, 2)}. Point P is at (${formatUnitNumber(x, 3)}, ${formatUnitNumber(y, 3)}).`}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onLostPointerCapture={() => undefined}
    >
      {badge && (
        <g aria-hidden="true">
          <rect x={20} y={14} width={badgeWidth} height={32} rx={16} fill="rgba(11, 19, 34, 0.86)" stroke="rgba(255, 143, 171, 0.45)" />
          <text x={20 + badgeWidth / 2} y={34.5} textAnchor="middle" fontSize={12.5} fontWeight={750} fill={UC_CANVAS.angle}>
            {badge}
          </text>
        </g>
      )}

      {/* Axes */}
      <line x1={30} y1={CY} x2={W - 28} y2={CY} stroke={UC_CANVAS.axis} strokeWidth={1.6} />
      <path d={`M ${W - 28} ${CY} l -10 -5.5 l 0 11 z`} fill={UC_CANVAS.axis} />
      <line x1={CX} y1={H - 30} x2={CX} y2={28} stroke={UC_CANVAS.axis} strokeWidth={1.6} />
      <path d={`M ${CX} 28 l -5.5 10 l 11 0 z`} fill={UC_CANVAS.axis} />
      <text x={W - 24} y={CY - 12} textAnchor="end" fontSize={15} fontWeight={700} fill={UC_CANVAS.axisLabel} className="uc-fig-halo">x</text>
      <text x={CX + 15} y={42} fontSize={15} fontWeight={700} fill={UC_CANVAS.axisLabel} className="uc-fig-halo">y</text>
      <text x={CX - 14} y={CY + 21} textAnchor="end" fontSize={12.5} fontWeight={600} fill={UC_CANVAS.muted} className="uc-fig-halo">O</text>
      <text x={CX + R} y={CY + 24} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={UC_CANVAS.muted} className="uc-fig-halo">1</text>
      <text x={CX - R} y={CY + 24} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={UC_CANVAS.muted} className="uc-fig-halo">-1</text>
      <text x={CX - 18} y={CY - R + 5} textAnchor="end" fontSize={12.5} fontWeight={600} fill={UC_CANVAS.muted} className="uc-fig-halo">1</text>
      <text x={CX - 18} y={CY + R + 5} textAnchor="end" fontSize={12.5} fontWeight={600} fill={UC_CANVAS.muted} className="uc-fig-halo">-1</text>

      {/* Unit circle */}
      <circle cx={CX} cy={CY} r={R} fill={UC_CANVAS.circleFill} stroke={UC_CANVAS.circle} strokeWidth={2.4} />

      {/* Quadrant labels */}
      <g aria-hidden="true">
        <text x={CX + R * 0.62} y={CY - R * 0.62 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={UC_CANVAS.quadrant}>I</text>
        <text x={CX - R * 0.62} y={CY - R * 0.62 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={UC_CANVAS.quadrant}>II</text>
        <text x={CX - R * 0.62} y={CY + R * 0.62 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={UC_CANVAS.quadrant}>III</text>
        <text x={CX + R * 0.62} y={CY + R * 0.62 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={UC_CANVAS.quadrant}>IV</text>
      </g>

      {/* Special ticks */}
      <g aria-hidden="true">
        {SPECIAL_DOTS.map((item) => {
          const dot = unitCircleSvgPoint(CX, CY, R, item.deg);
          const active = Math.abs(norm - item.deg) < 1e-6;
          return (
            <circle
              key={item.id}
              cx={dot.x}
              cy={dot.y}
              r={active ? 5.4 : 3.4}
              fill={active ? UC_CANVAS.angle : UC_CANVAS.tick}
              opacity={active ? 1 : 0.8}
            />
          );
        })}
        <circle cx={CX + R} cy={CY} r={4.2} fill={UC_CANVAS.circle} />
      </g>

      {/* Right triangle */}
      {legVisible && (
        <g aria-hidden="true">
          <line x1={CX} y1={CY} x2={foot.x} y2={CY} stroke={UC_CANVAS.x} strokeWidth={4.2} strokeLinecap="round" />
          <line x1={foot.x} y1={CY} x2={point.x} y2={point.y} stroke={UC_CANVAS.y} strokeWidth={4.2} strokeLinecap="round" />
          {triangleUsable && (
            <path
              d={(() => {
                const dx = x > 0 ? -1 : 1;
                const dy = y > 0 ? -1 : 1;
                const size = 15;
                return `M ${foot.x + dx * size} ${foot.y} L ${foot.x + dx * size} ${foot.y + dy * size} L ${foot.x} ${foot.y + dy * size}`;
              })()}
              fill="none"
              stroke={UC_CANVAS.axisLabel}
              strokeWidth={1.6}
              opacity={0.75}
            />
          )}
        </g>
      )}

      {/* Radius */}
      <line x1={CX} y1={CY} x2={point.x} y2={point.y} stroke={UC_CANVAS.radius} strokeWidth={4.2} strokeLinecap="round" />

      {/* Main angle arc */}
      {mainArc && <path d={mainArc} fill="none" stroke={UC_CANVAS.angle} strokeWidth={3.4} strokeLinecap="round" />}
      {mainArc && (
        <text
          x={arcLabelPos.x}
          y={arcLabelPos.y + 6}
          textAnchor="middle"
          fontSize={17}
          fontStyle="italic"
          fontWeight={750}
          fill={UC_CANVAS.angle}
          className="uc-fig-halo"
        >
          θ
        </text>
      )}

      {/* Reference wedge */}
      {refArc && (
        <g aria-hidden="true">
          <path d={refArc} fill="none" stroke={UC_CANVAS.ref} strokeWidth={2.8} strokeLinecap="round" strokeDasharray="5 5" />
          {refLabelPos && snapshot.refDeg > 0.01 && (
            <text
              x={refLabelPos.x}
              y={refLabelPos.y + 5}
              textAnchor="middle"
              fontSize={13}
              fontWeight={750}
              fill={UC_CANVAS.ref}
              className="uc-fig-halo"
            >
              {formatUnitNumber(snapshot.refDeg, 2)}°
            </text>
          )}
        </g>
      )}

      {/* Leg labels */}
      <g>
        {showXLabel && (
          <text
            x={CX + (x * R) / 2}
            y={CY + (y > 0 ? -14 : 22)}
            textAnchor="middle"
            fontSize={15}
            fontWeight={800}
            fill={UC_CANVAS.x}
            className="uc-fig-halo"
          >
            x
          </text>
        )}
        {showYLabel && (
          <text
            x={foot.x + (x > 0 ? -21 : 21)}
            y={CY - (y * R) / 2 + 5}
            textAnchor="middle"
            fontSize={15}
            fontWeight={800}
            fill={UC_CANVAS.y}
            className="uc-fig-halo"
          >
            y
          </text>
        )}
        {triangleUsable && (
          <text
            x={radiusLabelPos.x}
            y={radiusLabelPos.y}
            textAnchor="middle"
            fontSize={15}
            fontWeight={800}
            fill={UC_CANVAS.radius}
            className="uc-fig-halo"
          >
            1
          </text>
        )}
      </g>

      {/* Terminal point label */}
      <text
        x={pointLabelX}
        y={pointLabelY}
        textAnchor={pointAnchor}
        fontSize={17}
        fontWeight={800}
        fill="#fff3da"
        className="uc-fig-halo"
      >
        P
      </text>

      {/* Draggable terminal point */}
      <g
        className="uc-lab-handle"
        role="slider"
        tabIndex={0}
        aria-label="Angle theta on the unit circle. Drag the point, or use the arrow keys to change the angle."
        aria-valuemin={LAB_MIN_DEG}
        aria-valuemax={LAB_MAX_DEG}
        aria-valuenow={Math.round(safe)}
        aria-valuetext={`${formatDegLabel(safe, 2)}. Point P at (${formatUnitNumber(x, 3)}, ${formatUnitNumber(y, 3)}).`}
        onPointerDown={onHandlePointerDown}
        onKeyDown={onHandleKeyDown}
      >
        <circle cx={point.x} cy={point.y} r={25} fill={UC_CANVAS.pointRing} />
        <circle cx={point.x} cy={point.y} r={17} fill="none" stroke="rgba(238, 243, 255, 0.5)" strokeWidth={2} className="uc-handle-ring" />
        <circle cx={point.x} cy={point.y} r={11} fill={UC_CANVAS.point} stroke="#0b1322" strokeWidth={3} />
        <circle cx={point.x - 3} cy={point.y - 3} r={3} fill="rgba(255, 255, 255, 0.7)" />
        <circle cx={point.x} cy={point.y} r={36} className="uc-handle-hit" />
      </g>
      {turns !== 0 && (
        <text x={W - 22} y={36} textAnchor="end" fontSize={11} fontWeight={650} fill={UC_CANVAS.muted} className="uc-fig-halo">
          {Math.abs(turns)} full {Math.abs(turns) === 1 ? "turn" : "turns"} = {360 * Math.abs(turns)}°
        </text>
      )}
    </svg>
  );
}

export function UnitCircleLab() {
  const [angleDeg, setAngleDeg] = useState(30);
  const [unit, setUnit] = useState<AngleUnit>("deg");
  const [input, setInput] = useState("30");
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const [exploreOpen, setExploreOpen] = useState(false);
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [challengeStatus, setChallengeStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [hintShown, setHintShown] = useState(false);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [announcement, setAnnouncement] = useState("");

  const svgRef = useRef<SVGSVGElement>(null);
  const lastAnnouncedAngle = useRef<number | null>(null);
  const snapshot = trigSnapshot(angleDeg);
  const angleRad = toRadians(angleDeg);
  const angleRadTex = radiansTexFromDegrees(angleDeg);
  const degText = formatDegLabel(angleDeg, 2);
  const radDecText = formatUnitNumber(angleRad, 4);
  const { turns, remainder } = turnsAndRemainder(angleDeg);
  const note = turnNote(angleDeg);

  // Announce the settled angle once after dragging or sliding stops, instead of flooding a live region on every frame.
  useEffect(() => {
    const previous = lastAnnouncedAngle.current;
    lastAnnouncedAngle.current = angleDeg;
    if (previous === null || previous === angleDeg) return;
    const timer = window.setTimeout(() => {
      const snap = trigSnapshot(angleDeg);
      setAnnouncement(
        `Angle ${formatDegLabel(angleDeg, 2)}. ${snap.quadrantLabel}. x equals ${formatUnitNumber(snap.x, 3)}, y equals ${formatUnitNumber(snap.y, 3)}.`,
      );
    }, 450);
    return () => window.clearTimeout(timer);
  }, [angleDeg]);

  const q = snapshot.quadrant === "axis" ? null : quadrantDetail(snapshot.quadrant as QuadrantId);
  const qKey: QuadrantKey = snapshot.quadrant;
  const refTex =
    Math.abs(snapshot.refDeg - Math.round(snapshot.refDeg)) < 1e-9
      ? radiansTexFromDegrees(Math.round(snapshot.refDeg))
      : null;

  let explanation: string;
  if (snapshot.axis === "pos-x") {
    explanation = "On the positive x-axis the point is (1, 0): x = cos θ is positive and y = sin θ is 0, so tangent is 0 / 1 = 0.";
  } else if (snapshot.axis === "pos-y") {
    explanation = "On the positive y-axis the point is (0, 1): x = cos θ is 0 and y = sin θ is 1, so tangent is 1 / 0 and is undefined.";
  } else if (snapshot.axis === "neg-x") {
    explanation = "On the negative x-axis the point is (-1, 0): x = cos θ is negative and y = sin θ is 0, so tangent is 0 / (-1) = 0.";
  } else if (snapshot.axis === "neg-y") {
    explanation = "On the negative y-axis the point is (0, -1): x = cos θ is 0 and y = sin θ is -1, so tangent is (-1) / 0 and is undefined.";
  } else if (q) {
    explanation = `${q.name}: x is ${signWord(snapshot.xSign)} and y is ${signWord(snapshot.ySign)}. Sine = y is ${signWord(snapshot.sinSign)}, cosine = x is ${signWord(snapshot.cosSign)}, and tangent = y/x is ${signWord(snapshot.tanSign)}.`;
  } else {
    explanation = "";
  }

  const outsideNote =
    angleDeg < -0.001 || angleDeg > 360.001 || Math.abs(angleDeg - 360) <= 0.001
      ? turns !== 0
        ? `This angle makes ${Math.abs(turns)} full ${Math.abs(turns) === 1 ? "turn" : "turns"} ${turns > 0 ? "counterclockwise" : "clockwise"}; its terminal point matches ${formatUnitNumber(normalizeDeg(angleDeg), 2)}°.`
        : `This negative angle rotates clockwise; its terminal point matches ${formatUnitNumber(normalizeDeg(angleDeg), 2)}°.`
      : null;

  const resetChallengeFeedback = () => {
    setChallengeStatus("idle");
  };

  const setAngleAndInput = (next: number, nextUnit: AngleUnit = unit) => {
    setAngleDeg(next);
    setInput(inputForAngle(next, nextUnit));
    setError(null);
    resetChallengeFeedback();
  };

  const changeUnit = (nextUnit: AngleUnit) => {
    if (nextUnit === unit) return;
    setUnit(nextUnit);
    setInput(inputForAngle(angleDeg, nextUnit));
    setError(null);
  };

  const applyPreset = (deg: number, presetUnit: AngleUnit) => {
    setUnit(presetUnit);
    setAngleAndInput(deg, presetUnit);
  };

  const handleManualSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = parseAngleInput(input, unit);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    const deg = snapParsed(parsed.deg);
    if (deg < LAB_MIN_DEG || deg > LAB_MAX_DEG) {
      setError(
        `Enter an angle between ${LAB_MIN_DEG}° and ${LAB_MAX_DEG}° (about -6π to 6π radians).`,
      );
      return;
    }
    setAngleDeg(deg);
    setInput(inputForAngle(deg, unit));
    setError(null);
    resetChallengeFeedback();
  };

  const updateFromPointer = (event: ReactPointerEvent<SVGSVGElement | SVGGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = ((event.clientX - rect.left) / rect.width) * W;
    const py = ((event.clientY - rect.top) / rect.height) * H;
    const dx = (px - CX) / R;
    const dyUp = (CY - py) / R;
    if (Math.hypot(dx, dyUp) < 0.08) return;
    let rawNorm = (Math.atan2(dyUp, dx) * 180) / Math.PI;
    if (rawNorm < 0) rawNorm += 360;
    const step = event.shiftKey ? 15 : 1;
    let snapped = Math.round(rawNorm / step) * step;
    snapped = ((snapped % 360) + 360) % 360;
    const next = nearestCoterminalDeg(snapped, angleDeg, LAB_MIN_DEG, LAB_MAX_DEG);
    setAngleDeg(next);
    setInput(inputForAngle(next, unit));
    setError(null);
    resetChallengeFeedback();
  };

  const handleHandlePointerDown = (event: ReactPointerEvent<SVGGElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    try {
      svgRef.current?.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture may be unavailable; dragging still works while the pointer stays on the SVG.
    }
    setDragging(true);
    updateFromPointer(event);
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    updateFromPointer(event);
  };

  const handlePointerUp = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    setDragging(false);
    try {
      svgRef.current?.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore if capture was not set.
    }
  };

  const handleHandleKeyDown = (event: ReactKeyboardEvent<SVGGElement>) => {
    const step = event.shiftKey ? 15 : 1;
    let next = angleDeg;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") next = angleDeg + step;
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = angleDeg - step;
    else if (event.key === "PageUp") next = angleDeg + 45;
    else if (event.key === "PageDown") next = angleDeg - 45;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 360;
    else return;
    event.preventDefault();
    const clamped = Math.min(LAB_MAX_DEG, Math.max(LAB_MIN_DEG, next));
    setAngleDeg(clamped);
    setInput(inputForAngle(clamped, unit));
    setError(null);
    resetChallengeFeedback();
  };

  const handleSlider = (value: number) => {
    setAngleDeg(value);
    setInput(inputForAngle(value, unit));
    setError(null);
    resetChallengeFeedback();
  };

  const challenge = EXPLORE_CHALLENGES[challengeIndex];
  const solvedCount = solvedIds.length;
  const totalChallenges = EXPLORE_CHALLENGES.length;
  const allSolved = solvedCount === totalChallenges;

  const selectChallenge = (index: number) => {
    setChallengeIndex(index);
    setChallengeStatus("idle");
    setHintShown(false);
  };

  const openExplore = () => {
    setExploreOpen(true);
    setChallengeStatus("idle");
    setHintShown(false);
  };

  const checkChallenge = () => {
    const ok = challenge.check(angleDeg);
    if (ok) {
      setChallengeStatus("correct");
      setSolvedIds((prev) => (prev.includes(challenge.id) ? prev : [...prev, challenge.id]));
    } else {
      setChallengeStatus("wrong");
    }
  };

  const nextChallenge = () => {
    const next = (challengeIndex + 1) % totalChallenges;
    setChallengeIndex(next);
    setChallengeStatus("idle");
    setHintShown(false);
  };

  const restartChallenges = () => {
    setSolvedIds([]);
    setChallengeIndex(0);
    setChallengeStatus("idle");
    setHintShown(false);
  };

  const tanUndefined = snapshot.tan === null;
  const xText = formatUnitNumber(snapshot.x, 4);
  const yText = formatUnitNumber(snapshot.y, 4);
  const tanText = tanUndefined ? "undefined" : formatUnitNumber(snapshot.tan ?? 0, 4);

  const sinValue = snapshot.exact ? (
    <>
      <span className="uc-live-exact" aria-label={`sine theta equals ${snapshot.exact.sinSpoken}`}>
        <Tex>{snapshot.exact.sinTex}</Tex>
      </span>
      <span className="uc-live-dec">≈ {yText}</span>
    </>
  ) : (
    <span className="uc-live-dec is-only">≈ {yText}</span>
  );
  const cosValue = snapshot.exact ? (
    <>
      <span className="uc-live-exact" aria-label={`cosine theta equals ${snapshot.exact.cosSpoken}`}>
        <Tex>{snapshot.exact.cosTex}</Tex>
      </span>
      <span className="uc-live-dec">≈ {xText}</span>
    </>
  ) : (
    <span className="uc-live-dec is-only">≈ {xText}</span>
  );
  const tanValue = tanUndefined ? (
    <span className="uc-live-value is-undefined">undefined</span>
  ) : snapshot.exact ? (
    <>
      <span className="uc-live-exact" aria-label={`tangent theta equals ${snapshot.exact.tanSpoken}`}>
        <Tex>{snapshot.exact.tanTex}</Tex>
      </span>
      <span className="uc-live-dec">≈ {tanText}</span>
    </>
  ) : (
    <span className="uc-live-dec is-only">≈ {tanText}</span>
  );

  return (
    <section className="lesson-section uc-section uc-lab-section" aria-labelledby="uc-lab-title">
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</p>
      <header className="part-header">
        <p className="eyebrow">08 — Interactive Unit Circle Lab</p>
        <h1 id="uc-lab-title" className="part-title">Interactive Unit Circle Lab</h1>
        <p className="part-lead">
          This is the centerpiece. Drag the point, slide the angle, type any value, and watch the
          coordinates, trigonometric values, quadrant, reference angle, and exact special-angle
          values update together.
        </p>
      </header>

      <div className="uc-lab-parts-strip" aria-label="Lab features">
        <span><b>A</b> Rotatable angle</span>
        <span><b>B</b> Live coordinates</span>
        <span><b>C</b> Sine, cosine, tangent</span>
        <span><b>D</b> Quadrant and reference angle</span>
        <span><b>E</b> Degree and radian presets</span>
        <span><b>F</b> Explore mode</span>
      </div>

      <div className="uc-lab-grid">
        <div className="uc-lab-board-col">
          <figure className="uc-canvas-card uc-lab-board-card uc-lab-sticky">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Part A · Rotatable angle</span>
                <p className="uc-canvas-title">Drag point P around the unit circle</p>
              </div>
              <span className="uc-canvas-badge">radius = 1</span>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <LabBoard
                angleDeg={angleDeg}
                snapshot={snapshot}
                dragging={dragging}
                svgRef={svgRef}
                onHandlePointerDown={handleHandlePointerDown}
                onHandleKeyDown={handleHandleKeyDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
              />
            </div>
            <div className="uc-legend" aria-hidden="true">
              <span><i className="uc-dot uc-dot-angle" />Angle θ</span>
              <span><i className="uc-dot uc-dot-x" />x = cos θ</span>
              <span><i className="uc-dot uc-dot-y" />y = sin θ</span>
              <span><i className="uc-dot uc-dot-r" />Radius 1</span>
              <span><i className="uc-dot uc-dot-ref" />Reference angle</span>
            </div>
            <figcaption className="uc-canvas-hint">
              <strong>Drag</strong> the pink point P, or use the slider, presets, or angle field.
              Shift-drag snaps to 15°. With the point focused, arrow keys change θ by 1° (Shift = 15°).
            </figcaption>
          </figure>
        </div>

        <div className="uc-lab-side-col">
          {/* Parts A and E: controls and presets */}
          <div className="lab-controls uc-controls-card uc-lab-controls">
            <div className="uc-lab-card-head">
              <div>
                <span className="uc-lab-part">Parts A &amp; E</span>
                <h2 className="panel-title uc-lab-h2">Angle controls and presets</h2>
              </div>
              <div className="uc-unit-toggle" role="group" aria-label="Angle unit">
                <button
                  type="button"
                  className={`uc-toggle${unit === "deg" ? " is-active" : ""}`}
                  aria-pressed={unit === "deg"}
                  onClick={() => changeUnit("deg")}
                >
                  Degrees
                </button>
                <button
                  type="button"
                  className={`uc-toggle${unit === "rad" ? " is-active" : ""}`}
                  aria-pressed={unit === "rad"}
                  onClick={() => changeUnit("rad")}
                >
                  Radians
                </button>
              </div>
            </div>

            <div className="uc-angle-display">
              <span className="uc-angle-label">Angle θ</span>
              <div className="uc-angle-main">
                {unit === "deg" ? (
                  <>
                    <span className="uc-angle-big" data-testid="uc-angle-main">{degText}</span>
                    <span className="uc-angle-eq">=</span>
                    <span className="uc-angle-alt">
                      {angleRadTex ? <Tex>{angleRadTex}</Tex> : `≈ ${radDecText} rad`}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="uc-angle-big" data-testid="uc-angle-main">
                      {angleRadTex ? <Tex>{angleRadTex}</Tex> : `${radDecText} rad`}
                    </span>
                    <span className="uc-angle-eq">=</span>
                    <span className="uc-angle-alt">{degText}</span>
                  </>
                )}
              </div>
              {note && <span className="uc-angle-turn">{note}</span>}
            </div>

            <div className="slider-row">
              <div className="slider-head">
                <span className="slider-name">
                  <span className="slider-letter">θ</span>
                  <span className="slider-hint">slider moves in 1° steps</span>
                </span>
                <span className="slider-value">{degText}</span>
              </div>
              <div className="slider-control">
                <span className="slider-bound">−1080°</span>
                <input
                  type="range"
                  className="slider-input"
                  min={LAB_MIN_DEG}
                  max={LAB_MAX_DEG}
                  step={1}
                  value={Math.min(LAB_MAX_DEG, Math.max(LAB_MIN_DEG, angleDeg))}
                  aria-label="Angle theta in degrees, from negative 1080 to 1080"
                  onChange={(event) => handleSlider(Number(event.target.value))}
                  style={sliderStyle(angleDeg, LAB_MIN_DEG, LAB_MAX_DEG)}
                />
                <span className="slider-bound">1080°</span>
              </div>
            </div>

            <form className="uc-angle-form" onSubmit={handleManualSubmit} noValidate>
              <label htmlFor="uc-lab-angle-input" className="numeric-label">
                {unit === "deg" ? "Enter an angle in degrees" : "Enter an angle in radians"}
              </label>
              <div className="uc-angle-form-row">
                <input
                  id="uc-lab-angle-input"
                  type="text"
                  className="uc-text-input"
                  inputMode={unit === "deg" ? "decimal" : "text"}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={input}
                  placeholder={unit === "deg" ? "e.g. 150, -60, 390" : "e.g. pi/6, -2pi/3, 1.047"}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "uc-lab-angle-error" : "uc-lab-angle-help"}
                  onChange={(event) => {
                    setInput(event.target.value);
                    if (error) setError(null);
                  }}
                />
                <button type="submit" className="button button-soft">Set angle</button>
              </div>
              {error ? (
                <p id="uc-lab-angle-error" className="uc-input-error" role="alert">{error}</p>
              ) : (
                <p id="uc-lab-angle-help" className="uc-small-note">
                  {unit === "deg"
                    ? "Type any angle from −1080° to 1080°, including negative angles and angles beyond 360°."
                    : "Type a decimal or a multiple of pi, like pi/6 or 5pi/6. Range: about −6π to 6π radians."}
                </p>
              )}
            </form>

            <div className="uc-lab-presets-group">
              <span className="uc-field-label">Degree presets</span>
              <div className="uc-preset-row" role="group" aria-label="Degree presets">
                {DEG_PRESETS.map((preset) => {
                  const active = Math.abs(angleDeg - preset) < 1e-6 && unit === "deg";
                  return (
                    <button
                      key={preset}
                      type="button"
                      className={`uc-chip uc-preset-chip${active ? " is-active" : ""}`}
                      aria-pressed={active}
                      onClick={() => applyPreset(preset, "deg")}
                    >
                      {preset}°
                    </button>
                  );
                })}
              </div>
              <span className="uc-field-label">Radian presets</span>
              <div className="uc-preset-row" role="group" aria-label="Radian presets">
                {RAD_PRESETS.map((preset) => {
                  const active = Math.abs(angleDeg - preset.deg) < 1e-6 && unit === "rad";
                  return (
                    <button
                      key={preset.deg}
                      type="button"
                      className={`uc-chip uc-preset-chip uc-rad-preset${active ? " is-active" : ""}`}
                      aria-pressed={active}
                      onClick={() => applyPreset(preset.deg, "rad")}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Parts B and C: live coordinates and trig values */}
          <div className="info-card uc-lab-live-card">
            <div className="uc-lab-card-head">
              <div>
                <span className="uc-lab-part">Parts B &amp; C</span>
                <h2 className="panel-title uc-lab-h2">Live coordinates and trigonometric values</h2>
              </div>
              {snapshot.special && <span className="pill pill-accent">Exact values</span>}
            </div>

            <div className="uc-live-section">
              <span className="uc-live-section-label">Coordinates</span>
              <div className="uc-coord-grid">
                <div className={`uc-coord-row uc-coord-x${snapshot.exact ? "" : " is-decimal-only"}`}>
                  <span className="uc-coord-name">x = cos θ</span>
                  {snapshot.exact && (
                    <span className="uc-coord-exact" aria-label={`x equals cosine theta equals ${snapshot.exact.cosSpoken}`}>
                      <Tex>{snapshot.exact.cosTex}</Tex>
                    </span>
                  )}
                  <span className="uc-coord-dec">≈ {xText}</span>
                </div>
                <div className={`uc-coord-row uc-coord-y${snapshot.exact ? "" : " is-decimal-only"}`}>
                  <span className="uc-coord-name">y = sin θ</span>
                  {snapshot.exact && (
                    <span className="uc-coord-exact" aria-label={`y equals sine theta equals ${snapshot.exact.sinSpoken}`}>
                      <Tex>{snapshot.exact.sinTex}</Tex>
                    </span>
                  )}
                  <span className="uc-coord-dec">≈ {yText}</span>
                </div>
              </div>
              <p className="uc-point-pair">
                <span>Point P = ({xText}, {yText})</span>
                {snapshot.exact && (
                  <span className="uc-point-exact">
                    exact:{" "}
                    <span aria-hidden="true"><Tex>{`\\left(${snapshot.exact.cosTex},\\; ${snapshot.exact.sinTex}\\right)`}</Tex></span>
                  </span>
                )}
              </p>
            </div>

            <div className="uc-live-section">
              <span className="uc-live-section-label">Sine, cosine, and tangent</span>
              <div className="uc-live-rows">
                <div className="uc-live-row uc-live-sin">
                  <span className="uc-live-formula">sin θ = y</span>
                  <span className="uc-live-value">{sinValue}</span>
                  <span className="uc-live-sub">Sine is the y-coordinate of the point.</span>
                </div>
                <div className="uc-live-row uc-live-cos">
                  <span className="uc-live-formula">cos θ = x</span>
                  <span className="uc-live-value">{cosValue}</span>
                  <span className="uc-live-sub">Cosine is the x-coordinate of the point.</span>
                </div>
                <div className="uc-live-row uc-live-tan">
                  <span className="uc-live-formula">tan θ = y / x</span>
                  <span className="uc-live-value">{tanValue}</span>
                  <span className="uc-live-sub">
                    {tanUndefined
                      ? `tan θ = y / x = ${yText} / 0 → undefined because cos θ = x = 0.`
                      : `tan θ = sin θ / cos θ = ${yText} / ${xText} ≈ ${tanText}.`}
                  </span>
                </div>
              </div>
            </div>

            <p className="uc-small-note">
              {snapshot.special
                ? "This angle is a special angle, so exact values appear beside decimal approximations."
                : "This is not a special angle, so coordinates and trigonometric values are shown as decimals rounded to 4 places."}{" "}
              Angle {formatDegLabel(angleDeg, 2)} has terminal point matching {formatUnitNumber(normalizeDeg(angleDeg), 2)}°.
            </p>
          </div>
        </div>
      </div>

      {/* Part D: quadrant, reference angle, signs */}
      <div className="info-card uc-lab-part-d">
        <div className="uc-lab-card-head">
          <div>
            <span className="uc-lab-part">Part D</span>
            <h2 className="panel-title uc-lab-h2">Quadrant, reference angle, and signs</h2>
          </div>
          <span className="pill pill-soft">{snapshot.quadrantLabel}</span>
        </div>
        <div className="uc-partd-grid">
          <div className="uc-partd-cell">
            <span className="uc-partd-label">Quadrant</span>
            <strong className="uc-partd-value">{snapshot.quadrantLabel}</strong>
            <span className="uc-partd-sub">
              {q ? q.rangeDeg : "On an axis, so not inside a quadrant"}
            </span>
          </div>
          <div className="uc-partd-cell">
            <span className="uc-partd-label">Reference angle</span>
            <strong className="uc-partd-value">
              {formatUnitNumber(snapshot.refDeg, 2)}°
              {refTex && (
                <span className="uc-inline-tex">
                  {" = "}
                  <Tex>{refTex}</Tex>
                </span>
              )}
            </strong>
            <span className="uc-partd-sub">{referenceRule(qKey).description}</span>
          </div>
          <div className="uc-partd-cell uc-partd-signs">
            <span className="uc-partd-label">Signs</span>
            <div className="uc-sign-row">
              <SignChip label="sin θ" sign={snapshot.sinSign} tone="angle" />
              <SignChip label="cos θ" sign={snapshot.cosSign} tone="angle" />
              <SignChip label="tan θ" sign={snapshot.tanSign} tone="angle" />
            </div>
            <span className="uc-partd-sub">Signs come from x = cos θ and y = sin θ.</span>
          </div>
        </div>
        <p className="uc-explain-line">{explanation}</p>
        {outsideNote && <p className="uc-small-note uc-outside-note">{outsideNote}</p>}
      </div>

      {/* Part F: explore mode */}
      <div className={`uc-explore-card${exploreOpen ? " is-open" : ""}`}>
        <div className="uc-explore-head">
          <div>
            <span className="uc-lab-part">Part F · Explore mode</span>
            <h2 className="panel-title uc-lab-h2">Guided exploration challenges</h2>
            <p className="uc-small-note">
              Optional challenges. Move the point or change the angle to satisfy each condition.
              Use the hint if you get stuck, then check your angle for feedback.
            </p>
          </div>
          {!exploreOpen ? (
            <button type="button" className="button button-primary" onClick={openExplore}>
              Start explore mode
            </button>
          ) : (
            <button type="button" className="button button-ghost" onClick={() => setExploreOpen(false)}>
              Exit explore mode
            </button>
          )}
        </div>

        {exploreOpen && (
          <div className="uc-explore-body">
            <div className="uc-explore-top">
              <div className="uc-explore-meta">
                <span className="pill pill-accent">{challenge.title}</span>
                <span>Challenge {challengeIndex + 1} of {totalChallenges}</span>
                <span className="uc-explore-solved">{solvedCount} of {totalChallenges} solved</span>
              </div>
              <div className="uc-explore-dots" role="group" aria-label="Challenges">
                {EXPLORE_CHALLENGES.map((item, index) => {
                  const solved = solvedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`uc-explore-dot${index === challengeIndex ? " is-active" : ""}${solved ? " is-solved" : ""}`}
                      aria-label={`Challenge ${index + 1}${solved ? ", solved" : ""}`}
                      aria-pressed={index === challengeIndex}
                      onClick={() => selectChallenge(index)}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <h3 className="uc-explore-prompt">{challenge.prompt}</h3>
            <p className="uc-explore-current">
              Current angle: <strong>{degText}</strong> · Point P = ({formatUnitNumber(snapshot.x, 3)}, {formatUnitNumber(snapshot.y, 3)})
            </p>
            <div className="uc-explore-actions">
              {challengeStatus !== "correct" && (
                <button type="button" className="button button-primary" onClick={checkChallenge}>
                  Check my angle
                </button>
              )}
              <button
                type="button"
                className="button button-soft"
                aria-expanded={hintShown}
                onClick={() => setHintShown((value) => !value)}
              >
                {hintShown ? "Hide hint" : "Show hint"}
              </button>
            </div>

            {hintShown && (
              <p className="uc-explore-hint"><strong>Hint:</strong> {challenge.hint}</p>
            )}

            {challengeStatus !== "idle" && (
              <div
                className={`uc-explore-feedback is-${challengeStatus}`}
                role="status"
                aria-live="polite"
              >
                <strong>{challengeStatus === "correct" ? "Correct" : "Not yet"}</strong>
                <p>{challengeStatus === "correct" ? challenge.success : challenge.retry}</p>
                {challengeStatus === "correct" && (
                  <>
                    {allSolved && (
                      <p className="uc-explore-all-solved">
                        All {totalChallenges} challenges solved. You can restart or keep exploring.
                      </p>
                    )}
                    <div className="uc-explore-actions">
                      {allSolved ? (
                        <button type="button" className="button button-primary" onClick={restartChallenges}>
                          Restart challenges
                        </button>
                      ) : (
                        <button type="button" className="button button-primary" onClick={nextChallenge}>
                          Next challenge
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
