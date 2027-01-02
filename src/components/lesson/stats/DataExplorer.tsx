"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { BoxPlotChart, DotPlot, HistogramChart, StemLeafView } from "@/components/graph/DataCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  MAX_DATASET_VALUES,
  MODE_CONVENTION,
  QUARTILE_CONVENTION,
  SAMPLE_DATASETS,
  buildHistogram,
  computeStats,
  formatInputValue,
  formatModes,
  formatNumberList,
  formatAdaptive,
  formatStat,
  histogramRuleText,
  parseDataset,
  parseSingleValue,
} from "@/lib/stats";

type VizTab = "dotplot" | "histogram" | "boxplot" | "stemleaf";

const VIZ_TABS: { id: VizTab; label: string }[] = [
  { id: "dotplot", label: "Dot plot" },
  { id: "histogram", label: "Histogram" },
  { id: "boxplot", label: "Box-and-whisker" },
  { id: "stemleaf", label: "Stem-and-leaf" },
];

function formatDatasetInput(values: number[]): string {
  return values.map(formatInputValue).join(", ");
}

function plural(count: number, word = "observation"): string {
  return `${count} ${count === 1 ? word : `${word}s`}`;
}

export function DataExplorer() {
  const initialSample = SAMPLE_DATASETS[0];
  const [values, setValues] = useState<number[]>([...initialSample.values]);
  const [drafts, setDrafts] = useState<string[]>(initialSample.values.map(formatInputValue));
  const [rawInput, setRawInput] = useState(formatDatasetInput(initialSample.values));
  const [inputError, setInputError] = useState<string | null>(null);
  const [newValue, setNewValue] = useState("");
  const [addError, setAddError] = useState<string | null>(null);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(initialSample.id);
  const [vizTab, setVizTab] = useState<VizTab>("dotplot");
  const [showMean, setShowMean] = useState(true);
  const [showFences, setShowFences] = useState(false);
  const tabRefs = useRef<Record<VizTab, HTMLButtonElement | null>>({
    dotplot: null,
    histogram: null,
    boxplot: null,
    stemleaf: null,
  });

  const stats = computeStats(values);
  const activeSample = activeSampleId
    ? SAMPLE_DATASETS.find((sample) => sample.id === activeSampleId) ?? null
    : null;
  const invalidDraftIndices = drafts
    .map((draft, index) => (parseSingleValue(draft) === null ? index : -1))
    .filter((index) => index >= 0);

  function loadSample(id: string) {
    const sample = SAMPLE_DATASETS.find((item) => item.id === id);
    if (!sample) return;
    const next = [...sample.values];
    setValues(next);
    setDrafts(next.map(formatInputValue));
    setRawInput(formatDatasetInput(next));
    setActiveSampleId(sample.id);
    setInputError(null);
    setAddError(null);
    setNewValue("");
  }

  function handleReset() {
    loadSample(activeSampleId ?? SAMPLE_DATASETS[0].id);
  }

  function handleApplyBulk(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = parseDataset(rawInput);
    if (!result.ok) {
      setInputError(result.error);
      return;
    }
    const next = result.values;
    setInputError(null);
    setValues(next);
    setDrafts(next.map(formatInputValue));
    setRawInput(formatDatasetInput(next));
    setActiveSampleId(null);
    setNewValue("");
    setAddError(null);
  }

  function handleDraftChange(index: number, text: string) {
    setDrafts((previous) => previous.map((draft, i) => (i === index ? text : draft)));
    const parsed = parseSingleValue(text);
    if (parsed === null) return;
    const next = values.map((value, i) => (i === index ? parsed : value));
    setValues(next);
    setRawInput(formatDatasetInput(next));
    setActiveSampleId(null);
  }

  function handleDraftBlur(index: number) {
    const parsed = parseSingleValue(drafts[index] ?? "");
    if (parsed === null) return;
    setDrafts((previous) => previous.map((draft, i) => (i === index ? formatInputValue(parsed) : draft)));
  }

  function handleRemove(index: number) {
    const next = values.filter((_, i) => i !== index);
    setValues(next);
    setDrafts((previous) => previous.filter((_, i) => i !== index));
    setRawInput(formatDatasetInput(next));
    setActiveSampleId(null);
    setAddError(null);
  }

  function handleAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (values.length >= MAX_DATASET_VALUES) {
      setAddError(`Use ${MAX_DATASET_VALUES} or fewer observations so every chart stays readable.`);
      return;
    }
    const parsed = parseSingleValue(newValue);
    if (parsed === null) {
      setAddError(
        newValue.trim() === ""
          ? "Enter a number to add."
          : "That is not a valid number. Use digits, a decimal point, and an optional minus sign.",
      );
      return;
    }
    const next = [...values, parsed];
    setValues(next);
    setDrafts((previous) => [...previous, formatInputValue(parsed)]);
    setRawInput(formatDatasetInput(next));
    setActiveSampleId(null);
    setNewValue("");
    setAddError(null);
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % VIZ_TABS.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + VIZ_TABS.length) % VIZ_TABS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = VIZ_TABS.length - 1;
    if (nextIndex < 0) return;
    event.preventDefault();
    const nextTab = VIZ_TABS[nextIndex].id;
    setVizTab(nextTab);
    requestAnimationFrame(() => tabRefs.current[nextTab]?.focus());
  }

  const histogram = values.length > 0 ? buildHistogram(values) : null;

  const statTiles: {
    label: string;
    symbol: string;
    value: string;
    sub?: string;
    wide?: boolean;
    warn?: boolean;
  }[] = stats
    ? [
        {
          label: "Number of observations",
          symbol: "n",
          value: String(stats.n),
          sub: activeSample ? activeSample.name : "custom dataset",
        },
        { label: "Mean", symbol: "x̄", value: formatStat(stats.mean) },
        { label: "Median", symbol: "Q2", value: formatStat(stats.median) },
        {
          label: "Mode",
          symbol: "most frequent",
          value: formatModes(stats),
          sub: stats.hasMode ? `highest frequency: ${stats.maxFrequency}` : "no value repeats",
        },
        { label: "Minimum", symbol: "min", value: formatStat(stats.min) },
        { label: "Maximum", symbol: "max", value: formatStat(stats.max) },
        { label: "Range", symbol: "max − min", value: formatStat(stats.range) },
        { label: "Q1 (lower quartile)", symbol: "Q1", value: formatStat(stats.q1) },
        { label: "Q3 (upper quartile)", symbol: "Q3", value: formatStat(stats.q3) },
        { label: "Interquartile range", symbol: "IQR = Q3 − Q1", value: formatStat(stats.iqr) },
        {
          label: "Population variance",
          symbol: "σ² = SS ÷ N",
          value: formatStat(stats.populationVariance),
        },
        {
          label: "Sample variance",
          symbol: "s² = SS ÷ (n − 1)",
          value: stats.sampleVariance === null ? "Undefined" : formatStat(stats.sampleVariance),
          sub: stats.sampleVariance === null ? "needs at least 2 observations" : "divisor n − 1",
        },
        {
          label: "Population standard deviation",
          symbol: "σ = √σ²",
          value: formatStat(stats.populationSD),
        },
        {
          label: "Sample standard deviation",
          symbol: "s = √s²",
          value: stats.sampleSD === null ? "Undefined" : formatStat(stats.sampleSD),
          sub: stats.sampleSD === null ? "needs at least 2 observations" : "divisor n − 1",
        },
        {
          label: "Potential outliers",
          symbol: "outside 1.5 × IQR fences",
          value: stats.outliers.length === 0 ? "None" : formatNumberList(stats.outliers),
          sub:
            stats.outliers.length === 0
              ? "all observations lie inside the fences"
              : `${plural(stats.outliers.length)} flagged for review`,
          wide: true,
          warn: stats.outliers.length > 0,
        },
      ]
    : [];

  return (
    <div className="part-block sd-explorer" id="sd-explorer">
      <div className="part-label-row">
        <span className="part-letter">A</span>
        <h2 className="block-title">The Data Explorer</h2>
      </div>
      <p className="prose">
        <RichText text="Load a sample or enter your own numbers. Every statistic and every visualization below is calculated from the **active dataset** and updates as soon as the data change. Nothing is pre-drawn or faked: edit a value, add an observation, or remove one and watch the results respond." />
      </p>

      <div className="sd-explorer-card">
        <div className="sd-explorer-bar">
          <div>
            <p className="sd-qc-label">Active dataset</p>
            <h3 className="panel-title">
              {activeSample ? activeSample.name : "Custom dataset"}{" "}
              <span className="sd-count-badge">{plural(values.length)}</span>
            </h3>
            <p className="sd-small-note">
              {activeSample
                ? activeSample.description
                : "Your own values. Edit individual entries, add or remove observations, or enter a list below."}
            </p>
          </div>
          <button type="button" className="button button-ghost" onClick={handleReset}>
            {activeSampleId ? "Reset sample" : "Reset to Exam scores"}
          </button>
        </div>

        <div className="sd-field">
          <span className="sd-field-label">Sample datasets</span>
          <div className="sd-chip-row" role="group" aria-label="Built-in sample datasets">
            {SAMPLE_DATASETS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                className={`sd-chip${activeSampleId === sample.id ? " is-active" : ""}`}
                aria-pressed={activeSampleId === sample.id}
                onClick={() => loadSample(sample.id)}
              >
                {sample.name}
              </button>
            ))}
          </div>
        </div>

        <form className="sd-bulk-form" onSubmit={handleApplyBulk} noValidate>
          <label htmlFor="sd-bulk-input" className="sd-field-label">Enter your own dataset</label>
          <textarea
            id="sd-bulk-input"
            className="sd-textarea"
            rows={2}
            value={rawInput}
            placeholder="e.g. 72, 85, 68, 79, 91"
            spellCheck={false}
            onChange={(event) => {
              setRawInput(event.target.value);
              if (inputError) setInputError(null);
            }}
            aria-invalid={Boolean(inputError)}
            aria-describedby={inputError ? "sd-bulk-error sd-bulk-hint" : "sd-bulk-hint"}
          />
          {inputError && (
            <p id="sd-bulk-error" className="sd-form-error" role="alert">
              {inputError} Your active dataset is unchanged.
            </p>
          )}
          <div className="sd-form-row">
            <p id="sd-bulk-hint" className="sd-small-note">
              Separate values with commas or spaces. Up to {MAX_DATASET_VALUES} observations. Press
              Apply dataset to replace the active dataset; if the input is invalid, the current dataset
              stays active.
            </p>
            <button type="submit" className="button button-soft">Apply dataset</button>
          </div>
        </form>

        <div className="sd-editor">
          <div className="sd-editor-head">
            <span className="sd-field-label">Edit observations</span>
            <span className="sd-small-note">{values.length} of at most {MAX_DATASET_VALUES}</span>
          </div>

          {values.length === 0 ? (
            <p className="sd-empty-inline">
              This dataset is empty. Add an observation below or choose a sample dataset.
            </p>
          ) : (
            <ul className="sd-obs-grid" aria-label="Editable observations">
              {values.map((_, index) => {
                const invalid = parseSingleValue(drafts[index] ?? "") === null;
                return (
                  <li key={index} className={`sd-obs-item${invalid ? " is-invalid" : ""}`}>
                    <span className="sd-obs-index" aria-hidden="true">#{index + 1}</span>
                    <input
                      className="sd-input sd-obs-input"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      spellCheck={false}
                      value={drafts[index] ?? ""}
                      aria-label={`Observation ${index + 1}`}
                      aria-invalid={invalid}
                      onChange={(event) => handleDraftChange(index, event.target.value)}
                      onBlur={() => handleDraftBlur(index)}
                    />
                    <button
                      type="button"
                      className="sd-obs-remove"
                      aria-label={`Remove observation ${index + 1}`}
                      onClick={() => handleRemove(index)}
                    >
                      ×
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {invalidDraftIndices.length > 0 && (
            <p className="sd-form-error" role="alert">
              Observation #{invalidDraftIndices[0] + 1} is not a valid number and is not applied.
              Statistics still use{" "}
              {values[invalidDraftIndices[0]] !== undefined
                ? formatStat(values[invalidDraftIndices[0]])
                : "the last valid value"}
              . Fix the entry to update the dataset.
            </p>
          )}

          <form className="sd-add-form" onSubmit={handleAdd} noValidate>
            <label htmlFor="sd-add-input" className="sr-only">New observation</label>
            <input
              id="sd-add-input"
              className="sd-input sd-add-input"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              spellCheck={false}
              placeholder="New value"
              value={newValue}
              onChange={(event) => {
                setNewValue(event.target.value);
                if (addError) setAddError(null);
              }}
              aria-invalid={Boolean(addError)}
              aria-describedby={addError ? "sd-add-error" : undefined}
            />
            <button type="submit" className="button button-soft" disabled={values.length >= MAX_DATASET_VALUES}>
              Add observation
            </button>
          </form>
          {addError && (
            <p id="sd-add-error" className="sd-form-error" role="alert">{addError}</p>
          )}
          <p className="sd-small-note">
            Editing a valid entry updates the statistics and charts immediately. Entries that are not valid
            numbers are flagged and are never used. Removing a value updates the dataset at once.
          </p>
        </div>
      </div>

      <div className="sd-stats-card">
        <div className="sd-stats-head">
          <div>
            <p className="sd-qc-label">Live statistics</p>
            <h3 className="panel-title">Summary of the active dataset</h3>
          </div>
          <span className="sd-live-badge">
            <span className="sd-live-dot" aria-hidden="true" /> Live
          </span>
        </div>

        {stats ? (
          <>
            <div className="sd-stats-grid" aria-label="Live statistics for the active dataset">
              {statTiles.map((tile) => (
                <div
                  key={tile.label}
                  className={`sd-stat-tile${tile.wide ? " is-wide" : ""}${tile.warn ? " is-warn" : ""}`}
                >
                  <span className="sd-stat-label">{tile.label}</span>
                  <span className="sd-stat-symbol">{tile.symbol}</span>
                  <span className={`sd-stat-value${tile.value.length > 14 ? " is-long" : ""}`}>
                    {tile.value}
                  </span>
                  {tile.sub && <span className="sd-stat-sub">{tile.sub}</span>}
                </div>
              ))}
            </div>
            {stats.n === 1 && (
              <p className="sd-inline-note">
                <strong>One observation:</strong> sample variance and sample standard deviation are
                undefined because <Tex>{"n - 1 = 0"}</Tex>. Sample spread requires at least two
                observations. The population variance and standard deviation are 0 because a single value
                has no spread around its mean.
              </p>
            )}
            <div className="sd-conventions">
              <p className="sd-field-label">Reproducible conventions used in this lesson</p>
              <ul className="sd-convention-list">
                <li><strong>Quartiles:</strong> {QUARTILE_CONVENTION}</li>
                <li><strong>Mode:</strong> {MODE_CONVENTION}</li>
                <li>
                  <strong>Outlier fences:</strong> lower fence <Tex>{"Q_1 - 1.5 \\times \\text{IQR}"}</Tex>,
                  upper fence <Tex>{"Q_3 + 1.5 \\times \\text{IQR}"}</Tex>. Observations strictly outside the
                  fences are flagged as potential outliers.
                </li>
                <li><strong>Histogram:</strong> {histogramRuleText(stats.n)}</li>
                <li>
                  <strong>Stem-and-leaf:</strong> the leaf unit adapts to the largest number of decimal
                  places in the data so every value is represented exactly. Negative values use a sign
                  column.
                </li>
              </ul>
              <p className="sd-small-note">
                Statistics are displayed to at most 4 decimal places. All calculations use the full
                precision of the active dataset, so displayed values are rounded only at the final step.
              </p>
            </div>
          </>
        ) : (
          <div className="sd-empty-state" role="status">
            <p className="sd-empty-title">The active dataset is empty</p>
            <p className="sd-small-note">
              Statistics and charts need at least one observation. Add a value in the editor above or
              choose a sample dataset.
            </p>
          </div>
        )}
      </div>

      <div className="sd-viz-card">
        <div className="sd-viz-head">
          <div>
            <p className="sd-qc-label">Visualization laboratory</p>
            <h3 className="panel-title">See the shape of the active dataset</h3>
          </div>
          <span className="sd-small-note">{plural(values.length)} in the active dataset</span>
        </div>

        <div className="sd-viz-tabs" role="tablist" aria-label="Visualization type">
          {VIZ_TABS.map((tab, index) => {
            const selected = vizTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[tab.id] = element;
                }}
                id={`sd-viz-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`sd-viz-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                className={`sd-viz-tab${selected ? " is-active" : ""}`}
                onClick={() => setVizTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id={`sd-viz-panel-${vizTab}`}
          className="sd-viz-panel"
          role="tabpanel"
          aria-labelledby={`sd-viz-tab-${vizTab}`}
        >
          {!stats ? (
            <div className="sd-empty-state">
              <p className="sd-empty-title">No data to plot</p>
              <p className="sd-small-note">Add an observation or load a sample dataset to see this visualization.</p>
            </div>
          ) : vizTab === "dotplot" ? (
            <>
              <div className="sd-viz-canvas dark-canvas">
                <DotPlot values={values} height={318} />
              </div>
              <div className="sd-legend-row" aria-label="Dot plot legend">
                <span><i className="sd-swatch sd-swatch-dot" aria-hidden="true" /> One dot = one observation</span>
                <span><i className="sd-swatch sd-swatch-outlier-dot" aria-hidden="true" /> Potential outlier (amber)</span>
                <span className="sd-small-note">Stacked dots show frequency; hover or focus a column for details.</span>
              </div>
              <p className="sd-small-note">
                Each column lines up with its value on the horizontal axis. A tall column means that value
                occurs often; an empty stretch is a gap in the data.
              </p>
            </>
          ) : vizTab === "histogram" ? (
            <>
              <div className="sd-viz-canvas dark-canvas">
                <HistogramChart values={values} height={318} />
              </div>
              <div className="sd-legend-row" aria-label="Histogram information">
                <span>
                  {histogram && !histogram.singleValue
                    ? `${histogram.binCount} equal-width bins · width ${formatAdaptive(histogram.width, { step: histogram.width })}`
                    : "One value: one bin holds every observation"}
                </span>
                <span className="sd-small-note">Bar height = number of observations in the bin.</span>
              </div>
              <p className="sd-small-note">
                {histogramRuleText(values.length)} In this dataset: {histogram && !histogram.singleValue ? `${histogram.binCount} bins from ${formatAdaptive(histogram.min, { step: histogram.width })} to ${formatAdaptive(histogram.max, { step: histogram.width })}, each of width ${formatAdaptive(histogram.width, { step: histogram.width })}.` : "the single bin contains every observation."} Hover or focus a bar to list its observations.
              </p>
            </>
          ) : vizTab === "boxplot" ? (
            <>
              <div className="sd-viz-controls">
                <label className="sd-check">
                  <input type="checkbox" checked={showMean} onChange={(event) => setShowMean(event.target.checked)} />
                  <span>Show mean diamond</span>
                </label>
                <label className="sd-check">
                  <input type="checkbox" checked={showFences} onChange={(event) => setShowFences(event.target.checked)} />
                  <span>Show 1.5 × IQR fences</span>
                </label>
              </div>
              <div className="sd-viz-canvas sd-viz-canvas-box dark-canvas">
                <BoxPlotChart datasets={[{ values }]} showMean={showMean} showFences={showFences} height={310} />
              </div>
              <div className="sd-legend-row" aria-label="Box plot legend">
                <span><i className="sd-swatch sd-swatch-box" aria-hidden="true" /> Box = Q1 to Q3 (middle 50%)</span>
                <span><i className="sd-swatch sd-swatch-median" aria-hidden="true" /> Median line</span>
                <span><i className="sd-swatch sd-swatch-mean" aria-hidden="true" /> Mean diamond</span>
                <span><i className="sd-swatch sd-swatch-outlier" aria-hidden="true" /> Potential outlier</span>
              </div>
              <p className="sd-small-note">
                Whiskers reach the most extreme observations that still lie inside the fences. Observations
                beyond a fence are drawn individually as potential outliers and are never hidden. For the
                active dataset, the fences are {formatAdaptive(stats.lowerFence, { step: stats.iqr || undefined })} (lower) and{" "}
                {formatAdaptive(stats.upperFence, { step: stats.iqr || undefined })} (upper). Hover or focus the plot for the five-number summary.
              </p>
            </>
          ) : (
            <>
              <StemLeafView values={values} />
              <p className="sd-small-note">
                Each row is a stem; each leaf is the next digit. Leaves are ordered from smallest to largest
                value within a row, and negative rows use a sign column. The leaf unit adapts to the data so
                no decimals are lost.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
