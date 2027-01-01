"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { RightTriangleDiagram } from "@/components/graph/RightTriangleDiagram";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { arcInfo, type Pt } from "@/lib/geometry";
import {
  clampValue,
  formatRatio,
  formatValue,
  getSpecialAngle,
  referenceSides,
  rightFromHypAngle,
  SPECIAL_ANGLES,
  type AcuteAngleName,
  type RightTriangleState,
} from "@/lib/trig";

/* --------------------------------------------------------------------------
   Board geometry and state
   -------------------------------------------------------------------------- */

interface LabShape {
  /** C is the right-angle vertex (bottom right of the right angle). */
  cx: number;
  cy: number;
  /** Vertical leg CB, opposite angle A. */
  a: number;
  /** Horizontal leg AC, adjacent to angle A. */
  b: number;
}

const DEFAULT_SHAPE: LabShape = { cx: 6, cy: 2, a: 3, b: 4 };
const X_MIN = 0.5;
const X_MAX = 11.5;
const Y_MIN = 0.5;
const Y_MAX = 8.5;
const MIN_LEG = 1.5;
const MAX_LEG = 8;
const BOARD_W = 720;
const BOARD_H = 540;
const SCALE = 50;
const OX = 60;
const OY = 492;

const SNAP = 0.25;

function snapQuarter(value: number): number {
  return Math.round(value / SNAP) * SNAP;
}

function toSvg(x: number, y: number): Pt {
  return { x: OX + x * SCALE, y: OY - y * SCALE };
}

function pointerToMath(svg: SVGSVGElement, clientX: number, clientY: number): Pt {
  const rect = svg.getBoundingClientRect();
  const px = ((clientX - rect.left) / rect.width) * BOARD_W;
  const py = ((clientY - rect.top) / rect.height) * BOARD_H;
  return { x: (px - OX) / SCALE, y: (OY - py) / SCALE };
}

function triFromShape(shape: LabShape): RightTriangleState {
  const c = Math.hypot(shape.a, shape.b);
  const A = (Math.atan2(shape.a, shape.b) * 180) / Math.PI;
  return { a: shape.a, b: shape.b, c, A, B: 90 - A };
}

/**
 * Resizes one leg from a slider or keyboard action. If the longer leg would
 * leave the grid, the triangle slides left or down just enough to stay valid.
 */
function resizeShape(shape: LabShape, key: "a" | "b", raw: number): LabShape {
  const value = clampValue(snapQuarter(raw), MIN_LEG, MAX_LEG);
  if (key === "a") {
    const cy = value > Y_MAX - shape.cy ? Math.max(Y_MIN, Y_MAX - value) : shape.cy;
    return { ...shape, cy, a: Math.min(value, Y_MAX - cy) };
  }
  const cx = value > shape.cx - X_MIN ? Math.min(X_MAX, X_MIN + value) : shape.cx;
  return { ...shape, cx, b: Math.min(value, cx - X_MIN) };
}

const TONE = {
  opposite: "#ffb547",
  adjacent: "#5fa8ff",
  hypotenuse: "#3ddc97",
  theta: "#ff8fab",
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  halo: "#0b1322",
  text: "#eef3ff",
} as const;

const HALO = {
  stroke: TONE.halo,
  strokeWidth: 5,
  strokeLinejoin: "round" as const,
  style: { paintOrder: "stroke" as const },
};

const MINI_LEGEND = (
  <div className="trig-legend">
    <span className="trig-legend-item"><i style={{ background: TONE.opposite }} />Opposite</span>
    <span className="trig-legend-item"><i style={{ background: TONE.adjacent }} />Adjacent</span>
    <span className="trig-legend-item"><i style={{ background: TONE.hypotenuse }} />Hypotenuse</span>
    <span className="trig-legend-item"><i style={{ background: TONE.theta }} />Reference θ</span>
  </div>
);

/* --------------------------------------------------------------------------
   Draggable board
   -------------------------------------------------------------------------- */

function TrigBoard({
  shape,
  onChange,
  reference,
}: {
  shape: LabShape;
  onChange: (next: LabShape) => void;
  reference: AcuteAngleName;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ kind: "A" | "B" | "C"; pointerId: number } | null>(null);
  const [dragging, setDragging] = useState<"A" | "B" | "C" | null>(null);

  const tri = triFromShape(shape);
  const PA = toSvg(shape.cx - shape.b, shape.cy);
  const PB = toSvg(shape.cx, shape.cy + shape.a);
  const PC = toSvg(shape.cx, shape.cy);
  const centroid: Pt = { x: (PA.x + PB.x + PC.x) / 3, y: (PA.y + PB.y + PC.y) / 3 };

  const sides: {
    key: "a" | "b" | "c";
    from: Pt;
    to: Pt;
    semantic: "opposite" | "adjacent" | "hypotenuse";
    value: number;
  }[] = [
    { key: "a", from: PB, to: PC, semantic: reference === "A" ? "opposite" : "adjacent", value: tri.a },
    { key: "b", from: PA, to: PC, semantic: reference === "A" ? "adjacent" : "opposite", value: tri.b },
    { key: "c", from: PA, to: PB, semantic: "hypotenuse", value: tri.c },
  ];

  const arcA = arcInfo(PA, PC, PB, 40, 24);
  const arcB = arcInfo(PB, PC, PA, 40, 24);

  const applyDrag = (kind: "A" | "B" | "C", point: Pt) => {
    if (kind === "A") {
      const b = clampValue(snapQuarter(shape.cx - point.x), MIN_LEG, Math.min(MAX_LEG, shape.cx - X_MIN));
      onChange({ ...shape, b });
    } else if (kind === "B") {
      const a = clampValue(snapQuarter(point.y - shape.cy), MIN_LEG, Math.min(MAX_LEG, Y_MAX - shape.cy));
      onChange({ ...shape, a });
    } else {
      const nx = clampValue(snapQuarter(point.x), shape.b + X_MIN, X_MAX);
      const ny = clampValue(snapQuarter(point.y), Y_MIN, Y_MAX - shape.a);
      onChange({ ...shape, cx: nx, cy: ny });
    }
  };

  const handlePointerDown = (event: ReactPointerEvent<SVGGElement>, kind: "A" | "B" | "C") => {
    event.preventDefault();
    event.currentTarget.focus();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { kind, pointerId: event.pointerId };
    setDragging(kind);
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGGElement>, kind: "A" | "B" | "C") => {
    const drag = dragRef.current;
    if (!drag || drag.kind !== kind || drag.pointerId !== event.pointerId) return;
    const svg = svgRef.current;
    if (!svg) return;
    applyDrag(kind, pointerToMath(svg, event.clientX, event.clientY));
  };

  const endDrag = (event: ReactPointerEvent<SVGGElement>) => {
    if (dragRef.current?.pointerId === event.pointerId) {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      dragRef.current = null;
      setDragging(null);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<SVGGElement>, kind: "A" | "B" | "C") => {
    const step = event.shiftKey ? 0.5 : SNAP;
    let dx = 0;
    let dy = 0;
    if (event.key === "ArrowLeft") dx = -step;
    else if (event.key === "ArrowRight") dx = step;
    else if (event.key === "ArrowUp") dy = step;
    else if (event.key === "ArrowDown") dy = -step;
    else return;

    if (kind === "A") {
      if (dx === 0) return;
      event.preventDefault();
      // Moving A right shortens leg b; moving A left lengthens it.
      const b = clampValue(snapQuarter(shape.b - dx), MIN_LEG, Math.min(MAX_LEG, shape.cx - X_MIN));
      onChange({ ...shape, b });
    } else if (kind === "B") {
      if (dy === 0) return;
      event.preventDefault();
      const a = clampValue(snapQuarter(shape.a + dy), MIN_LEG, Math.min(MAX_LEG, Y_MAX - shape.cy));
      onChange({ ...shape, a });
    } else {
      event.preventDefault();
      const cx = clampValue(snapQuarter(shape.cx + dx), shape.b + X_MIN, X_MAX);
      const cy = clampValue(snapQuarter(shape.cy + dy), Y_MIN, Y_MAX - shape.a);
      onChange({ ...shape, cx, cy });
    }
  };

  const maxA = Math.min(MAX_LEG, Y_MAX - shape.cy);
  const maxB = Math.min(MAX_LEG, shape.cx - X_MIN);

  return (
    <div className="trig-board-wrap">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
        className={`trig-board${dragging ? " is-dragging" : ""}`}
        role="group"
        aria-label={`Interactive right triangle on a grid. Vertex C is the right angle at (${formatValue(shape.cx, 2)}, ${formatValue(shape.cy, 2)}). Leg a is ${formatValue(tri.a, 2)}, leg b is ${formatValue(tri.b, 2)}, and the hypotenuse is ${formatValue(tri.c, 2)}. Angle A is ${formatValue(tri.A, 1)} degrees and angle B is ${formatValue(tri.B, 1)} degrees. The reference angle is at ${reference}. Drag any vertex with a mouse or touch, or focus a vertex and use the arrow keys.`}
      >
        <rect x={0} y={0} width={BOARD_W} height={BOARD_H} fill="#0b1322" />
        {/* Grid */}
        {Array.from({ length: 13 }, (_, i) => (
          <line
            key={`v${i}`}
            x1={OX + i * SCALE}
            y1={OY - 9 * SCALE}
            x2={OX + i * SCALE}
            y2={OY}
            stroke="rgba(150, 174, 216, 0.12)"
            strokeWidth={1}
          />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line
            key={`h${i}`}
            x1={OX}
            y1={OY - i * SCALE}
            x2={OX + 12 * SCALE}
            y2={OY - i * SCALE}
            stroke="rgba(150, 174, 216, 0.12)"
            strokeWidth={1}
          />
        ))}

        {/* Triangle interior */}
        <polygon
          points={`${PA.x},${PA.y} ${PB.x},${PB.y} ${PC.x},${PC.y}`}
          fill="rgba(95, 168, 255, 0.08)"
        />

        {/* Sides */}
        {sides.map((side) => (
          <line
            key={`side-${side.key}`}
            x1={side.from.x}
            y1={side.from.y}
            x2={side.to.x}
            y2={side.to.y}
            stroke={TONE[side.semantic]}
            strokeWidth={5}
            strokeLinecap="round"
          />
        ))}

        {/* Right-angle marker */}
        <path
          d={`M ${PC.x - 22} ${PC.y} L ${PC.x - 22} ${PC.y - 22} L ${PC.x} ${PC.y - 22}`}
          fill="none"
          stroke={TONE.hypotenuse}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={PC.x - 32} y={PC.y - 30} textAnchor="end" fontSize={16} fontWeight={700} fill={TONE.hypotenuse} {...HALO}>
          90°
        </text>

        {/* Angle arcs */}
        <path
          d={arcA.d}
          fill="none"
          stroke={reference === "A" ? TONE.theta : TONE.muted}
          strokeWidth={reference === "A" ? 4 : 2.2}
          strokeLinecap="round"
        />
        <path
          d={arcB.d}
          fill="none"
          stroke={reference === "B" ? TONE.theta : TONE.muted}
          strokeWidth={reference === "B" ? 4 : 2.2}
          strokeLinecap="round"
        />
        <text
          x={arcA.label.x}
          y={arcA.label.y + 6}
          textAnchor="middle"
          fontSize={reference === "A" ? 18 : 16}
          fontWeight={reference === "A" ? 800 : 650}
          fill={reference === "A" ? TONE.theta : TONE.text}
          {...HALO}
        >
          {reference === "A" ? `θ = ${formatValue(tri.A, 1)}°` : `${formatValue(tri.A, 1)}°`}
        </text>
        <text
          x={arcB.label.x}
          y={arcB.label.y + 6}
          textAnchor="middle"
          fontSize={reference === "B" ? 18 : 16}
          fontWeight={reference === "B" ? 800 : 650}
          fill={reference === "B" ? TONE.theta : TONE.text}
          {...HALO}
        >
          {reference === "B" ? `θ = ${formatValue(tri.B, 1)}°` : `${formatValue(tri.B, 1)}°`}
        </text>

        {/* Side length labels */}
        {sides.map((side) => {
          const mid = { x: (side.from.x + side.to.x) / 2, y: (side.from.y + side.to.y) / 2 };
          const vx = mid.x - centroid.x;
          const vy = mid.y - centroid.y;
          const len = Math.hypot(vx, vy) || 1;
          const offset = 34;
          return (
            <text
              key={`label-${side.key}`}
              x={mid.x + (vx / len) * offset}
              y={mid.y + (vy / len) * offset + 7}
              textAnchor="middle"
              fontSize={20}
              fontWeight={800}
              fill={TONE[side.semantic]}
              {...HALO}
            >
              {side.key} = {formatValue(side.value, 2)}
            </text>
          );
        })}

        {/* Vertex handles */}
        {(
          [
            {
              kind: "A" as const,
              p: PA,
              color: TONE.adjacent,
              label: "A",
              role: "slider" as const,
              aria: `Vertex A. Horizontal leg b is ${formatValue(tri.b, 2)}. Use Left and Right arrow keys to move A.`,
              now: shape.b,
              min: MIN_LEG,
              max: maxB,
              orient: "horizontal" as const,
              text: "horizontal leg",
            },
            {
              kind: "B" as const,
              p: PB,
              color: TONE.opposite,
              label: "B",
              role: "slider" as const,
              aria: `Vertex B. Vertical leg a is ${formatValue(tri.a, 2)}. Use Up and Down arrow keys to move B.`,
              now: shape.a,
              min: MIN_LEG,
              max: maxA,
              orient: "vertical" as const,
              text: "vertical leg",
            },
            {
              kind: "C" as const,
              p: PC,
              color: TONE.hypotenuse,
              label: "C",
              role: "button" as const,
              aria: `Vertex C, the right angle, at (${formatValue(shape.cx, 2)}, ${formatValue(shape.cy, 2)}). Use the arrow keys to move the whole triangle.`,
              now: shape.cx,
              min: 0,
              max: 0,
              orient: undefined,
              text: "",
            },
          ]
        ).map((handle) => {
          const outward = {
            x: handle.p.x - centroid.x,
            y: handle.p.y - centroid.y,
          };
          const len = Math.hypot(outward.x, outward.y) || 1;
          const labelPos = {
            x: handle.p.x + (outward.x / len) * 30,
            y: handle.p.y + (outward.y / len) * 30 + 6,
          };
          return (
            <g
              key={handle.kind}
              className={`trig-handle${dragging === handle.kind ? " is-active" : ""}`}
              tabIndex={0}
              role={handle.role}
              aria-label={handle.aria}
              aria-orientation={handle.orient}
              aria-valuemin={handle.role === "slider" ? handle.min : undefined}
              aria-valuemax={handle.role === "slider" ? handle.max : undefined}
              aria-valuenow={handle.role === "slider" ? Math.round(handle.now * 100) / 100 : undefined}
              aria-valuetext={handle.role === "slider" ? `${handle.text} ${formatValue(handle.now, 2)} grid units` : undefined}
              onPointerDown={(event) => handlePointerDown(event, handle.kind)}
              onPointerMove={(event) => handlePointerMove(event, handle.kind)}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onKeyDown={(event) => handleKeyDown(event, handle.kind)}
            >
              <circle className="trig-handle-hit" cx={handle.p.x} cy={handle.p.y} r={34} fill="transparent" aria-hidden="true" />
              <circle className="trig-handle-ring" cx={handle.p.x} cy={handle.p.y} r={23} fill="none" stroke="rgba(238,243,255,0)" strokeWidth={2.5} />
              <circle cx={handle.p.x} cy={handle.p.y} r={12} fill={handle.color} stroke={TONE.halo} strokeWidth={3} />
              <circle cx={handle.p.x} cy={handle.p.y} r={4} fill={TONE.halo} opacity={0.55} />
              <text x={labelPos.x} y={labelPos.y} textAnchor="middle" fontSize={21} fontWeight={800} fill={handle.color} {...HALO}>
                {handle.label}
              </text>
            </g>
          );
        })}
        <text x={24} y={30} fontSize={15} fontWeight={650} fill={TONE.muted}>
          Drag A, B, or C · each grid square = 1 unit
        </text>
      </svg>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Shared reference toggle
   -------------------------------------------------------------------------- */

function ReferenceToggle({
  reference,
  onChange,
  tri,
}: {
  reference: AcuteAngleName;
  onChange: (next: AcuteAngleName) => void;
  tri: RightTriangleState;
}) {
  return (
    <div className="trig-toggle-row" role="group" aria-label="Choose the reference angle">
      <button
        type="button"
        className={`geo-toggle trig-toggle${reference === "A" ? " is-active" : ""}`}
        aria-pressed={reference === "A"}
        onClick={() => onChange("A")}
      >
        Reference θ = ∠A · {formatValue(tri.A, 1)}°
      </button>
      <button
        type="button"
        className={`geo-toggle trig-toggle${reference === "B" ? " is-active" : ""}`}
        aria-pressed={reference === "B"}
        onClick={() => onChange("B")}
      >
        Reference θ = ∠B · {formatValue(tri.B, 1)}°
      </button>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part A — Triangle explorer
   -------------------------------------------------------------------------- */

const SHAPE_PRESETS: { id: string; label: string; shape: LabShape }[] = [
  { id: "345", label: "3–4–5", shape: { cx: 6, cy: 2, a: 3, b: 4 } },
  { id: "scaled", label: "6–8–10", shape: { cx: 8.75, cy: 1.25, a: 6, b: 8 } },
  { id: "flip", label: "4–3–5", shape: { cx: 6, cy: 2, a: 4, b: 3 } },
  { id: "iso", label: "5–5–√50", shape: { cx: 7.25, cy: 1.75, a: 5, b: 5 } },
];

function ExplorerPanel({
  shape,
  setShape,
  reference,
  setReference,
}: {
  shape: LabShape;
  setShape: (next: LabShape) => void;
  reference: AcuteAngleName;
  setReference: (next: AcuteAngleName) => void;
}) {
  const tri = triFromShape(shape);
  const pctA = ((shape.a - MIN_LEG) / (MAX_LEG - MIN_LEG)) * 100;
  const pctB = ((shape.b - MIN_LEG) / (MAX_LEG - MIN_LEG)) * 100;
  const isDefault = shape.cx === DEFAULT_SHAPE.cx && shape.cy === DEFAULT_SHAPE.cy && shape.a === DEFAULT_SHAPE.a && shape.b === DEFAULT_SHAPE.b;

  const setLeg = (key: "a" | "b", raw: number) => {
    setShape(resizeShape(shape, key, raw));
  };

  return (
    <div className="lab-panel-body">
      <p className="prose">
        Drag any vertex of the right triangle. Vertex <strong>C</strong> keeps the 90° angle: drag
        it to move the whole triangle without changing its shape. Drag <strong>A</strong> left or
        right to change the horizontal leg, and drag <strong>B</strong> up or down to change the
        vertical leg. Every side and angle is recalculated live, and the triangle always stays a
        valid right triangle inside the grid.
      </p>

      <div className="lab-layout">
        <div className="dark-canvas trig-canvas-card trig-lab-board-card">
          <div className="diagram-head">
            <span className="canvas-eyebrow">Trigonometry Lab · Part A</span>
            <span className="canvas-badge">Drag the vertices</span>
          </div>
          <TrigBoard shape={shape} onChange={setShape} reference={reference} />
          <p className="geo-canvas-hint trig-board-hint">
            Mouse and touch both work. Or focus a vertex with Tab and use the arrow keys: 0.25 units
            per press, or 0.5 with Shift. Vertex C moves the whole triangle. Each grid square is 1
            unit, and A, C share the bottom horizontal line while B, C share the right vertical
            line, so the angle at C is always exactly 90°.
          </p>
          {MINI_LEGEND}
        </div>

        <div className="lab-side trig-side-stack">
          <div className="info-card lab-readout">
            <div className="lab-readout-head">
              <h3 className="panel-title">Live measurements</h3>
              <span className="lab-unit-tag">grid units</span>
            </div>

            <ReferenceToggle reference={reference} onChange={setReference} tri={tri} />

            <div className="trig-lab-readout-grid">
              <div className="trig-lab-metric">
                <span className="trig-lab-metric-label">Leg a = BC <em>({reference === "A" ? "opposite" : "adjacent"})</em></span>
                <strong style={{ color: "var(--trig-opposite)" }}>{formatValue(tri.a, 2)}</strong>
              </div>
              <div className="trig-lab-metric">
                <span className="trig-lab-metric-label">Leg b = AC <em>({reference === "A" ? "adjacent" : "opposite"})</em></span>
                <strong style={{ color: "var(--trig-adjacent)" }}>{formatValue(tri.b, 2)}</strong>
              </div>
              <div className="trig-lab-metric">
                <span className="trig-lab-metric-label">Hypotenuse c = AB</span>
                <strong style={{ color: "var(--trig-hypotenuse)" }}>{formatValue(tri.c, 3)}</strong>
              </div>
              <div className="trig-lab-metric">
                <span className="trig-lab-metric-label">Right angle ∠C</span>
                <strong>90°</strong>
              </div>
              <div className={`trig-lab-metric${reference === "A" ? " is-ref" : ""}`}>
                <span className="trig-lab-metric-label">Angle ∠A</span>
                <strong>{formatValue(tri.A, 1)}°</strong>
              </div>
              <div className={`trig-lab-metric${reference === "B" ? " is-ref" : ""}`}>
                <span className="trig-lab-metric-label">Angle ∠B</span>
                <strong>{formatValue(tri.B, 1)}°</strong>
              </div>
            </div>

            <p className="readout-footnote">
              Check: ∠A + ∠B = {formatValue(tri.A, 1)}° + {formatValue(tri.B, 1)}° = 90.0°. Also a² +
              b² = {formatValue(tri.a * tri.a + tri.b * tri.b, 2)} = c². Reference θ is the pink arc at
              vertex {reference}.
            </p>
          </div>

          <div className="lab-controls">
            <p className="lab-controls-title">Adjust the legs precisely</p>
            <div className="slider-row">
              <div className="slider-head">
                <div className="slider-name">
                  <span className="slider-letter trig-tone-opposite">a</span>
                  <span className="slider-hint">Vertical leg CB</span>
                </div>
                <span className="slider-value" aria-hidden="true">{formatValue(shape.a, 2)}</span>
              </div>
              <div className="slider-control">
                <span className="slider-bound" aria-hidden="true">{formatValue(MIN_LEG, 2)}</span>
                <input
                  type="range"
                  className="slider-input"
                  min={MIN_LEG}
                  max={MAX_LEG}
                  step={SNAP}
                  value={shape.a}
                  aria-label="Vertical leg a length in grid units"
                  aria-valuetext={`${formatValue(shape.a, 2)} grid units`}
                  onChange={(event) => setLeg("a", Number(event.target.value))}
                  style={{ "--slider-pct": `${clampValue(pctA, 0, 100)}%` } as CSSProperties}
                />
                <span className="slider-bound" aria-hidden="true">{formatValue(MAX_LEG, 2)}</span>
              </div>
            </div>
            <div className="slider-row">
              <div className="slider-head">
                <div className="slider-name">
                  <span className="slider-letter trig-tone-adjacent">b</span>
                  <span className="slider-hint">Horizontal leg AC</span>
                </div>
                <span className="slider-value" aria-hidden="true">{formatValue(shape.b, 2)}</span>
              </div>
              <div className="slider-control">
                <span className="slider-bound" aria-hidden="true">{formatValue(MIN_LEG, 2)}</span>
                <input
                  type="range"
                  className="slider-input"
                  min={MIN_LEG}
                  max={MAX_LEG}
                  step={SNAP}
                  value={shape.b}
                  aria-label="Horizontal leg b length in grid units"
                  aria-valuetext={`${formatValue(shape.b, 2)} grid units`}
                  onChange={(event) => setLeg("b", Number(event.target.value))}
                  style={{ "--slider-pct": `${clampValue(pctB, 0, 100)}%` } as CSSProperties}
                />
                <span className="slider-bound" aria-hidden="true">{formatValue(MAX_LEG, 2)}</span>
              </div>
            </div>
            <p className="lab-controls-note">
              Both legs can grow up to {MAX_LEG} units. If a longer leg would leave the grid, the
              triangle slides left or down just enough to stay inside it.
            </p>

            <div className="trig-lab-presets" role="group" aria-label="Triangle presets">
              {SHAPE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`calc-example trig-chip-btn${shape.cx === preset.shape.cx && shape.cy === preset.shape.cy && shape.a === preset.shape.a && shape.b === preset.shape.b ? " is-active" : ""}`}
                  onClick={() => setShape({ ...preset.shape })}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            {!isDefault && (
              <button type="button" className="button button-ghost trig-reset-btn" onClick={() => setShape({ ...DEFAULT_SHAPE })}>
                Reset to the 3–4–5 triangle
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part B — Side identification
   -------------------------------------------------------------------------- */

function SideIdPanel({
  shape,
  setShape,
  reference,
  setReference,
}: {
  shape: LabShape;
  setShape: (next: LabShape) => void;
  reference: AcuteAngleName;
  setReference: (next: AcuteAngleName) => void;
}) {
  const tri = triFromShape(shape);
  const rs = referenceSides(tri, reference);
  return (
    <div className="lab-panel-body">
      <p className="prose">
        The board colors each side by its job for the current reference angle. Switch between ∠A
        and ∠B below and watch the amber <strong>opposite</strong> and blue <strong>adjacent</strong>{" "}
        legs trade places. The green <strong>hypotenuse</strong> is always opposite the right angle,
        so it never changes its name or its color.
      </p>

      <div className="lab-layout">
        <div className="dark-canvas trig-canvas-card trig-lab-board-card">
          <div className="diagram-head">
            <span className="canvas-eyebrow">Trigonometry Lab · Part B</span>
            <span className="canvas-badge">Side identification</span>
          </div>
          <TrigBoard shape={shape} onChange={setShape} reference={reference} />
          {MINI_LEGEND}
        </div>

        <div className="lab-side trig-side-stack">
          <div className="info-card lab-readout">
            <h3 className="panel-title">Sides for reference angle θ = ∠{reference}</h3>
            <ReferenceToggle reference={reference} onChange={setReference} tri={tri} />

            <ul className="trig-side-id-list">
              <li className="trig-side-id-row is-opposite">
                <span className="trig-side-id-badge">Opposite</span>
                <div>
                  <strong>Side {rs.oppositeKey} ({rs.oppositeKey === "a" ? "BC" : "AC"}) = {formatValue(rs.opposite, 2)}</strong>
                  <span>Across from θ, touching the right angle at C and the other acute angle.</span>
                </div>
              </li>
              <li className="trig-side-id-row is-adjacent">
                <span className="trig-side-id-badge">Adjacent</span>
                <div>
                  <strong>Side {rs.adjacentKey} ({rs.adjacentKey === "a" ? "BC" : "AC"}) = {formatValue(rs.adjacent, 2)}</strong>
                  <span>Next to θ and part of the angle; it is a leg, not the hypotenuse.</span>
                </div>
              </li>
              <li className="trig-side-id-row is-hypotenuse">
                <span className="trig-side-id-badge">Hypotenuse</span>
                <div>
                  <strong>Side c (AB) = {formatValue(rs.hypotenuse, 2)}</strong>
                  <span>Across from the 90° angle at C. It stays the hypotenuse for either reference angle.</span>
                </div>
              </li>
            </ul>

            <p className="trig-live-sentence" aria-live="polite">
              With θ at <strong>{reference}</strong> ({formatValue(rs.angle, 1)}°): opposite ={" "}
              <strong className="trig-tone-opposite">side {rs.oppositeKey} ({formatValue(rs.opposite, 2)})</strong>,
              adjacent = <strong className="trig-tone-adjacent">side {rs.adjacentKey} ({formatValue(rs.adjacent, 2)})</strong>,
              hypotenuse = <strong className="trig-tone-hypotenuse">side c ({formatValue(rs.hypotenuse, 2)})</strong>.
            </p>
          </div>

          <div className="trig-note-card">
            <p>
              <strong>Try it:</strong> keep your eye on side <strong>c</strong> while you switch the
              reference angle. Only the two legs change labels. A leg is never the hypotenuse, and
              the hypotenuse is never opposite an acute angle.
            </p>
            <p>
              <strong>Check the labels:</strong> the acute angles are complementary, so θ and its
              partner add to 90°. The side opposite the larger acute angle is the longer leg.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part C — Live trigonometric ratios
   -------------------------------------------------------------------------- */

function LiveRatiosPanel({
  shape,
  setShape,
  reference,
  setReference,
}: {
  shape: LabShape;
  setShape: (next: LabShape) => void;
  reference: AcuteAngleName;
  setReference: (next: AcuteAngleName) => void;
}) {
  const tri = triFromShape(shape);
  const rs = referenceSides(tri, reference);
  const rows = [
    {
      id: "sin",
      name: "sin θ",
      mnemonic: "SOH",
      formula: "\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}",
      left: `\\dfrac{${rs.oppositeKey}}{c}`,
      fraction: `\\dfrac{${formatValue(rs.opposite, 2)}}{${formatValue(rs.hypotenuse, 2)}}`,
      value: rs.sin,
      width: rs.sin * 100,
    },
    {
      id: "cos",
      name: "cos θ",
      mnemonic: "CAH",
      formula: "\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}",
      left: `\\dfrac{${rs.adjacentKey}}{c}`,
      fraction: `\\dfrac{${formatValue(rs.adjacent, 2)}}{${formatValue(rs.hypotenuse, 2)}}`,
      value: rs.cos,
      width: rs.cos * 100,
    },
    {
      id: "tan",
      name: "tan θ",
      mnemonic: "TOA",
      formula: "\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}",
      left: `\\dfrac{${rs.oppositeKey}}{${rs.adjacentKey}}`,
      fraction: `\\dfrac{${formatValue(rs.opposite, 2)}}{${formatValue(rs.adjacent, 2)}}`,
      value: rs.tan,
      width: Math.min(100, rs.tan * 50),
    },
  ];

  return (
    <div className="lab-panel-body">
      <p className="prose">
        These are the live trigonometric ratios for the current triangle and reference angle.
        Change the triangle with the sliders below, or drag its vertices on the board. Watch what
        happens to the three values as the angle changes: they depend on the angle, not on the
        size.
      </p>

      <div className="lab-layout">
        <div className="dark-canvas trig-canvas-card trig-lab-board-card">
          <div className="diagram-head">
            <span className="canvas-eyebrow">Trigonometry Lab · Part C</span>
            <span className="canvas-badge">θ = ∠{reference} = {formatValue(rs.angle, 1)}°</span>
          </div>
          <TrigBoard shape={shape} onChange={setShape} reference={reference} />
          {MINI_LEGEND}
        </div>

        <div className="lab-side trig-side-stack">
          <div className="info-card lab-readout">
            <div className="lab-readout-head">
              <h3 className="panel-title">Live trigonometric ratios</h3>
              <span className="lab-unit-tag">updates live</span>
            </div>
            <ReferenceToggle reference={reference} onChange={setReference} tri={tri} />
            <div className="trig-live-ratio-list" aria-live="polite">
              {rows.map((row) => (
                <div className={`trig-live-ratio trig-live-${row.id}`} key={row.id}>
                  <div className="trig-live-ratio-head">
                    <span className="trig-live-ratio-name">{row.name} <em>{row.mnemonic}</em></span>
                    <strong>{formatRatio(row.value, 4)}</strong>
                  </div>
                  <Tex display>
                    {`${row.name} = ${row.left} = ${row.fraction} = ${formatRatio(row.value, 4)}`}
                  </Tex>
                  <div className="trig-ratio-bar" aria-hidden="true">
                    <span style={{ width: `${Math.max(2, Math.min(100, row.width))}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="readout-footnote">
              Ratios use the current dimensions: opposite {formatValue(rs.opposite, 2)}, adjacent{" "}
              {formatValue(rs.adjacent, 2)}, hypotenuse {formatValue(rs.hypotenuse, 2)}, at θ ={" "}
              {formatValue(rs.angle, 2)}°. Values are rounded to four decimal places for display;
              calculations use full precision.
            </p>
          </div>

          <div className="lab-controls">
            <p className="lab-controls-title">Change the triangle</p>
            <div className="slider-row">
              <div className="slider-head">
                <div className="slider-name">
                  <span className="slider-letter trig-tone-opposite">a</span>
                  <span className="slider-hint">Vertical leg CB</span>
                </div>
                <span className="slider-value" aria-hidden="true">{formatValue(shape.a, 2)}</span>
              </div>
              <div className="slider-control">
                <span className="slider-bound" aria-hidden="true">{formatValue(MIN_LEG, 2)}</span>
                <input
                  type="range"
                  className="slider-input"
                  min={MIN_LEG}
                  max={MAX_LEG}
                  step={SNAP}
                  value={shape.a}
                  aria-label="Vertical leg a length in grid units"
                  onChange={(event) => setShape(resizeShape(shape, "a", Number(event.target.value)))}
                  style={{ "--slider-pct": `${clampValue(((shape.a - MIN_LEG) / (MAX_LEG - MIN_LEG)) * 100, 0, 100)}%` } as CSSProperties}
                />
                <span className="slider-bound" aria-hidden="true">{formatValue(MAX_LEG, 2)}</span>
              </div>
            </div>
            <div className="slider-row">
              <div className="slider-head">
                <div className="slider-name">
                  <span className="slider-letter trig-tone-adjacent">b</span>
                  <span className="slider-hint">Horizontal leg AC</span>
                </div>
                <span className="slider-value" aria-hidden="true">{formatValue(shape.b, 2)}</span>
              </div>
              <div className="slider-control">
                <span className="slider-bound" aria-hidden="true">{formatValue(MIN_LEG, 2)}</span>
                <input
                  type="range"
                  className="slider-input"
                  min={MIN_LEG}
                  max={MAX_LEG}
                  step={SNAP}
                  value={shape.b}
                  aria-label="Horizontal leg b length in grid units"
                  onChange={(event) => setShape(resizeShape(shape, "b", Number(event.target.value)))}
                  style={{ "--slider-pct": `${clampValue(((shape.b - MIN_LEG) / (MAX_LEG - MIN_LEG)) * 100, 0, 100)}%` } as CSSProperties}
                />
                <span className="slider-bound" aria-hidden="true">{formatValue(MAX_LEG, 2)}</span>
              </div>
            </div>
            <p className="lab-controls-note">
              Try doubling both legs (for example 3, 4 → 6, 8). The triangle slides right and up
              automatically when needed. The values of sin θ, cos θ, and tan θ stay the same because
              θ stays the same.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part D — Ratio exploration with a fixed hypotenuse
   -------------------------------------------------------------------------- */

function RatioCurve({ angle, sin, cos, tan }: { angle: number; sin: number; cos: number; tan: number }) {
  const W = 380;
  const H = 224;
  const left = 46;
  const right = 358;
  const top = 22;
  const bottom = 186;
  const x = (deg: number) => left + (deg / 90) * (right - left);
  const y = (value: number) => bottom - (Math.min(2, Math.max(0, value)) / 2) * (bottom - top);

  const build = (fn: (deg: number) => number, maxDeg: number) => {
    const points: string[] = [];
    for (let deg = 0; deg <= maxDeg; deg += 1) {
      points.push(`${x(deg).toFixed(2)},${y(fn(deg)).toFixed(2)}`);
    }
    return points.join(" ");
  };
  const sinPath = build((deg) => Math.sin((deg * Math.PI) / 180), 90);
  const cosPath = build((deg) => Math.cos((deg * Math.PI) / 180), 90);
  const tanPath = build((deg) => Math.tan((deg * Math.PI) / 180), 63); // tan 63° ≈ 1.96, below the clipped top

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="trig-ratio-curve"
      role="img"
      aria-label={`Graph of sine, cosine, and tangent from 0 to 90 degrees. At theta equals ${angle} degrees, sine is ${formatRatio(sin, 4)}, cosine is ${formatRatio(cos, 4)}, and tangent is ${formatRatio(tan, 4)}. Tangent is clipped at 2 on this chart.`}
    >
      <rect x={0} y={0} width={W} height={H} rx={12} fill="#0b1322" />
      {/* Axes and grid */}
      {[0, 1, 2].map((tick) => (
        <g key={`y-${tick}`}>
          <line x1={left} y1={y(tick)} x2={right} y2={y(tick)} stroke="rgba(150,174,216,0.18)" strokeWidth={1} />
          <text x={left - 8} y={y(tick) + 4} textAnchor="end" fontSize={12} fill="#9fb0cf">{tick}</text>
        </g>
      ))}
      {[0, 45, 90].map((tick) => (
        <g key={`x-${tick}`}>
          <line x1={x(tick)} y1={top} x2={x(tick)} y2={bottom} stroke="rgba(150,174,216,0.18)" strokeWidth={1} />
          <text x={x(tick)} y={bottom + 18} textAnchor="middle" fontSize={12} fill="#9fb0cf">{tick}°</text>
        </g>
      ))}
      <line x1={left} y1={bottom} x2={right} y2={bottom} stroke="#9fb0cf" strokeWidth={1.4} />
      <line x1={left} y1={top} x2={left} y2={bottom} stroke="#9fb0cf" strokeWidth={1.4} />

      {/* Curves */}
      <polyline points={tanPath} fill="none" stroke="#3ddc97" strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={cosPath} fill="none" stroke="#5fa8ff" strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={sinPath} fill="none" stroke="#ffb547" strokeWidth={2.6} strokeLinecap="round" />

      {/* Current angle */}
      <line x1={x(angle)} y1={top} x2={x(angle)} y2={bottom} stroke="#ff8fab" strokeWidth={1.6} strokeDasharray="4 4" />
      <circle cx={x(angle)} cy={y(sin)} r={5} fill="#ffb547" stroke="#0b1322" strokeWidth={1.6} />
      <circle cx={x(angle)} cy={y(cos)} r={5} fill="#5fa8ff" stroke="#0b1322" strokeWidth={1.6} />
      <circle cx={x(angle)} cy={y(tan)} r={5} fill="#3ddc97" stroke="#0b1322" strokeWidth={1.6} />

      {/* Legend */}
      <g fontSize={12.5} fontWeight={700}>
        <circle cx={left + 10} cy={12} r={4} fill="#ffb547" />
        <text x={left + 20} y={16} fill="#ffb547">sin θ</text>
        <circle cx={left + 74} cy={12} r={4} fill="#5fa8ff" />
        <text x={left + 84} y={16} fill="#5fa8ff">cos θ</text>
        <circle cx={left + 138} cy={12} r={4} fill="#3ddc97" />
        <text x={left + 148} y={16} fill="#3ddc97">tan θ</text>
        <text x={right} y={16} textAnchor="end" fill="#9fb0cf" fontWeight={600}>tan clipped at 2</text>
      </g>
    </svg>
  );
}

/** Fixed view-box units per math unit so the drawn hypotenuse keeps its length as θ changes. */
const RATIO_EXPLORE_SCALE = 12.5;

function RatioExplorePanel() {
  const [hyp, setHyp] = useState(10);
  const [angle, setAngle] = useState(35);
  const tri = rightFromHypAngle(hyp, angle)!;
  const opposite = tri.a;
  const adjacent = tri.b;
  const sin = opposite / hyp;
  const cos = adjacent / hyp;
  const tan = opposite / adjacent;
  const hypPct = ((hyp - 5) / 10) * 100;
  const anglePct = ((angle - 5) / 80) * 100;

  return (
    <div className="lab-panel-body">
      <p className="prose">
        Fix the hypotenuse <Tex>{"H"}</Tex> at the value you choose, then change the angle{" "}
        <Tex>{"\\theta"}</Tex>. The hypotenuse keeps the same length and pivots around A, while the
        opposite side, the adjacent side, and all three ratios change with the angle. On the graph,
        the height of each curve at the dashed line is the current ratio.
      </p>

      <div className="lab-controls trig-ratio-explore-controls">
        <div className="slider-row">
          <div className="slider-head">
            <div className="slider-name">
              <span className="slider-letter trig-tone-hypotenuse">H</span>
              <span className="slider-hint">Fixed hypotenuse length</span>
            </div>
            <span className="slider-value" aria-hidden="true">H = {formatValue(hyp, 2)}</span>
          </div>
          <div className="slider-control">
            <span className="slider-bound" aria-hidden="true">5</span>
            <input
              type="range"
              className="slider-input"
              min={5}
              max={15}
              step={0.5}
              value={hyp}
              aria-label="Fixed hypotenuse length"
              aria-valuetext={`${formatValue(hyp, 2)} units`}
              onChange={(event) => setHyp(Number(event.target.value))}
              style={{ "--slider-pct": `${hypPct}%` } as CSSProperties}
            />
            <span className="slider-bound" aria-hidden="true">15</span>
          </div>
        </div>
        <div className="slider-row">
          <div className="slider-head">
            <div className="slider-name">
              <span className="slider-letter">θ</span>
              <span className="slider-hint">Reference angle at A</span>
            </div>
            <span className="slider-value" aria-hidden="true">θ = {angle}°</span>
          </div>
          <div className="slider-control">
            <span className="slider-bound" aria-hidden="true">5°</span>
            <input
              type="range"
              className="slider-input"
              min={5}
              max={85}
              step={1}
              value={angle}
              aria-label="Reference angle theta in degrees"
              aria-valuetext={`${angle} degrees`}
              onChange={(event) => setAngle(Number(event.target.value))}
              style={{ "--slider-pct": `${anglePct}%` } as CSSProperties}
            />
            <span className="slider-bound" aria-hidden="true">85°</span>
          </div>
        </div>
        <div className="trig-lab-presets" role="group" aria-label="Angle presets for ratio exploration">
          {[30, 45, 60].map((value) => (
            <button
              key={value}
              type="button"
              className={`calc-example trig-chip-btn${angle === value ? " is-active" : ""}`}
              onClick={() => setAngle(value)}
            >
              θ = {value}°
            </button>
          ))}
        </div>
      </div>

      <div className="trig-explore-two">
        <div className="dark-canvas trig-canvas-card">
          <div className="diagram-head">
            <span className="canvas-eyebrow">Fixed hypotenuse exploration</span>
            <span className="canvas-badge">H = {formatValue(hyp, 2)}</span>
          </div>
          <RightTriangleDiagram
            a={opposite}
            b={adjacent}
            reference="A"
            highlight={{ opposite: true, adjacent: true, hypotenuse: true }}
            sideText={{
              a: `opp = ${formatValue(opposite, 2)}`,
              b: `adj = ${formatValue(adjacent, 2)}`,
              c: `H = ${formatValue(hyp, 2)}`,
            }}
            angleText={{ A: `${angle}°`, B: null }}
            vertexLabels={{ A: null, B: null, C: null }}
            width={380}
            height={300}
            fixedScale={RATIO_EXPLORE_SCALE}
            anchor="bottom-left"
            ariaLabel={`A right triangle with hypotenuse ${formatValue(hyp, 2)}, reference angle theta ${angle} degrees, opposite side ${formatValue(opposite, 2)}, and adjacent side ${formatValue(adjacent, 2)}. The drawing uses a fixed scale: the hypotenuse pivots around A with the same drawn length as the angle changes, and gets longer only when H increases.`}
          />
          <p className="trig-canvas-hint">
            Drawn to a fixed scale. The hypotenuse keeps the same drawn length and pivots around A
            as θ changes. The opposite side grows and the adjacent side shrinks, while H stays
            fixed.
          </p>
        </div>

        <div className="trig-side-stack">
          <div className="trig-calc-card trig-ratio-explore-readout" aria-live="polite">
            <p className="trig-calc-title">At θ = {angle}° with H = {formatValue(hyp, 2)}</p>
            <div className="trig-explore-values">
              <div className="trig-explore-value">
                <span>Opposite = H sin θ</span>
                <strong className="trig-tone-opposite">
                  {formatValue(hyp, 2)} × sin {angle}° = {formatValue(opposite, 3)}
                </strong>
              </div>
              <div className="trig-explore-value">
                <span>Adjacent = H cos θ</span>
                <strong className="trig-tone-adjacent">
                  {formatValue(hyp, 2)} × cos {angle}° = {formatValue(adjacent, 3)}
                </strong>
              </div>
              <div className="trig-explore-value">
                <span>sin θ = opposite / H</span>
                <strong className="trig-tone-opposite">{formatRatio(sin, 4)}</strong>
              </div>
              <div className="trig-explore-value">
                <span>cos θ = adjacent / H</span>
                <strong className="trig-tone-adjacent">{formatRatio(cos, 4)}</strong>
              </div>
              <div className="trig-explore-value">
                <span>tan θ = opposite / adjacent</span>
                <strong className="trig-tone-hypotenuse">{formatRatio(tan, 4)}</strong>
              </div>
            </div>
          </div>

          <div className="trig-curve-card">
            <RatioCurve angle={angle} sin={sin} cos={cos} tan={tan} />
            <p className="trig-calc-note">
              As θ increases from 5° to 85°: <strong>sin θ</strong> rises from near 0 to near 1;{" "}
              <strong>cos θ</strong> falls from near 1 to near 0; <strong>tan θ</strong> rises from
              near 0 and grows without limit near 90°. Changing H scales both legs but leaves the
              three ratios unchanged.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part E — Special angle presets
   -------------------------------------------------------------------------- */

type SpecialAngleId = 30 | 45 | 60;

const SPECIAL_LABELS: Record<SpecialAngleId, { a: string; b: string; c: string }> = {
  30: { a: "1", b: "√3", c: "2" },
  45: { a: "1", b: "1", c: "√2" },
  60: { a: "√3", b: "1", c: "2" },
};

/** Plain-language exact values for screen readers and text-based checks. */
const SPECIAL_SPOKEN: Record<SpecialAngleId, { sin: string; cos: string; tan: string }> = {
  30: { sin: "1 over 2", cos: "square root of 3 over 2", tan: "square root of 3 over 3" },
  45: { sin: "square root of 2 over 2", cos: "square root of 2 over 2", tan: "1" },
  60: { sin: "square root of 3 over 2", cos: "1 over 2", tan: "square root of 3" },
};

function SpecialAnglesPanel() {
  const [angle, setAngle] = useState<SpecialAngleId>(30);
  const special = getSpecialAngle(angle)!;
  const tri = rightFromHypAngle(special.diagram.hypotenuse, angle)!;
  const labels = SPECIAL_LABELS[angle];

  return (
    <div className="lab-panel-body">
      <p className="prose">
        Three angles appear again and again in geometry and physics: 30°, 45°, and 60°. Their
        exact ratios come from two simple shapes you already know: half an equilateral triangle,
        and half a square. Choose an angle to see the triangle, the exact ratios, and where they
        come from.
      </p>

      <div className="trig-special-tabs" role="group" aria-label="Choose a special angle">
        {SPECIAL_ANGLES.map((item) => (
          <button
            key={item.angle}
            type="button"
            className={`geo-toggle trig-toggle trig-special-tab${angle === item.angle ? " is-active" : ""}`}
            aria-pressed={angle === item.angle}
            onClick={() => setAngle(item.angle as SpecialAngleId)}
          >
            {item.angle}°
          </button>
        ))}
      </div>

      <div className="trig-explore-two">
        <div className="dark-canvas trig-canvas-card">
          <div className="diagram-head">
            <span className="canvas-eyebrow">Special angle · {angle}°</span>
            <span className="canvas-badge">Exact sides</span>
          </div>
          <RightTriangleDiagram
            a={tri.a}
            b={tri.b}
            reference="A"
            highlight={{ opposite: true, adjacent: true, hypotenuse: true }}
            sideText={{ a: labels.a, b: labels.b, c: labels.c }}
            angleText={{ A: `${angle}°`, B: `${90 - angle}°` }}
            width={460}
            height={300}
            ariaLabel={`A right triangle for the special angle ${angle} degrees, with opposite side ${labels.a}, adjacent side ${labels.b}, and hypotenuse ${labels.c}. The drawing is scaled to fit; the side labels are exact.`}
          />
          <p className="trig-canvas-hint">
            Scaled to fit the canvas; the labels are exact lengths. For {angle}°, the exact sides are
            opposite {labels.a}, adjacent {labels.b}, hypotenuse {labels.c}. The other acute angle is{" "}
            {90 - angle}°.
          </p>
        </div>

        <div className="trig-side-stack">
          <div className="trig-special-card">
            <div className="trig-special-head">
              <span className="pill pill-accent">{angle}° · exact ratios</span>
              <span className="trig-deg-badge">θ = {angle}°</span>
            </div>
            <div className="trig-special-table-wrap">
              <table className="trig-special-table">
                <thead>
                  <tr>
                    <th scope="col">Ratio</th>
                    <th scope="col">Exact</th>
                    <th scope="col">Decimal</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">sin {angle}°</th>
                    <td aria-label={`sine ${angle} degrees equals ${SPECIAL_SPOKEN[angle].sin}`}><Tex>{`\\sin ${angle}^\\circ = ${special.sinTex}`}</Tex></td>
                    <td>{formatRatio(special.sinValue, 4)}</td>
                  </tr>
                  <tr>
                    <th scope="row">cos {angle}°</th>
                    <td aria-label={`cosine ${angle} degrees equals ${SPECIAL_SPOKEN[angle].cos}`}><Tex>{`\\cos ${angle}^\\circ = ${special.cosTex}`}</Tex></td>
                    <td>{formatRatio(special.cosValue, 4)}</td>
                  </tr>
                  <tr>
                    <th scope="row">tan {angle}°</th>
                    <td aria-label={`tangent ${angle} degrees equals ${SPECIAL_SPOKEN[angle].tan}`}><Tex>{`\\tan ${angle}^\\circ = ${special.tanTex}`}</Tex></td>
                    <td>{formatRatio(special.tanValue, 4)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="trig-calc-note">
              Exact values are shown as fractions and radicals. The decimal column is rounded; use
              the exact form in algebra unless a decimal is requested.
            </p>
          </div>

          <div className="trig-note-card">
            <p><strong>Where these values come from</strong></p>
            <p>{special.derivation}</p>
            {angle === 30 && (
              <p>
                Shortcut: in a 30–60–90 triangle, the sides are always in the ratio{" "}
                <Tex>{"1 : \\sqrt{3} : 2"}</Tex>, with 1 opposite 30°, √3 opposite 60°, and 2 as the
                hypotenuse.
              </p>
            )}
            {angle === 45 && (
              <p>
                Shortcut: a 45–45–90 triangle is isosceles. Its legs are equal, so tangent is{" "}
                <Tex>{"\\frac{1}{1} = 1"}</Tex>, and the hypotenuse is always a leg times{" "}
                <Tex>{"\\sqrt{2}"}</Tex>.
              </p>
            )}
            {angle === 60 && (
              <p>
                Shortcut: 60° is the complement of 30°, so its sine equals cos 30° and its cosine
                equals sin 30°. The triangle is the same half-equilateral triangle, viewed from the
                other acute angle.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="callout callout-accent">
        <span className="callout-mark" aria-hidden="true">△</span>
        <div>
          <p className="callout-title">Derive them, do not just memorize them</p>
          <p className="callout-text">
            <RichText text="Every entry in the table can be rebuilt in seconds. Half an equilateral triangle of side 2 gives the $30^\circ$ and $60^\circ$ ratios: hypotenuse 2, short leg 1, altitude $\sqrt{3}$. Half a unit square gives the $45^\circ$ ratios: legs 1 and hypotenuse $\sqrt{2}$. If you forget a value, sketch the shape and read the sides." />
          </p>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Lab shell with accessible tabs
   -------------------------------------------------------------------------- */

type LabTab = "a" | "b" | "c" | "d" | "e";

const TABS: { id: LabTab; label: string; short: string }[] = [
  { id: "a", label: "Explorer", short: "Triangle explorer" },
  { id: "b", label: "Sides", short: "Side identification" },
  { id: "c", label: "Ratios", short: "Live ratios" },
  { id: "d", label: "Angle", short: "Ratio exploration" },
  { id: "e", label: "Special", short: "30° · 45° · 60°" },
];

export function TrigLab() {
  const [tab, setTab] = useState<LabTab>("a");
  const [shape, setShape] = useState<LabShape>(DEFAULT_SHAPE);
  const [reference, setReference] = useState<AcuteAngleName>("A");
  const tabRefs = useRef<Record<LabTab, HTMLButtonElement | null>>({
    a: null,
    b: null,
    c: null,
    d: null,
    e: null,
  });

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = TABS.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = TABS[nextIndex];
    setTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <section className="lesson-section trig-section trig-lab-section" aria-labelledby="trig-lab-title">
      <header className="part-header">
        <p className="eyebrow">07 — Interactive Trigonometry Lab</p>
        <h1 id="trig-lab-title" className="part-title">Interactive Trigonometry Lab</h1>
        <p className="part-lead">
          The centerpiece of the lesson. Build right triangles, identify opposite and adjacent for
          either acute angle, read live sine, cosine, and tangent values, vary an angle with a
          fixed hypotenuse, and derive the exact ratios for 30°, 45°, and 60°.
        </p>
      </header>

      <div className="lab-tabs trig-lab-tabs" role="tablist" aria-label="Trigonometry Lab activities">
        {TABS.map((item, index) => {
          const selected = item.id === tab;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[item.id] = node;
              }}
              id={`trig-lab-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`trig-lab-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={`lab-tab${selected ? " is-active" : ""}`}
              onClick={() => setTab(item.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="lab-tab-letter">{item.id.toUpperCase()}</span>
              <span className="lab-tab-text">
                <span className="lab-tab-label">{item.label}</span>
                <span className="lab-tab-sub">{item.short}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`trig-lab-panel-${tab}`}
        role="tabpanel"
        aria-labelledby={`trig-lab-tab-${tab}`}
        className="lab-panel"
      >
        {tab === "a" && (
          <ExplorerPanel
            shape={shape}
            setShape={setShape}
            reference={reference}
            setReference={setReference}
          />
        )}
        {tab === "b" && (
          <SideIdPanel
            shape={shape}
            setShape={setShape}
            reference={reference}
            setReference={setReference}
          />
        )}
        {tab === "c" && (
          <LiveRatiosPanel
            shape={shape}
            setShape={setShape}
            reference={reference}
            setReference={setReference}
          />
        )}
        {tab === "d" && <RatioExplorePanel />}
        {tab === "e" && <SpecialAnglesPanel />}
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">What the lab shows</h3>
        <ul className="summary-list">
          <li><RichText text="A right triangle is determined by its two legs. Dragging a vertex changes the legs, the hypotenuse, and both acute angles together, while the right angle stays 90°." /></li>
          <li><RichText text="Switching the reference angle swaps opposite and adjacent but never changes the hypotenuse. Consequently $\sin A = \cos B$, $\cos A = \sin B$, and $\tan A = 1/\tan B$." /></li>
          <li><RichText text="The ratios depend only on the angle. With a fixed hypotenuse, opposite $= H\sin\theta$ and adjacent $= H\cos\theta$; changing $H$ scales the sides but not the ratios." /></li>
          <li><RichText text="The special angles 30°, 45°, and 60° have exact ratios derived from half an equilateral triangle and half a square." /></li>
        </ul>
      </div>
    </section>
  );
}
