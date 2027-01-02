"use client";

import { useState } from "react";
import {
  TREE_STAGE_NAMES,
  VENN_EVENT_NAMES,
  VENN_EVENT_SYMBOLS,
  formatDecimal,
  formatPercent,
  type TreeStages,
  type TreeValidationResult,
  type VennCounts,
  type VennEvent,
  vennEventCount,
  vennTotal,
} from "@/lib/probability";

/* --------------------------------------------------------------------------
   Frequency bar chart with optional theoretical expected-count markers
   -------------------------------------------------------------------------- */

export interface FrequencyDatum {
  label: string;
  count: number;
  theoretical?: number | null;
}

interface FrequencyBarChartProps {
  data: FrequencyDatum[];
  total: number;
  title: string;
  xAxisLabel: string;
  unitSingular: string;
  unitPlural: string;
  testId?: string;
  emptyMessage?: string;
}

function niceMax(value: number): number {
  if (value <= 4) return 4;
  const rough = value / 4;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const candidates = [1, 2, 2.5, 5, 10];
  let step = magnitude;
  for (const candidate of candidates) {
    if (candidate * magnitude >= rough) {
      step = candidate * magnitude;
      break;
    }
  }
  return Math.ceil(value / step) * step;
}

export function FrequencyBarChart({
  data,
  total,
  title,
  xAxisLabel,
  unitSingular,
  unitPlural,
  testId,
  emptyMessage = "Run a trial to see observed frequencies here.",
}: FrequencyBarChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const W = 640;
  const H = 300;
  const left = 50;
  const right = 18;
  const top = 28;
  const bottom = 48;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const maxCount = Math.max(1, ...data.map((d) => d.count));
  const yMax = niceMax(maxCount);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((fraction) => Math.round(yMax * fraction));
  const band = plotW / Math.max(1, data.length);
  const barWidth = Math.min(46, Math.max(12, band * 0.58));
  const hasTheoretical = data.some((d) => d.theoretical !== null && d.theoretical !== undefined);
  const active = activeIndex !== null ? data[activeIndex] : null;
  const activeCount = active ? active.count : 0;
  const activeExperimental = total > 0 ? activeCount / total : null;
  const activeTheoretical = active?.theoretical ?? null;

  return (
    <figure className="cp-chart-figure" data-testid={testId}>
      <figcaption className="cp-chart-caption">
        <span className="cp-chart-title">{title}</span>
        <span className="cp-chart-legend">
          <span><i className="cp-legend-bar" aria-hidden="true" /> Observed count</span>
          {hasTheoretical && total > 0 && (
            <span><i className="cp-legend-marker" aria-hidden="true" /> Expected count = theoretical probability × {total}</span>
          )}
        </span>
      </figcaption>

      {total === 0 ? (
        <div className="cp-chart-empty" role="status">{emptyMessage}</div>
      ) : (
        <>
          <svg
            className="cp-chart-svg"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`${title}. ${data.map((d) => `${d.label}: ${d.count} ${d.count === 1 ? unitSingular : unitPlural}`).join("; ")}.`}
          >
            {ticks.map((tick) => {
              const y = top + plotH - (tick / yMax) * plotH;
              return (
                <g key={tick}>
                  <line x1={left} x2={W - right} y1={y} y2={y} className="cp-chart-grid" />
                  <text x={left - 9} y={y + 4} textAnchor="end" className="cp-chart-tick">{tick}</text>
                </g>
              );
            })}
            <line x1={left} x2={left} y1={top} y2={top + plotH} className="cp-chart-axis" />
            <line x1={left} x2={W - right} y1={top + plotH} y2={top + plotH} className="cp-chart-axis" />
            <text x={16} y={top + plotH / 2} transform={`rotate(-90 16 ${top + plotH / 2})`} textAnchor="middle" className="cp-chart-axis-label">
              Frequency
            </text>
            <text x={left + plotW / 2} y={H - 8} textAnchor="middle" className="cp-chart-axis-label">{xAxisLabel}</text>

            {data.map((datum, index) => {
              const xCenter = left + (index + 0.5) * band;
              const barHeight = (datum.count / yMax) * plotH;
              const y = top + plotH - barHeight;
              const expected = datum.theoretical !== null && datum.theoretical !== undefined ? datum.theoretical * total : null;
              const expectedY = expected !== null ? top + plotH - (expected / yMax) * plotH : null;
              const isActive = activeIndex === index;
              const aria = `${datum.label}: ${datum.count} ${datum.count === 1 ? unitSingular : unitPlural}, ${formatPercent(total > 0 ? datum.count / total : 0, 2)} experimental${
                datum.theoretical !== null && datum.theoretical !== undefined
                  ? `, ${formatPercent(datum.theoretical, 2)} theoretical`
                  : ""
              }.`;
              return (
                <g
                  key={datum.label}
                  className={`cp-bar-group${isActive ? " is-active" : ""}`}
                  tabIndex={0}
                  role="img"
                  aria-label={aria}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex((current) => (current === index ? null : current))}
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() => setActiveIndex((current) => (current === index ? null : current))}
                  onClick={() => setActiveIndex(index)}
                >
                  <rect x={xCenter - band / 2} y={top} width={band} height={plotH} className="cp-bar-hit" />
                  <rect
                    x={xCenter - barWidth / 2}
                    y={y}
                    width={barWidth}
                    height={Math.max(0, barHeight)}
                    rx={4}
                    className="cp-bar-rect"
                  />
                  {datum.count > 0 && (
                    <text x={xCenter} y={Math.max(12, y - 6)} textAnchor="middle" className="cp-bar-count">{datum.count}</text>
                  )}
                  {expectedY !== null && (
                    <g className="cp-bar-marker">
                      <line x1={xCenter - barWidth / 2 - 3} x2={xCenter + barWidth / 2 + 3} y1={expectedY} y2={expectedY} />
                      <circle cx={xCenter} cy={expectedY} r={3.4} />
                    </g>
                  )}
                  <text x={xCenter} y={top + plotH + 20} textAnchor="middle" className="cp-chart-category">{datum.label}</text>
                </g>
              );
            })}
          </svg>

          <div className="cp-chart-detail" aria-live="polite">
            {active ? (
              <>
                <strong>{active.label}</strong>
                <span>{active.count} {active.count === 1 ? unitSingular : unitPlural}</span>
                <span>Experimental: {formatPercent(activeExperimental ?? 0, 2)} ({activeExperimental !== null ? formatDecimal(activeExperimental, 4) : "—"})</span>
                {activeTheoretical !== null && (
                  <span>Theoretical: {formatPercent(activeTheoretical, 2)} ({formatDecimal(activeTheoretical, 4)})</span>
                )}
                {activeTheoretical !== null && activeExperimental !== null && (
                  <span>Difference: {formatDecimal((activeExperimental - activeTheoretical) * 100, 2)} percentage points</span>
                )}
              </>
            ) : (
              <span className="cp-chart-hint">Hover, tap, or focus a bar to compare observed and theoretical frequencies.</span>
            )}
          </div>
        </>
      )}
    </figure>
  );
}

/* --------------------------------------------------------------------------
   Venn diagram for two events (Music = M, Sport = S)
   -------------------------------------------------------------------------- */

interface VennDiagramProps {
  counts: VennCounts;
  known?: VennEvent | null;
  target?: VennEvent | null;
  compact?: boolean;
}

export function VennDiagram({ counts, known = null, target = null, compact = false }: VennDiagramProps) {
  const total = vennTotal(counts);
  const mTotal = counts.both + counts.onlyM;
  const sTotal = counts.both + counts.onlyS;
  const knownCount = known ? vennEventCount(counts, known) : null;
  const emphasisM = known === "M" || known === "Mc";
  const emphasisS = known === "S" || known === "Sc";
  const ariaParts = [
    `Venn diagram of ${total} observations.`,
    `Both music and sport: ${counts.both}.`,
    `Music only: ${counts.onlyM}.`,
    `Sport only: ${counts.onlyS}.`,
    `Neither: ${counts.neither}.`,
    `Music total: ${mTotal}. Sport total: ${sTotal}.`,
  ];
  if (known) {
    ariaParts.push(`Known event highlighted: ${VENN_EVENT_NAMES[known]} (${VENN_EVENT_SYMBOLS[known]}), count ${knownCount}.`);
  }
  if (target) ariaParts.push(`Target event: ${VENN_EVENT_NAMES[target]} (${VENN_EVENT_SYMBOLS[target]}).`);

  return (
    <figure className={`cp-venn-figure${compact ? " is-compact" : ""}`} data-testid="venn-diagram">
      <svg viewBox="0 0 560 286" role="img" aria-label={ariaParts.join(" ")}>
        <rect x="14" y="24" width="532" height="244" rx="12" className="cp-venn-box" />
        <text x="30" y="44" className="cp-venn-universe">Sample space · {total}</text>

        <circle
          cx="238"
          cy="154"
          r="94"
          className={`cp-venn-circle cp-venn-music${emphasisM ? " is-emphasized" : ""}${known === "Mc" ? " is-complement" : ""}${target === "M" ? " is-target" : ""}`}
        />
        <circle
          cx="330"
          cy="154"
          r="94"
          className={`cp-venn-circle cp-venn-sport${emphasisS ? " is-emphasized" : ""}${known === "Sc" ? " is-complement" : ""}${target === "S" ? " is-target" : ""}`}
        />

        <text x="238" y="52" textAnchor="middle" className="cp-venn-set-label">Music (M)</text>
        <text x="330" y="52" textAnchor="middle" className="cp-venn-set-label">Sport (S)</text>

        <g className="cp-venn-count">
          <text x="188" y="152" textAnchor="middle" className="cp-venn-number">{counts.onlyM}</text>
          <text x="188" y="168" textAnchor="middle" className="cp-venn-caption">only M</text>
        </g>
        <g className="cp-venn-count">
          <text x="283" y="147" textAnchor="middle" className="cp-venn-number">{counts.both}</text>
          <text x="283" y="163" textAnchor="middle" className="cp-venn-caption">M ∩ S</text>
        </g>
        <g className="cp-venn-count">
          <text x="378" y="152" textAnchor="middle" className="cp-venn-number">{counts.onlyS}</text>
          <text x="378" y="168" textAnchor="middle" className="cp-venn-caption">only S</text>
        </g>
        <g className="cp-venn-count">
          <text x="464" y="112" textAnchor="middle" className="cp-venn-number">{counts.neither}</text>
          <text x="464" y="128" textAnchor="middle" className="cp-venn-caption">neither</text>
        </g>

        <text x="30" y="256" textAnchor="start" className="cp-venn-caption">M = {mTotal} · S = {sTotal}</text>
      </svg>
      {known && (
        <figcaption className="cp-venn-note">
          <span className="cp-venn-chip" data-testid="venn-known-chip">
            Known: {VENN_EVENT_SYMBOLS[known]} — {VENN_EVENT_NAMES[known]} ({knownCount})
          </span>
          <span className="cp-venn-hint">
            {known === "Mc"
              ? "New sample space: everything outside the Music circle."
              : known === "Sc"
                ? "New sample space: everything outside the Sport circle."
                : "New sample space: the highlighted circle only."}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

/* --------------------------------------------------------------------------
   Probability tree diagram
   -------------------------------------------------------------------------- */

interface ProbabilityTreeDiagramProps {
  validation: TreeValidationResult;
  stages: TreeStages;
  selected?: Set<string>;
}

export function ProbabilityTreeDiagram({ validation, stages, selected = new Set() }: ProbabilityTreeDiagramProps) {
  const W = 760;
  const H = stages === 2 ? 286 : 408;
  const left = 48;
  const right = 118;
  const top = 44;
  const bottom = 22;
  const plotH = H - top - bottom;
  const dx = (W - left - right) / stages;
  const leafCount = 2 ** stages;
  const xAt = (depth: number) => left + depth * dx;
  const yAt = (depth: number, index: number) => top + ((index + 0.5) * plotH) / 2 ** depth;

  const stageHeaders = ["Start", ...Array.from({ length: stages }, (_, index) => `Stage ${index + 1} (${"ABC"[index]})`)];
  const probabilityText = validation.valid
    ? `Outcome probabilities: ${validation.paths
        .map((path) => `${path.labels.join(" then ")}: ${formatDecimal(path.probability, 4)}`)
        .join("; ")}.`
    : `The tree is not valid yet. ${validation.errors.join(" ")}`;
  const ariaLabel = `Probability tree with ${stages} stages and ${leafCount} final outcomes. ${probabilityText}`;

  const isEdgeSelected = (edgeKey: string) =>
    selected.size > 0 && [...selected].some((key) => key.startsWith(edgeKey));

  return (
    <figure className="cp-tree-figure" data-testid="probability-tree-diagram">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel}>
        {stageHeaders.map((header, depth) => (
          <text key={header} x={xAt(depth)} y={20} textAnchor="middle" className="cp-tree-stage-label">
            {header}
          </text>
        ))}

        {Array.from({ length: stages }, (_, depth) => {
          const parents = 2 ** depth;
          return Array.from({ length: parents }, (_, parentIndex) => {
            const nodeKey = parentIndex.toString(2).padStart(depth, "0");
            const parentX = xAt(depth);
            const parentY = yAt(depth, parentIndex);
            const node = validation.nodes[nodeKey];
            return [0, 1].map((bit) => {
              const childIndex = parentIndex * 2 + bit;
              const childX = xAt(depth + 1);
              const childY = yAt(depth + 1, childIndex);
              const p = bit === 0 ? node?.p0 : node?.p1;
              const edgeKey = `${nodeKey}${bit}`;
              const branchName = `${TREE_STAGE_NAMES[depth] ?? "Event"}${bit === 1 ? "ᶜ" : ""}`;
              const label = p !== null && p !== undefined
                ? `${branchName} · ${formatDecimal(p, 3)}`
                : `${branchName} · ?`;
              const tx = parentX + (childX - parentX) * 0.58;
              const ty = parentY + (childY - parentY) * 0.58 + (bit === 0 ? -7 : 13);
              const highlighted = isEdgeSelected(edgeKey);
              return (
                <g key={edgeKey}>
                  <line
                    x1={parentX}
                    y1={parentY}
                    x2={childX}
                    y2={childY}
                    className={`cp-tree-edge branch-${bit}${highlighted ? " is-selected" : ""}${p === null || p === undefined ? " is-invalid" : ""}`}
                    data-edge={edgeKey}
                  />
                  <rect
                    x={tx - label.length * 2.75 - 3}
                    y={ty - 11}
                    width={label.length * 5.5 + 6}
                    height={14}
                    rx={3}
                    className="cp-tree-label-bg"
                  />
                  <text x={tx} y={ty} textAnchor="middle" className={`cp-tree-edge-label${p === null || p === undefined ? " is-invalid" : ""}`}>
                    {label}
                  </text>
                </g>
              );
            });
          });
        })}

        {/* Internal nodes */}
        {Array.from({ length: stages }, (_, depth) => {
          const count = 2 ** depth;
          return Array.from({ length: count }, (_, index) => {
            const nodeKey = index.toString(2).padStart(depth, "0");
            const node = validation.nodes[nodeKey];
            return (
              <circle
                key={nodeKey || "root"}
                cx={xAt(depth)}
                cy={yAt(depth, index)}
                r={depth === 0 ? 6 : 5}
                className={`cp-tree-node${node?.error ? " is-invalid" : ""}`}
                data-node={nodeKey || "root"}
              />
            );
          });
        })}

        {/* Leaf nodes and path probabilities */}
        {validation.paths.map((path, index) => {
          const leafX = xAt(stages);
          const leafY = yAt(stages, index);
          const isSelected = selected.has(path.key);
          const label = path.probability !== null ? `P = ${formatDecimal(path.probability, 4)}` : "P = ?";
          return (
            <g key={path.key} data-leaf={path.key} className={isSelected ? "is-selected" : ""}>
              <circle cx={leafX} cy={leafY} r={isSelected ? 7 : 5.5} className={`cp-tree-node cp-tree-leaf${isSelected ? " is-selected" : ""}`} />
              <text x={leafX + 13} y={leafY + 4} className={`cp-tree-prob${isSelected ? " is-selected" : ""}`}>
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
