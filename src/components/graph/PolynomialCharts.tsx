"use client";

import { useId, useMemo } from "react";
import {
  analyzePolynomial,
  evaluatePoly,
  formatApprox,
  getGraphWindow,
  type Poly,
} from "@/lib/polynomials";

interface PolynomialPlotProps {
  coeffs: Poly;
  ariaLabel?: string;
  height?: number;
  compact?: boolean;
  bare?: boolean;
  showMarkers?: boolean;
  highlight?: { x: number; y: number } | null;
  testId?: string;
}

function niceStep(span: number, targetTicks: number): number {
  const rough = Math.abs(span) / Math.max(1, targetTicks);
  if (!Number.isFinite(rough) || rough <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const candidates = [1, 2, 2.5, 5, 10];
  for (const candidate of candidates) {
    if (candidate * magnitude >= rough) return candidate * magnitude;
  }
  return 10 * magnitude;
}

function tickValues(min: number, max: number, targetTicks: number): number[] {
  const step = niceStep(max - min, targetTicks);
  const values: number[] = [];
  const start = Math.ceil(min / step - 1e-9) * step;
  for (let value = start; value <= max + step * 1e-6; value += step) {
    values.push(Math.abs(value) < step * 1e-6 ? 0 : value);
    if (values.length > 30) break;
  }
  return values;
}

function tickLabel(value: number): string {
  const abs = Math.abs(value);
  if (abs === 0) return "0";
  if (abs >= 1000 || abs < 0.01) return value.toExponential(1).replace("e+", "e");
  if (Math.abs(value - Math.round(value)) < 1e-8) return String(Math.round(value));
  return formatApprox(value, 2);
}

export function PolynomialPlot({
  coeffs,
  ariaLabel,
  height = 360,
  compact = false,
  bare = false,
  showMarkers = true,
  highlight = null,
  testId,
}: PolynomialPlotProps) {
  const clipId = useId().replace(/:/g, "");
  const analysis = useMemo(() => analyzePolynomial(coeffs), [coeffs]);
  const view = useMemo(() => getGraphWindow(analysis), [analysis]);

  const W = 640;
  const H = H_PLOT(height, compact);
  const left = compact ? 42 : 52;
  const right = compact ? 14 : 20;
  const top = compact ? 16 : 22;
  const bottom = compact ? 28 : 36;
  const plotW = W - left - right;
  const plotH = H - top - bottom;

  const mapX = (x: number) => left + ((x - view.xMin) / (view.xMax - view.xMin)) * plotW;
  const mapY = (y: number) => top + ((view.yMax - y) / (view.yMax - view.yMin)) * plotH;

  const samples = compact ? 181 : 321;
  const curvePoints: { x: number; y: number }[] = [];
  for (let i = 0; i < samples; i += 1) {
    const x = view.xMin + ((view.xMax - view.xMin) * i) / (samples - 1);
    const y = evaluatePoly(analysis.poly, x);
    if (!Number.isFinite(y)) continue;
    curvePoints.push({ x: mapX(x), y: mapY(y) });
  }
  const path = curvePoints
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(" ");

  const xTicks = tickValues(view.xMin, view.xMax, compact ? 5 : 7);
  const yTicks = tickValues(view.yMin, view.yMax, compact ? 4 : 5);
  const axisY = top + (view.yMax / (view.yMax - view.yMin)) * plotH;
  const axisX = left + (-view.xMin / (view.xMax - view.xMin)) * plotW;

  const generatedLabel = analysis.isZero
    ? "Graph of the zero polynomial, which is the horizontal line y = 0."
    : analysis.isConstant
      ? `Graph of the constant polynomial y = ${formatApprox(analysis.yIntercept)}.`
      : `Graph of y = ${analysis.poly.length > 0 ? "a polynomial" : ""} of degree ${analysis.degree}. ${
          analysis.roots.length === 0
            ? "It has no x-intercepts."
            : `It has ${analysis.roots.length} x-intercept${analysis.roots.length === 1 ? "" : "s"}.`
        } ${analysis.endBehavior.description}`;

  const highlightVisible =
    highlight !== null &&
    highlight.x >= view.xMin &&
    highlight.x <= view.xMax &&
    highlight.y >= view.yMin &&
    highlight.y <= view.yMax;

  return (
    <div className={`pl-plot${bare ? "" : " dark-canvas"}${compact ? " is-compact" : ""}`} data-testid={testId}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="pl-plot-svg"
        role="img"
        aria-label={ariaLabel ?? generatedLabel}
      >
        <defs>
          <clipPath id={`pl-clip-${clipId}`}>
            <rect x={left} y={top} width={plotW} height={plotH} />
          </clipPath>
        </defs>

        {xTicks.map((tick) => {
          const px = mapX(tick);
          return (
            <g key={`x-${tick}`}>
              <line
                x1={px}
                x2={px}
                y1={top}
                y2={top + plotH}
                className={`pl-plot-grid${tick === 0 ? " is-axis" : ""}`}
              />
              <text x={px} y={top + plotH + (compact ? 15 : 19)} textAnchor="middle" className="pl-plot-tick">
                {tickLabel(tick)}
              </text>
            </g>
          );
        })}

        {yTicks.map((tick) => {
          const py = mapY(tick);
          if (py < top - 1 || py > top + plotH + 1) return null;
          return (
            <g key={`y-${tick}`}>
              <line
                x1={left}
                x2={left + plotW}
                y1={py}
                y2={py}
                className={`pl-plot-grid${tick === 0 ? " is-axis" : ""}`}
              />
              <text
                x={left - (compact ? 6 : 9)}
                y={py + 3.5}
                textAnchor="end"
                className="pl-plot-tick"
              >
                {tickLabel(tick)}
              </text>
            </g>
          );
        })}

        <line x1={left} x2={left} y1={top} y2={top + plotH} className="pl-plot-frame" />
        <line x1={left} x2={left + plotW} y1={top + plotH} y2={top + plotH} className="pl-plot-frame" />
        <line x1={axisX} x2={axisX} y1={top} y2={top + plotH} className="pl-plot-axis" />
        <line x1={left} x2={left + plotW} y1={axisY} y2={axisY} className="pl-plot-axis" />
        <text x={left + plotW - 2} y={top + plotH + (compact ? 24 : 30)} textAnchor="end" className="pl-plot-axis-name">
          x
        </text>
        <text x={left + 8} y={top + 12} className="pl-plot-axis-name">
          y
        </text>

        <g clipPath={`url(#pl-clip-${clipId})`}>
          <path d={path} className="pl-plot-curve" fill="none" />
        </g>

        {showMarkers && (
          <g>
            {analysis.roots.map((root) =>
              root.value >= view.xMin && root.value <= view.xMax ? (
                <g key={`root-${root.value}`}>
                  <line
                    x1={mapX(root.value)}
                    x2={mapX(root.value)}
                    y1={Math.max(top, axisY - 7)}
                    y2={Math.min(top + plotH, axisY + 7)}
                    className="pl-plot-root-stem"
                  />
                  <circle
                    cx={mapX(root.value)}
                    cy={axisY}
                    r={compact ? 4.2 : 5.2}
                    className={`pl-plot-root${root.multiplicity % 2 === 0 ? " is-touch" : ""}`}
                  />
                </g>
              ) : null,
            )}
            {analysis.turningPoints.map((point) => (
              <circle
                key={`turn-${point.x}`}
                cx={mapX(point.x)}
                cy={mapY(point.y)}
                r={compact ? 3.4 : 4.1}
                className="pl-plot-turn"
              />
            ))}
            {!analysis.isZero && (
              <circle
                cx={mapX(0)}
                cy={mapY(analysis.yIntercept)}
                r={compact ? 3.2 : 3.8}
                className="pl-plot-yint"
              />
            )}
          </g>
        )}

        {highlightVisible && highlight && (
          <g>
            <line
              x1={mapX(highlight.x)}
              x2={mapX(highlight.x)}
              y1={Math.max(top, axisY)}
              y2={mapY(highlight.y)}
              className="pl-plot-guide"
            />
            <circle
              cx={mapX(highlight.x)}
              cy={mapY(highlight.y)}
              r={compact ? 5.5 : 6.5}
              className="pl-plot-highlight"
            />
          </g>
        )}
      </svg>
    </div>
  );
}

function H_PLOT(height: number, compact: boolean): number {
  return compact ? Math.min(240, height) : height;
}
