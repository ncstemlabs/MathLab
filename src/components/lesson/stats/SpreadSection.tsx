"use client";

import { useState } from "react";
import { BoxPlotChart } from "@/components/graph/DataCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { computeQuartiles, computeStats, formatStat, QUARTILE_CONVENTION } from "@/lib/stats";
import { DataTable, FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck } from "./ui";

const QUARTILE_PRESETS = {
  even: {
    label: "8 observations (even)",
    values: [2, 5, 9, 11, 14, 17, 19, 22],
  },
  odd: {
    label: "7 observations (odd)",
    values: [3, 6, 8, 10, 12, 15, 18],
  },
} as const;

function quartileClass(index: number, n: number): string {
  if (n % 2 === 1) {
    const mid = Math.floor(n / 2);
    if (index < mid) return " is-lower";
    if (index === mid) return " is-median";
    return " is-upper";
  }
  const quarter = Math.min(3, Math.floor(index / (n / 4)));
  return ` is-q${quarter + 1}`;
}

function QuartileExplorer() {
  const [kind, setKind] = useState<"even" | "odd">("even");
  const preset = QUARTILE_PRESETS[kind];
  const values = [...preset.values];
  const stats = computeStats(values);
  const quartiles = computeQuartiles(values);
  if (!stats) return null;
  const n = values.length;
  const mid = Math.floor(n / 2);
  const lowerHalf = values.slice(0, mid);
  const upperHalf = n % 2 === 0 ? values.slice(mid) : values.slice(mid + 1);
  const isEven = n % 2 === 0;

  return (
    <div className="sd-spread-demo">
      <div className="sd-spread-demo-head">
        <div>
          <p className="sd-qc-label">Interactive quartile explorer</p>
          <p className="sd-small-note">Switch the dataset to see how quartiles split ordered data into four sections.</p>
        </div>
        <div className="sd-chip-row" role="group" aria-label="Choose a dataset">
          {(Object.keys(QUARTILE_PRESETS) as ("even" | "odd")[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`sd-chip${kind === key ? " is-active" : ""}`}
              aria-pressed={kind === key}
              onClick={() => setKind(key)}
            >
              {QUARTILE_PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      <ol className="sd-ordered-list sd-ordered-list-tight" aria-label={`Ordered values: ${values.join(", ")}`}>
        {values.map((value, index) => (
          <li key={`${value}-${index}`} className={`sd-ordered-item${quartileClass(index, n)}`}>
            <span className="sd-ordered-pos" aria-hidden="true">{index + 1}</span>
            <span className="sd-ordered-value">{formatStat(value)}</span>
            {isEven ? (
              <span className="sd-ordered-tag">Q{Math.min(4, Math.floor(index / (n / 4)) + 1)}</span>
            ) : index === mid ? (
              <span className="sd-ordered-tag">median</span>
            ) : null}
          </li>
        ))}
      </ol>

      <div className="sd-halves">
        <p className="sd-halves-line">
          <strong>Lower half:</strong> {lowerHalf.join(", ")} → <Tex>{`Q_1 = ${formatStat(quartiles.q1)}`}</Tex>
        </p>
        <p className="sd-halves-line">
          <strong>Upper half:</strong> {upperHalf.join(", ")} → <Tex>{`Q_3 = ${formatStat(quartiles.q3)}`}</Tex>
        </p>
        <p className="sd-halves-line">
          <strong>Middle 50%:</strong> <Tex>{`\\text{IQR} = Q_3 - Q_1 = ${formatStat(quartiles.q3)} - ${formatStat(quartiles.q1)} = ${formatStat(quartiles.iqr)}`}</Tex>
        </p>
        {!isEven && (
          <p className="sd-halves-line sd-halves-note">
            The median {formatStat(quartiles.q2)} is the middle observation. It is left out of both halves.
          </p>
        )}
      </div>

      <div className="sd-demo-chart dark-canvas">
        <p className="sd-canvas-eyebrow">Box plot of the selected dataset</p>
        <BoxPlotChart datasets={[{ values }]} showMean={false} height={218} />
      </div>
    </div>
  );
}

export function SpreadSection() {
  return (
    <section className="lesson-section sd-section" aria-labelledby="sd-spread-title">
      <SectionHeader
        id="sd-spread-title"
        eyebrow="04 — Understand"
        title="Spread of a Dataset"
        lead="Two datasets can share the same center and still be completely different. Spread describes how far the observations are from one another: are they tightly packed, or widely scattered?"
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Why the center is not enough</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Consider two delivery times in minutes: dataset A is $5, 5, 5, 5, 5$ and dataset B is $1, 3, 5, 7, 9$. Both have mean $5$ and median $5$. The center is identical, yet the experiences are nothing alike: every delivery in A takes exactly five minutes, while B swings from one minute to nine." />
          </p>
          <p>
            <RichText text="A complete description of numerical data gives **both** a measure of center and a measure of spread. The simplest measures of spread come from the smallest and largest values and from the positions of the quartiles." />
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Minimum, maximum, and range</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The **minimum** is the smallest observation and the **maximum** is the largest. The **range** is the distance between them:" />
          </p>
        </div>
        <FormulaBlock label="Range">{String.raw`\text{Range} = \text{maximum} - \text{minimum}`}</FormulaBlock>
        <p className="prose">
          <RichText text="For the temperatures $18, 21, 19, 24, 22, 19, 25, 20, 23, 19$ (in °C), the minimum is $18$, the maximum is $25$, and the range is $25 - 18 = 7$ °C." />
        </p>
        <p className="sd-small-note">
          The range is easy to calculate, but it depends on only two observations. One unusually low or high
          value can make the range very large, so it does not tell you how spread out the typical observations are.
        </p>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Quartiles: dividing the data into four sections</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Arrange the data in ascending order. **Quartiles** are three values that split the ordered list into four sections, each holding roughly one quarter of the observations." />
          </p>
          <ul className="sd-bullet-list">
            <li><strong>Q1, the first (lower) quartile:</strong> about 25% of the observations are at or below it.</li>
            <li><strong>Q2, the second quartile:</strong> this is the median. About 50% of the observations are at or below it.</li>
            <li><strong>Q3, the third (upper) quartile:</strong> about 75% of the observations are at or below it.</li>
          </ul>
          <p>
            <RichText text="The **interquartile range** measures the span of the middle half of the data, from Q1 to Q3:" />
          </p>
        </div>
        <FormulaBlock label="Interquartile range">{String.raw`\text{IQR} = Q_3 - Q_1`}</FormulaBlock>

        <div className="callout callout-accent sd-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Quartile convention used in this lesson</p>
            <p className="callout-text">{QUARTILE_CONVENTION}</p>
            <p className="callout-text sd-callout-sub">
              This “median of halves” rule is one standard convention. Software packages sometimes use other
              formulas that can give slightly different quartiles, so always state the convention. This lesson,
              its charts, and the Data Explorer all use the rule above, so every result is reproducible.
            </p>
          </div>
        </div>

        <div className="sd-two-col">
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">Worked example · even count</h3>
            <p className="prose">
              <RichText text="Ordered data: $2, 5, 9, 11, 14, 17, 19, 22$ ($n = 8$)." />
            </p>
            <ol className="sd-worked-list">
              <li><RichText text="Median: the two middle values are 11 and 14, so $Q_2 = \dfrac{11+14}{2} = 12.5$." /></li>
              <li><RichText text="Lower half: $2, 5, 9, 11$. Its median is $Q_1 = \dfrac{5+9}{2} = 7$." /></li>
              <li><RichText text="Upper half: $14, 17, 19, 22$. Its median is $Q_3 = \dfrac{17+19}{2} = 18$." /></li>
              <li><RichText text="$\text{IQR} = 18 - 7 = 11$." /></li>
            </ol>
          </div>
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">Worked example · odd count</h3>
            <p className="prose">
              <RichText text="Ordered data: $3, 6, 8, 10, 12, 15, 18$ ($n = 7$)." />
            </p>
            <ol className="sd-worked-list">
              <li><RichText text="Median: the middle (4th) value is $Q_2 = 10$." /></li>
              <li><RichText text="Lower half (without 10): $3, 6, 8$. Its median is $Q_1 = 6$." /></li>
              <li><RichText text="Upper half (without 10): $12, 15, 18$. Its median is $Q_3 = 15$." /></li>
              <li><RichText text="$\text{IQR} = 15 - 6 = 9$." /></li>
            </ol>
          </div>
        </div>

        <QuartileExplorer />
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">The five-number summary</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The **five-number summary** collects five key positions in the ordered data: the minimum, Q1, the median, Q3, and the maximum. It gives a compact description of center and spread, and it is exactly what a **box-and-whisker plot** draws." />
          </p>
        </div>
        <div className="sd-five-grid" role="list" aria-label="Five-number summary for the even worked example">
          {[
            ["Minimum", "2"],
            ["Q1", "7"],
            ["Median (Q2)", "12.5"],
            ["Q3", "18"],
            ["Maximum", "22"],
          ].map(([label, value]) => (
            <div key={label} className="sd-five-cell" role="listitem">
              <span className="sd-five-label">{label}</span>
              <span className="sd-five-value">{value}</span>
            </div>
          ))}
        </div>
        <div className="sd-demo-chart dark-canvas">
          <p className="sd-canvas-eyebrow">Box plot of $2, 5, 9, 11, 14, 17, 19, 22$</p>
          <BoxPlotChart datasets={[{ label: "Scores", values: [2, 5, 9, 11, 14, 17, 19, 22] }]} showMean={false} height={288} />
          <p className="sd-canvas-note">The box runs from Q1 to Q3 and contains the middle half of the data. The line inside the box is the median. The whiskers reach the minimum and maximum when no potential outliers are present.</p>
        </div>
        <DataTable
          caption="Measures of spread"
          headers={["Measure", "Formula", "What it tells you", "Sensitive to outliers?"]}
          rows={[
            ["Range", "maximum − minimum", "Total span from the smallest to the largest value", "Yes — strongly"],
            ["Quartiles", "Q1, Q2 (median), Q3", "Positions that split the ordered data into four sections", "No — based on position"],
            ["IQR", "Q3 − Q1", "Spread of the middle 50% of the data", "Mostly resistant"],
          ]}
        />
        <QuickCheck
          label="Check · Interpreting IQR"
          prompt="What does the interquartile range measure?"
          options={[
            { text: "The distance from the smallest to the largest observation", feedback: "That is the range. The IQR ignores the extreme quarters at both ends." },
            { text: "The spread of the middle 50% of the observations", correct: true, feedback: "Correct. The IQR spans from Q1 to Q3, which contains the middle half of the ordered data." },
            { text: "The average distance of every observation from the mean", feedback: "That idea leads to standard deviation, which uses every value. The IQR uses only Q1 and Q3." },
            { text: "The most frequently occurring value in the middle half", feedback: "That describes a mode, not a measure of spread." },
          ]}
          explanation="The IQR is Q3 − Q1. It measures the width of the middle half of the data: the central 50% of observations lie between Q1 and Q3."
        />
        <ShortAnswerCheck
          label="IQR check"
          prompt="Find the IQR of $4,\\; 6,\\; 9,\\; 13,\\; 15,\\; 20,\\; 22,\\; 27$ using the lesson's median-of-halves convention."
          answer={13.5}
          placeholder="Enter the IQR"
          explanation="With 8 ordered observations, the lower half is $4, 6, 9, 13$, so $Q1 = \dfrac{6+9}{2} = 7.5$. The upper half is $15, 20, 22, 27$, so $Q3 = \dfrac{20+22}{2} = 21$. Therefore $\text{IQR} = 21 - 7.5 = 13.5$."
        />
      </div>
    </section>
  );
}
