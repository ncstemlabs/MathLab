"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { DataTable, FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck, StepList } from "./ui";

const MEDIAN_PRESETS = {
  odd: {
    label: "Odd number of observations (5)",
    values: [3, 5, 8, 9, 11],
    middle: [2],
    result: "The middle value is 8, so the median is 8.",
  },
  even: {
    label: "Even number of observations (6)",
    values: [2, 4, 5, 7, 9, 12],
    middle: [2, 3],
    result: "The two middle values are 5 and 7, so the median is (5 + 7) / 2 = 6.",
  },
} as const;

function MedianVisual() {
  const [kind, setKind] = useState<"odd" | "even">("odd");
  const preset = MEDIAN_PRESETS[kind];
  const medianPositions = new Set<number>(preset.middle);
  return (
    <div className="sd-median-demo">
      <div className="sd-chip-row" role="group" aria-label="Choose a dataset size">
        {(Object.keys(MEDIAN_PRESETS) as ("odd" | "even")[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`sd-chip${kind === key ? " is-active" : ""}`}
            aria-pressed={kind === key}
            onClick={() => setKind(key)}
          >
            {MEDIAN_PRESETS[key].label}
          </button>
        ))}
      </div>
      <p className="sd-ordered-label">Ordered from smallest to largest</p>
      <ol className="sd-ordered-list" aria-label={`Ordered values: ${preset.values.join(", ")}`}>
        {preset.values.map((value, index) => {
          const isMedian = medianPositions.has(index);
          return (
            <li key={value} className={`sd-ordered-item${isMedian ? " is-median" : ""}`}>
              <span className="sd-ordered-pos" aria-hidden="true">{index + 1}</span>
              <span className="sd-ordered-value">{value}</span>
              {isMedian && <span className="sd-ordered-tag">{kind === "even" ? "middle" : "median"}</span>}
            </li>
          );
        })}
      </ol>
      <p className="sd-median-result" role="status">{preset.result}</p>
    </div>
  );
}

export function CenterSection() {
  return (
    <section className="lesson-section sd-section" aria-labelledby="sd-center-title">
      <SectionHeader
        id="sd-center-title"
        eyebrow="03 — Understand"
        title="Center of a Dataset"
        lead="A measure of center answers a simple question: what is a typical value in this dataset? The three most common measures are the mean, the median, and the mode. Each summarizes the data in a different way."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Mean: the equal-share value</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The **mean** is what each observation would be if the total were shared equally among all observations. Add every value, then divide by how many values there are." />
          </p>
        </div>
        <FormulaBlock label="Sample mean">{String.raw`\bar{x} = \dfrac{\sum_{i=1}^{n} x_i}{n}`}</FormulaBlock>
        <ul className="sd-symbol-list">
          <li><Tex>{"\\bar{x}"}</Tex> is the mean (read “x-bar”).</li>
          <li><Tex>{"\\sum"}</Tex> means “add up”; <Tex>{"x_i"}</Tex> is each individual observation.</li>
          <li><Tex>{"n"}</Tex> is the number of observations.</li>
          <li>For a whole population, the mean is written <Tex>{"\\mu"}</Tex> (mu) and the count is <Tex>{"N"}</Tex>.</li>
        </ul>

        <div className="sd-worked">
          <p className="sd-worked-title">Worked example: mean exam score</p>
          <p className="prose">
            <RichText text="Five students scored $72, 85, 68, 79,$ and $91$. Find the mean." />
          </p>
          <StepList
            steps={[
              { title: "Add all the values", body: "$72 + 85 + 68 + 79 + 91 = 395$" },
              { title: "Divide by the number of observations", body: "There are $n = 5$ scores, so $\\bar{x} = \\dfrac{395}{5} = 79$." },
              { title: "Interpret the result", body: "The mean score is **79**. If all five students shared the total 395 points equally, each would have 79 points." },
            ]}
          />
          <p className="sd-small-note">
            Notice that the mean uses every observation's magnitude. If one score changed from 91 to 100,
            the total would increase by 9 (from 395 to 404) and the mean would increase by 1.8 (from 79 to
            80.8).
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Median: the middle value after ordering</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The **median** is the value in the middle when the observations are arranged in ascending order. Half the observations are at or below it, and half are at or above it. The median is about **position**, not magnitude." />
          </p>
          <p>
            <RichText text="**Odd number of observations:** the median is the single middle value, at position $\dfrac{n+1}{2}$." />
          </p>
          <p>
            <RichText text="**Even number of observations:** there are two middle values, at positions $\dfrac{n}{2}$ and $\dfrac{n}{2}+1$. The median is the mean of those two middle values." />
          </p>
        </div>
        <FormulaBlock label="Median position">
          {String.raw`\text{odd } n:\; \text{position } \dfrac{n+1}{2} \qquad\qquad
\text{even } n:\; \dfrac{x_{n/2} + x_{n/2+1}}{2}`}
        </FormulaBlock>

        <div className="sd-two-col">
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">Odd example: 8, 3, 11, 5, 9</h3>
            <p className="prose">
              <RichText text="Order first: $3, 5, 8, 9, 11$. With $n = 5$, the middle position is $\dfrac{5+1}{2} = 3$. The 3rd value is **8**, so the median is 8." />
            </p>
            <p className="sd-small-note">Always sort before finding the middle. In the original list, 11 sits in the middle position, but it is not the median.</p>
          </div>
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">Even example: 5, 2, 9, 4, 12, 7</h3>
            <p className="prose">
              <RichText text="Order first: $2, 4, 5, 7, 9, 12$. With $n = 6$, the two middle values are the 3rd and 4th: 5 and 7. The median is $\dfrac{5+7}{2} = 6$." />
            </p>
            <p className="sd-small-note">The median 6 is not one of the observations. That is allowed: the median is a balance point by position, not necessarily a data value.</p>
          </div>
        </div>

        <MedianVisual />

        <div className="callout callout-accent sd-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Why the median is resistant</p>
            <p className="callout-text">
              <RichText text="Changing the size of the largest observation does not move the middle value. For $3, 5, 8, 9, 11$, the median is 8. If 11 becomes 1,000, the ordered list is $3, 5, 8, 9, 1000$ and the median is still 8. The mean, however, jumps from 7.2 to 205." />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Mode: the most frequent value</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The **mode** is the value that occurs most often. Unlike the mean and median, the mode also works for **categorical data**: the modal category is the most common category." />
          </p>
        </div>
        <div className="sd-mode-grid">
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">One mode</h3>
            <p className="sd-mode-data">2, 4, 4, 6, 7, 4, 9</p>
            <p className="prose">
              <RichText text="4 appears three times; every other value appears once. The mode is **4**." />
            </p>
          </div>
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">Two modes (bimodal)</h3>
            <p className="sd-mode-data">1, 2, 2, 4, 5, 5, 6</p>
            <p className="prose">
              <RichText text="Both 2 and 5 appear twice, which is the highest frequency. Both are modes: **2 and 5**." />
            </p>
          </div>
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">No mode</h3>
            <p className="sd-mode-data">3, 6, 8, 11</p>
            <p className="prose">
              <RichText text="Every value appears exactly once, so no value occurs more often than the others. This dataset has **no mode**." />
            </p>
          </div>
        </div>
        <p className="sd-small-note">
          Convention for this lesson: a value must occur more than once to be a mode. If several values tie
          for the highest frequency, all of them are modes. A dataset can also have every value repeated
          equally (for example 7, 7, 7): then 7 is the single mode.
        </p>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Choosing a measure of center</h2>
        </div>
        <DataTable
          caption="Comparison of mean, median, and mode"
          headers={["Measure", "Uses", "Best suited to", "Watch out for"]}
          rows={[
            ["Mean", "Every value's magnitude", "Numerical data with no extreme values; further calculations", "Pulled strongly toward outliers and skew"],
            ["Median", "Position in the ordered list", "Numerical data with outliers or skew; income and house prices", "Must sort the data first; ignores the size of extreme values"],
            ["Mode", "Frequency of each value", "Categorical data; finding the most common category", "May not exist, may have several values, or may sit far from the visual center"],
          ]}
        />
        <div className="callout callout-warn sd-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">The mode is not always central</p>
            <p className="callout-text">
              <RichText text="In the dataset $1, 2, 2, 2, 30$, the mode is 2 and the median is 2, while the mean is 7.4. A mode only tells you what is most common; it does not have to sit near the middle of the values." />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">E</span>
          <h2 className="block-title">Short checks</h2>
        </div>
        <div className="sd-check-grid">
          <ShortAnswerCheck
            label="Mean check"
            prompt="Find the mean of $10,\\; 14,\\; 18,\\; 22,\\; 26$."
            answer={18}
            placeholder="Enter the mean"
            explanation="The sum is $10 + 14 + 18 + 22 + 26 = 90$. There are 5 observations, so the mean is $\dfrac{90}{5} = 18$."
          />
          <ShortAnswerCheck
            label="Median check"
            prompt="Find the median of $4,\\; 8,\\; 15,\\; 16,\\; 23,\\; 42$."
            answer={15.5}
            placeholder="Enter the median"
            explanation="The values are already ordered. With 6 observations, the two middle values are 15 and 16, so the median is $\dfrac{15+16}{2} = 15.5$."
          />
        </div>
        <QuickCheck
          label="Check · Mode"
          prompt="Which dataset has **no mode**?"
          options={[
            { text: "$3,\\; 5,\\; 5,\\; 7$", feedback: "5 appears twice, more often than any other value, so 5 is the mode." },
            { text: "$2,\\; 2,\\; 3,\\; 3$", feedback: "Both 2 and 3 appear twice, tying for the highest frequency, so this dataset has two modes." },
            { text: "$4,\\; 7,\\; 1,\\; 9$", correct: true, feedback: "Correct. Every value appears exactly once, so no value is more frequent than the others." },
            { text: "$8,\\; 8,\\; 8,\\; 5$", feedback: "8 appears three times, so 8 is the single mode." },
          ]}
          explanation="A mode exists only when at least one value occurs more often than the others. When all values appear exactly once, there is no mode."
        />
      </div>
    </section>
  );
}
