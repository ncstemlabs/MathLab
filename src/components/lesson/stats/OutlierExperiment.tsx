"use client";

import { useState, type FormEvent } from "react";
import { BoxPlotChart } from "@/components/graph/DataCharts";
import { RichText } from "@/components/ui/Math";
import {
  OUTLIER_BASE_DATASETS,
  computeStats,
  formatInputValue,
  formatNumberList,
  formatSigned,
  formatStat,
  parseSingleValue,
} from "@/lib/stats";

const EXTREME_SUGGESTIONS: Record<string, { high: string; low: string }> = {
  temperatures: { high: "45", low: "-5" },
  "sprint-times": { high: "18.0", low: "9.5" },
  "home-prices": { high: "900", low: "50" },
};

function changeLabel(delta: number): string {
  if (Math.abs(delta) < 1e-9) return "unchanged";
  return delta > 0 ? "increased" : "decreased";
}

export function OutlierExperiment() {
  const initialBase = OUTLIER_BASE_DATASETS[0];
  const [baseId, setBaseId] = useState(initialBase.id);
  const [extreme, setExtreme] = useState<number | null>(null);
  const [extremeInput, setExtremeInput] = useState(EXTREME_SUGGESTIONS[initialBase.id].high);
  const [inputError, setInputError] = useState<string | null>(null);

  const base = OUTLIER_BASE_DATASETS.find((dataset) => dataset.id === baseId) ?? initialBase;
  const suggestions = EXTREME_SUGGESTIONS[base.id] ?? EXTREME_SUGGESTIONS.temperatures;
  const beforeStats = computeStats(base.values);
  const afterValues = extreme !== null ? [...base.values, extreme] : null;
  const afterStats = afterValues ? computeStats(afterValues) : null;
  if (!beforeStats) return null;

  const rows = afterStats
    ? [
        {
          label: "Mean",
          symbol: "x̄",
          before: beforeStats.mean,
          after: afterStats.mean,
          delta: afterStats.mean - beforeStats.mean,
        },
        {
          label: "Median",
          symbol: "Q2",
          before: beforeStats.median,
          after: afterStats.median,
          delta: afterStats.median - beforeStats.median,
        },
        {
          label: "Range",
          symbol: "max − min",
          before: beforeStats.range,
          after: afterStats.range,
          delta: afterStats.range - beforeStats.range,
        },
        {
          label: "Standard deviation (sample, s)",
          symbol: "s",
          before: beforeStats.sampleSD ?? 0,
          after: afterStats.sampleSD ?? 0,
          delta: (afterStats.sampleSD ?? 0) - (beforeStats.sampleSD ?? 0),
        },
        {
          label: "Interquartile range",
          symbol: "IQR",
          before: beforeStats.iqr,
          after: afterStats.iqr,
          delta: afterStats.iqr - beforeStats.iqr,
        },
      ]
    : [];

  function selectBase(id: string) {
    const next = OUTLIER_BASE_DATASETS.find((dataset) => dataset.id === id);
    if (!next) return;
    setBaseId(id);
    setExtreme(null);
    setExtremeInput(EXTREME_SUGGESTIONS[id]?.high ?? "");
    setInputError(null);
  }

  function addExtremeValue(raw: string) {
    const parsed = parseSingleValue(raw);
    if (parsed === null) {
      setInputError(
        raw.trim() === ""
          ? "Enter a number for the extreme value."
          : "That is not a valid number. Use digits, a decimal point, and an optional minus sign.",
      );
      return;
    }
    setExtreme(parsed);
    setExtremeInput(formatInputValue(parsed));
    setInputError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addExtremeValue(extremeInput);
  }

  function removeExtreme() {
    setExtreme(null);
    setExtremeInput(suggestions.high);
    setInputError(null);
  }

  const statusText = afterStats && extreme !== null
    ? `Added ${formatStat(extreme)}. Mean ${changeLabel(afterStats.mean - beforeStats.mean)}, median ${changeLabel(afterStats.median - beforeStats.median)}, standard deviation ${changeLabel((afterStats.sampleSD ?? 0) - (beforeStats.sampleSD ?? 0))}. ${
        afterStats.outliers.includes(extreme)
          ? `${formatStat(extreme)} lies outside the 1.5 × IQR fences, so it is flagged as a potential outlier.`
          : `${formatStat(extreme)} is not outside the fences for this dataset; try a more extreme value.`
      }`
    : "No extreme value has been added yet. Choose a suggestion or type your own value, then add it.";

  return (
    <div className="part-block sd-outlier-experiment" id="sd-outlier-experiment">
      <div className="part-label-row">
        <span className="part-letter">B</span>
        <h2 className="block-title">Outlier Experiment</h2>
      </div>
      <p className="prose">
        <RichText text="Start with a small dataset and add one extreme value. Compare the summaries before and after, and watch which measures move a lot and which barely react. The box plots below share the same horizontal scale so the comparison is fair." />
      </p>

      <div className="sd-outlier-controls">
        <div className="sd-field">
          <span className="sd-field-label">Base dataset</span>
          <div className="sd-chip-row" role="group" aria-label="Choose a base dataset">
            {OUTLIER_BASE_DATASETS.map((dataset) => (
              <button
                key={dataset.id}
                type="button"
                className={`sd-chip${baseId === dataset.id ? " is-active" : ""}`}
                aria-pressed={baseId === dataset.id}
                onClick={() => selectBase(dataset.id)}
              >
                {dataset.name}
              </button>
            ))}
          </div>
          <p className="sd-small-note">{base.description} Before adding anything: {formatNumberList(base.values)}.</p>
        </div>

        <form className="sd-extreme-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="sd-extreme-input" className="sd-field-label">Extreme value to add</label>
          <div className="sd-extreme-row">
            <input
              id="sd-extreme-input"
              className="sd-input sd-extreme-input"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              spellCheck={false}
              value={extremeInput}
              onChange={(event) => {
                setExtremeInput(event.target.value);
                if (inputError) setInputError(null);
              }}
              aria-invalid={Boolean(inputError)}
              aria-describedby={inputError ? "sd-extreme-error" : undefined}
            />
            <button type="submit" className="button button-primary">
              {extreme === null ? "Add extreme value" : "Update extreme value"}
            </button>
            <button type="button" className="button button-ghost" onClick={removeExtreme} disabled={extreme === null}>
              Remove extreme value
            </button>
          </div>
          {inputError && (
            <p id="sd-extreme-error" className="sd-form-error" role="alert">{inputError}</p>
          )}
          <div className="sd-chip-row sd-suggestion-row">
            <span className="sd-small-note">Try a suggestion:</span>
            <button type="button" className="sd-chip" onClick={() => addExtremeValue(suggestions.high)}>
              High extreme {suggestions.high}
            </button>
            <button type="button" className="sd-chip" onClick={() => addExtremeValue(suggestions.low)}>
              Low extreme {suggestions.low}
            </button>
          </div>
        </form>
      </div>

      <p className="sd-outlier-status" role="status">{statusText}</p>

      <div className="sd-outlier-grid">
        <div className="sd-outlier-table-card">
          <p className="sd-field-label">Before and after</p>
          <div className="table-scroll">
            <table className="sd-table sd-outlier-table">
              <caption className="sr-only">Mean, median, range, sample standard deviation, and IQR before and after adding the extreme value</caption>
              <thead>
                <tr>
                  <th scope="col">Measure</th>
                  <th scope="col">Before</th>
                  <th scope="col">After</th>
                  <th scope="col">Change</th>
                </tr>
              </thead>
              <tbody>
                {afterStats ? (
                  rows.map((row) => {
                    const unchanged = Math.abs(row.delta) < 1e-9;
                    return (
                      <tr key={row.label}>
                        <th scope="row">
                          <span className="sd-measure-name">{row.label}</span>{" "}
                          <span className="sd-measure-symbol">({row.symbol})</span>
                        </th>
                        <td>{formatStat(row.before)}</td>
                        <td>{formatStat(row.after)}</td>
                        <td>
                          <span className={`sd-delta${unchanged ? " is-zero" : row.delta > 0 ? " is-up" : " is-down"}`}>
                            {unchanged ? "0 · unchanged" : formatSigned(row.delta)}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  ["Mean (x̄)", "Median (Q2)", "Range (max − min)", "Standard deviation (sample, s)", "Interquartile range (IQR)"].map((label) => (
                    <tr key={label}>
                      <th scope="row"><span className="sd-measure-name">{label}</span></th>
                      <td>{label.startsWith("Mean") ? formatStat(beforeStats.mean) : label.startsWith("Median") ? formatStat(beforeStats.median) : label.startsWith("Range") ? formatStat(beforeStats.range) : label.startsWith("Standard") ? formatStat(beforeStats.sampleSD) : formatStat(beforeStats.iqr)}</td>
                      <td>—</td>
                      <td>—</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {afterValues && afterStats && (
            <p className="sd-small-note sd-after-values">
              <strong>Dataset after:</strong> {formatNumberList(afterValues, 4)} ({afterStats.n} observations).
              Standard deviation is the sample standard deviation s, using the divisor n − 1. The population
              standard deviation follows the same pattern.
            </p>
          )}
        </div>

        <div className="sd-outlier-chart-card">
          <p className="sd-field-label">Visual comparison · same scale</p>
          <div className="sd-viz-canvas dark-canvas">
            <BoxPlotChart
              datasets={
                afterStats
                  ? [
                      { label: "Before", values: base.values },
                      { label: "After", values: afterValues ?? base.values },
                    ]
                  : [{ label: "Before", values: base.values }]
              }
              showMean
              height={afterStats ? 292 : 246}
            />
          </div>
          <div className="sd-legend-row" aria-label="Box plot legend">
            <span><i className="sd-swatch sd-swatch-box" aria-hidden="true" /> Box = Q1 to Q3</span>
            <span><i className="sd-swatch sd-swatch-median" aria-hidden="true" /> Median</span>
            <span><i className="sd-swatch sd-swatch-mean" aria-hidden="true" /> Mean</span>
            <span><i className="sd-swatch sd-swatch-outlier" aria-hidden="true" /> Potential outlier</span>
          </div>
          <p className="sd-small-note">
            The mean is shown as an amber diamond and the median as the white line inside the box. Hover or
            focus a row for its exact values. Both rows use the same horizontal value axis.
          </p>
        </div>
      </div>

      <div className="sd-discover-box">
        <p className="sd-discover-title">What should you notice?</p>
        <ul className="sd-bullet-list">
          <li>Compare the <strong>Change</strong> column. The mean and standard deviation usually move much more than the median and IQR.</li>
          <li>Try a high extreme, then a low extreme. The sign of the mean&apos;s change flips, while the median stays near the middle of the data.</li>
          <li>Why? The mean adds every value, so an extreme value changes the total directly. The standard deviation uses <strong>squared</strong> deviations from the mean, so a far-away value contributes a very large amount. The median uses position in the ordered list, and the IQR uses quartile positions; one extreme value often leaves those positions unchanged or moves them only slightly.</li>
          <li>Adding one value changes the sample size from 7 to 8, which can move the quartile positions a little. That is why the IQR may shift slightly even when the median does not: resistance is a tendency, not a guarantee.</li>
        </ul>
      </div>
    </div>
  );
}
