"use client";

import { BoxPlotChart } from "@/components/graph/DataCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { computeStats, formatStat } from "@/lib/stats";
import { FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck, StepList } from "./ui";

const OUTLIER_EXAMPLE = [12, 14, 15, 16, 18, 19, 20, 22, 95];

export function OutliersSection() {
  const stats = computeStats(OUTLIER_EXAMPLE);
  if (!stats) return null;

  return (
    <section className="lesson-section sd-section" aria-labelledby="sd-outliers-title">
      <SectionHeader
        id="sd-outliers-title"
        eyebrow="06 — Understand"
        title="Outliers"
        lead="An outlier is an observation that lies unusually far from the rest of the data. Outliers deserve attention because they can change summary statistics and because they may reveal something important about how the data were collected."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">What is an outlier, and why does it matter?</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="An **outlier** is an observation that is far away from the other observations in the dataset. It can be unusually large (in the upper tail) or unusually small (in the lower tail). “Far away” is judged relative to the data themselves, which is why we need a consistent rule for flagging candidates." />
          </p>
          <p>
            <RichText text="Outliers matter for three reasons. First, they can **pull the mean and standard deviation** toward themselves, making those summaries describe typical observations poorly. They also increase the range. The median and IQR are based on position, so they are much more resistant. Second, an outlier may be a **data error**: a typo, a misplaced decimal point, or a measurement taken with the wrong units. Third, it may be a **genuine extreme value**, such as a record-breaking temperature or a very expensive house, which is real and important information." />
          </p>
          <p>
            <RichText text="For these reasons, an outlier is never deleted automatically. The right response is to **investigate** it: check the original record, consider the context, and report what you find." />
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">The IQR method and outlier fences</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The most common rule for identifying potential outliers uses the quartiles. Build a **fence** below Q1 and another above Q3, each placed $1.5 \times \text{IQR}$ away from the box. Observations outside the fences are flagged as potential outliers." />
          </p>
        </div>
        <div className="sd-formula-pair">
          <FormulaBlock label="Lower fence">{String.raw`\text{Lower fence} = Q_1 - 1.5 \times \text{IQR}`}</FormulaBlock>
          <FormulaBlock label="Upper fence">{String.raw`\text{Upper fence} = Q_3 + 1.5 \times \text{IQR}`}</FormulaBlock>
        </div>
        <div className="sd-fence-rule" role="note" aria-label="Outlier decision rule">
          <span className="sd-fence-rule-item">
            Potential low outlier: <Tex>{"x < Q_1 - 1.5 \\times \\text{IQR}"}</Tex>
          </span>
          <span className="sd-fence-rule-item">
            Potential high outlier: <Tex>{"x > Q_3 + 1.5 \\times \\text{IQR}"}</Tex>
          </span>
        </div>
        <p className="sd-small-note">
          The multiplier 1.5 is a widely used convention, not a law of nature. Other conventions exist for
          special situations. This lesson uses 1.5 × IQR consistently in the worked examples, the Data
          Explorer, and the outlier experiment.
        </p>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Worked example: checking for potential outliers</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A dataset of waiting times in minutes is $12, 14, 15, 16, 18, 19, 20, 22, 95$. The value 95 looks unusually large. Let us test it rigorously with the IQR fences, using the lesson's median-of-halves quartile convention." />
          </p>
        </div>
        <StepList
          steps={[
            {
              title: "Find the quartiles",
              body: "There are $n = 9$ ordered values, so the median is the 5th value: $Q_2 = 18$. The lower half is $12, 14, 15, 16$, so $Q_1 = \\dfrac{14+15}{2} = 14.5$. The upper half is $19, 20, 22, 95$, so $Q_3 = \\dfrac{20+22}{2} = 21$.",
            },
            {
              title: "Compute the IQR",
              body: "$\\text{IQR} = Q_3 - Q_1 = 21 - 14.5 = 6.5$.",
            },
            {
              title: "Compute both fences",
              body: "Lower fence: $Q_1 - 1.5(\\text{IQR}) = 14.5 - 1.5(6.5) = 14.5 - 9.75 = 4.75$. Upper fence: $Q_3 + 1.5(\\text{IQR}) = 21 + 1.5(6.5) = 21 + 9.75 = 30.75$.",
            },
            {
              title: "Compare each observation with the fences",
              body: "Every value except 95 lies between $4.75$ and $30.75$. The value $95 > 30.75$, so **95 is a potential high outlier**. All other values lie inside the fences.",
            },
            {
              title: "Interpret carefully",
              body: "95 is flagged for investigation. It could be a recording error (perhaps 9.5 was typed as 95), or it could be a genuine long wait. The fence rule tells us to look; it does not tell us what caused the value.",
            },
          ]}
        />

        <div className="sd-outlier-summary">
          <div className="sd-outlier-stats">
            <div className="sd-outlier-stat"><span>Q1</span><strong>{formatStat(stats.q1)}</strong></div>
            <div className="sd-outlier-stat"><span>Median</span><strong>{formatStat(stats.median)}</strong></div>
            <div className="sd-outlier-stat"><span>Q3</span><strong>{formatStat(stats.q3)}</strong></div>
            <div className="sd-outlier-stat"><span>IQR</span><strong>{formatStat(stats.iqr)}</strong></div>
            <div className="sd-outlier-stat"><span>Lower fence</span><strong>{formatStat(stats.lowerFence)}</strong></div>
            <div className="sd-outlier-stat is-warn"><span>Upper fence</span><strong>{formatStat(stats.upperFence)}</strong></div>
          </div>
          <div className="sd-demo-chart dark-canvas">
            <p className="sd-canvas-eyebrow">Box plot of the waiting times</p>
            <BoxPlotChart datasets={[{ values: OUTLIER_EXAMPLE }]} showMean={false} height={258} />
            <p className="sd-canvas-note">
              95 lies far beyond the upper whisker and is drawn as a separate point. The upper whisker stops
              at the largest observation inside the fence, 22. The pink point is a potential outlier flagged
              by the 1.5 × IQR rule.
            </p>
          </div>
        </div>

        <div className="callout callout-accent sd-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">How much does 95 affect the summaries?</p>
            <p className="callout-text">
              <RichText text={`With 95 included, the mean is ${formatStat(stats.mean, 2)} and the sample standard deviation is ${formatStat(stats.sampleSD, 2)}. Remove 95 and the remaining eight values have mean 17 and sample standard deviation about 3.34. The median moves only from ${formatStat(stats.median)} to 17, and the IQR barely changes. You will explore this effect directly in the Outlier Experiment.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>
        <QuickCheck
          label="Check 1 · What a fence means"
          prompt="An observation lies outside the 1.5 × IQR fences. What is the correct conclusion?"
          options={[
            { text: "It is definitely a data-entry error and should be deleted", feedback: "A fence flags an unusual value; it cannot tell whether the value is a mistake or a genuine extreme observation. Never delete it automatically." },
            { text: "It is a potential outlier that should be investigated in context", correct: true, feedback: "Correct. The fence is a screening rule that says “look at this value”, not “this value is wrong”." },
            { text: "It must be impossible, because all real data lie inside the fences", feedback: "Real datasets often contain genuine extreme values. Fences are conventions, not boundaries of what can happen." },
            { text: "The mean must be greater than the median", feedback: "A high outlier often pulls the mean above the median, but this is a typical pattern, not a logical consequence of one flagged value." },
          ]}
          explanation="The fences identify observations that are unusually far from the middle half of the data. That makes them candidates for review: check whether the value is a recording or measurement error, or a genuine extreme case that belongs in the dataset."
        />
        <ShortAnswerCheck
          label="Upper fence check"
          prompt="For a dataset, $Q_1 = 6.5$, $Q_3 = 11.5$, and $\text{IQR} = 5$. Find the **upper fence**."
          answer={19}
          placeholder="Enter the upper fence"
          explanation="Upper fence $= Q_3 + 1.5 \times \text{IQR} = 11.5 + 1.5(5) = 11.5 + 7.5 = 19$. A value greater than 19 would be a potential high outlier. (The lower fence is $6.5 - 7.5 = -1$.)"
        />
      </div>
    </section>
  );
}
