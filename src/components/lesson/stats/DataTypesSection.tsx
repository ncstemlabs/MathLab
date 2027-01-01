"use client";

import { useState } from "react";
import { RichText } from "@/components/ui/Math";
import { DataTable, QuickCheck, SectionHeader } from "./ui";

type DataType = "nominal" | "ordinal" | "discrete" | "continuous";

const TYPE_LABELS: Record<DataType, string> = {
  nominal: "Nominal",
  ordinal: "Ordinal",
  discrete: "Discrete",
  continuous: "Continuous",
};

const CLASSIFY_ITEMS: {
  id: string;
  label: string;
  hint: string;
  answer: DataType;
  reason: string;
}[] = [
  {
    id: "colour",
    label: "Favourite colour",
    hint: "Blue, green, red, …",
    answer: "nominal",
    reason: "Colours are names of categories. There is no natural order that puts blue before green.",
  },
  {
    id: "shirt",
    label: "T-shirt size",
    hint: "Small, Medium, Large",
    answer: "ordinal",
    reason: "The sizes are categories with a clear order, but the difference between Small and Medium is not a measured quantity.",
  },
  {
    id: "pets",
    label: "Number of pets in a household",
    hint: "0, 1, 2, 3, …",
    answer: "discrete",
    reason: "You count pets in whole numbers. The possible values are separate, with gaps between them.",
  },
  {
    id: "sprint",
    label: "Time to run 100 m",
    hint: "Measured with a stopwatch",
    answer: "continuous",
    reason: "Time is measured on a continuous scale. It can take any value in an interval, such as 12.37 seconds.",
  },
  {
    id: "rating",
    label: "Service rating",
    hint: "Poor, Fair, Good, Excellent",
    answer: "ordinal",
    reason: "The ratings are ordered categories. We can rank them, but the step between Poor and Fair is not defined as an equal amount.",
  },
  {
    id: "student-id",
    label: "Student ID number",
    hint: "e.g. 20417",
    answer: "nominal",
    reason: "The digits are a label that identifies a student. Adding or averaging ID numbers has no meaning, so this is categorical, not numerical.",
  },
  {
    id: "pages",
    label: "Number of pages in a book",
    hint: "Counted in whole pages",
    answer: "discrete",
    reason: "Pages are counted in whole numbers. You cannot have 213.4 pages, so the data are discrete numerical.",
  },
  {
    id: "temperature",
    label: "Daily high temperature",
    hint: "Measured in °C",
    answer: "continuous",
    reason: "Temperature is measured and can take any value in an interval, such as 21.6 °C.",
  },
];

const ORDERED_TYPES: DataType[] = ["nominal", "ordinal", "discrete", "continuous"];

function ClassificationExercise() {
  const [answers, setAnswers] = useState<Record<string, DataType | undefined>>({});
  const correctCount = CLASSIFY_ITEMS.filter((item) => answers[item.id] === item.answer).length;
  const attempted = CLASSIFY_ITEMS.filter((item) => answers[item.id] !== undefined).length;
  const allCorrect = correctCount === CLASSIFY_ITEMS.length;

  return (
    <div className="sd-classify">
      <div className="sd-classify-head">
        <div>
          <p className="sd-qc-label">Interactive classification</p>
          <p className="sd-qc-prompt">Classify each variable. Treat a wrong answer as a hint to try again.</p>
        </div>
        <div className="sd-classify-score" role="status" aria-live="polite">
          <strong>{correctCount}</strong> of {CLASSIFY_ITEMS.length} correct
          {attempted > 0 && !allCorrect && <span className="sd-classify-attempted"> · {attempted} tried</span>}
        </div>
      </div>
      <ul className="sd-classify-list">
        {CLASSIFY_ITEMS.map((item) => {
          const chosen = answers[item.id];
          const solved = chosen === item.answer;
          const wrong = chosen !== undefined && !solved;
          return (
            <li key={item.id} className={`sd-classify-item${solved ? " is-solved" : ""}${wrong ? " is-wrong" : ""}`}>
              <div className="sd-classify-prompt">
                <span className="sd-classify-name">{item.label}</span>
                <span className="sd-classify-hint">{item.hint}</span>
              </div>
              <div className="sd-classify-options" role="group" aria-label={`Classify ${item.label}`}>
                {ORDERED_TYPES.map((type) => {
                  const selected = chosen === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      className={`sd-chip sd-classify-chip${selected && solved ? " is-correct" : ""}${selected && wrong ? " is-wrong" : ""}`}
                      aria-pressed={selected}
                      disabled={solved}
                      onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: type }))}
                    >
                      {TYPE_LABELS[type]}
                      {selected && solved && <span aria-hidden="true"> ✓</span>}
                      {selected && wrong && <span aria-hidden="true"> ✕</span>}
                    </button>
                  );
                })}
              </div>
              {solved && (
                <p className="sd-classify-reason" role="status">
                  <strong>Correct · {TYPE_LABELS[item.answer]}.</strong> {item.reason}
                </p>
              )}
              {wrong && (
                <p className="sd-classify-reason is-wrong" role="status">
                  Not quite. Look at whether the values are labels or numbers, and whether they are measured or counted.
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <div className="sd-classify-foot">
        <p className="sd-small-note">
          {allCorrect
            ? "All eight classified correctly. You can reset and try the exercise again."
            : "Each item is either a category (nominal or ordinal) or a number (discrete or continuous)."}
        </p>
        <button
          type="button"
          className="button button-ghost"
          onClick={() => setAnswers({})}
          disabled={attempted === 0}
        >
          Reset exercise
        </button>
      </div>
    </div>
  );
}

export function DataTypesSection() {
  return (
    <section className="lesson-section sd-section" aria-labelledby="sd-types-title">
      <SectionHeader
        id="sd-types-title"
        eyebrow="02 — Understand"
        title="Types of Data"
        lead="Before you calculate anything, identify what kind of data you have. The data type decides which summaries make sense: an average colour is meaningless, the mean is only for numerical data, and the median is meaningful for numerical data and for ordinal categories."
      />

      <div className="part-block">
        <div className="prose">
          <p>
            <RichText text="Every variable produces one of two broad kinds of data. **Categorical data** place observations into groups or categories. **Numerical data** record quantities as numbers that can be ordered and used in arithmetic. Each kind splits into two subtypes." />
          </p>
        </div>
        <div className="sd-type-grid">
          <article className="info-card sd-type-card">
            <span className="pill pill-soft">Categorical</span>
            <h3 className="panel-title">Nominal</h3>
            <p className="prose">
              <RichText text="Categories that **name** or label groups. There is no natural order among the categories." />
            </p>
            <p className="sd-example-line">Examples: eye colour, blood type, country of birth, favourite subject, team name.</p>
            <p className="sd-small-note">The only sensible summary is a count or percentage in each category.</p>
          </article>
          <article className="info-card sd-type-card">
            <span className="pill pill-soft">Categorical</span>
            <h3 className="panel-title">Ordinal</h3>
            <p className="prose">
              <RichText text="Categories with a **meaningful order**. One category is clearly higher or later than another, but the gaps between categories are not measured, equal amounts." />
            </p>
            <p className="sd-example-line">Examples: T-shirt sizes (S, M, L), medal places (gold, silver, bronze), satisfaction ratings (poor to excellent).</p>
            <p className="sd-small-note">You can talk about the middle category, but a mean of “fair” and “good” is not a measured amount.</p>
          </article>
          <article className="info-card sd-type-card">
            <span className="pill pill-soft">Numerical</span>
            <h3 className="panel-title">Discrete</h3>
            <p className="prose">
              <RichText text="Numerical data from **counting**. The values are separate and usually whole numbers, with gaps between possible values." />
            </p>
            <p className="sd-example-line">Examples: number of siblings, pages in a book, goals scored, students in a class.</p>
            <p className="sd-small-note">You can have 2 or 3 siblings, never 2.5 siblings.</p>
          </article>
          <article className="info-card sd-type-card">
            <span className="pill pill-soft">Numerical</span>
            <h3 className="panel-title">Continuous</h3>
            <p className="prose">
              <RichText text="Numerical data from **measuring**. The values can take any amount within an interval; the precision is limited only by the measuring instrument." />
            </p>
            <p className="sd-example-line">Examples: height, weight, time, temperature, length, mass.</p>
            <p className="sd-small-note">Between 12.4 s and 12.5 s there are infinitely many possible times, such as 12.43 s.</p>
          </article>
        </div>
        <div className="callout callout-warn sd-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Numbers are not always numerical data</p>
            <p className="callout-text">
              <RichText text="A jersey number, postal code, or student ID is written with digits, but it is a **label**. It has no meaningful order or arithmetic, so it is nominal categorical data. The question is not “does it use digits?” but “does arithmetic on the value make sense?”" />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Quick reference</h2>
        </div>
        <DataTable
          caption="Summary of the four data types"
          headers={["Type", "Key question", "Are values ordered?", "Examples"]}
          rows={[
            ["Nominal", "Is it a name or label?", "No natural order", "Blood type, city, eye colour"],
            ["Ordinal", "Is it an ordered category?", "Yes, but gaps are not equal amounts", "T-shirt size, satisfaction level"],
            ["Discrete", "Do you count it?", "Yes, separate numbers", "Goals, children, pages"],
            ["Continuous", "Do you measure it?", "Yes, any value in an interval", "Height, time, temperature"],
          ]}
        />
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Classify each variable</h2>
        </div>
        <ClassificationExercise />
        <QuickCheck
          label="Check · Numerical subtypes"
          prompt="A grocery scale records the **weight of each apple in grams**. What type of data is this?"
          options={[
            { text: "Ordinal categorical", feedback: "Ordinal data are ordered categories, such as Small, Medium, and Large. Weight is a measured number." },
            { text: "Nominal categorical", feedback: "Weight is a numerical measurement, not a label for a group." },
            { text: "Discrete numerical", feedback: "Discrete data come from counting separate items, such as the number of apples. Weight is measured on a continuous scale." },
            { text: "Continuous numerical", correct: true, feedback: "Correct. Weight is measured and can take any value in an interval, such as 182.4 grams." },
          ]}
          explanation="Weight is measured, not counted, so it is continuous numerical data. The scale can report any value in an interval, limited only by how precisely it measures."
        />
      </div>
    </section>
  );
}
