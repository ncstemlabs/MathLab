"use client";

import { useState } from "react";
import { Math as Tex } from "@/components/ui/Math";
import { circleEquation, formatNumber, type Point } from "@/lib/circles";
import { C, polarSvg, type SvgPoint } from "./visual";

const W = 680;
const H = 460;

const PRESETS = [
  { label: "Origin, r = 4", h: 0, k: 0, r: 4, id: "origin" },
  { label: "(2, −3), r = 5", h: 2, k: -3, r: 5, id: "shifted" },
  { label: "(−3, 2), r = 3", h: -3, k: 2, r: 3, id: "negative" },
  { label: "(4, 3), r = 6", h: 4, k: 3, r: 6, id: "large" },
];

export function EquationLab() {
  const [h, setH] = useState(2);
  const [k, setK] = useState(-3);
  const [radius, setRadius] = useState(5);

  const center: Point = { x: h, y: k };
  const equation = circleEquation(center, radius);
  if (!equation) return null;

  const pad = 2;
  const xMin = Math.min(-2, Math.floor(h - radius - pad));
  const xMax = Math.max(2, Math.ceil(h + radius + pad));
  const yMin = Math.min(-2, Math.floor(k - radius - pad));
  const yMax = Math.max(2, Math.ceil(k + radius + pad));
  const left = 24;
  const right = W - 24;
  const top = 16;
  const bottom = H - 34;
  const scale = Math.min((right - left) / (xMax - xMin), (bottom - top) / (yMax - yMin));
  const plotW = (xMax - xMin) * scale;
  const plotH = (yMax - yMin) * scale;
  const ox = left + (right - left - plotW) / 2;
  const oy = top + (bottom - top - plotH) / 2;
  const toSvg = (x: number, y: number): SvgPoint => ({
    x: ox + (x - xMin) * scale,
    y: oy + (yMax - y) * scale,
  });
  const O = toSvg(h, k);
  const origin = toSvg(0, 0);
  const rPointMath = polarSvg({ x: 0, y: 0 }, radius, 35);
  const rPoint = toSvg(h + rPointMath.x, k - rPointMath.y);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let x = xMin; x <= xMax; x += 1) xs.push(x);
  for (let y = yMin; y <= yMax; y += 1) ys.push(y);
  const labelStep = scale < 21 ? 2 : 1;

  return (
    <div className="ci-lab-card" data-testid="equation-lab">
      <p className="prose ci-lab-lead">
        Move the circle on the coordinate plane. Changing h slides the centre left or right; changing k slides it down or
        up; changing r grows or shrinks the circle. Watch the standard equation update immediately. Remember that the
        right side is r², not r, and the signs inside the brackets are opposite to the coordinates of the centre.
      </p>

      <div className="ci-preset-row">
        <span className="sd-small-note">Examples:</span>
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`sd-chip${h === preset.h && k === preset.k && radius === preset.r ? " is-active" : ""}`}
            onClick={() => {
              setH(preset.h);
              setK(preset.k);
              setRadius(preset.r);
            }}
            data-testid={`equation-preset-${preset.id}`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="ci-lab-layout">
        <div className="dark-canvas ci-lab-canvas">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="ci-equation-svg"
            role="img"
            aria-label={`Coordinate plane showing a circle with centre (${formatNumber(h, 1)}, ${formatNumber(k, 1)}) and radius ${formatNumber(radius, 1)}. Its standard equation is ${equation.plain}.`}
          >
            <defs>
              <clipPath id="ci-equation-lab-clip">
                <rect x={12} y={12} width={W - 24} height={H - 24} rx={16} />
              </clipPath>
            </defs>
            <rect x={12} y={12} width={W - 24} height={H - 24} rx={16} fill="rgba(255,255,255,0.025)" />
            <g clipPath="url(#ci-equation-lab-clip)">
              {xs.map((x) => {
                const a = toSvg(x, yMin);
                const b = toSvg(x, yMax);
                return <line key={`gx-${x}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={x === 0 ? C.axis : C.grid} strokeWidth={x === 0 ? 1.7 : 1} />;
              })}
              {ys.map((y) => {
                const a = toSvg(xMin, y);
                const b = toSvg(xMax, y);
                return <line key={`gy-${y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={y === 0 ? C.axis : C.grid} strokeWidth={y === 0 ? 1.7 : 1} />;
              })}
              <circle cx={O.x} cy={O.y} r={radius * scale} fill="rgba(255,181,71,0.09)" stroke={C.amber} strokeWidth={3} />
              <line x1={O.x} y1={O.y} x2={rPoint.x} y2={rPoint.y} stroke={C.blue} strokeWidth={3} strokeLinecap="round" />
              <circle cx={rPoint.x} cy={rPoint.y} r={4.2} fill={C.blue} stroke={C.halo} strokeWidth={1.4} />
            </g>
            {xs.filter((x) => x % labelStep === 0).map((x) => (
              <text key={`xl-${x}`} x={toSvg(x, 0).x} y={Math.min(H - 16, Math.max(top + 14, origin.y + 17))} textAnchor="middle" fontSize={10} fill={C.muted}>
                {x}
              </text>
            ))}
            {ys.filter((y) => y % labelStep === 0).map((y) => (
              <text key={`yl-${y}`} x={Math.max(left + 12, Math.min(right - 12, origin.x - 9))} y={toSvg(0, y).y + 4} textAnchor="end" fontSize={10} fill={C.muted}>
                {y}
              </text>
            ))}
            <circle cx={O.x} cy={O.y} r={5.2} fill={C.purple} stroke={C.halo} strokeWidth={1.6} />
            <text
              x={O.x - 10}
              y={O.y + 20}
              textAnchor="end"
              fontSize={12.5}
              fontWeight={750}
              fill={C.purple}
              stroke={C.halo}
              strokeWidth={4}
              style={{ paintOrder: "stroke" }}
            >
              ({formatNumber(h, 1)}, {formatNumber(k, 1)})
            </text>
            <text
              x={(O.x + rPoint.x) / 2 + 8}
              y={(O.y + rPoint.y) / 2 - 10}
              fontSize={13}
              fontWeight={800}
              fill={C.blue}
              stroke={C.halo}
              strokeWidth={4}
              style={{ paintOrder: "stroke" }}
            >
              r = {formatNumber(radius, 1)}
            </text>
            <text x={right - 10} y={Math.min(bottom - 8, Math.max(top + 16, origin.y - 9))} textAnchor="end" fontSize={11} fill={C.muted}>x</text>
            <text x={Math.min(right - 12, Math.max(left + 12, origin.x + 10))} y={top + 18} fontSize={11} fill={C.muted}>y</text>
          </svg>
        </div>

        <div className="ci-lab-panel">
          <div className="info-card ci-control-card">
            <h3 className="panel-title">Move and resize the circle</h3>
            <label className="ci-field" htmlFor="ci-eq-h">
              <span className="sd-field-label">Centre x-coordinate h = {formatNumber(h, 1)}</span>
              <input id="ci-eq-h" type="range" min={-6} max={6} step={0.5} value={h} onChange={(event) => setH(Number(event.target.value))} className="ci-range" data-testid="equation-h" />
            </label>
            <label className="ci-field" htmlFor="ci-eq-k">
              <span className="sd-field-label">Centre y-coordinate k = {formatNumber(k, 1)}</span>
              <input id="ci-eq-k" type="range" min={-6} max={6} step={0.5} value={k} onChange={(event) => setK(Number(event.target.value))} className="ci-range" data-testid="equation-k" />
            </label>
            <label className="ci-field" htmlFor="ci-eq-r">
              <span className="sd-field-label">Radius r = {formatNumber(radius, 1)}</span>
              <input id="ci-eq-r" type="range" min={1} max={7} step={0.5} value={radius} onChange={(event) => setRadius(Number(event.target.value))} className="ci-range" data-testid="equation-r" />
            </label>
          </div>

          <div className="info-card ci-equation-live" aria-live="polite">
            <span className="pill pill-accent">Standard equation</span>
            <div className="ci-equation-live-math" data-testid="equation-standard">
              <Tex display>{equation.latex}</Tex>
            </div>
            <p className="sd-small-note">
              Worked values: <Tex>{`h = ${formatNumber(h, 1)}`}</Tex>, <Tex>{`k = ${formatNumber(k, 1)}`}</Tex>,{" "}
              <Tex>{`r^2 = ${formatNumber(radius, 1)}^2 = ${formatNumber(radius * radius, 2)}`}</Tex>. The brackets put{" "}
              <Tex>{`x - (${formatNumber(h, 1)})`}</Tex> and <Tex>{`y - (${formatNumber(k, 1)})`}</Tex>.
            </p>
            <div className="ci-general-form" data-testid="equation-general">
              <span className="sd-field-label">Expanded form</span>
              <Tex>{equation.generalLatex}</Tex>
            </div>
          </div>
        </div>
      </div>

      <div className="ci-stat-grid ci-stat-grid-4">
        <div className="ci-stat-card">
          <span className="ci-stat-label">Centre (h, k)</span>
          <strong className="ci-stat-value ci-stat-value-sm" data-testid="equation-center-value">
            ({formatNumber(h, 1)}, {formatNumber(k, 1)})
          </strong>
          <span className="ci-stat-sub">inside the brackets: (x − h), (y − k)</span>
        </div>
        <div className="ci-stat-card">
          <span className="ci-stat-label">Radius r</span>
          <strong className="ci-stat-value" data-testid="equation-radius-value">{formatNumber(radius, 1)}</strong>
          <span className="ci-stat-sub">must be positive</span>
        </div>
        <div className="ci-stat-card">
          <span className="ci-stat-label">Radius squared r²</span>
          <strong className="ci-stat-value" data-testid="equation-r2-value">{formatNumber(radius * radius, 2)}</strong>
          <span className="ci-stat-sub">right side of the equation</span>
        </div>
        <div className="ci-stat-card">
          <span className="ci-stat-label">Diameter</span>
          <strong className="ci-stat-value" data-testid="equation-diameter-value">{formatNumber(2 * radius, 1)}</strong>
          <span className="ci-stat-sub">d = 2r</span>
        </div>
      </div>
    </div>
  );
}
