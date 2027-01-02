"use client";

import Link from "next/link";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { getLesson, type LessonPart } from "@/lib/lessons";
import type { LessonProgress, SectionId } from "@/lib/progress";
import { MODE_CONVENTION, QUARTILE_CONVENTION } from "@/lib/stats";

interface DescribingDataReferenceSectionProps {
  parts: LessonPart[];
  progress: LessonProgress;
  onGoToPart: (part: SectionId) => void;
  onComplete: () => void;
}

interface FormulaRow {
  name: string;
  tex: string;
  aria: string;
  note: string;
}

const CENTER_FORMULAS: FormulaRow[] = [
  {
    name: "Mean",
    tex: String.raw`\bar{x} = \dfrac{\sum_{i=1}^{n} x_i}{n}`,
    aria: "x bar equals the sum of x sub i divided by n",
    note: "x̄ (x-bar) is the sample mean; xᵢ is each observation; n is the number of observations; Σ means add all values. For a whole population, the mean is μ = Σxᵢ / N, where N is the population size.",
  },
  {
    name: "Median position",
    tex: String.raw`\text{median position} = \dfrac{n+1}{2}`,
    aria: "median position equals n plus 1 divided by 2",
    note: "Order the data from smallest to largest first. When n is odd, the median is the single value at position (n + 1)/2.",
  },
  {
    name: "Median with an even number of observations",
    tex: String.raw`\text{median} = \dfrac{x_{n/2} + x_{n/2+1}}{2}`,
    aria: "median equals x sub n over 2 plus x sub n over 2 plus 1, all divided by 2",
    note: "When n is even, average the two middle values in the ordered list, at positions n/2 and n/2 + 1. The median does not have to be one of the observations.",
  },
  {
    name: "Mode",
    tex: String.raw`\text{mode} = \text{value(s) with the highest frequency}`,
    aria: "the mode is the value or values with the highest frequency",
    note: "A value is a mode only when it occurs more than once. If every value occurs once, there is no mode. If several values tie for the highest frequency, all of them are modes. The mode also works for categorical data.",
  },
];

const SPREAD_FORMULAS: FormulaRow[] = [
  {
    name: "Range",
    tex: String.raw`\text{Range} = \text{maximum} - \text{minimum}`,
    aria: "range equals maximum minus minimum",
    note: "The total span of the data. It uses only the two most extreme observations, so it is very sensitive to outliers.",
  },
  {
    name: "Quartiles",
    tex: String.raw`Q_1 = \text{median of lower half} \qquad Q_2 = \text{median} \qquad Q_3 = \text{median of upper half}`,
    aria: "Q 1 is the median of the lower half, Q 2 is the median of all the data, and Q 3 is the median of the upper half",
    note: "Q1, Q2, and Q3 split the ordered data into four sections. Q2 is the median. The lesson uses the median-of-halves convention described below consistently.",
  },
  {
    name: "Interquartile range",
    tex: String.raw`\text{IQR} = Q_3 - Q_1`,
    aria: "IQR equals Q 3 minus Q 1",
    note: "The spread of the middle 50% of the ordered data. It ignores the outer quarters and is resistant to extreme values.",
  },
];

const VARIANCE_FORMULAS: FormulaRow[] = [
  {
    name: "Population variance",
    tex: String.raw`\sigma^2 = \dfrac{\sum (x_i - \mu)^2}{N}`,
    aria: "sigma squared equals the sum of x sub i minus mu squared, divided by N",
    note: "Use when the data are the entire population. σ² (sigma squared) is the population variance; μ (mu) is the population mean; N is the number of population members; xᵢ is each observation. Units are squared.",
  },
  {
    name: "Sample variance",
    tex: String.raw`s^2 = \dfrac{\sum (x_i - \bar{x})^2}{n - 1}`,
    aria: "s squared equals the sum of x sub i minus x bar squared, divided by n minus 1",
    note: "Use when the data are a sample. s² is the sample variance; x̄ is the sample mean; n is the number of observations. Divide by n − 1, not n. At least two observations are required (n ≥ 2).",
  },
  {
    name: "Population standard deviation",
    tex: String.raw`\sigma = \sqrt{\sigma^2}`,
    aria: "sigma equals the square root of sigma squared",
    note: "The square root of the population variance. It returns the spread to the original units of the data.",
  },
  {
    name: "Sample standard deviation",
    tex: String.raw`s = \sqrt{s^2}`,
    aria: "s equals the square root of s squared",
    note: "The square root of the sample variance, in the original units. Undefined when n = 1, because s² would require division by n − 1 = 0.",
  },
];

const OUTLIER_FORMULAS: FormulaRow[] = [
  {
    name: "Lower fence",
    tex: String.raw`\text{Lower fence} = Q_1 - 1.5 \times \text{IQR}`,
    aria: "lower fence equals Q 1 minus 1.5 times IQR",
    note: "An observation below the lower fence is a potential low outlier.",
  },
  {
    name: "Upper fence",
    tex: String.raw`\text{Upper fence} = Q_3 + 1.5 \times \text{IQR}`,
    aria: "upper fence equals Q 3 plus 1.5 times IQR",
    note: "An observation above the upper fence is a potential high outlier. A value outside either fence is flagged for investigation, not automatically treated as an error.",
  },
];

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6.3 10.2l2.5 2.5 4.9-5.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FormulaGroup({ title, rows }: { title: string; rows: FormulaRow[] }) {
  return (
    <div className="sd-ref-block">
      <h3 className="sd-ref-block-title">{title}</h3>
      <ul className="sd-ref-list">
        {rows.map((row) => (
          <li key={row.name} className="sd-ref-row">
            <p className="sd-ref-name">{row.name}</p>
            <div className="sd-ref-formula" aria-label={row.aria}>
              <Tex display>{row.tex}</Tex>
            </div>
            <p className="sd-ref-note">{row.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DescribingDataReferenceSection({
  parts,
  progress,
  onGoToPart,
  onComplete,
}: DescribingDataReferenceSectionProps) {
  const total = parts.length;
  const completedCount = parts.filter((part) => progress.sections[part.id] === true).length;
  const pendingParts = parts.filter(
    (part) => part.id !== "reference" && progress.sections[part.id] !== true,
  );
  const completed = progress.completed;
  const bestScore = progress.quiz
    ? ` Your best quiz score is ${progress.quiz.best} out of ${progress.quiz.total}.`
    : "";
  const nextLesson = getLesson("counting-probability");

  return (
    <section className="lesson-section sd-section sd-reference-section" aria-labelledby="sd-reference-title">
      <header className="part-header">
        <p className="eyebrow">11 — Formula Reference</p>
        <h1 id="sd-reference-title" className="part-title">Formula Reference</h1>
        <p className="part-lead">
          You have reached the end of Describing Data. Use this page to check the big ideas, review every
          formula and its variables in one place, revisit the conventions that keep results reproducible,
          and mark the lesson complete when you are ready.
        </p>
      </header>

      <div className="sd-recap-grid">
        <article className="info-card sd-recap-card">
          <h2 className="sd-recap-title">Describing a dataset in four steps</h2>
          <ol className="sd-recap-steps">
            <li><strong>Identify the data type.</strong> Categorical (nominal or ordinal) or numerical (discrete or continuous). This decides which summaries make sense.</li>
            <li><strong>Plot the data.</strong> Use a dot plot, histogram, box plot, or stem-and-leaf plot to see shape, clusters, gaps, and unusual values.</li>
            <li><strong>Report center and spread together.</strong> Mean and standard deviation, or median and IQR, depending on shape and outliers.</li>
            <li><strong>Interpret in context.</strong> A statistic is only useful when it answers a question about the real data. Check outliers before summarizing.</li>
          </ol>
        </article>

        <article className="info-card sd-recap-card">
          <h2 className="sd-recap-title">Choosing center and spread</h2>
          <div className="table-scroll">
            <table className="sd-table sd-recap-table">
              <caption className="sr-only">When to use mean and standard deviation or median and IQR</caption>
              <thead>
                <tr>
                  <th scope="col">Situation</th>
                  <th scope="col">Good choice</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sd-table-key">Roughly symmetric, no extreme outliers</td>
                  <td>Mean and standard deviation</td>
                  <td>They use every observation and describe the whole distribution well.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Skewed or has outliers</td>
                  <td>Median and IQR</td>
                  <td>They depend on position, so extreme values do not distort them.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Categorical data</td>
                  <td>Mode and category counts or percentages</td>
                  <td>Mean and median need numbers; the mode names the most common category.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            Always report a measure of center together with a measure of spread. The same mean can hide
            very different distributions.
          </p>
        </article>
      </div>

      {/* Formula sheet */}
      <div className="sd-formula-sheet">
        <div className="sd-formula-sheet-head">
          <span className="pill pill-accent">Reference sheet</span>
          <h2 className="sd-ref-sheet-title">Describing Data formula sheet</h2>
          <p className="sd-small-note">
            Every formula in one place, with a short explanation of each variable. Spoken descriptions are
            included for screen readers.
          </p>
        </div>

        <div className="sd-ref-groups">
          <FormulaGroup title="Center" rows={CENTER_FORMULAS} />
          <FormulaGroup title="Position and spread" rows={SPREAD_FORMULAS} />
          <FormulaGroup title="Variance and standard deviation" rows={VARIANCE_FORMULAS} />
          <FormulaGroup title="Outlier fences" rows={OUTLIER_FORMULAS} />
        </div>

        <div className="sd-ref-rules">
          <div className="sd-ref-rule">
            <h3 className="sd-ref-block-title">Potential outlier rule</h3>
            <div className="sd-ref-rule-formula">
              <Tex display>{String.raw`\begin{aligned} x &< Q_1 - 1.5 \times \text{IQR} \\ \text{or}\quad x &> Q_3 + 1.5 \times \text{IQR} \end{aligned}`}</Tex>
            </div>
            <p className="sd-ref-note">
              An observation outside either fence is a potential outlier. Investigate it in context: it may
              be a recording or measurement error, or a genuine extreme observation. Never delete it
              automatically.
            </p>
          </div>

          <div className="sd-ref-rule">
            <h3 className="sd-ref-block-title">Quartile convention used in this lesson</h3>
            <p className="sd-ref-note">{QUARTILE_CONVENTION}</p>
            <p className="sd-ref-note">
              For two observations, Q1 is the smaller value and Q3 is the larger value. Other software may
              use other quartile rules, so always state the convention.
            </p>
          </div>

          <div className="sd-ref-rule">
            <h3 className="sd-ref-block-title">Mode and outlier fences</h3>
            <p className="sd-ref-note">{MODE_CONVENTION}</p>
            <p className="sd-ref-note">
              The 1.5 × IQR rule is a standard convention for flagging potential outliers. It is a screening
              tool, not a test of whether a value is an error.
            </p>
          </div>

          <div className="sd-ref-rule">
            <h3 className="sd-ref-block-title">Chart conventions used in the Data Explorer</h3>
            <p className="sd-ref-note">
              <strong>Histogram:</strong> bin count = ⌈√n⌉, capped at 12, with equal-width bins from the
              minimum to the maximum. Each bin includes its left edge; only the last bin includes the
              maximum. When every value is equal, one bin holds all observations.
            </p>
            <p className="sd-ref-note">
              <strong>Stem-and-leaf:</strong> the leaf unit adapts to the largest number of decimal places
              so every value is written exactly. Negative values use a sign column.
            </p>
            <p className="sd-ref-note">
              <strong>Box plot:</strong> the box runs from Q1 to Q3 with the median inside; whiskers reach
              the most extreme observations inside the fences; observations beyond the fences are drawn
              individually as potential outliers.
            </p>
          </div>
        </div>

        <div className="sd-ref-symbols" aria-label="Symbols at a glance">
          <h3 className="sd-ref-block-title">Symbols at a glance</h3>
          <dl className="sd-ref-symbol-grid">
            <div><dt><Tex>{"x_i"}</Tex></dt><dd>Each individual observation</dd></div>
            <div><dt><Tex>{"\\sum"}</Tex></dt><dd>Add all the indicated terms</dd></div>
            <div><dt><Tex>{"\\bar{x}"}</Tex></dt><dd>Sample mean</dd></div>
            <div><dt><Tex>{"\\mu"}</Tex></dt><dd>Population mean</dd></div>
            <div><dt><Tex>{"n"}</Tex></dt><dd>Number of observations in a sample</dd></div>
            <div><dt><Tex>{"N"}</Tex></dt><dd>Number of members in a population</dd></div>
            <div><dt><Tex>{"Q_1, Q_2, Q_3"}</Tex></dt><dd>First, second (median), and third quartiles</dd></div>
            <div><dt><Tex>{"\\text{IQR}"}</Tex></dt><dd>Interquartile range, Q3 − Q1</dd></div>
            <div><dt><Tex>{"\\sigma^2, \\sigma"}</Tex></dt><dd>Population variance and population standard deviation</dd></div>
            <div><dt><Tex>{"s^2, s"}</Tex></dt><dd>Sample variance and sample standard deviation</dd></div>
          </dl>
        </div>
      </div>

      <div className="callout callout-warn sd-callout">
        <span className="callout-mark" aria-hidden="true">!</span>
        <div>
          <p className="callout-title">Precision, units, and conditions</p>
          <p className="callout-text">
            <RichText text="Variance is measured in **squared units**; standard deviation is measured in the **original units** of the data. Use the population formulas when the data are the whole population and the sample formulas when the data are a sample. Sample variance and sample standard deviation require at least two observations: for $n = 1$, they are undefined. Round only at the end, state your quartile convention, and remember that mean > median is only a typical pattern for right-skewed data, not an absolute rule." />
          </p>
        </div>
      </div>

      {/* Lesson navigation and next preview */}
      <aside className="sd-next-card" aria-labelledby="sd-next-title">
        <div className="sd-next-copy">
          <span className="pill pill-accent">Next in Probability &amp; Statistics</span>
          <h2 id="sd-next-title" className="sd-next-title">Counting &amp; Probability</h2>
          <blockquote className="sd-next-quote">
            Once you can describe a dataset, the next question is where the data came from: how many
            outcomes are possible, and how likely is each one?
          </blockquote>
          <p className="rule-text">
            <RichText text="Describing Data gives you the tools to summarize and visualize observations. **Counting & Probability** builds the language of uncertainty: counting outcomes systematically, computing probabilities, and using those probabilities to reason about random events. Together, descriptive statistics and probability form the foundation for inference and distributions later in the subject." />
          </p>
          <div className="sd-next-formulas" aria-label="Probability preview notation">
            <span className="geo-formula-chip"><Tex>{"P(A) = \\dfrac{\\text{favourable outcomes}}{\\text{total outcomes}}"}</Tex></span>
            <span className="geo-formula-chip"><Tex>{"0 \\le P(A) \\le 1"}</Tex></span>
          </div>

          <nav className="sd-ref-nav" aria-label="Lesson navigation">
            <Link href="/lessons/unit-circle" className="button button-ghost">
              ← Previous lesson: The Unit Circle
            </Link>
            {nextLesson ? (
              <Link href={`/lessons/${nextLesson.slug}`} className="button button-ghost">
                Next lesson: {nextLesson.title}
                <ArrowRight />
              </Link>
            ) : (
              <button type="button" className="button button-ghost" disabled aria-disabled="true">
                Next lesson: Counting &amp; Probability · Coming soon
              </button>
            )}
          </nav>
        </div>
        <div className="sd-next-action">
          <Link href="/subjects" className="button button-soft">
            Browse Probability &amp; Statistics
          </Link>
          <p className="sd-next-note">
            {nextLesson
              ? "Continue to the next Probability & Statistics lesson."
              : "Counting & Probability is planned next in the Probability & Statistics sequence. This button will link to it as soon as the lesson is published."}
          </p>
          <p className="sd-next-note">
            You have reached the end of Describing Data and its sixteen-question knowledge check.
          </p>
        </div>
      </aside>

      <div className={`completion-card${completed ? " is-complete" : ""}`} aria-live="polite">
        {completed ? (
          <div className="completion-main">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">Lesson complete</h2>
              <p className="completion-text">
                You finished all {total} parts of Describing Data.{bestScore}
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("experiment")}>
                  Revisit the Data Explorer
                </button>
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("test")}>
                  Review the Knowledge Check
                </button>
              </div>
            </div>
          </div>
        ) : pendingParts.length === 0 ? (
          <div className="completion-main">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">One last step</h2>
              <p className="completion-text">
                You have completed {completedCount} of {total} parts. Mark the lesson complete to save
                your finished status in this browser.
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-primary button-lg" onClick={onComplete}>
                  Mark lesson complete
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="completion-main is-pending">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">Finish the remaining parts to complete the lesson</h2>
              <p className="completion-text">
                You have completed {completedCount} of {total} parts. The completion button unlocks
                when every section is finished. Remaining:
              </p>
              <div className="completion-pending-list">
                {pendingParts.map((part) => (
                  <button
                    key={part.id}
                    type="button"
                    className="completion-pending-link"
                    onClick={() => onGoToPart(part.id)}
                  >
                    <span className="completion-pending-num">{part.number}</span>
                    <span>{part.title}</span>
                    <ArrowRight />
                  </button>
                ))}
              </div>
              <div className="completion-actions">
                <button type="button" className="button button-primary button-lg" disabled>
                  Mark lesson complete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
