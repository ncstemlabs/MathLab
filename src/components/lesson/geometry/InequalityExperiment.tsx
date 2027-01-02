"use client";

import { useState, type CSSProperties } from "react";
import { RichText } from "@/components/ui/Math";
import {
  centroid,
  checkTriangleInequality,
  fitTriangleToSvg,
  formatNumber,
  triangleFromSSS,
  type Pt,
  type Triangle,
} from "@/lib/geometry";

type SideId = "a" | "b" | "c";

const SIDE_COLORS: Record<SideId, string> = {
  a: "#5fa8ff",
  b: "#ffb547",
  c: "#3ddc97",
};

const COLORS = {
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  halo: "#0b1322",
  text: "#eef3ff",
  pink: "#ff8fab",
  grid: "rgba(150, 174, 216, 0.12)",
};

const VIEW_W = 460;
const VIEW_H = 300;

const PRESETS: { id: string; label: string; a: number; b: number; c: number }[] = [
  { id: "valid-345", label: "Valid · 3, 4, 5", a: 3, b: 4, c: 5 },
  { id: "valid-567", label: "Valid · 5, 6, 7", a: 5, b: 6, c: 7 },
  { id: "degenerate-235", label: "Flat · 2, 3, 5", a: 2, b: 3, c: 5 },
  { id: "invalid-237", label: "Invalid · 2, 3, 7", a: 2, b: 3, c: 7 },
];

function labelPoint(mid: Pt, center: Pt, gap: number): Pt {
  const dx = mid.x - center.x;
  const dy = mid.y - center.y;
  const len = Math.hypot(dx, dy) || 1;
  return { x: mid.x + (dx / len) * gap, y: mid.y + (dy / len) * gap };
}

function ValidTriangle({ a, b, c }: { a: number; b: number; c: number }) {
  const raw = triangleFromSSS(a, b, c);
  if (!raw) return null;
  const tri = fitTriangleToSvg(raw, VIEW_W, VIEW_H, 56);
  const center = centroid(tri);

  const sides: { id: SideId; p1: Pt; p2: Pt; value: number }[] = [
    { id: "a", p1: tri.B, p2: tri.C, value: a },
    { id: "b", p1: tri.C, p2: tri.A, value: b },
    { id: "c", p1: tri.A, p2: tri.B, value: c },
  ];

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="geo-quiz-svg ineq-svg"
      role="img"
      aria-label={`A valid triangle with side lengths ${formatNumber(a)}, ${formatNumber(b)}, and ${formatNumber(c)}.`}
    >
      {sides.map((side) => (
        <line
          key={`edge-${side.id}`}
          x1={side.p1.x}
          y1={side.p1.y}
          x2={side.p2.x}
          y2={side.p2.y}
          stroke={SIDE_COLORS[side.id]}
          strokeWidth={3}
          strokeLinecap="round"
        />
      ))}

      {(["A", "B", "C"] as const).map((key) => {
        const p = tri[key];
        return (
          <g key={key}>
            <circle cx={p.x} cy={p.y} r={4.6} fill={COLORS.edge} stroke={COLORS.halo} strokeWidth={1.6} />
            <text
              x={p.x + (p.x - center.x) * 0.05}
              y={p.y + (p.y - center.y) * 0.05 + 4}
              textAnchor="middle"
              fontSize={11}
              fontWeight={650}
              fill={COLORS.muted}
              stroke={COLORS.halo}
              strokeWidth={4}
              strokeLinejoin="round"
              style={{ paintOrder: "stroke" }}
            >
              {key}
            </text>
          </g>
        );
      })}

      {sides.map((side) => {
        const mid = { x: (side.p1.x + side.p2.x) / 2, y: (side.p1.y + side.p2.y) / 2 };
        const pos = labelPoint(mid, center, 22);
        return (
          <text
            key={`label-${side.id}`}
            x={pos.x}
            y={pos.y + 4}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={SIDE_COLORS[side.id]}
            stroke={COLORS.halo}
            strokeWidth={4.5}
            strokeLinejoin="round"
            style={{ paintOrder: "stroke" }}
          >
            {side.id} = {formatNumber(side.value, 1)}
          </text>
        );
      })}
    </svg>
  );
}

function InvalidBars({
  longestId,
  longest,
  shorterIds,
  shorterSum,
  values,
  degenerate,
}: {
  longestId: SideId;
  longest: number;
  shorterIds: [SideId, SideId];
  shorterSum: number;
  values: Record<SideId, number>;
  degenerate: boolean;
}) {
  const x0 = 54;
  const maxSpan = VIEW_W - x0 - 46;
  const maxLen = Math.max(longest, shorterSum, 0.01);
  const scale = maxSpan / maxLen;
  const row1Y = 104;
  const row2Y = 198;
  const barH = 30;
  const first = shorterIds[0];
  const second = shorterIds[1];
  const firstW = values[first] * scale;
  const secondW = values[second] * scale;
  const longW = longest * scale;
  const xRef = x0 + longW;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="geo-quiz-svg ineq-svg"
      role="img"
      aria-label={`Bar comparison: the two shorter sides add to ${formatNumber(shorterSum, 1)}, which is ${degenerate ? "equal to" : "less than"} the longest side ${formatNumber(longest, 1)}. These lengths do not form a triangle.`}
    >
      <line x1={x0} y1={62} x2={x0} y2={252} stroke={COLORS.grid} strokeWidth={1.5} />
      <line x1={xRef} y1={62} x2={xRef} y2={252} stroke={COLORS.pink} strokeWidth={1.6} strokeDasharray="5 5" />
      <text x={xRef + 5} y={74} fontSize={10.5} fill={COLORS.pink}>
        longest
      </text>

      <text x={x0} y={row1Y - 14} fontSize={13} fontWeight={650} fill={COLORS.text}>
        {first} + {second} = {formatNumber(shorterSum, 1)}
      </text>
      <rect x={x0} y={row1Y} width={firstW} height={barH} rx={5} fill={SIDE_COLORS[first]} />
      <rect x={x0 + firstW} y={row1Y} width={secondW} height={barH} rx={5} fill={SIDE_COLORS[second]} />
      <text x={x0 + 10} y={row1Y + 20} fontSize={11.5} fontWeight={700} fill={COLORS.halo}>
        {first}
      </text>
      <text x={x0 + firstW + 10} y={row1Y + 20} fontSize={11.5} fontWeight={700} fill={COLORS.halo}>
        {second}
      </text>

      <text x={x0} y={row2Y - 14} fontSize={13} fontWeight={650} fill={COLORS.text}>
        {longestId} = {formatNumber(longest, 1)}
      </text>
      <rect x={x0} y={row2Y} width={longW} height={barH} rx={5} fill={SIDE_COLORS[longestId]} />
      <text x={x0 + 10} y={row2Y + 20} fontSize={11.5} fontWeight={700} fill={COLORS.halo}>
        {longestId}
      </text>

      <text
        x={VIEW_W / 2}
        y={281}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={650}
        fill={degenerate ? COLORS.muted : COLORS.pink}
      >
        {degenerate
          ? "The shorter sides only reach it: the figure is flat."
          : "The shorter sides do not reach the longest side."}
      </text>
    </svg>
  );
}

/** Interactive triangle inequality experiment with three side-length sliders. */
export function InequalityExperiment() {
  const [values, setValues] = useState<Record<SideId, number>>({ a: 5, b: 6, c: 7 });
  const result = checkTriangleInequality(values.a, values.b, values.c);

  const setSide = (id: SideId, next: number) => {
    setValues((prev) => ({ ...prev, [id]: next }));
  };

  return (
    <div className="ineq-experiment">
      <div className="dark-canvas geo-canvas-card ineq-canvas">
        <div className="diagram-head">
          <span className="canvas-eyebrow">Triangle inequality</span>
          <span className={`canvas-badge ${result.valid ? "ineq-badge-ok" : "ineq-badge-bad"}`}>
            {result.valid ? "Valid triangle" : result.degenerate ? "Flat: not a triangle" : "Not a triangle"}
          </span>
        </div>
        {result.valid ? (
          <ValidTriangle a={values.a} b={values.b} c={values.c} />
        ) : (
          <InvalidBars
            longestId={result.longestId}
            longest={result.longest}
            shorterIds={result.shorterIds}
            shorterSum={result.shorterSum}
            values={values}
            degenerate={result.degenerate}
          />
        )}
      </div>

      <div className="lab-controls ineq-controls">
        <div className="ineq-sliders">
          {(["a", "b", "c"] as const).map((id) => {
            const value = values[id];
            const percent = ((value - 1) / 11) * 100;
            return (
              <div className="slider-row" key={id}>
                <div className="slider-head">
                  <div className="slider-name">
                    <span className="slider-letter" style={{ color: SIDE_COLORS[id] }}>{id}</span>
                    <span className="slider-hint">Side {id}</span>
                  </div>
                  <span className="slider-value" aria-hidden="true">{formatNumber(value, 1)}</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound" aria-hidden="true">1</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={1}
                    max={12}
                    step={0.1}
                    value={value}
                    aria-label={`Side ${id} length`}
                    aria-valuetext={`${formatNumber(value, 1)}`}
                    onChange={(event) => setSide(id, Number(event.target.value))}
                    style={{ "--slider-pct": `${Math.min(100, Math.max(0, percent))}%` } as CSSProperties}
                  />
                  <span className="slider-bound" aria-hidden="true">12</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="angle-presets" role="group" aria-label="Side length presets">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="calc-example"
              onClick={() => setValues({ a: preset.a, b: preset.b, c: preset.c })}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className={`ineq-status ${result.valid ? "is-valid" : result.degenerate ? "is-flat" : "is-invalid"}`} role="status" aria-live="polite">
          <RichText
            text={
              result.valid
                ? "**Valid triangle.** All three inequalities hold: each pair of sides adds to more than the third side. The triangle diagram updates as you move the sliders."
                : result.degenerate
                  ? `**Not a triangle: the sides are flat.** The two shorter sides add to exactly the longest side: ${result.shorterIds[0]} + ${result.shorterIds[1]} = ${formatNumber(result.shorterSum, 1)} = ${result.longestId}. The sides lie on a straight line and the area is zero. The inequality must be strict: the sum must be greater than the third side.`
                  : `**Not a triangle.** The two shorter sides add to ${formatNumber(result.shorterSum, 1)}, which is less than the longest side ${formatNumber(result.longest, 1)} (${result.longestId}). They cannot reach each other to close the figure.`
            }
          />
        </div>

        <div className="ineq-checks" aria-label="Triangle inequality checks">
          {result.checks.map((check) => {
            const symbol = check.holds ? ">" : check.equality ? "=" : "<";
            return (
              <div key={check.id} className={`ineq-check ${check.holds ? "is-pass" : "is-fail"}`}>
                <span className="ineq-check-icon" aria-hidden="true">{check.holds ? "✓" : "✕"}</span>
                <span className="ineq-check-formula">{check.label}</span>
                <span className="ineq-check-values">
                  {formatNumber(check.x, 1)} + {formatNumber(check.y, 1)} = {formatNumber(check.sum, 1)} {symbol} {formatNumber(check.target, 1)}
                </span>
                <span className="ineq-check-verdict">{check.holds ? "holds" : check.equality ? "equal" : "fails"}</span>
              </div>
            );
          })}
        </div>

        <p className="lab-controls-note">
          The triangle inequality theorem requires the sum of any two sides to be strictly greater
          than the third side: a + b &gt; c, b + c &gt; a, and c + a &gt; b. If a sum equals the third
          side, the figure is a flat line, not a triangle.
        </p>
      </div>
    </div>
  );
}
