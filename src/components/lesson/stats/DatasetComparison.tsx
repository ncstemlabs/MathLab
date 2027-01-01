"use client";

import { useState, type FormEvent } from "react";
import { BoxPlotChart, DotPlot } from "@/components/graph/DataCharts";
import { RichText } from "@/components/ui/Math";
import {
  COMPARISON_PRESETS,
  computeStats,
  formatInputValue,
  formatModes,
  formatNumberList,
  formatStat,
  parseDataset,
  type DatasetStats,
} from "@/lib/stats";

function formatDatasetInput(values: number[]): string {
  return values.map(formatInputValue).join(", ");
}

function approxEqual(a: number, b: number): boolean {
  return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
}

function comparisonSummary(a: DatasetStats, b: DatasetStats): { sameMean: boolean; sameSpread: boolean; text: string } {
  const sameMean = approxEqual(a.mean, b.mean);
  const sameMedian = approxEqual(a.median, b.median);
  const sameRange = approxEqual(a.range, b.range);
  const sameIqr = approxEqual(a.iqr, b.iqr);
  const sameSd =
    a.sampleSD !== null && b.sampleSD !== null && approxEqual(a.sampleSD, b.sampleSD)
      ? true
      : a.sampleSD === null && b.sampleSD === null;
  const sameSpread = sameRange && sameIqr && sameSd;

  let centerPart = "";
  if (sameMean && sameMedian) {
    centerPart = `Both datasets have the same mean (${formatStat(a.mean)}) and the same median (${formatStat(a.median)}).`;
  } else if (sameMean) {
    centerPart = `Both datasets have the same mean (${formatStat(a.mean)}), but their medians differ: ${formatStat(a.median)} vs ${formatStat(b.median)}.`;
  } else {
    centerPart = `The centers differ: means ${formatStat(a.mean)} vs ${formatStat(b.mean)}; medians ${formatStat(a.median)} vs ${formatStat(b.median)}.`;
  }

  const spreadPart = sameSpread
    ? `Their spreads match: range ${formatStat(a.range)}, IQR ${formatStat(a.iqr)}${a.sampleSD !== null && b.sampleSD !== null ? `, sample standard deviation ${formatStat(a.sampleSD)}` : ""}.`
    : `Their spreads differ: range ${formatStat(a.range)} vs ${formatStat(b.range)}, IQR ${formatStat(a.iqr)} vs ${formatStat(b.iqr)}${a.sampleSD !== null && b.sampleSD !== null ? `, sample standard deviation ${formatStat(a.sampleSD)} vs ${formatStat(b.sampleSD)}` : ""}.`;

  let lead = "";
  if (sameMean && !sameSpread) {
    lead = "Same mean, different distributions. The mean alone hides a large difference in spread and shape.";
  } else if (sameMean && sameSpread) {
    lead = "Same mean and same spread. Even then, the dot plots show whether the values sit in the same places or in different clusters.";
  } else if (!sameMean && sameSpread) {
    lead = "Same spread, different centers. One distribution is shifted relative to the other while keeping the same shape and variability.";
  } else {
    lead = "The two datasets differ in both center and spread.";
  }

  return { sameMean, sameSpread, text: `${lead} ${centerPart} ${spreadPart}` };
}

export function DatasetComparison() {
  const initialPreset = COMPARISON_PRESETS[0];
  const [aValues, setAValues] = useState<number[]>([...initialPreset.a]);
  const [bValues, setBValues] = useState<number[]>([...initialPreset.b]);
  const [inputA, setInputA] = useState(formatDatasetInput(initialPreset.a));
  const [inputB, setInputB] = useState(formatDatasetInput(initialPreset.b));
  const [errorA, setErrorA] = useState<string | null>(null);
  const [errorB, setErrorB] = useState<string | null>(null);
  const [activePresetId, setActivePresetId] = useState<string | null>(initialPreset.id);

  const statsA = computeStats(aValues);
  const statsB = computeStats(bValues);
  if (!statsA || !statsB) return null;

  const activePreset = activePresetId
    ? COMPARISON_PRESETS.find((preset) => preset.id === activePresetId) ?? null
    : null;
  const summary = comparisonSummary(statsA, statsB);

  function loadPreset(id: string) {
    const preset = COMPARISON_PRESETS.find((item) => item.id === id);
    if (!preset) return;
    setAValues([...preset.a]);
    setBValues([...preset.b]);
    setInputA(formatDatasetInput(preset.a));
    setInputB(formatDatasetInput(preset.b));
    setErrorA(null);
    setErrorB(null);
    setActivePresetId(preset.id);
  }

  function handleApply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const resultA = parseDataset(inputA);
    const resultB = parseDataset(inputB);
    setErrorA(resultA.ok ? null : resultA.error);
    setErrorB(resultB.ok ? null : resultB.error);
    if (!resultA.ok || !resultB.ok) return;
    setAValues(resultA.values);
    setBValues(resultB.values);
    setInputA(formatDatasetInput(resultA.values));
    setInputB(formatDatasetInput(resultB.values));
    setActivePresetId(null);
  }

  const sharedDomain: [number, number] = [Math.min(statsA.min, statsB.min), Math.max(statsA.max, statsB.max)];

  const centerRows = [
    { label: "Mean", a: formatStat(statsA.mean), b: formatStat(statsB.mean) },
    { label: "Median", a: formatStat(statsA.median), b: formatStat(statsB.median) },
    { label: "Mode", a: formatModes(statsA), b: formatModes(statsB) },
  ];

  const spreadRows = [
    { label: "Range", a: formatStat(statsA.range), b: formatStat(statsB.range) },
    { label: "Interquartile range (IQR)", a: formatStat(statsA.iqr), b: formatStat(statsB.iqr) },
    {
      label: "Standard deviation (sample, s)",
      a: statsA.sampleSD === null ? "Undefined (n < 2)" : formatStat(statsA.sampleSD),
      b: statsB.sampleSD === null ? "Undefined (n < 2)" : formatStat(statsB.sampleSD),
    },
    {
      label: "Potential outliers",
      a: statsA.outliers.length === 0 ? "None" : formatNumberList(statsA.outliers),
      b: statsB.outliers.length === 0 ? "None" : formatNumberList(statsB.outliers),
    },
  ];

  return (
    <div className="part-block sd-comparison" id="sd-compare">
      <div className="part-label-row">
        <span className="part-letter">C</span>
        <h2 className="block-title">Dataset Comparison</h2>
      </div>
      <p className="prose">
        <RichText text="Compare two datasets side by side. Load a preset or enter your own two lists, then examine their centers, spreads, dot plots, and box plots on shared scales. The goal is to see why a single number such as the mean can never tell the whole story." />
      </p>

      <div className="sd-compare-controls">
        <div className="sd-field">
          <span className="sd-field-label">Preset comparisons</span>
          <div className="sd-chip-row" role="group" aria-label="Preset dataset comparisons">
            {COMPARISON_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`sd-chip${activePresetId === preset.id ? " is-active" : ""}`}
                aria-pressed={activePresetId === preset.id}
                onClick={() => loadPreset(preset.id)}
              >
                {preset.name}
              </button>
            ))}
          </div>
          <p className="sd-small-note">
            {activePreset
              ? activePreset.description
              : "Custom comparison. Press Update comparison to apply new lists; invalid input leaves the current comparison unchanged."}
          </p>
        </div>

        <form className="sd-compare-form" onSubmit={handleApply} noValidate>
          <div className="sd-compare-fields">
            <div className="sd-compare-field">
              <label htmlFor="sd-compare-a" className="sd-field-label">Dataset A</label>
              <textarea
                id="sd-compare-a"
                className="sd-textarea sd-compare-input"
                rows={2}
                value={inputA}
                spellCheck={false}
                onChange={(event) => {
                  setInputA(event.target.value);
                  if (errorA) setErrorA(null);
                }}
                aria-invalid={Boolean(errorA)}
                aria-describedby={errorA ? "sd-compare-error-a" : undefined}
              />
              {errorA && (
                <p id="sd-compare-error-a" className="sd-form-error" role="alert">
                  Dataset A: {errorA}
                </p>
              )}
            </div>
            <div className="sd-compare-field">
              <label htmlFor="sd-compare-b" className="sd-field-label">Dataset B</label>
              <textarea
                id="sd-compare-b"
                className="sd-textarea sd-compare-input"
                rows={2}
                value={inputB}
                spellCheck={false}
                onChange={(event) => {
                  setInputB(event.target.value);
                  if (errorB) setErrorB(null);
                }}
                aria-invalid={Boolean(errorB)}
                aria-describedby={errorB ? "sd-compare-error-b" : undefined}
              />
              {errorB && (
                <p id="sd-compare-error-b" className="sd-form-error" role="alert">
                  Dataset B: {errorB}
                </p>
              )}
            </div>
          </div>
          <div className="sd-form-row">
            <p className="sd-small-note">
              Separate values with commas or spaces (up to 200 per dataset). The table and charts below use
              the last valid datasets until you apply valid changes.
            </p>
            <button type="submit" className="button button-soft">Update comparison</button>
          </div>
        </form>
      </div>

      <div className="sd-insight" role="note" aria-label="Comparison insight">
        <p className="sd-insight-title">What the comparison shows</p>
        <p className="sd-insight-text">{summary.text}</p>
      </div>

      <div className="sd-compare-grid">
        <div className="sd-compare-table-card">
          <p className="sd-field-label">Centers and spreads</p>
          <div className="table-scroll">
            <table className="sd-table sd-compare-table">
              <caption className="sr-only">Comparison of centers, spreads, and outliers for Dataset A and Dataset B</caption>
              <thead>
                <tr>
                  <th scope="col">Measure</th>
                  <th scope="col">Dataset A</th>
                  <th scope="col">Dataset B</th>
                </tr>
              </thead>
              <tbody>
                <tr className="sd-table-group">
                  <th scope="colgroup" colSpan={3}>Dataset size</th>
                </tr>
                <tr>
                  <th scope="row">Number of observations (n)</th>
                  <td>{statsA.n}</td>
                  <td>{statsB.n}</td>
                </tr>
                <tr className="sd-table-group">
                  <th scope="colgroup" colSpan={3}>Centers</th>
                </tr>
                {centerRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.a}</td>
                    <td>{row.b}</td>
                  </tr>
                ))}
                <tr className="sd-table-group">
                  <th scope="colgroup" colSpan={3}>Spreads</th>
                </tr>
                {spreadRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.a}</td>
                    <td>{row.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            Dataset A: {formatNumberList(aValues, 4)}. Dataset B: {formatNumberList(bValues, 4)}.
            Standard deviation is the sample standard deviation s; it needs at least two observations per
            dataset.
          </p>
        </div>

        <div className="sd-compare-charts">
          <p className="sd-field-label">Distributions · shared value scale</p>
          <div className="sd-compare-dots">
            <div className="sd-viz-canvas dark-canvas">
              <p className="sd-canvas-eyebrow">Dot plot · Dataset A</p>
              <DotPlot values={aValues} domain={sharedDomain} height={208} ariaLabel={`Dot plot of Dataset A: ${aValues.join(", ")}. Mean ${formatStat(statsA.mean, 4)}, median ${formatStat(statsA.median, 4)}, range ${formatStat(statsA.range, 4)}.`} />
            </div>
            <div className="sd-viz-canvas dark-canvas">
              <p className="sd-canvas-eyebrow">Dot plot · Dataset B</p>
              <DotPlot values={bValues} domain={sharedDomain} height={208} ariaLabel={`Dot plot of Dataset B: ${bValues.join(", ")}. Mean ${formatStat(statsB.mean, 4)}, median ${formatStat(statsB.median, 4)}, range ${formatStat(statsB.range, 4)}.`} />
            </div>
          </div>
          <div className="sd-viz-canvas dark-canvas">
            <p className="sd-canvas-eyebrow">Box plots · shared value scale</p>
            <BoxPlotChart
              datasets={[
                { label: "Dataset A", values: aValues },
                { label: "Dataset B", values: bValues },
              ]}
              showMean
              height={288}
            />
          </div>
          <div className="sd-legend-row" aria-label="Box plot legend">
            <span><i className="sd-swatch sd-swatch-box" aria-hidden="true" /> Box = Q1 to Q3</span>
            <span><i className="sd-swatch sd-swatch-median" aria-hidden="true" /> Median</span>
            <span><i className="sd-swatch sd-swatch-mean" aria-hidden="true" /> Mean</span>
            <span><i className="sd-swatch sd-swatch-outlier" aria-hidden="true" /> Potential outlier</span>
            <span className="sd-small-note">Both dot plots and box plots use the same horizontal scale for A and B.</span>
          </div>
        </div>
      </div>

      <div className="sd-callout-card">
        <p className="sd-discover-title">Why can two datasets have the same mean but different distributions?</p>
        <p className="prose">
          <RichText text="Take the two lists $4, 5, 6, 7, 8$ and $1, 1, 6, 11, 11$. Both have mean $6$ and median $6$, yet they look nothing alike. The first list is evenly spaced from $4$ to $8$: every value is close to the center. The second is clustered at the two extremes with an empty gap in the middle: four of its five observations are far from $6$. As a result, the second list has much larger spread measures." />
        </p>
        <p className="prose">
          <RichText text="The mean depends on the total sum, not on how that sum is distributed across observations. You can move values outward from the center in opposite directions without changing the mean at all. That is why a complete description always reports **center, spread, and shape together**." />
        </p>
        <p className="sd-small-note">
          Try the same experiment with your own two datasets: keep the sum the same while moving values apart
          or clustering them, and watch the mean stay fixed as the range, IQR, and standard deviation change.
        </p>
      </div>
    </div>
  );
}
