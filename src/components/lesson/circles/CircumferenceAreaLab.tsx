"use client";

import { useState } from "react";
import { Math as Tex } from "@/components/ui/Math";
import { circleMetrics, formatNumber, piForm } from "@/lib/circles";
import { C } from "./visual";

const W = 680;
const H = 420;
const CX = 152;
const CY = 200;
const MAX_R = 12;
const CIRCLE_SCALE = 12.2;
const BAR_MAX = 292;
const BAR_X = 342;

export function CircumferenceAreaLab() {
  const [radius, setRadius] = useState(4);
  const metrics = circleMetrics(radius);
  if (!metrics) return null;
  const rPx = radius * CIRCLE_SCALE;
  const cInfo = piForm(metrics.circumference);
  const aInfo = piForm(metrics.area);
  const linearFrac = Math.min(1, radius / MAX_R);
  const areaFrac = Math.min(1, (radius / MAX_R) ** 2);
  const cBar = BAR_MAX * linearFrac;
  const aBar = BAR_MAX * areaFrac;

  return (
    <div className="ci-lab-card" data-testid="circumference-area-lab">
      <p className="prose ci-lab-lead">
        Change the radius and compare circumference with area. Circumference grows in step with the radius, so it is linear.
        Area depends on the radius squared, so it grows much faster. The bars are each scaled to the largest circle shown
        (r = 12), which makes the different growth rates easy to see.
      </p>

      <div className="ci-preset-row">
        <span className="sd-small-note">Compare growth:</span>
        {[1, 2, 4, 8].map((preset) => (
          <button
            key={preset}
            type="button"
            className={`sd-chip${radius === preset ? " is-active" : ""}`}
            onClick={() => setRadius(preset)}
            data-testid={`measure-preset-${preset}`}
          >
            r = {preset}
          </button>
        ))}
        <span className="sd-small-note">Doubling r doubles C but multiplies A by 4.</span>
      </div>

      <div className="dark-canvas ci-lab-canvas">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="ci-measure-svg"
          role="img"
          aria-label={`Circle of radius ${formatNumber(radius, 2)}. Diameter ${formatNumber(metrics.diameter, 2)}. Circumference about ${formatNumber(metrics.circumference, 2)}. Area about ${formatNumber(metrics.area, 2)}. The circumference bar fills ${Math.round(linearFrac * 100)} percent and the area bar fills ${Math.round(areaFrac * 100)} percent of the full-scale bars.`}
        >
          <circle cx={CX} cy={CY} r={rPx} fill="rgba(255,181,71,0.08)" stroke={C.amber} strokeWidth={2.8} />
          <line x1={CX} y1={CY} x2={CX + rPx} y2={CY} stroke={C.blue} strokeWidth={3} strokeLinecap="round" />
          <line x1={CX - rPx} y1={CY} x2={CX + rPx} y2={CY} stroke={C.green} strokeWidth={1.4} strokeDasharray="5 5" />
          <circle cx={CX} cy={CY} r={4.5} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
          <text x={CX - 10} y={CY + 18} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.edge}>O</text>
          <text x={CX + rPx / 2} y={CY - 10} textAnchor="middle" fontSize={12.5} fontWeight={750} fill={C.blue}>r = {formatNumber(radius, 2)}</text>
          <text x={CX} y={CY + rPx + 28} textAnchor="middle" fontSize={12} fontWeight={650} fill={C.green}>d = {formatNumber(metrics.diameter, 2)}</text>

          <text x={BAR_X} y={72} fontSize={13} fontWeight={750} fill={C.blue}>C = 2πr (linear in r)</text>
          <rect x={BAR_X} y={84} width={BAR_MAX} height={26} rx={9} fill="rgba(255,255,255,0.07)" stroke={C.muted} strokeWidth={1.1} />
          <rect x={BAR_X} y={84} width={Math.max(3, cBar)} height={26} rx={9} fill="rgba(95,168,255,0.72)" stroke={C.blue} strokeWidth={1.5} />
          <text x={BAR_X} y={134} fontSize={14} fontWeight={750} fill={C.edge} data-testid="measure-circ">
            C = {cInfo.exact ? `${cInfo.exact} ≈ ${cInfo.approx}` : cInfo.approx}
          </text>
          <text x={BAR_X} y={154} fontSize={11.5} fill={C.muted}>Substitute: 2π({formatNumber(radius, 2)}) = {formatNumber(metrics.circumference, 2)}</text>

          <text x={BAR_X} y={210} fontSize={13} fontWeight={750} fill={C.amber}>A = πr² (quadratic in r)</text>
          <rect x={BAR_X} y={222} width={BAR_MAX} height={26} rx={9} fill="rgba(255,255,255,0.07)" stroke={C.muted} strokeWidth={1.1} />
          <rect x={BAR_X} y={222} width={Math.max(3, aBar)} height={26} rx={9} fill="rgba(255,181,71,0.72)" stroke={C.amber} strokeWidth={1.5} />
          <text x={BAR_X} y={272} fontSize={14} fontWeight={750} fill={C.edge} data-testid="measure-area">
            A = {aInfo.exact ? `${aInfo.exact} ≈ ${aInfo.approx}` : aInfo.approx}
          </text>
          <text x={BAR_X} y={292} fontSize={11.5} fill={C.muted}>Substitute: π({formatNumber(radius, 2)})² = {formatNumber(metrics.area, 2)}</text>

          <line x1={BAR_X} y1={326} x2={BAR_X + BAR_MAX} y2={326} stroke={C.muted} strokeWidth={1} />
          <text x={BAR_X} y={350} fontSize={11} fill={C.soft}>
            Circle is to scale; bars are normalised to r = 12.
          </text>
          <text x={BAR_X} y={368} fontSize={11} fill={C.soft}>
            C fills {Math.round(linearFrac * 100)}%, A fills {Math.round(areaFrac * 100)}% of their full-scale bars.
          </text>
          <text x={BAR_X} y={386} fontSize={11} fill={C.soft}>
            At r = 12: C = 24π ≈ 75.40; A = 144π ≈ 452.39.
          </text>
          <text x={BAR_X} y={404} fontSize={11} fill={C.soft}>
            Area grows much faster than circumference.
          </text>
        </svg>
      </div>

      <div className="ci-lab-panel ci-lab-panel-wide">
        <div className="info-card ci-control-card">
          <label className="ci-field" htmlFor="ci-measure-radius">
            <span className="sd-field-label">Radius r = {formatNumber(radius, 2)}</span>
            <input
              id="ci-measure-radius"
              type="range"
              min={0.5}
              max={MAX_R}
              step={0.5}
              value={radius}
              onChange={(event) => setRadius(Number(event.target.value))}
              className="ci-range"
              data-testid="measure-radius"
            />
          </label>
          <div className="ci-formula-sub ci-formula-sub-strong">
            <Tex display>{`C = 2\\pi(${formatNumber(radius, 2)}) ${cInfo.exact ? `= ${cInfo.exact}` : ""} \\approx ${formatNumber(metrics.circumference, 2)}`}</Tex>
            <Tex display>{`A = \\pi(${formatNumber(radius, 2)})^2 ${aInfo.exact ? `= ${aInfo.exact}` : ""} \\approx ${formatNumber(metrics.area, 2)}`}</Tex>
          </div>
        </div>
        <div className="ci-stat-grid ci-stat-grid-4">
          <div className="ci-stat-card">
            <span className="ci-stat-label">Radius</span>
            <strong className="ci-stat-value" data-testid="measure-radius-value">{formatNumber(radius, 2)}</strong>
            <span className="ci-stat-sub">half the diameter</span>
          </div>
          <div className="ci-stat-card">
            <span className="ci-stat-label">Diameter</span>
            <strong className="ci-stat-value" data-testid="measure-diameter-value">{formatNumber(metrics.diameter, 2)}</strong>
            <span className="ci-stat-sub">d = 2r</span>
          </div>
          <div className="ci-stat-card">
            <span className="ci-stat-label">Circumference</span>
            <strong className="ci-stat-value ci-stat-value-sm" data-testid="measure-circ-value">
              {cInfo.exact ?? "—"}
            </strong>
            <span className="ci-stat-sub">≈ {formatNumber(metrics.circumference, 2)} units</span>
          </div>
          <div className="ci-stat-card">
            <span className="ci-stat-label">Area</span>
            <strong className="ci-stat-value ci-stat-value-sm" data-testid="measure-area-value">
              {aInfo.exact ?? "—"}
            </strong>
            <span className="ci-stat-sub">≈ {formatNumber(metrics.area, 2)} square units</span>
          </div>
        </div>
      </div>
    </div>
  );
}
