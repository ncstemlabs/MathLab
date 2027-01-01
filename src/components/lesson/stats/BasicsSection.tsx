"use client";

import { RichText } from "@/components/ui/Math";
import { DataTable, QuickCheck, SectionHeader } from "./ui";

function PopulationSampleDiagram() {
  const positions = [
    [28, 30], [52, 24], [76, 34], [100, 24], [124, 36], [148, 27],
    [34, 58], [58, 52], [82, 62], [106, 52], [130, 62], [154, 55],
    [26, 86], [50, 82], [76, 90], [100, 82], [124, 90], [148, 84],
    [36, 114], [60, 108], [84, 116], [108, 108], [132, 114], [156, 108],
  ];
  const sampleSet = new Set([10, 15, 16, 17, 21, 22, 23]);

  return (
    <figure className="sd-diagram">
      <svg
        className="sd-chart-svg"
        viewBox="0 0 480 180"
        role="img"
        aria-label="Diagram of a population as 24 dots. A smaller shaded region selects 7 of those dots as a sample. Every sampled dot is also a member of the population."
      >
        <title>Population and sample</title>
        <rect x="10" y="12" width="460" height="132" rx="18" fill="rgba(126,166,255,0.07)" stroke="rgba(126,166,255,0.35)" />
        <text x="22" y="32" fontSize="12" fontWeight="700" fill="#eef3ff">POPULATION · every member</text>
        <rect x="88" y="52" width="104" height="72" rx="16" fill="rgba(79,214,164,0.1)" stroke="#4fd6a4" strokeDasharray="5 4" />
        <text x="92" y="48" fontSize="11" fontWeight="700" fill="#4fd6a4">SAMPLE · 7 selected dots</text>
        {positions.map(([cx, cy], index) => {
          const inSample = sampleSet.has(index);
          return (
            <circle
              key={index}
              cx={cx}
              cy={cy}
              r={inSample ? 5.6 : 4.2}
              fill={inSample ? "#4fd6a4" : "#7ea6ff"}
              opacity={inSample ? 1 : 0.62}
            />
          );
        })}
        <text x="240" y="166" textAnchor="middle" fontSize="12" fill="#a7b6d4">
          The sample is chosen from the population. The population is the whole group.
        </text>
      </svg>
      <figcaption className="sd-diagram-caption">
        A sample is a subset of the population. Here 7 of the 24 population members are selected.
      </figcaption>
    </figure>
  );
}

export function BasicsSection() {
  return (
    <section className="lesson-section sd-section" aria-labelledby="sd-basics-title">
      <SectionHeader
        id="sd-basics-title"
        eyebrow="01 — Understand"
        title="What Is Statistics?"
        lead="Statistics is the practice of collecting, organizing, summarizing, and interpreting data to answer questions about the world. It turns a list of numbers into evidence you can reason with."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Why do we collect and analyze data?</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A single observation often tells you very little. One exam score does not tell a teacher how a class performed. One day's temperature does not tell a forecaster about the season. By collecting many observations, we can see **patterns, typical values, and variation** that a single measurement would hide." />
          </p>
          <p>
            <RichText text="We collect and analyze data to describe what is happening, compare groups, identify unusual cases, and make decisions under uncertainty. For example, a coach records 100 m sprint times to see whether training lowered the team's typical time and whether the athletes became more consistent." />
          </p>
        </div>

        <DataTable
          caption="Examples of datasets, observations, and variables in different contexts"
          headers={["Context", "One observation", "The variable", "Example value"]}
          rows={[
            ["Exam results", "One student's result", "Exam score out of 100", "85"],
            ["Daily temperatures", "One day's weather record", "Daily high temperature (°C)", "21"],
            ["Sports performance", "One athlete's race", "100 m sprint time (seconds)", "12.4"],
            ["Survey responses", "One person's answer", "Rating from 1 (poor) to 5 (excellent)", "4"],
          ]}
        />
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Dataset, observation, and variable</h2>
        </div>
        <div className="sd-vocab-grid">
          <article className="info-card sd-vocab-card">
            <h3 className="panel-title">Dataset</h3>
            <p className="prose">
              <RichText text="The complete collection of observations you have gathered. A dataset is usually laid out as a table: each row is one observation, and each column is one variable." />
            </p>
            <p className="sd-example-line">Example: the exam scores of 5 students: $72, 85, 68, 79, 91$.</p>
          </article>
          <article className="info-card sd-vocab-card">
            <h3 className="panel-title">Observation</h3>
            <p className="prose">
              <RichText text="One individual recorded item in a dataset. It is one row of the table: one student, one day, one athlete, or one survey response." />
            </p>
            <p className="sd-example-line">Example: one student's score, 85, is one observation.</p>
          </article>
          <article className="info-card sd-vocab-card">
            <h3 className="panel-title">Variable</h3>
            <p className="prose">
              <RichText text="The characteristic that is measured or recorded for every observation. Different observations can have different values of the same variable." />
            </p>
            <p className="sd-example-line">Example: exam score is the variable. It takes values such as 72 and 91.</p>
          </article>
        </div>

        <div className="sd-mini-example">
          <p className="sd-mini-example-title">One dataset, read three ways</p>
          <p className="prose">
            <RichText text="Five students take the same exam. The **dataset** is the whole set of scores. Each student's score is one **observation**. **Exam score** is the **variable** being recorded." />
          </p>
          <DataTable
            caption="Mini dataset with two variables"
            headers={["Student", "Exam score", "Hours studied"]}
            rows={[
              ["Ava", "72", "3"],
              ["Ben", "85", "5"],
              ["Chloe", "68", "2"],
              ["Diego", "79", "4"],
              ["Emma", "91", "6"],
            ]}
          />
          <p className="sd-small-note">
            This table has 5 observations and 2 variables: exam score and hours studied. A dataset can
            track many variables at once.
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Population versus sample</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The **population** is the entire group you want to learn about. The **sample** is the smaller group you actually collect data from. A study that measures every member of the population is called a **census**." />
          </p>
        </div>

        <div className="sd-two-col">
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">Population</h3>
            <p className="prose">
              <RichText text="Every individual or item in the group being studied. The population is defined by the question, not only by its size." />
            </p>
            <ul className="sd-bullet-list">
              <li>All 1,200 students at a school.</li>
              <li>Every light bulb produced in a factory on one day.</li>
              <li>All registered voters in a city.</li>
              <li>Every daily high temperature in a city during July.</li>
            </ul>
          </div>
          <div className="info-card sd-concept-card">
            <h3 className="panel-title">Sample</h3>
            <p className="prose">
              <RichText text="A subset of the population that is actually measured or surveyed. The sample is used to estimate facts about the whole population." />
            </p>
            <ul className="sd-bullet-list">
              <li>100 students chosen at random from the 1,200.</li>
              <li>50 bulbs taken off the production line for testing.</li>
              <li>1,000 voters surveyed by telephone.</li>
              <li>The 31 daily high temperatures recorded in July.</li>
            </ul>
          </div>
        </div>

        <PopulationSampleDiagram />

        <div className="prose">
          <p>
            <RichText text="Why use a sample instead of a census? Measuring everyone can be too **expensive** or **time-consuming**, and sometimes it is **impossible**. Testing every bulb until it burns out would destroy the entire production. For a large or continuously changing population, there is no practical way to measure every member." />
          </p>
          <p>
            <RichText text="A sample is only useful if it is **representative** of the population. A sample of students who all play basketball will not fairly represent the whole school's fitness levels. Random selection helps every member have a fair chance of being included, which reduces bias." />
          </p>
        </div>

        <div className="callout callout-accent sd-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">The key distinction</p>
            <p className="callout-text">
              <RichText text="The **population** is the group you want to describe. The **sample** is the group you actually measured. We use what we learn from the sample to make a careful statement about the population." />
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
          label="Check 1 · Vocabulary"
          prompt="A researcher measures the resting heart rate of 40 volunteers. Which term describes **resting heart rate**?"
          options={[
            { text: "The dataset", feedback: "The dataset is the complete collection of all 40 measurements, not the characteristic being measured." },
            { text: "One observation", feedback: "One observation is one volunteer's measurement, such as 68 beats per minute." },
            { text: "The variable", correct: true, feedback: "Correct. A variable is the characteristic recorded for every observation." },
            { text: "The population", feedback: "The population is the whole group being studied, such as all adults in the town, not the characteristic measured." },
          ]}
          explanation="The variable is the characteristic being measured: resting heart rate. Each volunteer's measurement is one observation, and the collection of all 40 measurements is the dataset."
        />
        <QuickCheck
          label="Check 2 · Population and sample"
          prompt="A factory tests 50 light bulbs from one day's production to estimate the average lifetime of all bulbs made that day. What is the **sample**?"
          options={[
            { text: "All bulbs made that day", feedback: "This is the population, the entire group the factory wants to learn about." },
            { text: "The 50 bulbs tested", correct: true, feedback: "Correct. The sample is the subset that is actually tested." },
            { text: "The average lifetime of the 50 bulbs", feedback: "That is a statistic calculated from the sample, not the sample itself." },
            { text: "The factory", feedback: "The factory is the setting of the study, not the group of bulbs being measured." },
          ]}
          explanation="The sample is the 50 bulbs tested. They form a subset of the population: all bulbs produced that day."
        />
      </div>
    </section>
  );
}
