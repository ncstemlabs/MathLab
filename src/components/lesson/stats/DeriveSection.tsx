"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { computeQuartiles, computeStats, formatStat } from "@/lib/stats";
import { SectionHeader } from "./ui";

/* --------------------------------------------------------------------------
   Derivation 1: mean as an equal share
   -------------------------------------------------------------------------- */

const EQUAL_SHARE_VALUES = [4, 8, 6, 10];

function EqualShareWalkthrough() {
  const [level, setLevel] = useState(0);
  const total = EQUAL_SHARE_VALUES.reduce((sum, value) => sum + value, 0);
  const count = EQUAL_SHARE_VALUES.length;
  const mean = total / count;
  const current = EQUAL_SHARE_VALUES.map((value) => value + (mean - value) * level);
  const maxHeight = Math.max(...EQUAL_SHARE_VALUES, mean);

  return (
    <div className="sd-derive-card">
      <p className="sd-qc-label">Interactive derivation 1</p>
      <h3 className="panel-title">The mean is the equal-share value</h3>
      <p className="prose">
        <RichText text="Imagine the four observations as stacks of tokens: $4, 8, 6,$ and $10$. Together they contain $4 + 8 + 6 + 10 = 28$ tokens. If we move tokens from the taller stacks to the shorter ones until every stack has the same height, what height does each stack reach?" />
      </p>

      <div className="sd-equal-share">
        <div className="sd-level-bars" role="img" aria-label={`Four stacks with values ${current.map((value) => formatStat(value, 2)).join(", ")}. Total ${formatStat(total)} tokens shared among ${count} stacks.`}>
          {current.map((value, index) => (
            <div key={index} className="sd-level-bar-col">
              <span className="sd-level-bar-value">{formatStat(value, 2)}</span>
              <div className="sd-level-bar-track">
                <div className="sd-level-bar" style={{ height: `${(value / maxHeight) * 100}%` }} />
              </div>
              <span className="sd-level-bar-original">was {EQUAL_SHARE_VALUES[index]}</span>
            </div>
          ))}
        </div>
        <div className="sd-equal-share-side">
          <div className="sd-equal-total">
            <span>Tokens in total</span>
            <strong>{formatStat(total)}</strong>
          </div>
          <div className="sd-equal-total">
            <span>Number of stacks</span>
            <strong>{count}</strong>
          </div>
          <div className="sd-equal-total is-accent">
            <span>Equal share = total ÷ count</span>
            <strong><Tex>{`${total} \\div ${count} = ${formatStat(mean)}`}</Tex></strong>
          </div>
        </div>
      </div>

      <div className="sd-slider-row">
        <label htmlFor="sd-equal-slider" className="sd-slider-label">
          Move tokens until the stacks are level
        </label>
        <input
          id="sd-equal-slider"
          className="sd-range"
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={level}
          onChange={(event) => setLevel(Number(event.target.value))}
          aria-valuetext={level >= 0.999 ? "Completely level, every stack is 7" : `${Math.round(level * 100)} percent leveled`}
        />
        <div className="sd-slider-actions">
          <button type="button" className="button button-soft" onClick={() => setLevel(1)}>
            Level the stacks
          </button>
          <button type="button" className="button button-ghost" onClick={() => setLevel(0)} disabled={level === 0}>
            Reset
          </button>
        </div>
      </div>

      <p className="sd-derive-note">
        {level >= 0.999
          ? "All four stacks are now level at 7. No tokens were added or removed, so the total is still 28. The equal-share value is 28 ÷ 4 = 7: the mean."
          : level === 0
            ? "At the start the stacks have different heights. The mean is not one of the original values (4, 8, 6, 10), and that is fine: it is the height every stack would have if the total were shared equally."
            : "As you level the stacks, the total stays 28 and the number of stacks stays 4. Only the distribution of the tokens changes, so the equal share is always 28 ÷ 4 = 7."}
      </p>

      <div className="sd-derive-formula">
        <Tex display>{String.raw`\bar{x} = \frac{\text{sum of all values}}{\text{number of observations}} = \frac{28}{4} = 7`}</Tex>
      </div>
      <p className="sd-small-note">
        Why does the formula work? Adding all values collects the total tokens. Dividing by the number of
        observations shares that total equally. That is exactly what the mean computes.
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 2: median depends on order, not magnitude
   -------------------------------------------------------------------------- */

const MEDIAN_BASE = [12, 5, 3, 6];

function MedianOrderWalkthrough() {
  const [largest, setLargest] = useState(15);
  const [showSorted, setShowSorted] = useState(true);
  const values = [...MEDIAN_BASE, largest];
  const stats = computeStats(values);
  if (!stats) return null;
  const sorted = stats.sorted;
  const medianPosition = Math.floor(sorted.length / 2);
  const displayed = showSorted ? sorted : values;

  return (
    <div className="sd-derive-card">
      <p className="sd-qc-label">Interactive derivation 2</p>
      <h3 className="panel-title">The median depends on order, not magnitude</h3>
      <p className="prose">
        <RichText text="Finding the median has two steps: **order the observations**, then take the middle position. The recorded list $12, 5, 3, 6, 15$ is not ordered, so its middle entry, 3, is not the median. Switch the view and change the largest value to see what moves the median—and what does not." />
      </p>

      <div className="sd-chip-row" role="group" aria-label="Choose how to display the data">
        <button type="button" className={`sd-chip${!showSorted ? " is-active" : ""}`} aria-pressed={!showSorted} onClick={() => setShowSorted(false)}>
          Recorded order
        </button>
        <button type="button" className={`sd-chip${showSorted ? " is-active" : ""}`} aria-pressed={showSorted} onClick={() => setShowSorted(true)}>
          Sorted order (ascending)
        </button>
      </div>

      <ol className="sd-ordered-list" aria-label={showSorted ? `Sorted values: ${sorted.join(", ")}` : `Recorded values: ${values.join(", ")}`}>
        {displayed.map((value, index) => {
          const isMedian = showSorted && index === medianPosition;
          return (
            <li key={`${value}-${index}`} className={`sd-ordered-item${isMedian ? " is-median" : ""}`}>
              <span className="sd-ordered-pos" aria-hidden="true">pos {index + 1}</span>
              <span className="sd-ordered-value">{formatStat(value)}</span>
              {isMedian && <span className="sd-ordered-tag">median</span>}
            </li>
          );
        })}
      </ol>
      <p className="sd-derive-note">
        {showSorted
          ? "Sorted from smallest to largest, the 3rd of the 5 values is the middle one. Position (5 + 1) ÷ 2 = 3."
          : "In the recorded order, position 3 holds 3, but the data are not ordered yet. Never read the median from an unsorted list."}
      </p>

      <div className="sd-slider-row">
        <label htmlFor="sd-median-slider" className="sd-slider-label">
          Change the largest value: <strong>{formatStat(largest)}</strong>
        </label>
        <input
          id="sd-median-slider"
          className="sd-range"
          type="range"
          min={15}
          max={100}
          step={1}
          value={largest}
          onChange={(event) => setLargest(Number(event.target.value))}
          aria-valuetext={`Largest value ${largest}`}
        />
        <p className="sd-small-note">The value stays at or above 15, so it remains the largest observation and keeps the far-right position.</p>
      </div>

      <div className="sd-median-live">
        <div className="sd-median-live-item">
          <span>Median</span>
          <strong>{formatStat(stats.median)}</strong>
          <em>stays the same</em>
        </div>
        <div className="sd-median-live-item">
          <span>Mean</span>
          <strong>{formatStat(stats.mean, 2)}</strong>
          <em>changes with the total</em>
        </div>
      </div>

      <p className="sd-derive-note">
        The largest value changed from 15 to {formatStat(largest)}, but it still occupies position 5. The
        value at position 3 is still 6, so the median is still 6. The mean, however, moved to{" "}
        {formatStat(stats.mean, 2)} because the mean uses the magnitude of every observation. The median
        depends on <strong>where</strong> a value sits in the ordered list, not on how large an extreme value
        becomes. When the count is even, the median is the mean of the two middle positions; it is still
        determined by position.
      </p>
      <div className="sd-derive-formula">
        <Tex display>{String.raw`\text{median position} = \frac{n+1}{2} = \frac{5+1}{2} = 3 \quad\Rightarrow\quad x_{(3)} = 6`}</Tex>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 3: range and IQR from positions
   -------------------------------------------------------------------------- */

const POSITION_VALUES = [2, 4, 6, 8, 10, 12, 14, 16];
const POSITION_STEPS = [
  { label: "1 · Range" },
  { label: "2 · Split at the median" },
  { label: "3 · Quartiles and IQR" },
];

function RangeIQRWalkthrough() {
  const [step, setStep] = useState(0);
  const stats = computeStats(POSITION_VALUES);
  const quartiles = computeQuartiles(POSITION_VALUES);
  if (!stats) return null;
  const n = POSITION_VALUES.length;

  return (
    <div className="sd-derive-card">
      <p className="sd-qc-label">Interactive derivation 3</p>
      <h3 className="panel-title">Range and IQR come from positions</h3>
      <p className="prose">
        <RichText text="Order the eight observations from smallest to largest. Each position below is labelled, so you can see exactly which positions each measure uses. Step through the derivation." />
      </p>

      <div className="sd-chip-row" role="group" aria-label="Derivation steps">
        {POSITION_STEPS.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={`sd-chip${step === index ? " is-active" : ""}`}
            aria-pressed={step === index}
            onClick={() => setStep(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ol className="sd-ordered-list sd-ordered-list-tight" aria-label={`Ordered values: ${POSITION_VALUES.join(", ")}`}>
        {POSITION_VALUES.map((value, index) => {
          const lowHalf = index < n / 2;
          const extreme = index === 0 || index === n - 1;
          const qPair = step >= 2 && (index === 1 || index === 2 || index === 5 || index === 6);
          const classes = [
            "sd-ordered-item",
            step >= 1 ? (lowHalf ? " is-lower" : " is-upper") : "",
            step >= 1 && extreme ? " is-extreme" : "",
            qPair ? " is-qmark" : "",
          ].join("");
          return (
            <li key={value} className={classes}>
              <span className="sd-ordered-pos" aria-hidden="true">pos {index + 1}</span>
              <span className="sd-ordered-value">{formatStat(value)}</span>
              {step === 0 && extreme && <span className="sd-ordered-tag">extreme</span>}
            </li>
          );
        })}
      </ol>

      <div className="sd-position-steps">
        {step >= 0 && (
          <div className="sd-position-card">
            <p className="sd-position-title">Range uses the two outermost positions</p>
            <p className="sd-position-body">
              The smallest value is at position 1 and the largest is at position {n}. Subtracting gives the
              full span:
            </p>
            <Tex display>{`\\text{Range} = x_{(${n})} - x_{(1)} = ${formatStat(stats.max)} - ${formatStat(stats.min)} = ${formatStat(stats.range)}`}</Tex>
          </div>
        )}
        {step >= 1 && (
          <div className="sd-position-card">
            <p className="sd-position-title">Split the ordered data into halves</p>
            <p className="sd-position-body">
              With {n} observations (even), the lower half is positions 1–4 and the upper half is positions
              5–8. The median sits between positions 4 and 5:
            </p>
            <Tex display>{`Q_2 = \\frac{x_{(4)} + x_{(5)}}{2} = \\frac{${formatStat(POSITION_VALUES[3])} + ${formatStat(POSITION_VALUES[4])}}{2} = ${formatStat(quartiles.q2)}`}</Tex>
          </div>
        )}
        {step >= 2 && (
          <div className="sd-position-card">
            <p className="sd-position-title">Q1 and Q3 are the medians of the halves</p>
            <p className="sd-position-body">
              The lower half has four values, so its median sits between positions 2 and 3. The upper half
              has four values, so its median sits between positions 6 and 7:
            </p>
            <Tex display>{`Q_1 = \\frac{x_{(2)} + x_{(3)}}{2} = \\frac{${formatStat(POSITION_VALUES[1])} + ${formatStat(POSITION_VALUES[2])}}{2} = ${formatStat(quartiles.q1)}`}</Tex>
            <Tex display>{`Q_3 = \\frac{x_{(6)} + x_{(7)}}{2} = \\frac{${formatStat(POSITION_VALUES[5])} + ${formatStat(POSITION_VALUES[6])}}{2} = ${formatStat(quartiles.q3)}`}</Tex>
            <Tex display>{`\\text{IQR} = Q_3 - Q_1 = ${formatStat(quartiles.q3)} - ${formatStat(quartiles.q1)} = ${formatStat(quartiles.iqr)}`}</Tex>
            <p className="sd-position-body">
              The IQR spans the middle half of the ordered data, between the quartile boundaries that sit
              around positions 3 through 6. The outer quarters (positions 1–2 and 7–8) lie outside the IQR.
              Because the IQR uses quartile positions rather than the size of the most extreme values,
              stretching the smallest or largest value changes the range but leaves the IQR unchanged.
            </p>
          </div>
        )}
      </div>

      <div className="sd-slider-actions">
        <button type="button" className="button button-ghost" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>
          Previous step
        </button>
        <button type="button" className="button button-soft" onClick={() => setStep((current) => Math.min(POSITION_STEPS.length - 1, current + 1))} disabled={step === POSITION_STEPS.length - 1}>
          Next step
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 4: standard deviation from individual deviations
   -------------------------------------------------------------------------- */

const SD_VALUES = [2, 3, 5, 6];
const SD_STEPS = [
  {
    label: "1 · Equal share",
    title: "Start with the data and find the mean",
  },
  {
    label: "2 · Deviations",
    title: "Measure each observation's distance from the mean",
  },
  {
    label: "3 · Square them",
    title: "Square each deviation so nothing cancels",
  },
  {
    label: "4 · Average",
    title: "Average the squared deviations to get the variance",
  },
  {
    label: "5 · Square root",
    title: "Take the square root to return to the original units",
  },
];

function StandardDeviationWalkthrough() {
  const [step, setStep] = useState(0);
  const stats = computeStats(SD_VALUES);
  if (!stats) return null;
  const mean = stats.mean;
  const sumSq = stats.sumSquaredDeviations;

  const narration = (() => {
    if (step === 0) {
      return `Add the observations: 2 + 3 + 5 + 6 = ${formatStat(stats.sum)}. There are ${stats.n} observations, so the equal share is ${formatStat(stats.sum)} ÷ ${stats.n} = ${formatStat(mean)}. This is the mean, the balance point of the data.`;
    }
    if (step === 1) {
      return "Subtract the mean from each observation: 2 − 4 = −2, 3 − 4 = −1, 5 − 4 = 1, and 6 − 4 = 2. These signed distances are the deviations. Add them: (−2) + (−1) + 1 + 2 = 0. The mean is the balance point, so positive and negative deviations always cancel. The plain sum tells us nothing about spread.";
    }
    if (step === 2) {
      return "Square each deviation: (−2)² = 4, (−1)² = 1, 1² = 1, and 2² = 4. Squaring makes every term positive, so nothing cancels. It also makes larger deviations count more: a deviation of 2 contributes 4, while a deviation of 1 contributes only 1. The total squared deviation is 4 + 1 + 1 + 4 = 10.";
    }
    if (step === 3) {
      return `Average the squared deviations. Treating these four values as a population, divide by N = ${stats.n}: σ² = 10 ÷ 4 = ${formatStat(stats.populationVariance)}. This is the population variance. It measures spread, but its units are squared (for example, square metres if the data are lengths), so 2.5 square units is awkward to picture.`;
    }
    return `Take the square root of the variance: σ = √${formatStat(stats.populationVariance)} ≈ ${formatStat(stats.populationSD, 3)}. The square root undoes the squaring and returns to the original units. This is the population standard deviation: a root-mean-square distance from the mean. A larger value means the observations are more spread out. If these four values were a sample, we would divide by n − 1 = 3 instead of 4, giving s² ≈ ${stats.sampleVariance !== null ? formatStat(stats.sampleVariance, 3) : "undefined"} and s ≈ ${stats.sampleSD !== null ? formatStat(stats.sampleSD, 3) : "undefined"}.`;
  })();

  return (
    <div className="sd-derive-card">
      <p className="sd-qc-label">Interactive derivation 4</p>
      <h3 className="panel-title">Building standard deviation from deviations</h3>
      <p className="prose">
        <RichText text="Standard deviation is not an arbitrary formula. It is built in four logical steps from the question: how far is a typical observation from the mean? Use the steps below to build it for the small dataset $2, 3, 5, 6$." />
      </p>

      <div className="sd-chip-row" role="group" aria-label="Standard deviation derivation steps">
        {SD_STEPS.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={`sd-chip${step === index ? " is-active" : ""}`}
            aria-pressed={step === index}
            onClick={() => setStep(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="sd-sd-step-head">
        <span className="sd-step-pill">Step {step + 1} of {SD_STEPS.length}</span>
        <h4 className="sd-sd-step-title">{SD_STEPS[step].title}</h4>
      </div>

      <div className="table-scroll">
        <table className="sd-table sd-dev-table">
          <caption className="sr-only">Step-by-step deviation table for 2, 3, 5, 6</caption>
          <thead>
            <tr>
              <th scope="col">Observation <Tex>{"x_i"}</Tex></th>
              {step >= 1 && <th scope="col">Deviation <Tex>{"x_i - \\bar{x}"}</Tex></th>}
              {step >= 2 && <th scope="col">Squared deviation <Tex>{"(x_i - \\bar{x})^2"}</Tex></th>}
            </tr>
          </thead>
          <tbody>
            {SD_VALUES.map((value) => {
              const deviation = value - mean;
              return (
                <tr key={value}>
                  <td className="sd-table-key">{value}</td>
                  {step >= 1 && <td>{deviation > 0 ? `+${deviation}` : deviation < 0 ? `−${Math.abs(deviation)}` : "0"}</td>}
                  {step >= 2 && <td>{deviation * deviation}</td>}
                </tr>
              );
            })}
          </tbody>
          {step >= 1 && (
            <tfoot>
              <tr>
                <td><strong>Sum</strong></td>
                <td><strong>0</strong> (always cancels)</td>
                {step >= 2 && <td><strong>{formatStat(sumSq)}</strong></td>}
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      <div className="sd-sd-narration" aria-live="polite">
        <p>{narration}</p>
      </div>

      {step >= 3 && (
        <div className="sd-sd-formulas">
          <Tex display>{`\\sigma^2 = \\frac{${formatStat(sumSq)}}{N} = \\frac{${formatStat(sumSq)}}{${stats.n}} = ${formatStat(stats.populationVariance)}`}</Tex>
          {step >= 4 && <Tex display>{`\\sigma = \\sqrt{${formatStat(stats.populationVariance)}} \\approx ${formatStat(stats.populationSD, 3)}`}</Tex>}
        </div>
      )}

      <div className="sd-slider-actions">
        <button type="button" className="button button-ghost" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>
          Previous step
        </button>
        <button type="button" className="button button-soft" onClick={() => setStep((current) => Math.min(SD_STEPS.length - 1, current + 1))} disabled={step === SD_STEPS.length - 1}>
          Next step
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derive section shell
   -------------------------------------------------------------------------- */

export function DeriveSection() {
  return (
    <section className="lesson-section sd-section sd-derive-section" aria-labelledby="sd-derive-title">
      <SectionHeader
        id="sd-derive-title"
        eyebrow="08 — Derive"
        title="Where the Formulas Come From"
        lead="The formulas for center and spread are not rules to memorize. Each one answers a question about the data. Use these four interactive walkthroughs to derive them with small datasets you can check by hand."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Derive the mean</h2>
        </div>
        <EqualShareWalkthrough />
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Derive the median</h2>
        </div>
        <MedianOrderWalkthrough />
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Derive the range and IQR</h2>
        </div>
        <RangeIQRWalkthrough />
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Derive the standard deviation</h2>
        </div>
        <StandardDeviationWalkthrough />
      </div>
    </section>
  );
}
