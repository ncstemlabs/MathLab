"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  ANGLE_TYPES,
  angleKindDescription,
  angleKindLabel,
  classifyAngle,
  degToRad,
  polarSvg,
  radToDeg,
  type AngleTypeInfo,
  type Pt,
} from "@/lib/geometry";

const VIEW_W = 520;
const VIEW_H = 380;
const CENTER: Pt = { x: 260, y: 190 };
const RAY_LEN = 150;
const ARC_R = 58;

const COLORS = {
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  halo: "#0b1322",
  blue: "#5fa8ff",
  amber: "#ffb547",
  green: "#3ddc97",
  purple: "#c08bff",
  pink: "#ff8fab",
};

const TYPE_COLORS: Record<AngleTypeInfo["id"], string> = {
  acute: COLORS.green,
  right: COLORS.blue,
  obtuse: COLORS.amber,
  straight: COLORS.purple,
  reflex: COLORS.pink,
  full: COLORS.green,
};

function AngleGlyph({ type }: { type: AngleTypeInfo }) {
  // The square viewBox keeps the vertex centred so every angle from 0° to 360° fits with a margin.
  const v = { x: 64, y: 54 };
  const r = 34;
  const sample = type.sample;
  const color = TYPE_COLORS[type.id];
  const end = polarSvg(v, r, sample);
  const arcR = 16;
  const startArc = polarSvg(v, arcR, 0);
  const endArc = polarSvg(v, arcR, sample);
  const large = sample > 180 ? 1 : 0;
  const arcD =
    sample >= 360
      ? ""
      : `M ${startArc.x.toFixed(2)} ${startArc.y.toFixed(2)} A ${arcR} ${arcR} 0 ${large} 0 ${endArc.x.toFixed(2)} ${endArc.y.toFixed(2)}`;
  const wedgeD =
    sample >= 360 || sample <= 0
      ? ""
      : `M ${v.x} ${v.y} L ${startArc.x.toFixed(2)} ${startArc.y.toFixed(2)} A ${arcR} ${arcR} 0 ${large} 0 ${endArc.x.toFixed(2)} ${endArc.y.toFixed(2)} Z`;

  return (
    <svg viewBox="24 14 80 80" className="angle-glyph" aria-hidden="true">
      <line
        x1={v.x}
        y1={v.y}
        x2={v.x + r}
        y2={v.y}
        stroke={COLORS.edge}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <line
        x1={v.x}
        y1={v.y}
        x2={end.x}
        y2={end.y}
        stroke={COLORS.edge}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      {sample >= 360 ? (
        <>
          <circle cx={v.x} cy={v.y} r={arcR} fill={`${color}22`} />
          <circle cx={v.x} cy={v.y} r={arcR} fill="none" stroke={color} strokeWidth={2.4} />
        </>
      ) : (
        <>
          {sample > 0 && <path d={wedgeD} fill={`${color}24`} />}
          {sample > 0 && <path d={arcD} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />}
        </>
      )}
      <circle cx={v.x} cy={v.y} r={3.6} fill={COLORS.edge} stroke={COLORS.halo} strokeWidth={1.5} />
    </svg>
  );
}

interface AngleCanvasProps {
  angle: number;
  onChange?: (next: number) => void;
  variant?: "basics" | "classify";
  ariaLabel?: string;
}

/** Controlled SVG angle diagram. Pass onChange to make the terminal ray draggable. */
export function AngleCanvas({ angle, onChange, variant = "basics", ariaLabel }: AngleCanvasProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef(false);
  const [dragging, setDragging] = useState(false);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg || !onChange) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const sx = ((clientX - rect.left) / rect.width) * VIEW_W;
    const sy = ((clientY - rect.top) / rect.height) * VIEW_H;
    const dx = sx - CENTER.x;
    const dy = CENTER.y - sy;
    if (Math.hypot(dx, dy) < 22) return;
    let deg = radToDeg(Math.atan2(dy, dx));
    if (deg < 0) deg += 360;
    let rounded = Math.round(deg);
    if (rounded >= 360) rounded = 0;
    onChange(rounded);
  };

  const onPointerDown = (event: PointerEvent<SVGSVGElement>) => {
    if (!onChange) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    draggingRef.current = true;
    setDragging(true);
    updateFromPointer(event.clientX, event.clientY);
  };

  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (!draggingRef.current) return;
    updateFromPointer(event.clientX, event.clientY);
  };

  const endDrag = (event: PointerEvent<SVGSVGElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const clamped = Math.min(360, Math.max(0, angle));
  const terminal = polarSvg(CENTER, RAY_LEN, clamped);
  const arcStart = polarSvg(CENTER, ARC_R, 0);
  const arcEnd = polarSvg(CENTER, ARC_R, clamped);
  const largeArc = clamped > 180 ? 1 : 0;
  const wedgeD =
    clamped <= 0
      ? ""
      : `M ${CENTER.x} ${CENTER.y} L ${arcStart.x.toFixed(2)} ${arcStart.y.toFixed(2)} A ${ARC_R} ${ARC_R} 0 ${largeArc} 0 ${arcEnd.x.toFixed(2)} ${arcEnd.y.toFixed(2)} Z`;
  const arcD =
    clamped <= 0
      ? ""
      : `M ${arcStart.x.toFixed(2)} ${arcStart.y.toFixed(2)} A ${ARC_R} ${ARC_R} 0 ${largeArc} 0 ${arcEnd.x.toFixed(2)} ${arcEnd.y.toFixed(2)}`;
  const labelPos = polarSvg(CENTER, 94, clamped / 2);
  const terminalMid = polarSvg(CENTER, 108, clamped);
  // Offset the terminal-side label to the outside of the swept sector.
  const labelOffset = {
    x: -Math.sin(degToRad(clamped)) * 15,
    y: -Math.cos(degToRad(clamped)) * 15,
  };

  const ticks = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className={`angle-canvas${dragging ? " is-dragging" : ""}${onChange ? " is-interactive" : ""}`}
      role="img"
      aria-label={
        ariaLabel ??
        `An angle with its vertex at the centre. The initial side points right and the terminal side is rotated ${Math.round(clamped)} degrees anticlockwise.`
      }
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* Protractor guide */}
      <circle cx={CENTER.x} cy={CENTER.y} r={RAY_LEN} fill="none" stroke="rgba(150, 174, 216, 0.2)" strokeWidth={1.2} />
      {ticks.map((tick) => {
        const major = tick % 90 === 0;
        const inner = polarSvg(CENTER, major ? RAY_LEN - 2 : RAY_LEN, tick);
        const outer = polarSvg(CENTER, RAY_LEN + (major ? 11 : 7), tick);
        return (
          <line
            key={tick}
            x1={inner.x}
            y1={inner.y}
            x2={outer.x}
            y2={outer.y}
            stroke={major ? "rgba(214, 226, 250, 0.62)" : "rgba(159, 176, 207, 0.42)"}
            strokeWidth={major ? 1.6 : 1}
            strokeLinecap="round"
          />
        );
      })}
      {[0, 90, 180, 270].map((tick) => {
        const p = polarSvg(CENTER, RAY_LEN + 24, tick);
        return (
          <text
            key={`deg-${tick}`}
            x={p.x}
            y={p.y + 4}
            textAnchor="middle"
            fontSize={11}
            fill={COLORS.muted}
          >
            {tick}°
          </text>
        );
      })}

      {/* Swept sector and arc */}
      {clamped > 0 && <path d={wedgeD} fill="rgba(95, 168, 255, 0.14)" />}
      {clamped > 0 && clamped < 360 && (
        <path d={arcD} fill="none" stroke={COLORS.blue} strokeWidth={3} strokeLinecap="round" />
      )}
      {clamped >= 360 && (
        <>
          <circle cx={CENTER.x} cy={CENTER.y} r={ARC_R} fill="rgba(95, 168, 255, 0.14)" />
          <circle cx={CENTER.x} cy={CENTER.y} r={ARC_R} fill="none" stroke={COLORS.blue} strokeWidth={3} />
        </>
      )}

      {/* Rays */}
      <line
        x1={CENTER.x}
        y1={CENTER.y}
        x2={CENTER.x + RAY_LEN}
        y2={CENTER.y}
        stroke={COLORS.edge}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      <line
        x1={CENTER.x}
        y1={CENTER.y}
        x2={terminal.x}
        y2={terminal.y}
        stroke={COLORS.blue}
        strokeWidth={3.4}
        strokeLinecap="round"
      />

      {/* Angle label */}
      <text
        x={labelPos.x}
        y={labelPos.y + 5}
        textAnchor="middle"
        fontSize={17}
        fontWeight={700}
        fill={COLORS.blue}
        stroke={COLORS.halo}
        strokeWidth={5}
        strokeLinejoin="round"
        style={{ paintOrder: "stroke" }}
      >
        {Math.round(clamped)}°
      </text>

      {/* Vertex */}
      <circle cx={CENTER.x} cy={CENTER.y} r={5} fill={COLORS.edge} stroke={COLORS.halo} strokeWidth={1.8} />

      {variant === "basics" && (
        <>
          <text x={CENTER.x - 12} y={CENTER.y + 28} textAnchor="end" fontSize={11.5} fill={COLORS.muted}>
            vertex
          </text>
          <text x={CENTER.x + 86} y={CENTER.y + 20} textAnchor="middle" fontSize={11.5} fill={COLORS.muted}>
            initial side
          </text>
          <text
            x={terminalMid.x + labelOffset.x}
            y={terminalMid.y + labelOffset.y + 4}
            textAnchor="middle"
            fontSize={11.5}
            fill={COLORS.blue}
          >
            terminal side
          </text>
        </>
      )}

      {/* Draggable terminal handle */}
      <circle
        cx={terminal.x}
        cy={terminal.y}
        r={18}
        fill="transparent"
        style={{ pointerEvents: onChange ? "all" : "none" }}
      />
      <circle
        cx={terminal.x}
        cy={terminal.y}
        r={9}
        fill={COLORS.blue}
        stroke={COLORS.halo}
        strokeWidth={2.4}
      />
      <circle cx={terminal.x} cy={terminal.y} r={3.2} fill={COLORS.halo} opacity={0.55} />
    </svg>
  );
}

function AngleSlider({
  angle,
  onChange,
  label,
}: {
  angle: number;
  onChange: (next: number) => void;
  label: string;
}) {
  const percent = (angle / 360) * 100;
  return (
    <div className="slider-row">
      <div className="slider-head">
        <div className="slider-name">
          <span className="slider-letter">θ</span>
          <span className="slider-hint">{label}</span>
        </div>
        <span className="slider-value" aria-hidden="true">
          {angle}°
        </span>
      </div>
      <div className="slider-control">
        <span className="slider-bound" aria-hidden="true">0°</span>
        <input
          type="range"
          className="slider-input"
          min={0}
          max={360}
          step={1}
          value={angle}
          aria-label="Angle measure in degrees"
          aria-valuetext={`${angle} degrees`}
          onChange={(event) => onChange(Number(event.target.value))}
          style={{ "--slider-pct": `${percent}%` } as CSSProperties}
        />
        <span className="slider-bound" aria-hidden="true">360°</span>
      </div>
    </div>
  );
}

function kindChipClass(angle: number): string {
  return `geo-chip geo-chip-${classifyAngle(angle)}`;
}

/** Part A explorer: a movable ray with labels for the vertex and both sides. */
export function AngleExplorer() {
  const [angle, setAngle] = useState(55);
  const kind = classifyAngle(angle);

  return (
    <div className="angle-explorer">
      <div className="dark-canvas geo-canvas-card">
        <div className="diagram-head">
          <span className="canvas-eyebrow">Interactive angle</span>
          <span className="canvas-badge">Drag the blue ray</span>
        </div>
        <AngleCanvas angle={angle} onChange={setAngle} variant="basics" />
      </div>
      <div className="angle-controls">
        <div className="angle-readout">
          <div>
            <span className="angle-readout-label">Angle measure</span>
            <span className="angle-readout-value">{angle}°</span>
          </div>
          <span className={kindChipClass(angle)}>{angleKindLabel(kind)}</span>
        </div>
        <AngleSlider angle={angle} onChange={setAngle} label="Drag the ray or use the slider" />
        <div className="angle-presets" role="group" aria-label="Angle presets">
          {[30, 55, 90, 130, 180, 250, 360].map((preset) => (
            <button
              key={preset}
              type="button"
              className={`calc-example${angle === preset ? " is-active" : ""}`}
              aria-pressed={angle === preset}
              onClick={() => setAngle(preset)}
            >
              {preset}°
            </button>
          ))}
        </div>
        <p className="lab-controls-note">
          Drag anywhere in the diagram to move the terminal side. The angle is measured
          anticlockwise from the initial side. A full turn is 360°.
        </p>
      </div>
    </div>
  );
}

/** Part B explorer: the six angle types linked to a live movable-ray diagram. */
export function AngleTypeExplorer() {
  const [angle, setAngle] = useState(55);
  const kind = classifyAngle(angle);
  const description = angleKindDescription(angle);

  return (
    <div className="angle-type-explorer">
      <div className="angle-type-grid" role="group" aria-label="Types of angles">
        {ANGLE_TYPES.map((type) => {
          const active = kind === type.id;
          return (
            <button
              key={type.id}
              type="button"
              className={`angle-type-card${active ? " is-active" : ""}`}
              aria-pressed={active}
              onClick={() => setAngle(type.sample)}
            >
              <span className="angle-type-glyph-wrap">
                <AngleGlyph type={type} />
              </span>
              <span className="angle-type-body">
                <span className="angle-type-name">{type.name}</span>
                <span className="angle-type-range">
                  <Tex>{type.rangeTex}</Tex>
                </span>
                <span className="angle-type-desc">{type.description}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="angle-explorer">
        <div className="dark-canvas geo-canvas-card">
          <div className="diagram-head">
            <span className="canvas-eyebrow">Angle explorer</span>
            <span className="canvas-badge">Drag the blue ray</span>
          </div>
          <AngleCanvas angle={angle} onChange={setAngle} variant="classify" />
        </div>
        <div className="angle-controls">
          <div className="angle-readout">
            <div>
              <span className="angle-readout-label">Angle measure</span>
              <span className="angle-readout-value">{angle}°</span>
            </div>
            <span className={kindChipClass(angle)}>{angleKindLabel(kind)}</span>
          </div>
          <p className="angle-live-desc" role="status" aria-live="polite">
            <RichText
              text={
                kind === "zero"
                  ? description
                  : `**${angleKindLabel(kind)}**: ${description} The range is $${ANGLE_TYPES.find((t) => t.id === kind)?.rangeTex ?? ""}$.`
              }
            />
          </p>
          <AngleSlider angle={angle} onChange={setAngle} label="Drag the ray or use the slider" />
          <div className="angle-presets" role="group" aria-label="Angle presets">
            {[35, 90, 125, 180, 235, 360].map((preset) => (
              <button
                key={preset}
                type="button"
                className="calc-example"
                onClick={() => setAngle(preset)}
              >
                {preset}°
              </button>
            ))}
          </div>
          <p className="lab-controls-note">
            Pick a type card above to load its example, or drag the ray yourself and watch the
            classification change.
          </p>
        </div>
      </div>
    </div>
  );
}
