"use client";

import { useState } from "react";
import {
  buildAxisScale,
  buildHistogram,
  buildStemLeaf,
  computeStats,
  formatAdaptive,
  formatStat,
  histogramBinLabel,
  leafUnitLabel,
  MAX_STEM_DECIMALS,
  niceStep,
  type DataFigure,
  type DatasetStats,
  type StemLeafResult,
} from "@/lib/stats";

/* Fixed dark-canvas palette shared by every statistics chart, in both site themes. */
const C = {
  text: "#eef3ff",
  muted: "#a7b6d4",
  grid: "rgba(255, 255, 255, 0.09)",
  axis: "rgba(255, 255, 255, 0.28)",
  accent: "#7ea6ff",
  accentDeep: "#4c7df0",
  accent2: "#4fd6a4",
  warn: "#ffc46b",
  pink: "#ff8fab",
  purple: "#c9a6ff",
  navy: "#0b1322",
};

function allIntegers(values: number[]): boolean {
  return values.every((value) => Number.isInteger(value));
}

function plural(count: number, word = "observation"): string {
  return `${count} ${count === 1 ? word : `${word}s`}`;
}

function listPreview(values: number[], limit = 14, step?: number): string {
  const labels = values.slice(0, limit).map((value) => formatAdaptive(value, step ? { step } : {}));
  return values.length > limit ? `${labels.join(", ")}, …` : labels.join(", ");
}

function axisTitle(unit?: string): string {
  return unit ? `Value (${unit})` : "Value";
}

/* --------------------------------------------------------------------------
   Dot plot
   -------------------------------------------------------------------------- */

export interface DotPlotProps {
  values: number[];
  height?: number;
  unit?: string;
  ariaLabel?: string;
  /** Optional fixed value domain, used to put two dot plots on the same scale. */
  domain?: [number, number];
}

export function DotPlot({ values, height = 292, unit, ariaLabel, domain }: DotPlotProps) {
  const [active, setActive] = useState<number | null>(null);
  const stats = computeStats(values);
  if (!stats) return null;

  const W = 640;
  const H = height;
  const left = 46;
  const right = 18;
  const top = 22;
  const bottom = 48;
  const baseY = H - bottom;
  const plotW = W - left - right;
  const plotH = baseY - top;

  const counts = new Map<number, number>();
  for (const value of stats.sorted) counts.set(value, (counts.get(value) ?? 0) + 1);
  const columns = [...counts.entries()].map(([value, count]) => ({ value, count }));
  const maxFreq = Math.max(1, ...columns.map((column) => column.count));
  const freqStep = Math.max(1, Math.ceil(niceStep(maxFreq, 4)));
  const freqMax = Math.ceil(maxFreq / freqStep) * freqStep;
  const dy = Math.min(18, plotH / freqMax);
  const dotRadius = Math.max(2.1, Math.min(6.2, dy * 0.37));
  const outlierSet = new Set(stats.outliers);

  const scale = buildAxisScale(domain ? domain[0] : stats.min, domain ? domain[1] : stats.max, {
    padRatio: 0.1,
    target: 6,
    integerTicks: domain
      ? Number.isInteger(domain[0]) && Number.isInteger(domain[1])
      : allIntegers(values),
  });
  const x = (value: number) => left + ((value - scale.min) / (scale.max - scale.min)) * plotW;
  const colHitWidth = Math.max(10, Math.min(30, plotW / Math.max(1, columns.length)));

  // Label every distinct value only when the labels have room. With many distinct values,
  // use clean evenly spaced scale ticks instead so labels never collide.
  let minColumnGap = Number.POSITIVE_INFINITY;
  for (let i = 1; i < columns.length; i += 1) {
    minColumnGap = Math.min(minColumnGap, x(columns[i].value) - x(columns[i - 1].value));
  }
  const labelAllColumns = columns.length <= 8 && minColumnGap >= 30;

  const freqTicks: number[] = [];
  for (let tick = 0; tick <= freqMax + 1e-9; tick += freqStep) freqTicks.push(tick);

  const activeColumn = active !== null ? counts.get(active) ?? 0 : null;
  const activeIsOutlier = active !== null && outlierSet.has(active);
  const detail =
    active !== null
      ? `Value ${formatAdaptive(active, { step: scale.step })} · ${plural(activeColumn ?? 0)}${activeIsOutlier ? " · potential outlier" : ""}`
      : "Point to or focus a dot column to read its frequency.";

  const summary =
    ariaLabel ??
    `Dot plot of ${plural(stats.n)}. Minimum ${formatAdaptive(stats.min, { step: scale.step })}, maximum ${formatAdaptive(stats.max, { step: scale.step })}, median ${formatAdaptive(stats.median, { step: scale.step })}. Each dot is one observation.`;

  const canFocusColumns = columns.length <= 40;

  return (
    <div className="sd-chart">
      <svg
        className="sd-chart-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={summary}
        preserveAspectRatio="xMidYMid meet"
      >
        <title>{summary}</title>

        {/* Frequency gridlines */}
        {freqTicks.map((tick) => {
          const y = baseY - tick * dy;
          if (y < top - 1) return null;
          return (
            <g key={tick}>
              <line x1={left} x2={W - right} y1={y} y2={y} stroke={tick === 0 ? C.axis : C.grid} strokeWidth={tick === 0 ? 1.3 : 1} />
              <text x={left - 9} y={y + 4} textAnchor="end" fontSize="12" fill={C.muted}>
                {formatStat(tick)}
              </text>
            </g>
          );
        })}

        {/* Vertical axis label */}
        <text
          transform={`translate(13 ${top + plotH / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize="11.5"
          fill={C.muted}
          letterSpacing="0.06em"
        >
          FREQUENCY
        </text>

        {/* Columns */}
        {columns.map(({ value, count }) => {
          const cx = x(value);
          const isActive = active === value;
          const isOutlier = outlierSet.has(value);
          const label = `Value ${formatAdaptive(value, { step: scale.step })}, ${plural(count)}${isOutlier ? ", potential outlier" : ""}`;
          return (
            <g
              key={value}
              className="sd-mark"
              tabIndex={canFocusColumns ? 0 : undefined}
              role={canFocusColumns ? "img" : undefined}
              aria-label={canFocusColumns ? label : undefined}
              onPointerEnter={() => setActive(value)}
              onPointerLeave={() => setActive((current) => (current === value ? null : current))}
              onFocus={() => setActive(value)}
              onBlur={() => setActive((current) => (current === value ? null : current))}
            >
              <rect
                x={cx - colHitWidth / 2}
                y={top}
                width={colHitWidth}
                height={plotH}
                fill="transparent"
              />
              {isActive && (
                <line x1={cx} x2={cx} y1={top} y2={baseY} stroke={isOutlier ? C.warn : C.accent} strokeWidth="1.2" strokeDasharray="3 4" opacity="0.65" />
              )}
              {Array.from({ length: count }, (_, level) => {
                const cy = baseY - (level + 0.5) * dy;
                return (
                  <circle
                    key={level}
                    cx={cx}
                    cy={cy}
                    r={isActive ? dotRadius + 1.1 : dotRadius}
                    fill={isOutlier ? C.warn : C.accent}
                    stroke={C.navy}
                    strokeWidth={dotRadius > 3.4 ? 1 : 0.5}
                  />
                );
              })}
              {count > 1 && (
                <text x={cx} y={baseY - count * dy - 6} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isActive ? C.text : C.muted}>
                  {count}
                </text>
              )}
              <line x1={cx} x2={cx} y1={baseY} y2={baseY + 5} stroke={isActive ? C.text : C.axis} strokeWidth="1.2" />
              {labelAllColumns && (
                <text x={cx} y={baseY + 20} textAnchor="middle" fontSize="12.5" fontWeight={isActive ? 700 : 500} fill={isActive ? C.text : C.muted}>
                  {formatAdaptive(value, { step: scale.step })}
                </text>
              )}
            </g>
          );
        })}

        {/* X-axis ticks: clean scale ticks when column labels are too dense. */}
        {!labelAllColumns && scale.ticks.map((tick) => {
          const cx = x(tick);
          return (
            <g key={`tick-${tick}`} aria-hidden="true">
              <line x1={cx} x2={cx} y1={baseY} y2={baseY + 5} stroke={C.axis} strokeWidth="1.2" />
              <text x={cx} y={baseY + 20} textAnchor="middle" fontSize="12" fill={C.muted}>
                {formatAdaptive(tick, { step: scale.step })}
              </text>
            </g>
          );
        })}

        <text x={left + plotW / 2} y={H - 8} textAnchor="middle" fontSize="12.5" fill={C.muted}>
          {axisTitle(unit)}
        </text>
      </svg>
      <p className="sd-chart-detail" aria-live="off">
        {active !== null && <span className="sd-detail-dot" style={{ background: activeIsOutlier ? C.warn : C.accent }} aria-hidden="true" />}
        {detail}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Histogram
   -------------------------------------------------------------------------- */

export interface HistogramChartProps {
  values: number[];
  binCount?: number;
  height?: number;
  unit?: string;
  ariaLabel?: string;
}

export function HistogramChart({ values, binCount, height = 300, unit, ariaLabel }: HistogramChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const histogram = buildHistogram(values, binCount);
  if (histogram.n === 0) return null;

  const W = 640;
  const H = height;
  const left = 46;
  const right = 18;
  const top = 24;
  const bottom = 54;
  const baseY = H - bottom;
  const plotW = W - left - right;
  const plotH = baseY - top;

  const maxCount = Math.max(1, ...histogram.bins.map((bin) => bin.count));
  const yStep = Math.max(1, Math.ceil(niceStep(maxCount, 4)));
  const yMax = Math.ceil(maxCount / yStep) * yStep;
  const yTicks: number[] = [];
  for (let tick = 0; tick <= yMax + 1e-9; tick += yStep) yTicks.push(tick);
  const y = (count: number) => baseY - (count / yMax) * plotH;

  const single = histogram.singleValue;
  const band = plotW / histogram.bins.length;
  const barGap = Math.min(10, band * 0.14);
  const barWidth = Math.max(2, band - barGap);

  const boundaryLabelStride = histogram.bins.length > 8 ? 2 : 1;
  const boundaryValues: number[] = [];
  if (single) {
    boundaryValues.push(histogram.min);
  } else {
    for (const bin of histogram.bins) boundaryValues.push(bin.lower);
    boundaryValues.push(histogram.max);
  }

  const activeBin = active !== null ? histogram.bins.find((bin) => bin.index === active) ?? null : null;
  const detail = activeBin
    ? `${histogramBinLabel(activeBin, single, histogram.width)}: ${plural(activeBin.count)} — ${listPreview(activeBin.values, 14, histogram.width || undefined)}`
    : "Point to or focus a bar to see the observations in that bin.";

  const summary =
    ariaLabel ??
    `Histogram of ${plural(histogram.n)} in ${plural(histogram.bins.length, "bin")}. Tallest bin: ${histogramBinLabel(histogram.bins.reduce((best, bin) => (bin.count > best.count ? bin : best), histogram.bins[0]), single, histogram.width)} with ${plural(Math.max(...histogram.bins.map((bin) => bin.count)))}.`;

  return (
    <div className="sd-chart">
      <svg
        className="sd-chart-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={summary}
        preserveAspectRatio="xMidYMid meet"
      >
        <title>{summary}</title>

        {yTicks.map((tick) => (
          <g key={tick}>
            <line x1={left} x2={W - right} y1={y(tick)} y2={y(tick)} stroke={tick === 0 ? C.axis : C.grid} strokeWidth={tick === 0 ? 1.3 : 1} />
            <text x={left - 9} y={y(tick) + 4} textAnchor="end" fontSize="12" fill={C.muted}>
              {formatStat(tick)}
            </text>
          </g>
        ))}

        <text
          transform={`translate(13 ${top + plotH / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize="11.5"
          fill={C.muted}
          letterSpacing="0.06em"
        >
          FREQUENCY
        </text>

        {histogram.bins.map((bin) => {
          const x = left + bin.index * band + barGap / 2;
          const barTop = y(bin.count);
          const barHeight = Math.max(0, baseY - barTop);
          const isActive = active === bin.index;
          const label = `${histogramBinLabel(bin, single, histogram.width)}: ${plural(bin.count)}`;
          return (
            <g
              key={bin.index}
              className="sd-mark"
              tabIndex={0}
              role="img"
              aria-label={`${label}. Values: ${listPreview(bin.values, 14, histogram.width || undefined)}`}
              onPointerEnter={() => setActive(bin.index)}
              onPointerLeave={() => setActive((current) => (current === bin.index ? null : current))}
              onFocus={() => setActive(bin.index)}
              onBlur={() => setActive((current) => (current === bin.index ? null : current))}
            >
              <rect x={left + bin.index * band} y={top} width={band} height={plotH} fill="transparent" />
              {bin.count === 0 ? (
                <line x1={left + bin.index * band + 2} x2={left + (bin.index + 1) * band - 2} y1={baseY} y2={baseY} stroke={C.muted} strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
              ) : (
                <rect
                  x={x}
                  y={barTop}
                  width={barWidth}
                  height={barHeight}
                  rx={Math.min(6, barWidth * 0.18)}
                  fill={isActive ? C.accent : C.accentDeep}
                  stroke={isActive ? C.text : "rgba(255,255,255,0.18)"}
                  strokeWidth={isActive ? 1.6 : 0.8}
                  opacity={active === null || isActive ? 1 : 0.62}
                />
              )}
              {bin.count > 0 && (
                <text x={x + barWidth / 2} y={barTop - 6} textAnchor="middle" fontSize="12" fontWeight="700" fill={isActive ? C.text : C.muted}>
                  {bin.count}
                </text>
              )}
            </g>
          );
        })}

        {/* X-axis boundary labels */}
        {boundaryValues.map((value, index) => {
          if (!single && index !== boundaryValues.length - 1 && index % boundaryLabelStride !== 0) return null;
          const cx = single ? left + plotW / 2 : left + index * band;
          return (
            <g key={`edge-${index}`} aria-hidden="true">
              <line x1={cx} x2={cx} y1={baseY} y2={baseY + 5} stroke={C.axis} strokeWidth="1.2" />
              <text x={cx} y={baseY + 19} textAnchor="middle" fontSize="11.5" fill={C.muted}>
                {formatAdaptive(value, single ? {} : { step: histogram.width })}
              </text>
            </g>
          );
        })}

        <text x={left + plotW / 2} y={H - 10} textAnchor="middle" fontSize="12.5" fill={C.muted}>
          {axisTitle(unit)} · equal-width bins
        </text>
      </svg>
      <p className="sd-chart-detail" aria-live="off">
        {activeBin && <span className="sd-detail-dot" style={{ background: C.accent }} aria-hidden="true" />}
        {detail}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Box-and-whisker plot
   -------------------------------------------------------------------------- */

export interface BoxPlotDataset {
  label?: string;
  values: number[];
}

export interface BoxPlotChartProps {
  datasets: BoxPlotDataset[];
  showMean?: boolean;
  showFences?: boolean;
  height?: number;
  unit?: string;
  ariaLabel?: string;
}


export function BoxPlotChart({
  datasets,
  showMean = true,
  showFences = false,
  height,
  unit,
  ariaLabel,
}: BoxPlotChartProps) {
  const [active, setActive] = useState<{ row: number; outlier?: number } | null>(null);
  const rows = datasets
    .map((dataset, index) => ({ ...dataset, tone: index % 2 === 0 ? C.accent : C.accent2, stats: computeStats(dataset.values) }))
    .filter((row): row is typeof row & { stats: DatasetStats } => row.stats !== null);

  if (rows.length === 0) return null;

  const W = 640;
  const showLabels = rows.some((row) => Boolean(row.label));
  const left = showLabels ? 108 : 46;
  const right = 22;
  const top = showFences ? 50 : 24;
  const bottom = 48;
  const defaultPlotH = rows.length * 84;
  const H = height ?? top + defaultPlotH + bottom + 12;
  const plotH = Math.max(defaultPlotH, H - top - bottom - 12);
  const rowH = plotH / rows.length;
  const baseY = top + plotH;
  const plotW = W - left - right;

  const domains = rows.map((row) => {
    const stats = row.stats;
    const candidates = [stats.min, stats.max, stats.mean];
    if (showFences) candidates.push(stats.lowerFence, stats.upperFence);
    return [Math.min(...candidates), Math.max(...candidates)] as [number, number];
  });
  const domainMin = Math.min(...domains.map((domain) => domain[0]));
  const domainMax = Math.max(...domains.map((domain) => domain[1]));
  const scale = buildAxisScale(domainMin, domainMax, {
    padRatio: 0.07,
    target: 6,
    integerTicks: allIntegers(rows.flatMap((row) => row.values)),
  });
  const x = (value: number) => left + ((value - scale.min) / (scale.max - scale.min)) * plotW;

  const detail = (() => {
    if (!active) return "Point to or focus a box plot row to read its five-number summary and outliers.";
    const row = rows[active.row];
    if (!row) return "";
    const stats = row.stats;
    const name = row.label ? `${row.label} · ` : "";
    const f = (value: number) => formatAdaptive(value, { step: stats.iqr || undefined });
    if (active.outlier !== undefined) {
      const isHigh = active.outlier > stats.upperFence;
      const fence = isHigh ? stats.upperFence : stats.lowerFence;
      return `${name}potential outlier ${f(active.outlier)} (${isHigh ? "above the upper fence" : "below the lower fence"} ${f(fence)})`;
    }
    return `${name}Min ${f(stats.min)} · Q1 ${f(stats.q1)} · Median ${f(stats.median)} · Q3 ${f(stats.q3)} · Max ${f(stats.max)} · IQR ${f(stats.iqr)} · Mean ${f(stats.mean)} · ${
      stats.outliers.length ? `Potential outliers: ${stats.outliers.map(f).join(", ")}` : "No potential outliers"
    }`;
  })();

  const summary =
    ariaLabel ??
    `Box plot of ${rows.length === 1 ? plural(rows[0].stats.n) : `${rows.length} datasets: ${rows.map((row) => `${row.label ?? "dataset"} with median ${formatStat(row.stats.median)}`).join("; ")}`}.`;

  return (
    <div className="sd-chart">
      <svg
        className="sd-chart-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={summary}
        preserveAspectRatio="xMidYMid meet"
      >
        <title>{summary}</title>

        {/* Gridlines */}
        {scale.ticks.map((tick) => {
          const cx = x(tick);
          return (
            <g key={tick}>
              <line x1={cx} x2={cx} y1={top} y2={baseY} stroke={C.grid} strokeWidth="1" />
              <line x1={cx} x2={cx} y1={baseY} y2={baseY + 5} stroke={C.axis} strokeWidth="1.2" />
              <text x={cx} y={baseY + 19} textAnchor="middle" fontSize="11.5" fill={C.muted}>
                {formatAdaptive(tick, { step: scale.step })}
              </text>
            </g>
          );
        })}
        <line x1={left} x2={W - right} y1={baseY} y2={baseY} stroke={C.axis} strokeWidth="1.3" />

        {/* Fences */}
        {showFences &&
          rows.map((row, rowIndex) => {
            const stats = row.stats;
            const isSingle = rows.length === 1;
            if (!isSingle && rowIndex > 0) return null;
            return (
              <g key={`fences-${rowIndex}`} aria-hidden="true">
                {[
                  { value: stats.lowerFence, label: "Lower fence", anchor: "start" as const, dx: 4, labelY: top - 28 },
                  { value: stats.upperFence, label: "Upper fence", anchor: "end" as const, dx: -4, labelY: top - 10 },
                ].map((fence) => {
                  const fx = x(fence.value);
                  // Keep each label inside the plot and on its own row so close fences never collide.
                  const labelWidth = 102;
                  const rawX = fx + fence.dx;
                  const labelX =
                    fence.anchor === "start"
                      ? Math.min(rawX, W - right - labelWidth)
                      : Math.max(rawX, left + labelWidth);
                  return (
                    <g key={fence.label}>
                      <line x1={fx} x2={fx} y1={top - 4} y2={baseY} stroke={C.warn} strokeWidth="1.3" strokeDasharray="4 4" opacity="0.9" />
                      <text x={labelX} y={fence.labelY} textAnchor={fence.anchor} fontSize="11" fontWeight="600" fill={C.warn}>
                        {fence.label} {formatAdaptive(fence.value, { step: scale.step })}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

        {/* Rows */}
        {rows.map((row, rowIndex) => {
          const stats = row.stats;
          const centerY = top + rowIndex * rowH + rowH / 2;
          const boxH = 28;
          const whiskers = { low: stats.whiskerLow, high: stats.whiskerHigh };
          const q1x = x(stats.q1);
          const q3x = x(stats.q3);
          const medx = x(stats.median);
          const lowx = x(whiskers.low);
          const highx = x(whiskers.high);
          const isActiveRow = active?.row === rowIndex;
          const labelText = row.label ?? "Dataset";
          const f = (value: number) => formatAdaptive(value, { step: stats.iqr || undefined });
          const rowSummary = `${labelText}: minimum ${f(stats.min)}, Q1 ${f(stats.q1)}, median ${f(stats.median)}, Q3 ${f(stats.q3)}, maximum ${f(stats.max)}, IQR ${f(stats.iqr)}, mean ${f(stats.mean)}. ${
            stats.outliers.length ? `Potential outliers: ${stats.outliers.map(f).join(", ")}.` : "No potential outliers."
          }`;

          return (
            <g key={`row-${rowIndex}`}>
              {rowIndex > 0 && (
                <line x1={left} x2={W - right} y1={top + rowIndex * rowH} y2={top + rowIndex * rowH} stroke={C.grid} strokeWidth="1" />
              )}

              {row.label && (
                <text x={12} y={centerY + 4} fontSize="12.5" fontWeight="650" fill={C.text}>
                  {row.label}
                </text>
              )}

              <g
                className="sd-mark"
                tabIndex={0}
                role="img"
                aria-label={rowSummary}
                onPointerEnter={() => setActive({ row: rowIndex })}
                onPointerLeave={() => setActive((current) => (current?.row === rowIndex ? null : current))}
                onFocus={() => setActive({ row: rowIndex })}
                onBlur={() => setActive((current) => (current?.row === rowIndex ? null : current))}
              >
                {/* Focus/hover hit region */}
                <rect
                  x={left}
                  y={top + rowIndex * rowH + 4}
                  width={Math.max(1, plotW)}
                  height={rowH - 8}
                  fill="transparent"
                />
                {isActiveRow && (
                  <rect
                    x={left - 4}
                    y={top + rowIndex * rowH + 5}
                    width={plotW + 8}
                    height={rowH - 10}
                    rx={10}
                    fill="rgba(255,255,255,0.045)"
                    stroke={row.tone}
                    strokeOpacity="0.35"
                    strokeWidth="1"
                  />
                )}

                {/* Whiskers */}
                <line x1={lowx} x2={q1x} y1={centerY} y2={centerY} stroke={row.tone} strokeWidth="2" />
                <line x1={q3x} x2={highx} y1={centerY} y2={centerY} stroke={row.tone} strokeWidth="2" />
                <line x1={lowx} x2={lowx} y1={centerY - 11} y2={centerY + 11} stroke={row.tone} strokeWidth="2" strokeLinecap="round" />
                <line x1={highx} x2={highx} y1={centerY - 11} y2={centerY + 11} stroke={row.tone} strokeWidth="2" strokeLinecap="round" />

                {/* Box */}
                <rect
                  x={Math.min(q1x, q3x)}
                  y={centerY - boxH / 2}
                  width={Math.max(1.5, Math.abs(q3x - q1x))}
                  height={boxH}
                  rx={4}
                  fill={row.tone}
                  fillOpacity={isActiveRow ? 0.4 : 0.28}
                  stroke={row.tone}
                  strokeWidth="1.8"
                />
                <line x1={medx} x2={medx} y1={centerY - boxH / 2} y2={centerY + boxH / 2} stroke={C.text} strokeWidth="2.8" strokeLinecap="round" />

                {/* Mean diamond */}
                {showMean && (
                  <path
                    d={`M ${x(stats.mean)} ${centerY - 5.5} L ${x(stats.mean) + 5.5} ${centerY} L ${x(stats.mean)} ${centerY + 5.5} L ${x(stats.mean) - 5.5} ${centerY} Z`}
                    fill={C.warn}
                    stroke={C.navy}
                    strokeWidth="1.2"
                  />
                )}

                {/* Outliers */}
                {stats.outliers.map((outlier, outlierIndex) => {
                  const ox = x(outlier);
                  const isActiveOutlier = active?.row === rowIndex && active.outlier === outlier;
                  return (
                    <circle
                      key={`${outlier}-${outlierIndex}`}
                      cx={ox}
                      cy={centerY}
                      r={isActiveOutlier ? 6.5 : 5.2}
                      fill={C.pink}
                      stroke={C.navy}
                      strokeWidth="1.6"
                      onPointerEnter={() => setActive({ row: rowIndex, outlier })}
                      onPointerLeave={() => setActive({ row: rowIndex })}
                    />
                  );
                })}
              </g>
            </g>
          );
        })}

        <text x={left + plotW / 2} y={H - 9} textAnchor="middle" fontSize="12.5" fill={C.muted}>
          {axisTitle(unit)}
        </text>
      </svg>
      <p className="sd-chart-detail" aria-live="off">
        {active && <span className="sd-detail-dot" style={{ background: rows[active.row]?.tone ?? C.accent }} aria-hidden="true" />}
        {detail}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Stem-and-leaf view
   -------------------------------------------------------------------------- */

export interface StemLeafViewProps {
  values: number[];
  result?: StemLeafResult;
}

export function StemLeafView({ values, result }: StemLeafViewProps) {
  const data = result ?? buildStemLeaf(values);
  if (data.unsupported) {
    return (
      <p className="sd-empty">
        A stem-and-leaf plot would need {data.decimals} decimal places to write these values exactly,
        which is beyond the {MAX_STEM_DECIMALS}-decimal limit of this display. Use the dot plot or histogram to inspect
        them instead.
      </p>
    );
  }
  if (data.rows.length === 0) {
    return <p className="sd-empty">Enter at least one number to build a stem-and-leaf plot.</p>;
  }
  const maxLeafCount = Math.max(...data.rows.map((row) => row.leaves.length));
  const leafUnit = leafUnitLabel(data.decimals);
  const decimals = data.decimals;
  const summary = `Stem-and-leaf plot of ${plural(values.length)}. The leaf unit is ${leafUnit}. Key: ${data.keyExample}.`;


  return (
    <div className="sd-stemleaf">
      <div className="sd-stemleaf-meta">
        <span className="sd-stemleaf-chip">Leaf unit = {leafUnit}</span>
        <span className="sd-stemleaf-key">Key: {data.keyExample}</span>
      </div>
      <div className="table-scroll">
        <table className="sd-stem-table">
          <caption className="sr-only">{summary}</caption>
          <thead>
            <tr>
              {data.hasNegative && <th scope="col">Sign</th>}
              <th scope="col">Stem</th>
              <th scope="col">Leaves</th>
              <th scope="col">Count</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, index) => (
              <tr key={`${row.sign}-${row.stem}-${index}`}>
                {data.hasNegative && (
                  <td className="sd-stem-sign" aria-label={row.sign === "-" ? "negative" : "positive"}>
                    {row.sign === "-" ? "−" : "+"}
                  </td>
                )}
                <td className="sd-stem-stem">{row.stem}</td>
                <td className="sd-stem-leaves">
                  {row.leaves.map((leaf, leafIndex) => (
                    <span key={leafIndex} className="sd-leaf">
                      {leaf}
                    </span>
                  ))}
                </td>
                <td className="sd-stem-count">{row.leaves.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="sd-stemleaf-note">
        {data.decimals > 0
          ? `Leaves are shown to ${decimals} decimal place${decimals === 1 ? "" : "s"} so every value is written exactly.`
          : "Every value is a whole number, so each leaf is a ones digit."}
        {maxLeafCount > 20 ? " Rows with many leaves wrap onto extra lines." : ""}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Shared quiz / figure renderer
   -------------------------------------------------------------------------- */

export function DataFigureView({ figure }: { figure: DataFigure }) {
  if (figure.kind === "dotplot") {
    return (
      <div className="sd-figure">
        <DotPlot values={figure.values} height={272} ariaLabel={figure.ariaLabel} />
      </div>
    );
  }
  if (figure.kind === "histogram") {
    return (
      <div className="sd-figure">
        <HistogramChart values={figure.values} height={282} ariaLabel={figure.ariaLabel} />
      </div>
    );
  }
  return (
    <div className="sd-figure sd-figure-box">
      <BoxPlotChart datasets={[{ values: figure.values }]} showMean={false} ariaLabel={figure.ariaLabel} />
      <div className="sd-figure-legend" aria-hidden="true">
        <span><i className="sd-legend-box" /> Q1 to Q3 (box)</span>
        <span><i className="sd-legend-median" /> Median</span>
        <span><i className="sd-legend-outlier" /> Potential outlier</span>
      </div>
    </div>
  );
}
