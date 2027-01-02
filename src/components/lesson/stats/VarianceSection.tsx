"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { computeStats, formatStat } from "@/lib/stats";
import { FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck } from "./ui";

const VARIANCE_PRESETS = [
  { label: "2, 4, 6, 8", values: [2, 4, 6, 8] },
  { label: "3, 4, 5, 8", values: [3, 4, 5, 8] },
  { label: "2, 4, 6", values: [2, 4, 6] },
] as const;

function VarianceWorkbench() {
  const [presetIndex, setPresetIndex] = useState(0);
  const preset = VARIANCE_PRESETS[presetIndex];
  const stats = computeStats([...preset.values]);
  if (!stats) return null;
  const n = stats.n;

  return (
    <div className="sd-variance-demo">
      <div className="sd-variance-head">
        <div>
          <p className="sd-qc-label">Interactive deviation table</p>
          <p className="sd-small-note">Choose a small dataset and watch each deviation and squared deviation update.</p>
        </div>
        <div className="sd-chip-row" role="group" aria-label="Choose a dataset">
          {VARIANCE_PRESETS.map((item, index) => (
            <button
              key={item.label}
              type="button"
              className={`sd-chip${presetIndex === index ? " is-active" : ""}`}
              aria-pressed={presetIndex === index}
              onClick={() => setPresetIndex(index)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="table-scroll">
        <table className="sd-table sd-dev-table">
          <caption className="sr-only">
            Deviations and squared deviations from the mean for {preset.label}
          </caption>
          <thead>
            <tr>
              <th scope="col">Observation <Tex>{"x_i"}</Tex></th>
              <th scope="col">Deviation <Tex>{"x_i - \\bar{x}"}</Tex></th>
              <th scope="col">Squared deviation <Tex>{"(x_i - \\bar{x})^2"}</Tex></th>
            </tr>
          </thead>
          <tbody>
            {stats.sorted.map((value, index) => {
              const deviation = value - stats.mean;
              return (
                <tr key={`${value}-${index}`}>
                  <td className="sd-table-key">{formatStat(value)}</td>
                  <td>{formatStat(deviation)}</td>
                  <td>{formatStat(deviation * deviation)}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td><strong>Totals</strong></td>
              <td><strong>{formatStat(stats.sorted.reduce((total, value) => total + (value - stats.mean), 0))}</strong> (always 0)</td>
              <td><strong>{formatStat(stats.sumSquaredDeviations)}</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>

      <p className="sd-variance-summary">
        Mean <Tex>{`\\bar{x} = \\dfrac{${formatStat(stats.sum)}}{${n}} = ${formatStat(stats.mean)}`}</Tex>
        <span aria-hidden="true"> · </span>
        sum of squared deviations <Tex>{`= ${formatStat(stats.sumSquaredDeviations)}`}</Tex>
      </p>

      <div className="sd-variance-cards">
        <div className="info-card sd-variance-card">
          <p className="sd-variance-card-label">If this is the whole population</p>
          <div className="sd-variance-formula">
            <Tex display>{`\\sigma^2 = \\dfrac{${formatStat(stats.sumSquaredDeviations)}}{N = ${n}} = ${formatStat(stats.populationVariance)}`}</Tex>
          </div>
          <div className="sd-variance-formula">
            <Tex display>{`\\sigma = \\sqrt{${formatStat(stats.populationVariance)}} \\approx ${formatStat(stats.populationSD, 3)}`}</Tex>
          </div>
          <p className="sd-small-note">Divide by the number of observations, N = {n}. Population standard deviation is in the same units as the data.</p>
        </div>
        <div className="info-card sd-variance-card">
          <p className="sd-variance-card-label">If this is a sample</p>
          <div className="sd-variance-formula">
            <Tex display>{`s^2 = \\dfrac{${formatStat(stats.sumSquaredDeviations)}}{n - 1 = ${n - 1}} ${stats.sampleVariance !== null ? `\\approx ${formatStat(stats.sampleVariance, 3)}` : "\\text{ is undefined}"}`}</Tex>
          </div>
          <div className="sd-variance-formula">
            <Tex display>{stats.sampleSD !== null ? `s = \\sqrt{${formatStat(stats.sampleVariance, 3)}} \\approx ${formatStat(stats.sampleSD, 3)}` : "s \\text{ is undefined for } n = 1"}</Tex>
          </div>
          <p className="sd-small-note">
            Divide by n − 1 = {n - 1}. A sample needs at least two observations; with one observation, sample variance and sample standard deviation are undefined.
          </p>
        </div>
      </div>
    </div>
  );
}

export function VarianceSection() {
  return (
    <section className="lesson-section sd-section" aria-labelledby="sd-variance-title">
      <SectionHeader
        id="sd-variance-title"
        eyebrow="05 — Understand"
        title="Variance and Standard Deviation"
        lead="Range and IQR use only the extremes and quartile positions. Variance and standard deviation use every observation, measuring how far the values sit from the mean."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Start with deviations from the mean</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A **deviation** is how far an observation lies from the mean: $x_i - \bar{x}$. Positive deviations lie above the mean; negative deviations lie below it. For the dataset $2, 4, 6, 8$, the mean is $5$, so the deviations are:" />
          </p>
        </div>
        <div className="sd-deviation-strip" role="list" aria-label="Deviations from the mean for 2, 4, 6, 8">
          {[
            [2, -3],
            [4, -1],
            [6, 1],
            [8, 3],
          ].map(([value, deviation]) => (
            <div key={value} className="sd-deviation-cell" role="listitem">
              <span className="sd-deviation-value">{value}</span>
              <span className={`sd-deviation-arrow${deviation < 0 ? " is-below" : " is-above"}`}>
                {deviation > 0 ? `+${deviation}` : `−${Math.abs(deviation)}`}
              </span>
            </div>
          ))}
        </div>
        <div className="prose">
          <p>
            <RichText text="Notice what happens if we add the deviations: $(-3) + (-1) + 1 + 3 = 0$. This always happens. The mean is the balance point, so the positive and negative deviations cancel exactly. That makes the plain sum of deviations useless as a measure of spread." />
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Why square the deviations?</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="To stop the positive and negative deviations from cancelling, we **square** each deviation before adding. Squaring has two useful effects:" />
          </p>
          <ul className="sd-bullet-list">
            <li>Every squared deviation is positive (or zero), so nothing cancels.</li>
            <li>Large deviations count much more than small ones: a deviation of 4 becomes 16, while a deviation of 2 becomes 4.</li>
          </ul>
          <p>
            <RichText text="The average of these squared deviations is the **variance**. Its units are squared units (for example, °C²), which are hard to interpret. Taking the **square root** brings the measure back to the original units: the **standard deviation**." />
          </p>
        </div>
        <div className="sd-formula-pair">
          <FormulaBlock label="Variance · squared units">{String.raw`\text{variance} = \frac{\text{sum of squared deviations}}{\text{number of observations (or } n-1\text{)}}`}</FormulaBlock>
          <FormulaBlock label="Standard deviation · original units">{String.raw`\text{standard deviation} = \sqrt{\text{variance}}`}</FormulaBlock>
        </div>
        <div className="callout callout-accent sd-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">What standard deviation tells you</p>
            <p className="callout-text">
              <RichText text="A **larger standard deviation** means the observations are typically farther from the mean, so the data are more spread out. A **smaller standard deviation** means the observations cluster closer to the mean. For example, two classes can both average 75 on an exam while one has a standard deviation of 4 (consistent scores) and the other a standard deviation of 15 (very uneven scores)." />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Population versus sample formulas</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The calculation differs in one important place: the divisor. Use the **population** formulas when the data are the entire group you are describing. Use the **sample** formulas when the data are a sample used to estimate the wider population." />
          </p>
        </div>
        <div className="sd-formula-pair">
          <div className="info-card sd-formula-card">
            <p className="sd-variance-card-label">Population variance and standard deviation</p>
            <FormulaBlock label="Population variance">{String.raw`\sigma^2 = \frac{\sum (x_i - \mu)^2}{N}`}</FormulaBlock>
            <FormulaBlock label="Population standard deviation">{String.raw`\sigma = \sqrt{\sigma^2}`}</FormulaBlock>
            <ul className="sd-symbol-list sd-symbol-list-tight">
              <li><Tex>{"\\sigma^2"}</Tex> (sigma squared) is the population variance; <Tex>{"\\sigma"}</Tex> is the population standard deviation.</li>
              <li><Tex>{"\\mu"}</Tex> (mu) is the population mean; <Tex>{"N"}</Tex> is the number of members in the population.</li>
              <li><Tex>{"x_i"}</Tex> is each observation, and <Tex>{"\\sum"}</Tex> means add over all <Tex>{"N"}</Tex> observations.</li>
            </ul>
          </div>
          <div className="info-card sd-formula-card">
            <p className="sd-variance-card-label">Sample variance and standard deviation</p>
            <FormulaBlock label="Sample variance">{String.raw`s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1}`}</FormulaBlock>
            <FormulaBlock label="Sample standard deviation">{String.raw`s = \sqrt{s^2}`}</FormulaBlock>
            <ul className="sd-symbol-list sd-symbol-list-tight">
              <li><Tex>{"s^2"}</Tex> is the sample variance; <Tex>{"s"}</Tex> is the sample standard deviation.</li>
              <li><Tex>{"\\bar{x}"}</Tex> is the sample mean; <Tex>{"n"}</Tex> is the number of observations in the sample.</li>
              <li><Tex>{"n - 1"}</Tex> is the divisor. The sample must have at least two observations (<Tex>{"n \\ge 2"}</Tex>).</li>
            </ul>
          </div>
        </div>

        <div className="prose">
          <p>
            <RichText text="**Why divide by n − 1?** A sample's values tend to sit closer to their own sample mean than to the true population mean, so dividing by $n$ would usually give a value that is a little too small. Dividing by $n - 1$ instead of $n$ makes the result slightly larger and removes that systematic underestimation. There is also a degrees-of-freedom view: once the sample mean is fixed, only $n - 1$ deviations are free to vary, because the deviations must add to zero." />
          </p>
          <p>
            <RichText text="You do not need to prove this correction here. The practical rule is simple: **population data → divide by $N$; sample data → divide by $n - 1$**. When $n$ is large, the two results are close; when $n$ is small, the difference matters." />
          </p>
        </div>

        <div className="callout callout-warn sd-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Sample spread needs at least two observations</p>
            <p className="callout-text">
              <RichText text="For a single observation ($n = 1$), the deviation from the mean is 0, so the population variance and standard deviation are both 0: one value has no spread. But $n - 1 = 0$, and division by zero is undefined. Therefore **sample variance and sample standard deviation require at least two observations**. When $n < 2$, we report them as undefined rather than inventing a number." />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Worked examples and live table</h2>
        </div>
        <div className="sd-two-col">
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">Population example: 2, 4, 6, 8</h3>
            <p className="prose">
              <RichText text="Mean: $\mu = \dfrac{2+4+6+8}{4} = 5$. Squared deviations: $9, 1, 1, 9$, with sum $20$." />
            </p>
            <p className="prose">
              <RichText text="Population variance: $\sigma^2 = \dfrac{20}{4} = 5$. Population standard deviation: $\sigma = \sqrt{5} \approx 2.24$." />
            </p>
          </div>
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">Sample example: 3, 4, 5, 8</h3>
            <p className="prose">
              <RichText text="Mean: $\bar{x} = \dfrac{3+4+5+8}{4} = 5$. Squared deviations: $4, 1, 0, 9$, with sum $14$." />
            </p>
            <p className="prose">
              <RichText text="Sample variance: $s^2 = \dfrac{14}{4 - 1} = \dfrac{14}{3} \approx 4.67$. Sample standard deviation: $s = \sqrt{4.67} \approx 2.16$." />
            </p>
          </div>
        </div>
        <VarianceWorkbench />
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">E</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>
        <QuickCheck
          label="Check 1 · Why n − 1?"
          prompt="Why does the sample variance formula divide by $n - 1$ instead of $n$?"
          options={[
            { text: "Because a sample always has one fewer observation than a population", feedback: "The sample size is n. Dividing by n − 1 is about correcting an estimation bias, not about dropping an observation." },
            { text: "Because deviations measured from the sample mean tend to be a little too small, so n − 1 corrects for that underestimation", correct: true, feedback: "Correct. Values sit closer to their own sample mean than to the population mean, and dividing by the slightly smaller n − 1 compensates." },
            { text: "Because squaring deviations makes the total negative", feedback: "Squared deviations are never negative. Squaring is what prevents positive and negative deviations from cancelling." },
            { text: "Because the sample mean is always zero", feedback: "The sample mean is not generally zero; for 3, 4, 5, 8 it is 5. The sum of the deviations from the mean is zero, not the mean itself." },
          ]}
          explanation="The sample mean is calculated from the same data, which pulls observations slightly closer to it than they would be to the true population mean. Dividing by n − 1 instead of n makes the estimate a little larger and corrects that bias. Equivalently, the n deviations have one constraint (they sum to zero), leaving n − 1 degrees of freedom."
        />
        <QuickCheck
          label="Check 2 · Interpreting standard deviation"
          prompt="Two delivery services have the same mean delivery time. Service A has a standard deviation of 1.2 minutes; Service B has a standard deviation of 4.8 minutes. What can you conclude?"
          options={[
            { text: "Service B has a larger mean delivery time", feedback: "Both services have the same mean. Standard deviation describes spread around the mean, not the center." },
            { text: "Service B's delivery times are typically farther from its mean, so its times are more spread out", correct: true, feedback: "Correct. A larger standard deviation means greater typical distance from the mean." },
            { text: "Service B's deliveries are always faster", feedback: "Standard deviation does not tell you which service is faster; the means are equal." },
            { text: "Service A's delivery times are more variable because its standard deviation is smaller", feedback: "A smaller standard deviation means less spread, not more." },
          ]}
          explanation="Standard deviation is measured in the same units as the data. With equal means, Service B's larger standard deviation (4.8 minutes versus 1.2 minutes) means its delivery times vary more around that common mean."
        />
        <ShortAnswerCheck
          label="Sample variance check"
          prompt="Find the **sample variance** of $2,\\; 4,\\; 6$."
          answer={4}
          placeholder="Enter the sample variance"
          explanation="The mean is $\dfrac{2+4+6}{3} = 4$. The deviations are $-2, 0, 2$, so the squared deviations are $4, 0, 4$ and their sum is $8$. For a sample, divide by $n - 1 = 2$: $s^2 = \dfrac{8}{2} = 4$."
        />
      </div>
    </section>
  );
}
