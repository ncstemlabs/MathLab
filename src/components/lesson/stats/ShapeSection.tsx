"use client";

import { DotPlot } from "@/components/graph/DataCharts";
import { RichText } from "@/components/ui/Math";
import { computeStats, formatStat } from "@/lib/stats";
import { DataTable, QuickCheck, SectionHeader } from "./ui";

interface ShapeExample {
  id: string;
  title: string;
  values: number[];
  description: string;
  examples: string;
}

const SHAPE_EXAMPLES: ShapeExample[] = [
  {
    id: "symmetric",
    title: "Symmetric",
    values: [2, 3, 3, 4, 4, 4, 5, 5, 6],
    description:
      "The left and right sides roughly mirror each other around the center. Peaks balance on both sides, and the two tails are about the same length.",
    examples: "Heights of adults in a group, measurement errors, many natural biological traits.",
  },
  {
    id: "right-skewed",
    title: "Right-skewed",
    values: [1, 2, 2, 3, 3, 4, 5, 7, 12, 18],
    description:
      "Most observations cluster at the low end, and a long tail stretches to the right toward a few unusually large values. Also called positively skewed.",
    examples: "Household incomes, house prices, waiting times, city populations.",
  },
  {
    id: "left-skewed",
    title: "Left-skewed",
    values: [2, 10, 11, 12, 12, 13, 13, 14, 15, 15],
    description:
      "Most observations cluster at the high end, and a long tail stretches to the left toward a few unusually small values. Also called negatively skewed.",
    examples: "Scores on an easy exam where most students score high, ages at retirement in a profession.",
  },
  {
    id: "uniform",
    title: "Uniform",
    values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6],
    description:
      "Observations are spread fairly evenly across the range. There is no obvious peak or long tail; each value or interval occurs with roughly equal frequency.",
    examples: "Outcomes of a fair die, last digits of random numbers, values from a random number generator.",
  },
  {
    id: "clusters",
    title: "Clusters and gaps",
    values: [1, 2, 2, 3, 8, 9, 9, 10, 11],
    description:
      "A cluster is a group of observations with similar values. A gap is an empty stretch with no observations. Here the data form two clusters separated by a gap from 4 to 7.",
    examples: "Prices of small and luxury cars, heights of two different age groups, measurements from two shifts or two machines.",
  },
];

function ShapeCard({ example }: { example: ShapeExample }) {
  const stats = computeStats(example.values);
  if (!stats) return null;
  const relation =
    stats.mean > stats.median
      ? "mean > median"
      : stats.mean < stats.median
        ? "mean < median"
        : "mean = median";

  return (
    <article className={`info-card sd-shape-card sd-shape-${example.id}`}>
      <div className="sd-shape-head">
        <div>
          <h3 className="panel-title">{example.title}</h3>
          <p className="sd-shape-examples">{example.examples}</p>
        </div>
      </div>
      <div className="sd-shape-chart dark-canvas">
        <DotPlot
          values={example.values}
          height={204}
          ariaLabel={`Dot plot of a ${example.title.toLowerCase()} example: ${example.values.join(", ")}. Mean ${formatStat(stats.mean, 2)}, median ${formatStat(stats.median, 2)}.`}
        />
      </div>
      <p className="prose sd-shape-text">
        <RichText text={example.description} />
      </p>
      <div className="sd-shape-stats">
        <span>Mean <strong>{formatStat(stats.mean, 2)}</strong></span>
        <span>Median <strong>{formatStat(stats.median, 2)}</strong></span>
        <span className="sd-shape-relation">{relation}</span>
      </div>
    </article>
  );
}

export function ShapeSection() {
  return (
    <section className="lesson-section sd-section" aria-labelledby="sd-shape-title">
      <SectionHeader
        id="sd-shape-title"
        eyebrow="07 — Understand"
        title="Distribution Shape"
        lead="Center and spread summarize numbers, but a quick look at the shape of a distribution often reveals more: where values cluster, whether one side has a long tail, and whether the data contain separate groups or empty gaps."
      />

      <div className="part-block">
        <div className="prose">
          <p>
            <RichText text="The **shape** of a distribution is the overall pattern formed by its values: the peaks, the tails, and the gaps. Two datasets can have the same mean and even the same standard deviation while looking completely different on a dot plot or histogram. Shape descriptions are not strict categories; a distribution can be both symmetric and uniform, or have two clusters that are each skewed." />
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Five shapes to recognize</h2>
        </div>
        <div className="sd-shape-grid">
          {SHAPE_EXAMPLES.map((example) => (
            <ShapeCard key={example.id} example={example} />
          ))}
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Shape, mean, and median</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A long tail contains extreme values on one side. Because the mean uses the magnitude of every observation, it is pulled toward that tail. The median depends on position, so it stays near the bulk of the data. This gives a useful **typical pattern**:" />
          </p>
        </div>
        <DataTable
          caption="Typical relationship between shape, mean, and median"
          headers={["Shape", "Where is the long tail?", "Typical pattern", "What the mean is pulled toward"]}
          rows={[
            ["Right-skewed", "To the right (large values)", "Mean is typically greater than the median", "Few unusually large values"],
            ["Left-skewed", "To the left (small values)", "Mean is typically less than the median", "Few unusually small values"],
            ["Symmetric", "Neither side is longer", "Mean and median are often close or equal", "Balanced on both sides"],
            ["Uniform", "No tail", "Mean and median are often close or equal", "The middle of a flat distribution"],
            ["Clusters and gaps", "Depends on the clusters", "No general rule", "May fall in a gap or between clusters"],
          ]}
        />
        <div className="callout callout-warn sd-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">A typical pattern, not an absolute rule</p>
            <p className="callout-text">
              <RichText text="It is **not** always true that right-skewed means mean > median. The pattern commonly holds when a single long tail pulls the mean away from the bulk, but it can fail for unusual distributions, multiple clusters, or when the mean and median happen to land on the same value in an asymmetric dataset. The cluster dataset above shows why: its mean is about 6.11 and its median is 9, even though it is not a simple left-skewed distribution. The mean falls in the empty gap and describes neither cluster well." />
            </p>
            <p className="callout-text sd-callout-sub">
              Use the mean–median comparison as a clue only. Always inspect the dot plot or histogram, and
              describe the pattern you actually see.
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Why shape matters</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Shape helps us choose the right summary. With strong skew or outliers, the mean and standard deviation can be pulled away from the typical observations, so the median and IQR often describe the dataset more honestly. Shape also points to the right questions: a gap or two clusters may mean the data mix two different groups, such as two classes, two machines, or two seasons. The mean of the whole dataset might then sit in a place where no observation actually occurs. Reporting the clusters separately can be far more informative than reporting one overall average." />
          </p>
          <p>
            <RichText text="A long tail is also a signal to check for extreme observations, but do not confuse the two ideas: skew describes the overall pattern of many observations, while an outlier is an individual observation that lies far from the rest according to a rule such as the IQR fences." />
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>
        <QuickCheck
          label="Check 1 · Skewness pattern"
          prompt="A distribution has a long tail stretching to the left, toward unusually small values. Which statement is best?"
          options={[
            { text: "It is left-skewed, and the mean is typically less than the median, though this is not guaranteed.", correct: true, feedback: "Correct. Small extreme values usually pull the mean below the median, but the pattern is typical, not an absolute rule." },
            { text: "It is right-skewed, and the mean is typically greater than the median.", feedback: "A right-skewed distribution has its long tail on the right, toward large values. This distribution's tail is on the left." },
            { text: "It is uniform, so the mean must equal the median.", feedback: "A uniform distribution is flat with no tail. This distribution has a clear long left tail." },
            { text: "It is symmetric, because the median is always exactly halfway between the minimum and maximum.", feedback: "The median is the middle observation, not the midpoint of the minimum and maximum. A long left tail makes this distribution asymmetric." },
          ]}
          explanation="A long left tail typically pulls the mean toward the small values, so the mean is usually less than the median. Remember that this relationship is a common pattern, not a rule that holds for every dataset; inspect the distribution itself."
        />
        <QuickCheck
          label="Check 2 · Clusters and gaps"
          prompt="A dataset has two clusters, one from 1 to 3 and another from 8 to 11, with no observations between 4 and 7. Its mean is about 6.1 and its median is 9.0. Which statement is best?"
          options={[
            { text: "The mean lies in the gap and represents neither cluster well; the dot plot reveals the two groups.", correct: true, feedback: "Correct. The mean falls between the clusters where no data occur, so one overall average hides the two-group structure." },
            { text: "The dataset must be right-skewed because the mean is less than the median.", feedback: "Mean < median is a clue, not proof. Here the dot plot shows two clusters and a gap, not a single right-skewed tail." },
            { text: "The mean cannot be less than the median in a real dataset.", feedback: "It can. Mean < median is common in left-skewed data and can happen with clusters like this one." },
            { text: "The gap is an error and the two clusters should be merged into one average.", feedback: "A gap is a feature of the data to investigate, not automatically an error. Reporting the clusters separately may be more informative." },
          ]}
          explanation="Clusters and gaps break the simple link between skew and mean/median. Here the mean falls in an empty stretch, so it describes neither cluster. Plotting the data before choosing a summary avoids misleading conclusions."
        />
      </div>
    </section>
  );
}
