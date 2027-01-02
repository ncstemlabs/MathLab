"use client";

import { useState, type FormEvent } from "react";
import { Math as Tex } from "@/components/ui/Math";
import {
  arcMetrics,
  arcTypeLabel,
  formatNumber,
  parseDecimal,
  parseRadians,
  piForm,
  toDegrees,
  toRadians,
} from "@/lib/circles";
import { arcPath, C, cornerArcPath, polarSvg, sectorPath, type SvgPoint } from "./visual";

const W = 640;
const H = 400;
const O: SvgPoint = { x: 320, y: 198 };
const R = 130;
const TAU = Math.PI * 2;

type Unit = "deg" | "rad";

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

function radianTextForDeg(deg: number): string {
  if (!Number.isFinite(deg)) return "0";
  const rounded = Math.round(deg);
  if (Math.abs(deg - rounded) < 1e-8) {
    const sign = rounded < 0 ? "-" : "";
    const n0 = Math.abs(rounded);
    const g = gcd(n0, 180);
    const n = n0 / g;
    const d = 180 / g;
    if (d === 1) return `${sign}${n === 1 ? "" : n}pi`;
    return `${sign}${n === 1 ? "" : n}pi/${d}`;
  }
  return formatNumber(toRadians(deg), 5);
}

function fractionText(deg: number): { exact: string | null; decimal: string } {
  const decimal = formatNumber(deg / 360, 4);
  const rounded = Math.round(deg);
  if (Math.abs(deg - rounded) > 1e-6) return { exact: null, decimal };
  const g = gcd(rounded, 360);
  return { exact: `${rounded / g}/${360 / g}`, decimal };
}

const DEG_PRESETS = [0, 30, 45, 60, 90, 120, 180, 270, 360];
const RAD_PRESETS = [
  { deg: 0, label: "0" },
  { deg: 30, label: "π/6" },
  { deg: 45, label: "π/4" },
  { deg: 60, label: "π/3" },
  { deg: 90, label: "π/2" },
  { deg: 120, label: "2π/3" },
  { deg: 180, label: "π" },
  { deg: 270, label: "3π/2" },
  { deg: 360, label: "2π" },
];

export function ArcSectorLab() {
  const [radius, setRadius] = useState(6);
  const [thetaDeg, setThetaDeg] = useState(120);
  const [unit, setUnit] = useState<Unit>("deg");
  const [draft, setDraft] = useState("120");
  const [error, setError] = useState<string | null>(null);

  const metrics = arcMetrics(radius, thetaDeg);
  if (!metrics) return null;
  const info = piForm(metrics.arcLength);
  const areaInfo = piForm(metrics.sectorArea);
  const frac = fractionText(thetaDeg);
  const thetaRad = metrics.thetaRad;
  const start = polarSvg(O, R, 0);
  const end = polarSvg(O, R, thetaDeg);
  const angleLabel = polarSvg(O, 64, thetaDeg / 2);
  const sectorLabel = polarSvg(O, R * 0.62, thetaDeg / 2);
  const thetaDisplay =
    unit === "deg" ? `${formatNumber(thetaDeg, 1)}°` : `${formatNumber(thetaRad, 3)} rad`;

  const setFromSlider = (deg: number) => {
    setThetaDeg(deg);
    setDraft(unit === "deg" ? formatNumber(deg, 1) : radianTextForDeg(deg));
    setError(null);
  };

  const switchUnit = (next: Unit) => {
    if (next === unit) return;
    setUnit(next);
    setDraft(next === "deg" ? formatNumber(thetaDeg, 2) : radianTextForDeg(thetaDeg));
    setError(null);
  };

  const applyAngle = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (unit === "deg") {
      const parsed = parseDecimal(draft);
      if (!parsed.ok) {
        setError(parsed.error);
        return;
      }
      const value = parsed.value as number;
      if (value < 0 || value > 360) {
        setError("The central angle must be from 0° to 360°.");
        return;
      }
      setThetaDeg(value);
      setDraft(formatNumber(value, 2));
      setError(null);
    } else {
      const parsed = parseRadians(draft);
      if (!parsed.ok) {
        setError(parsed.error);
        return;
      }
      const rad = parsed.value as number;
      if (rad < -1e-9 || rad > TAU + 1e-9) {
        setError("The central angle must be from 0 to 2π radians.");
        return;
      }
      const deg = Math.max(0, Math.min(360, toDegrees(rad)));
      setThetaDeg(deg);
      setDraft(radianTextForDeg(deg));
      setError(null);
    }
  };

  const choosePreset = (deg: number) => {
    setThetaDeg(deg);
    setDraft(unit === "deg" ? String(deg) : radianTextForDeg(deg));
    setError(null);
  };

  return (
    <div className="ci-lab-card" data-testid="arc-sector-lab">
      <p className="prose ci-lab-lead">
        Explore the link between a central angle, its arc, and its sector. Set the radius and choose any angle from 0° to
        360°. Switch between degrees and radians: the picture stays the same, while the readouts and formulas change to
        match the unit. In radians mode you can type exact values such as <Tex>{"\\pi/2"}</Tex> or <Tex>{"2\\pi/3"}</Tex>.
      </p>

      <div className="ci-lab-layout">
        <div className="dark-canvas ci-lab-canvas">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="ci-arc-svg"
            role="img"
            aria-label={`Circle radius ${formatNumber(radius, 2)} with central angle ${formatNumber(thetaDeg, 1)} degrees, or ${formatNumber(thetaRad, 4)} radians. Arc length ${formatNumber(metrics.arcLength, 3)}. Sector area ${formatNumber(metrics.sectorArea, 3)}. Fraction of the circle ${frac.decimal}.`}
          >
            <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={C.muted} strokeWidth={2.2} />
            {thetaDeg > 0 && (
              <>
                <path
                  d={sectorPath(O, R, 0, thetaDeg)}
                  fill={thetaDeg > 180 ? "rgba(192,139,255,0.22)" : "rgba(95,168,255,0.22)"}
                />
                <path
                  d={arcPath(O, R, 0, thetaDeg)}
                  fill="none"
                  stroke={C.amber}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </>
            )}
            {thetaDeg > 0 && thetaDeg < 360 && (
              <>
                <path d={arcPath(O, R, thetaDeg, 360)} fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="4 6" />
                <line x1={O.x} y1={O.y} x2={start.x} y2={start.y} stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" />
                <line x1={O.x} y1={O.y} x2={end.x} y2={end.y} stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" />
                <path d={cornerArcPath(O, start, end, 34).d} fill="none" stroke={C.green} strokeWidth={2.8} strokeLinecap="round" />
              </>
            )}
            {thetaDeg >= 360 && (
              <>
                <circle cx={O.x} cy={O.y} r={R} fill="rgba(95,168,255,0.16)" />
                <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={C.amber} strokeWidth={6} />
              </>
            )}
            <circle cx={O.x} cy={O.y} r={4.8} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
            <text x={O.x - 12} y={O.y + 19} textAnchor="end" fontSize={13} fontWeight={750} fill={C.edge}>O</text>
            {thetaDeg > 0 && thetaDeg < 360 && (
              <text
                x={angleLabel.x}
                y={angleLabel.y + 4}
                textAnchor="middle"
                fontSize={13}
                fontWeight={800}
                fill={C.green}
                stroke={C.halo}
                strokeWidth={4}
                style={{ paintOrder: "stroke" }}
              >
                θ = {thetaDisplay}
              </text>
            )}
            {thetaDeg > 0 && thetaDeg < 360 && sectorLabel.x > 30 && sectorLabel.x < W - 30 && (
              <text
                x={sectorLabel.x}
                y={sectorLabel.y + 4}
                textAnchor="middle"
                fontSize={13}
                fontWeight={800}
                fill={C.edge}
                stroke={C.halo}
                strokeWidth={4}
                style={{ paintOrder: "stroke" }}
              >
                sector
              </text>
            )}
            {thetaDeg > 180 && thetaDeg < 360 && (
              <text x={O.x} y={H - 18} textAnchor="middle" fontSize={12} fill={C.soft}>
                This sector is more than a semicircle (reflex central angle).
              </text>
            )}
            {thetaDeg === 180 && (
              <text x={O.x} y={H - 18} textAnchor="middle" fontSize={12} fill={C.soft}>
                θ = 180° (π rad): a semicircle.
              </text>
            )}
          </svg>
        </div>

        <div className="ci-lab-panel">
          <div className="info-card ci-control-card">
            <h3 className="panel-title">Angle units</h3>
            <div className="ci-segmented" role="group" aria-label="Angle unit">
              <button
                type="button"
                className={`ci-segment${unit === "deg" ? " is-active" : ""}`}
                aria-pressed={unit === "deg"}
                onClick={() => switchUnit("deg")}
                data-testid="arc-unit-deg"
              >
                Degrees
              </button>
              <button
                type="button"
                className={`ci-segment${unit === "rad" ? " is-active" : ""}`}
                aria-pressed={unit === "rad"}
                onClick={() => switchUnit("rad")}
                data-testid="arc-unit-rad"
              >
                Radians
              </button>
            </div>
            <p className="sd-small-note">
              {unit === "deg"
                ? "Type an angle from 0° to 360°."
                : "Type radians from 0 to 2π. Accepted forms: 1.5, pi/3, 2pi/3, 3pi/2."}
            </p>
            <label className="ci-field" htmlFor="ci-arc-angle-slider">
              <span className="sd-field-label">
                {unit === "deg"
                  ? `Central angle θ = ${formatNumber(thetaDeg, 1)}°`
                  : `Central angle θ = ${formatNumber(thetaRad, 3)} rad`}
              </span>
              {unit === "deg" ? (
                <input
                  id="ci-arc-angle-slider"
                  type="range"
                  min={0}
                  max={360}
                  step={1}
                  value={thetaDeg}
                  onChange={(event) => setFromSlider(Number(event.target.value))}
                  className="ci-range"
                  data-testid="arc-angle-slider"
                />
              ) : (
                <input
                  id="ci-arc-angle-slider"
                  type="range"
                  min={0}
                  max={TAU}
                  step={0.01}
                  value={thetaRad}
                  onChange={(event) => setFromSlider(toDegrees(Number(event.target.value)))}
                  className="ci-range"
                  data-testid="arc-angle-slider"
                />
              )}
            </label>
            <form className="ci-inline-form" onSubmit={applyAngle} noValidate>
              <label className="ci-field ci-field-grow" htmlFor="ci-arc-angle-input">
                <span className="sd-field-label">
                  Enter θ in {unit === "deg" ? "degrees" : "radians (e.g. 2pi/3)"}
                </span>
                <input
                  id="ci-arc-angle-input"
                  className="sd-input"
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={draft}
                  onChange={(event) => {
                    setDraft(event.target.value);
                    if (error) setError(null);
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "ci-arc-angle-error" : undefined}
                  data-testid="arc-angle-input"
                />
              </label>
              <button type="submit" className="button button-soft ci-apply-button" data-testid="arc-angle-apply">
                Set angle
              </button>
            </form>
            {error && (
              <p id="ci-arc-angle-error" className="ci-field-error" role="alert" data-testid="arc-angle-error">
                {error}
              </p>
            )}
            <div className="ci-preset-row" role="group" aria-label="Angle presets">
              {unit === "deg"
                ? DEG_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={`sd-chip${Math.abs(thetaDeg - preset) < 1e-6 ? " is-active" : ""}`}
                      onClick={() => choosePreset(preset)}
                      data-testid={`arc-preset-${preset}`}
                    >
                      {preset}°
                    </button>
                  ))
                : RAD_PRESETS.map((preset) => (
                    <button
                      key={preset.deg}
                      type="button"
                      className={`sd-chip${Math.abs(thetaDeg - preset.deg) < 1e-6 ? " is-active" : ""}`}
                      onClick={() => choosePreset(preset.deg)}
                      data-testid={`arc-preset-${preset.deg}`}
                    >
                      {preset.label}
                    </button>
                  ))}
            </div>
          </div>

          <div className="info-card ci-control-card">
            <h3 className="panel-title">Radius</h3>
            <label className="ci-field" htmlFor="ci-arc-radius">
              <span className="sd-field-label">Radius r = {formatNumber(radius, 2)}</span>
              <input
                id="ci-arc-radius"
                type="range"
                min={1}
                max={12}
                step={0.5}
                value={radius}
                onChange={(event) => setRadius(Number(event.target.value))}
                className="ci-range"
                data-testid="arc-radius"
              />
            </label>
            <p className="sd-small-note">
              Angle type: <strong>{arcTypeLabel(metrics.arcType)}</strong>. The full circle is 360° = 2π rad.
            </p>
          </div>
        </div>
      </div>

      <div className="ci-stat-grid ci-stat-grid-4">
        <div className="ci-stat-card">
          <span className="ci-stat-label">Central angle</span>
          <strong className="ci-stat-value ci-stat-value-sm" data-testid="arc-deg-value">{formatNumber(thetaDeg, 2)}°</strong>
          <span className="ci-stat-sub" data-testid="arc-rad-value">{formatNumber(thetaRad, 4)} rad</span>
        </div>
        <div className="ci-stat-card">
          <span className="ci-stat-label">Arc length</span>
          <strong className="ci-stat-value ci-stat-value-sm" data-testid="arc-length-value">
            {info.exact ? `${info.exact} ≈ ${info.approx}` : info.approx}
          </strong>
          <span className="ci-stat-sub">s = fraction × 2πr</span>
        </div>
        <div className="ci-stat-card">
          <span className="ci-stat-label">Sector area</span>
          <strong className="ci-stat-value ci-stat-value-sm" data-testid="arc-sector-value">
            {areaInfo.exact ? `${areaInfo.exact} ≈ ${areaInfo.approx}` : areaInfo.approx}
          </strong>
          <span className="ci-stat-sub">A = fraction × πr²</span>
        </div>
        <div className="ci-stat-card">
          <span className="ci-stat-label">Fraction of circle</span>
          <strong className="ci-stat-value ci-stat-value-sm" data-testid="arc-fraction-value">
            {frac.exact ? `${frac.exact} ≈ ${frac.decimal}` : frac.decimal}
          </strong>
          <span className="ci-stat-sub">θ ÷ 360° = {formatNumber(thetaDeg, 1)} ÷ 360</span>
        </div>
      </div>

      <div className="info-card ci-why-card">
        <h3 className="panel-title">
          {unit === "deg" ? "Substituted degree formulas" : "Substituted radian formulas"}
        </h3>
        {unit === "deg" ? (
          <div className="ci-formula-sub ci-formula-sub-strong">
            <Tex display>{`s = \\dfrac{${formatNumber(thetaDeg, 2)}}{360}\\left(2\\pi \\cdot ${formatNumber(radius, 2)}\\right) ${info.exact ? `= ${info.exact}` : ""} \\approx ${info.approx}`}</Tex>
            <Tex display>{`A = \\dfrac{${formatNumber(thetaDeg, 2)}}{360}\\left(\\pi \\cdot ${formatNumber(radius, 2)}^2\\right) ${areaInfo.exact ? `= ${areaInfo.exact}` : ""} \\approx ${areaInfo.approx}`}</Tex>
          </div>
        ) : (
          <div className="ci-formula-sub ci-formula-sub-strong">
            <Tex display>{`s = r\\theta = (${formatNumber(radius, 2)})\\left(${formatNumber(thetaRad, 4)}\\right) ${info.exact ? `= ${info.exact}` : ""} \\approx ${info.approx}`}</Tex>
            <Tex display>{`A = \\tfrac{1}{2}r^2\\theta = \\tfrac{1}{2}(${formatNumber(radius, 2)})^2\\left(${formatNumber(thetaRad, 4)}\\right) ${areaInfo.exact ? `= ${areaInfo.exact}` : ""} \\approx ${areaInfo.approx}`}</Tex>
          </div>
        )}
        <p className="sd-small-note">
          {unit === "deg"
            ? "θ is measured in degrees here. The fraction θ/360° gives the part of the full circle."
            : "θ is measured in radians here, so s = rθ and A = ½r²θ apply directly. Never use a degree value in these formulas."}
        </p>
      </div>
    </div>
  );
}
