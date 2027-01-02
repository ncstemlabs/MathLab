"use client";

import { useState, type CSSProperties } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { arcInfo, polarSvg, type Pt } from "@/lib/geometry";

const COLORS = {
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  halo: "#0b1322",
  blue: "#5fa8ff",
  amber: "#ffb547",
  pink: "#ff8fab",
};

function wedgePath(center: Pt, radius: number, startDeg: number, endDeg: number): string {
  const start = polarSvg(center, radius, startDeg);
  const end = polarSvg(center, radius, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${center.x} ${center.y} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${large} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

/* --------------------------------------------------------------------------
   Part C: complementary and supplementary diagram
   -------------------------------------------------------------------------- */

function PairDiagram({ kind, angleA }: { kind: "complementary" | "supplementary"; angleA: number }) {
  const total = kind === "complementary" ? 90 : 180;
  const angleB = total - angleA;
  const width = 320;
  const height = 224;
  const v: Pt = { x: 160, y: 178 };
  const r = 114;
  const arcR = 40;
  const midRay = polarSvg(v, r, angleA);
  const finalRay = polarSvg(v, r, total);
  const eastRay = polarSvg(v, r, 0);
  const arcA = arcInfo(v, polarSvg(v, arcR, 0), polarSvg(v, arcR, angleA), arcR, 17);
  const arcB = arcInfo(v, polarSvg(v, arcR, angleA), polarSvg(v, arcR, total), arcR, 17);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="angle-pair-svg"
      role="img"
      aria-label={`Two adjacent angles A and B. Angle A is ${angleA} degrees and angle B is ${angleB} degrees. Together they make ${total} degrees.`}
    >
      <path d={wedgePath(v, arcR, 0, angleA)} fill="rgba(95, 168, 255, 0.2)" />
      <path d={wedgePath(v, arcR, angleA, total)} fill="rgba(255, 181, 71, 0.2)" />
      <path d={arcA.d} fill="none" stroke={COLORS.blue} strokeWidth={2.8} strokeLinecap="round" />
      <path d={arcB.d} fill="none" stroke={COLORS.amber} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={v.x} y1={v.y} x2={eastRay.x} y2={eastRay.y} stroke={COLORS.edge} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={v.x} y1={v.y} x2={midRay.x} y2={midRay.y} stroke={COLORS.edge} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={v.x} y1={v.y} x2={finalRay.x} y2={finalRay.y} stroke={COLORS.edge} strokeWidth={2.8} strokeLinecap="round" />
      {kind === "complementary" && (
        <path
          d={`M ${v.x + 12} ${v.y} L ${v.x + 12} ${v.y - 12} L ${v.x} ${v.y - 12}`}
          fill="none"
          stroke={COLORS.edge}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <text x={arcA.label.x} y={arcA.label.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={COLORS.blue} stroke={COLORS.halo} strokeWidth={5} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>
        A = {angleA}°
      </text>
      <text x={arcB.label.x} y={arcB.label.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={COLORS.amber} stroke={COLORS.halo} strokeWidth={5} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>
        B = {angleB}°
      </text>
      <circle cx={v.x} cy={v.y} r={4.6} fill={COLORS.edge} stroke={COLORS.halo} strokeWidth={1.6} />
    </svg>
  );
}

interface PairPanelProps {
  kind: "complementary" | "supplementary";
  angle: number;
  onChange: (next: number) => void;
}

function PairPanel({ kind, angle, onChange }: PairPanelProps) {
  const total = kind === "complementary" ? 90 : 180;
  const max = kind === "complementary" ? 89 : 179;
  const other = total - angle;
  const percent = ((angle - 1) / (max - 1)) * 100;
  const title = kind === "complementary" ? "Complementary angles" : "Supplementary angles";
  const formula = kind === "complementary" ? "A + B = 90^\\circ" : "A + B = 180^\\circ";

  return (
    <article className="angle-pair-card">
      <header className="angle-pair-head">
        <div>
          <h3 className="panel-title">{title}</h3>
          <div className="angle-pair-formula">
            <Tex>{formula}</Tex>
          </div>
        </div>
        <span className={`geo-chip ${kind === "complementary" ? "geo-chip-right" : "geo-chip-straight"}`}>
          {kind === "complementary" ? "Makes a right angle" : "Makes a straight angle"}
        </span>
      </header>

      <div className="dark-canvas geo-canvas-card">
        <PairDiagram kind={kind} angleA={angle} />
      </div>

      <div className="angle-pair-equation" aria-live="polite">
        <span className="angle-pair-a">{angle}°</span>
        <span className="angle-pair-op">+</span>
        <span className="angle-pair-b">{other}°</span>
        <span className="angle-pair-op">=</span>
        <span className="angle-pair-total">{total}°</span>
      </div>

      <div className="slider-row">
        <div className="slider-head">
          <div className="slider-name">
            <span className="slider-letter">A</span>
            <span className="slider-hint">Move angle A; angle B updates</span>
          </div>
          <span className="slider-value" aria-hidden="true">{angle}°</span>
        </div>
        <div className="slider-control">
          <span className="slider-bound" aria-hidden="true">1°</span>
          <input
            type="range"
            className="slider-input"
            min={1}
            max={max}
            step={1}
            value={angle}
            aria-label={`Angle A in the ${kind} pair`}
            aria-valuetext={`${angle} degrees`}
            onChange={(event) => onChange(Number(event.target.value))}
            style={{ "--slider-pct": `${Math.min(100, Math.max(0, percent))}%` } as CSSProperties}
          />
          <span className="slider-bound" aria-hidden="true">{max}°</span>
        </div>
      </div>
    </article>
  );
}

/** Interactive complementary and supplementary pair panels. */
export function AnglePairLab() {
  const [compA, setCompA] = useState(37);
  const [suppA, setSuppA] = useState(124);

  return (
    <div className="angle-pair-grid">
      <PairPanel kind="complementary" angle={compA} onChange={setCompA} />
      <PairPanel kind="supplementary" angle={suppA} onChange={setSuppA} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part D: vertical, adjacent and linear pairs at intersecting lines
   -------------------------------------------------------------------------- */

type PairKey = "v13" | "v24" | "l12" | "l34";

const PAIR_OPTIONS: { id: PairKey; label: string }[] = [
  { id: "v13", label: "Vertical: ∠1 and ∠3" },
  { id: "v24", label: "Vertical: ∠2 and ∠4" },
  { id: "l12", label: "Linear pair: ∠1 and ∠2" },
  { id: "l34", label: "Linear pair: ∠3 and ∠4" },
];

const PAIR_ACTIVE: Record<PairKey, number[]> = {
  v13: [1, 3],
  v24: [2, 4],
  l12: [1, 2],
  l34: [3, 4],
};

function verticalPairMessage(pair: PairKey, theta: number): string {
  const acute = theta;
  const obtuse = 180 - theta;
  if (pair === "v13") {
    return `∠1 = ∠3 = ${acute}°. Both are supplementary to ∠2, so ∠1 + ∠2 = 180° and ∠2 + ∠3 = 180°. Subtracting the same angle from both equations gives ∠1 = ∠3.`;
  }
  if (pair === "v24") {
    return `∠2 = ∠4 = ${obtuse}°. Both are supplementary to ∠1, so ∠2 + ∠1 = 180° and ∠1 + ∠4 = 180°. Subtracting the same angle from both equations gives ∠2 = ∠4.`;
  }
  if (pair === "l12") {
    return `∠1 and ∠2 are adjacent angles that form a linear pair along the horizontal line. Together they make a straight angle: ∠1 + ∠2 = ${acute}° + ${obtuse}° = 180°.`;
  }
  return `∠3 and ∠4 are adjacent angles that form a linear pair along the horizontal line. Together they make a straight angle: ∠3 + ∠4 = ${acute}° + ${obtuse}° = 180°.`;
}

/** Interactive intersecting-lines diagram with highlighted angle pairs. */
export function VerticalAnglesLab() {
  const [theta, setTheta] = useState(60);
  const [pair, setPair] = useState<PairKey>("v13");
  const percent = ((theta - 20) / 60) * 100;

  const width = 560;
  const height = 320;
  const center: Pt = { x: 280, y: 160 };
  const lineHalf = 208;
  const slantHalf = 160;
  const upRight = polarSvg(center, slantHalf, theta);
  const downLeft = polarSvg(center, slantHalf, theta + 180);
  const arcR = 44;

  const sectors: { num: number; start: number; end: number; value: number }[] = [
    { num: 1, start: 0, end: theta, value: theta },
    { num: 2, start: theta, end: 180, value: 180 - theta },
    { num: 3, start: 180, end: 180 + theta, value: theta },
    { num: 4, start: 180 + theta, end: 360, value: 180 - theta },
  ];
  const active = PAIR_ACTIVE[pair];
  const activeIsLinear = pair === "l12" || pair === "l34";

  return (
    <div className="vertical-lab">
      <div className="dark-canvas geo-canvas-card">
        <div className="diagram-head">
          <span className="canvas-eyebrow">Intersecting lines</span>
          <span className="canvas-badge">Four angles at one vertex</span>
        </div>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="vertical-svg"
          role="img"
          aria-label={`Two straight lines cross. The acute angles are ${theta} degrees and the obtuse angles are ${180 - theta} degrees.`}
        >
          {/* Lines */}
          <line x1={center.x - lineHalf} y1={center.y} x2={center.x + lineHalf} y2={center.y} stroke={COLORS.edge} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={downLeft.x} y1={downLeft.y} x2={upRight.x} y2={upRight.y} stroke={COLORS.edge} strokeWidth={2.8} strokeLinecap="round" />

          {sectors.map((sector) => {
            const startPoint = polarSvg(center, arcR, sector.start);
            const endPoint = polarSvg(center, arcR, sector.end);
            const arc = arcInfo(center, startPoint, endPoint, arcR, 20);
            const isActive = active.includes(sector.num);
            const color = !isActive
              ? "rgba(159, 176, 207, 0.45)"
              : activeIsLinear
                ? sector.num === active[0]
                  ? COLORS.blue
                  : COLORS.amber
                : pair === "v13"
                  ? COLORS.blue
                  : COLORS.amber;
            return (
              <g key={sector.num}>
                {isActive && (
                  <path d={wedgePath(center, arcR, sector.start, sector.end)} fill={color} opacity={0.18} />
                )}
                <path d={arc.d} fill="none" stroke={color} strokeWidth={isActive ? 3 : 1.8} strokeLinecap="round" />
                <text
                  x={arc.label.x}
                  y={arc.label.y - 2}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight={650}
                  fill={isActive ? color : COLORS.muted}
                  stroke={COLORS.halo}
                  strokeWidth={4}
                  strokeLinejoin="round"
                  style={{ paintOrder: "stroke" }}
                >
                  ∠{sector.num}
                </text>
                <text
                  x={arc.label.x}
                  y={arc.label.y + 12}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={700}
                  fill={isActive ? color : COLORS.edge}
                  stroke={COLORS.halo}
                  strokeWidth={4}
                  strokeLinejoin="round"
                  style={{ paintOrder: "stroke" }}
                >
                  {sector.value}°
                </text>
              </g>
            );
          })}

          <circle cx={center.x} cy={center.y} r={4.6} fill={COLORS.edge} stroke={COLORS.halo} strokeWidth={1.6} />
        </svg>
      </div>

      <div className="vertical-controls">
        <div className="slider-row">
          <div className="slider-head">
            <div className="slider-name">
              <span className="slider-letter">θ</span>
              <span className="slider-hint">Rotate the second line</span>
            </div>
            <span className="slider-value" aria-hidden="true">{theta}°</span>
          </div>
          <div className="slider-control">
            <span className="slider-bound" aria-hidden="true">20°</span>
            <input
              type="range"
              className="slider-input"
              min={20}
              max={80}
              step={1}
              value={theta}
              aria-label="Acute angle between the intersecting lines"
              aria-valuetext={`${theta} degrees`}
              onChange={(event) => setTheta(Number(event.target.value))}
              style={{ "--slider-pct": `${percent}%` } as CSSProperties}
            />
            <span className="slider-bound" aria-hidden="true">80°</span>
          </div>
        </div>

        <div className="angle-values-grid" aria-label="Angle measures">
          {sectors.map((sector) => (
            <span
              key={sector.num}
              className={`angle-value-chip${active.includes(sector.num) ? " is-active" : ""}`}
            >
              <span className="angle-value-name">∠{sector.num}</span>
              <span className="angle-value-num">{sector.value}°</span>
            </span>
          ))}
        </div>

        <div className="angle-pair-options" role="group" aria-label="Highlight an angle pair">
          {PAIR_OPTIONS.map((option) => {
            const isActive = pair === option.id;
            return (
              <button
                key={option.id}
                type="button"
                className={`geo-toggle${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => setPair(option.id)}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="angle-pair-reason" role="status" aria-live="polite">
          <RichText text={verticalPairMessage(pair, theta)} />
        </div>
      </div>
    </div>
  );
}
