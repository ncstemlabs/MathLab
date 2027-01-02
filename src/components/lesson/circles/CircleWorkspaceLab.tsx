"use client";

import { useState, type FormEvent } from "react";
import { Math as Tex } from "@/components/ui/Math";
import {
  arcMetrics,
  circleMetrics,
  formatNumber,
  parsePositive,
  piForm,
  type Point,
} from "@/lib/circles";
import { arcPath, C, polarSvg, sectorPath, type SvgPoint } from "./visual";

const W = 660;
const H = 470;
const WORLD = { xMin: -10, xMax: 10, yMin: -8, yMax: 8 };
const SCALE = Math.min((W - 24) / (WORLD.xMax - WORLD.xMin), (H - 24) / (WORLD.yMax - WORLD.yMin));
const OX = W / 2;
const OY = H / 2;

function toSvg(p: Point): SvgPoint {
  return { x: OX + p.x * SCALE, y: OY - p.y * SCALE };
}

const RADIUS_MIN = 0.1;
const RADIUS_MAX = 6;
const CX_MAX = 2;
const CY_MAX = 1.5;

export function CircleWorkspaceLab() {
  const [radius, setRadius] = useState(4);
  const [cx, setCx] = useState(0);
  const [cy, setCy] = useState(0);
  const [theta, setTheta] = useState(90);
  const [showRadius, setShowRadius] = useState(true);
  const [showDiameter, setShowDiameter] = useState(true);
  const [radiusDraft, setRadiusDraft] = useState("4");
  const [radiusError, setRadiusError] = useState<string | null>(null);

  const metrics = circleMetrics(radius);
  const arcInfo = arcMetrics(radius, theta);
  if (!metrics || !arcInfo) return null;

  const center: Point = { x: cx, y: cy };
  const O = toSvg(center);
  const Rpx = radius * SCALE;
  const start = polarSvg(O, Rpx, 0);
  const end = polarSvg(O, Rpx, theta);
  const radiusPoint = polarSvg(O, Rpx, 55);
  const diameterA = polarSvg(O, Rpx, 235);
  const diameterB = polarSvg(O, Rpx, 55);
  const thetaLabel = polarSvg(O, Math.min(Rpx * 0.36, 62), theta / 2);
  const cInfo = piForm(metrics.circumference);
  const aInfo = piForm(metrics.area);

  const applyRadius = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = parsePositive(radiusDraft, "radius");
    if (!parsed.ok) {
      setRadiusError(parsed.error);
      return;
    }
    const next = parsed.value as number;
    if (next < RADIUS_MIN || next > RADIUS_MAX) {
      setRadiusError(`Enter a radius from ${RADIUS_MIN} to ${RADIUS_MAX}.`);
      return;
    }
    setRadiusError(null);
    setRadius(next);
    setRadiusDraft(formatNumber(next, 2));
  };

  const changeRadiusFromSlider = (value: number) => {
    setRadius(value);
    setRadiusDraft(formatNumber(value, 2));
    setRadiusError(null);
  };

  const gridXs: number[] = [];
  const gridYs: number[] = [];
  for (let x = WORLD.xMin; x <= WORLD.xMax; x += 1) gridXs.push(x);
  for (let y = WORLD.yMin; y <= WORLD.yMax; y += 1) gridYs.push(y);
  const origin = toSvg({ x: 0, y: 0 });

  return (
    <div className="ci-lab-card" data-testid="circle-workspace-lab">
      <p className="prose ci-lab-lead">
        This is the main circle workspace. Change the radius with the slider or type an exact value, move the centre, and
        turn the radius and diameter on or off. The sector highlight follows the central angle. Every number is recalculated
        from your current circle.
      </p>

      <div className="ci-lab-layout">
        <div className="dark-canvas ci-lab-canvas">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="ci-workspace-svg"
            role="img"
            aria-label={`Circle centred at (${formatNumber(cx, 1)}, ${formatNumber(cy, 1)}) with radius ${formatNumber(radius, 2)}. Diameter ${formatNumber(metrics.diameter, 2)}. Circumference about ${formatNumber(metrics.circumference, 2)}. Area about ${formatNumber(metrics.area, 2)}. Highlighted central angle ${formatNumber(theta, 0)} degrees.`}
          >
            <defs>
              <clipPath id="ci-workspace-clip">
                <rect x={12} y={12} width={W - 24} height={H - 24} rx={16} />
              </clipPath>
            </defs>
            <g clipPath="url(#ci-workspace-clip)">
              {gridXs.map((x) => {
                const a = toSvg({ x, y: WORLD.yMin });
                const b = toSvg({ x, y: WORLD.yMax });
                return <line key={`gx-${x}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={x === 0 ? C.axis : C.grid} strokeWidth={x === 0 ? 1.6 : 1} />;
              })}
              {gridYs.map((y) => {
                const a = toSvg({ x: WORLD.xMin, y });
                const b = toSvg({ x: WORLD.xMax, y });
                return <line key={`gy-${y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={y === 0 ? C.axis : C.grid} strokeWidth={y === 0 ? 1.6 : 1} />;
              })}
              {theta > 0 && (
                <path
                  d={sectorPath(O, Rpx, 0, theta)}
                  fill={theta > 180 ? "rgba(192,139,255,0.17)" : "rgba(95,168,255,0.17)"}
                  stroke="none"
                />
              )}
              <circle cx={O.x} cy={O.y} r={Rpx} fill="none" stroke={C.amber} strokeWidth={2.8} />
              {theta > 0 && theta < 360 && (
                <path d={arcPath(O, Rpx, theta, 360)} fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="4 6" />
              )}
              {theta > 0 && (
                <path
                  d={arcPath(O, Rpx, 0, theta)}
                  fill="none"
                  stroke={theta > 180 ? C.purple : C.blue}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
              )}
              {theta > 0 && theta < 360 && (
                <>
                  <line x1={O.x} y1={O.y} x2={start.x} y2={start.y} stroke={C.blue} strokeWidth={2} opacity={0.75} />
                  <line x1={O.x} y1={O.y} x2={end.x} y2={end.y} stroke={C.blue} strokeWidth={2} opacity={0.75} />
                </>
              )}

              {showDiameter && (
                <>
                  <line x1={diameterA.x} y1={diameterA.y} x2={diameterB.x} y2={diameterB.y} stroke={C.green} strokeWidth={2.2} strokeDasharray="7 5" />
                  <circle cx={diameterA.x} cy={diameterA.y} r={4.2} fill={C.green} stroke={C.halo} strokeWidth={1.4} />
                  <circle cx={diameterB.x} cy={diameterB.y} r={4.2} fill={C.green} stroke={C.halo} strokeWidth={1.4} />
                  <text
                    x={diameterB.x + 14}
                    y={diameterB.y - 10}
                    fontSize={12.5}
                    fontWeight={750}
                    fill={C.green}
                    stroke={C.halo}
                    strokeWidth={4}
                    style={{ paintOrder: "stroke" }}
                  >
                    diameter d = {formatNumber(metrics.diameter, 2)}
                  </text>
                </>
              )}
              {showRadius && (
                <>
                  <line x1={O.x} y1={O.y} x2={radiusPoint.x} y2={radiusPoint.y} stroke={C.blue} strokeWidth={3.2} strokeLinecap="round" />
                  <circle cx={radiusPoint.x} cy={radiusPoint.y} r={5} fill={C.blue} stroke={C.halo} strokeWidth={1.5} />
                  <text
                    x={(O.x + radiusPoint.x) / 2 + 12}
                    y={(O.y + radiusPoint.y) / 2 - 10}
                    fontSize={13}
                    fontWeight={750}
                    fill={C.blue}
                    stroke={C.halo}
                    strokeWidth={4}
                    style={{ paintOrder: "stroke" }}
                  >
                    radius r = {formatNumber(radius, 2)}
                  </text>
                </>
              )}

              <circle cx={O.x} cy={O.y} r={5.2} fill={C.purple} stroke={C.halo} strokeWidth={1.7} />
              <text
                x={O.x - 11}
                y={O.y + 19}
                textAnchor="end"
                fontSize={12.5}
                fontWeight={750}
                fill={C.purple}
                stroke={C.halo}
                strokeWidth={4}
                style={{ paintOrder: "stroke" }}
              >
                O({formatNumber(cx, 1)}, {formatNumber(cy, 1)})
              </text>
              {theta > 0 && theta < 360 && (
                <text
                  x={thetaLabel.x}
                  y={thetaLabel.y + 4}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={800}
                  fill={theta > 180 ? C.purple : C.blue}
                  stroke={C.halo}
                  strokeWidth={4}
                  style={{ paintOrder: "stroke" }}
                >
                  {formatNumber(theta, 0)}°
                </text>
              )}
            </g>
            <text x={W - 20} y={Math.min(H - 22, Math.max(36, origin.y - 8))} textAnchor="end" fontSize={11} fill={C.muted}>x</text>
            <text x={Math.min(W - 22, Math.max(24, origin.x + 10))} y={30} fontSize={11} fill={C.muted}>y</text>
            {[-8, -4, 4, 8].map((x) => (
              <text key={`tx-${x}`} x={toSvg({ x, y: 0 }).x} y={Math.min(H - 14, origin.y + 17)} textAnchor="middle" fontSize={10} fill={C.muted}>{x}</text>
            ))}
            {[-6, -3, 3, 6].map((y) => (
              <text key={`ty-${y}`} x={Math.max(24, origin.x - 9)} y={toSvg({ x: 0, y }).y + 4} textAnchor="end" fontSize={10} fill={C.muted}>{y}</text>
            ))}
          </svg>
          <div className="ci-canvas-legend">
            <span><i className="ci-swatch" style={{ background: C.amber }} />Circle</span>
            <span><i className="ci-swatch" style={{ background: C.blue }} />Radius / arc</span>
            <span><i className="ci-swatch" style={{ background: C.green }} />Diameter</span>
            <span><i className="ci-swatch" style={{ background: C.purple }} />Centre / major sector</span>
          </div>
        </div>

        <div className="ci-lab-panel">
          <div className="info-card ci-control-card">
            <h3 className="panel-title">Radius</h3>
            <label className="ci-field" htmlFor="ci-ws-radius-slider">
              <span className="sd-field-label">Drag to change r: {formatNumber(radius, 2)}</span>
              <input
                id="ci-ws-radius-slider"
                type="range"
                min={RADIUS_MIN}
                max={RADIUS_MAX}
                step={0.1}
                value={radius}
                onChange={(event) => changeRadiusFromSlider(Number(event.target.value))}
                className="ci-range"
                data-testid="workspace-radius-slider"
              />
            </label>
            <form className="ci-inline-form" onSubmit={applyRadius} noValidate>
              <label className="ci-field ci-field-grow" htmlFor="ci-ws-radius-input">
                <span className="sd-field-label">Or enter a radius (0.1 to 6)</span>
                <input
                  id="ci-ws-radius-input"
                  className="sd-input"
                  type="text"
                  inputMode="decimal"
                  value={radiusDraft}
                  onChange={(event) => {
                    setRadiusDraft(event.target.value);
                    if (radiusError) setRadiusError(null);
                  }}
                  aria-invalid={Boolean(radiusError)}
                  aria-describedby={radiusError ? "ci-ws-radius-error" : undefined}
                  data-testid="workspace-radius-input"
                />
              </label>
              <button type="submit" className="button button-soft ci-apply-button" data-testid="workspace-radius-apply">
                Set radius
              </button>
            </form>
            {radiusError && (
              <p id="ci-ws-radius-error" className="ci-field-error" role="alert" data-testid="workspace-radius-error">
                {radiusError}
              </p>
            )}
            <p className="sd-small-note">The radius must be positive. Zero and negative values are rejected.</p>
          </div>

          <div className="info-card ci-control-card">
            <h3 className="panel-title">Centre position</h3>
            <label className="ci-field" htmlFor="ci-ws-cx">
              <span className="sd-field-label">Horizontal, x = {formatNumber(cx, 1)}</span>
              <input
                id="ci-ws-cx"
                type="range"
                min={-CX_MAX}
                max={CX_MAX}
                step={0.5}
                value={cx}
                onChange={(event) => setCx(Number(event.target.value))}
                className="ci-range"
                data-testid="workspace-cx"
              />
            </label>
            <label className="ci-field" htmlFor="ci-ws-cy">
              <span className="sd-field-label">Vertical, y = {formatNumber(cy, 1)}</span>
              <input
                id="ci-ws-cy"
                type="range"
                min={-CY_MAX}
                max={CY_MAX}
                step={0.5}
                value={cy}
                onChange={(event) => setCy(Number(event.target.value))}
                className="ci-range"
                data-testid="workspace-cy"
              />
            </label>
            <button
              type="button"
              className="button button-ghost ci-small-button"
              onClick={() => {
                setCx(0);
                setCy(0);
              }}
              data-testid="workspace-center-reset"
            >
              Reset centre to (0, 0)
            </button>
          </div>

          <div className="info-card ci-control-card">
            <h3 className="panel-title">Display and central angle</h3>
            <div className="ci-toggle-row" role="group" aria-label="Show or hide radius and diameter">
              <button
                type="button"
                className={`ci-toggle${showRadius ? " is-on" : ""}`}
                aria-pressed={showRadius}
                onClick={() => setShowRadius((value) => !value)}
                data-testid="workspace-toggle-radius"
              >
                <span className="ci-toggle-dot" aria-hidden="true" />
                Radius {showRadius ? "shown" : "hidden"}
              </button>
              <button
                type="button"
                className={`ci-toggle${showDiameter ? " is-on" : ""}`}
                aria-pressed={showDiameter}
                onClick={() => setShowDiameter((value) => !value)}
                data-testid="workspace-toggle-diameter"
              >
                <span className="ci-toggle-dot" aria-hidden="true" />
                Diameter {showDiameter ? "shown" : "hidden"}
              </button>
            </div>
            <label className="ci-field" htmlFor="ci-ws-theta">
              <span className="sd-field-label">Highlighted sector angle θ = {formatNumber(theta, 0)}°</span>
              <input
                id="ci-ws-theta"
                type="range"
                min={0}
                max={360}
                step={1}
                value={theta}
                onChange={(event) => setTheta(Number(event.target.value))}
                className="ci-range"
                data-testid="workspace-theta"
              />
            </label>
          </div>

          <div className="info-card ci-measure-card" aria-live="polite">
            <h3 className="panel-title">Live measurements</h3>
            <div className="ci-measure-row">
              <span>Radius</span>
              <strong data-testid="workspace-radius-value">{formatNumber(radius, 2)}</strong>
            </div>
            <div className="ci-measure-row">
              <span>Diameter <Tex>{"d = 2r"}</Tex></span>
              <strong data-testid="workspace-diameter-value">{formatNumber(metrics.diameter, 2)}</strong>
            </div>
            <div className="ci-measure-row">
              <span>Circumference <Tex>{"C = 2\\pi r"}</Tex></span>
              <strong data-testid="workspace-circumference-value">
                {cInfo.exact ? `${cInfo.exact} ≈ ${cInfo.approx}` : cInfo.approx}
              </strong>
            </div>
            <div className="ci-measure-row">
              <span>Area <Tex>{"A = \\pi r^2"}</Tex></span>
              <strong data-testid="workspace-area-value">
                {aInfo.exact ? `${aInfo.exact} ≈ ${aInfo.approx}` : aInfo.approx}
              </strong>
            </div>
            <div className="ci-measure-row">
              <span>Sector at θ = {formatNumber(theta, 0)}°</span>
              <strong data-testid="workspace-sector-value">
                {formatNumber(arcInfo.fraction, 3)} of circle
              </strong>
            </div>
            <div className="ci-formula-sub">
              <Tex>{`C = 2\\pi(${formatNumber(radius, 2)}) ${cInfo.exact ? `= ${cInfo.exact}` : ""}`}</Tex>
              <Tex>{`A = \\pi(${formatNumber(radius, 2)})^2 ${aInfo.exact ? `= ${aInfo.exact}` : ""}`}</Tex>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
