"use client";

import Link from "next/link";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { getLesson, type LessonPart } from "@/lib/lessons";
import type { LessonProgress, SectionId } from "@/lib/progress";

interface ProbabilityReferenceSectionProps {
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

interface FormulaGroupData {
  title: string;
  rows: FormulaRow[];
}

const FORMULA_GROUPS: FormulaGroupData[] = [
  {
    title: "Foundations",
    rows: [
      {
        name: "Basic probability",
        tex: String.raw`P(A) = \dfrac{\text{number of favorable outcomes}}{\text{total number of equally likely outcomes}}`,
        aria: "P of A equals the number of favorable outcomes divided by the total number of equally likely outcomes",
        note: "P(A) is the probability of event A. The numerator counts outcomes in A; the denominator counts every outcome in the sample space. All outcomes must be equally likely, and the result always lies from 0 to 1 inclusive. 0 means impossible; 1 means certain.",
      },
      {
        name: "Complement",
        tex: String.raw`P(A^{\complement}) = 1 - P(A)`,
        aria: "P of A complement equals 1 minus P of A",
        note: "Aᶜ (also written A′ or A-bar) is the event that A does not occur. A and Aᶜ cover the whole sample space with no overlap, so P(A) + P(Aᶜ) = 1. The rule works for every probability model, not only equally likely outcomes. Useful for “at least one” events.",
      },
    ],
  },
  {
    title: "Counting outcomes",
    rows: [
      {
        name: "Fundamental Counting Principle",
        tex: String.raw`\text{Total combined outcomes} = m \times n \times p \times \cdots`,
        aria: "Total combined outcomes equals m times n times p, and so on for every independent stage",
        note: "m, n, p, … are the numbers of options at each stage. Multiply when choices are independent: one choice does not change the number of options for the next. With dependent choices, still multiply, but use the actual number of options remaining at each later stage (for example, 6 × 5 for two different officers from 6 people).",
      },
      {
        name: "Factorial",
        tex: String.raw`n! = n(n-1)(n-2)\cdots(2)(1), \qquad 0! = 1`,
        aria: "n factorial equals n times n minus 1 times n minus 2, continuing down to 2 times 1; and 0 factorial equals 1",
        note: "n! counts the arrangements of n distinct objects in order. n must be a non-negative whole number; factorials are undefined for negative numbers and fractions. By convention 0! = 1 because there is one empty arrangement, and this makes n! = n × (n − 1)! consistent.",
      },
      {
        name: "Permutation",
        tex: String.raw`P(n,r) = \dfrac{n!}{(n-r)!} = n(n-1)\cdots(n-r+1)`,
        aria: "P of n comma r equals n factorial divided by the factorial of n minus r, which equals a product of r factors from n down to n minus r plus 1",
        note: "Order matters. n is the total number of available objects; r is the number arranged (0 ≤ r ≤ n, both whole numbers). The product has r factors. Edge cases: P(n,0) = 1 (one empty arrangement); P(n,n) = n!. If r > n, the permutation is undefined. Other notation: nPr or n P r.",
      },
      {
        name: "Combination",
        tex: String.raw`C(n,r) = \dfrac{n!}{r!\,(n-r)!} = \dfrac{P(n,r)}{r!}`,
        aria: "C of n comma r equals n factorial divided by r factorial times n minus r factorial, which equals P of n comma r divided by r factorial",
        note: "Order does not matter. n is the total number of objects; r is the number selected (0 ≤ r ≤ n, whole numbers). Dividing by r! removes the r! orderings of each selected group. Edge cases: C(n,0) = C(n,n) = 1; if r > n, the combination is undefined. Symmetry: C(n,r) = C(n,n−r). Other notation: nCr or binomial coefficient (n choose r).",
      },
    ],
  },
  {
    title: "Combining events",
    rows: [
      {
        name: "Addition rule",
        tex: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
        aria: "P of A union B equals P of A plus P of B minus P of A intersection B",
        note: "A ∩ B (A intersection B) is the event that both A and B occur. A ∪ B (A union B) is the event that at least one of A or B occurs, including both. Subtract P(A ∩ B) because the overlap was counted in both P(A) and P(B). If A and B are mutually exclusive, they cannot occur together, so P(A ∩ B) = 0 and P(A ∪ B) = P(A) + P(B).",
      },
      {
        name: "Conditional probability",
        tex: String.raw`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}, \qquad P(B) > 0`,
        aria: "P of A given B equals P of A intersection B divided by P of B, where P of B is greater than 0",
        note: "P(A | B) is the probability of A given that B has occurred (read the bar as “given”; B goes on the right). Knowing B restricts the sample space, so the denominator is P(B), the known event, not 1 or the original total. Both probabilities come from the same original sample space. If P(B) = 0, the expression divides by zero and P(A | B) is undefined.",
      },
      {
        name: "Independent events",
        tex: String.raw`P(A \cap B) = P(A) \times P(B)`,
        aria: "For independent events, P of A intersection B equals P of A times P of B",
        note: "A and B are independent when one event does not change the other's probability: P(A | B) = P(A) and P(B | A) = P(B) when those conditional probabilities are defined. The product rule applies to both events occurring together. Independence must be justified or stated; it is not automatic. Mutually exclusive events with nonzero probability are not independent.",
      },
      {
        name: "Dependent events · general multiplication rule",
        tex: String.raw`P(A \cap B) = P(A) \times P(B \mid A), \qquad P(A) > 0`,
        aria: "P of A intersection B equals P of A times P of B given A, where P of A is greater than 0",
        note: "Events are dependent when the first event changes the probability of the second. A is the first event, B the second, and P(B | A) is the second event's probability after A has occurred. This rule is always valid when P(A) > 0, whether or not the events are independent. Without replacement, use the reduced counts: for example, 5/8 × 4/7. When independent, P(B | A) = P(B), giving P(A) × P(B).",
      },
    ],
  },
];

const SYMBOLS: { tex: string; meaning: string }[] = [
  { tex: "P(A)", meaning: "Probability that event A occurs" },
  { tex: "A^{\\complement}", meaning: "Complement of A: the event that A does not occur" },
  { tex: "A \\cap B", meaning: "Intersection: both A and B occur" },
  { tex: "A \\cup B", meaning: "Union: at least one of A or B occurs (inclusive)" },
  { tex: "\\varnothing", meaning: "Empty set: the event with no outcomes (impossible)" },
  { tex: "m \\times n", meaning: "Product of the numbers of choices at independent stages" },
  { tex: "n!", meaning: "Factorial: product of whole numbers from n down to 1" },
  { tex: "P(n,r)", meaning: "Permutation: ordered arrangements of r objects from n" },
  { tex: "C(n,r)", meaning: "Combination: unordered selections of r objects from n" },
  { tex: "A \\mid B", meaning: "The vertical bar is read “given”: condition on B having occurred" },
];

const WORKED_ROWS: (string | number)[][] = [
  ["Basic probability", "Even face on a fair die", "3 favorable ÷ 6 equally likely", "3/6 = 1/2 = 0.5"],
  ["Complement", "P(rain) = 0.3; P(no rain)", "1 − 0.3", "0.7"],
  ["Fundamental Counting Principle", "3 mains, 4 sides, 2 drinks", "3 × 4 × 2", "24 meals"],
  ["Factorial", "Arrange 5 distinct books", "5 × 4 × 3 × 2 × 1", "120 orders"],
  ["Permutation", "Gold, silver, bronze from 8 runners", "P(8,3) = 8 × 7 × 6", "336 podiums"],
  ["Combination", "3-person committee from 10 members", "C(10,3) = 720 ÷ 3!", "120 committees"],
  ["Addition rule", "P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.15", "0.5 + 0.4 − 0.15", "0.75"],
  ["Mutually exclusive", "P(A) = 0.3, P(B) = 0.5, no overlap", "0.3 + 0.5 − 0", "0.8"],
  ["Conditional probability", "60 students: 12 in both, 20 play sport", "12/20 = (12/60) ÷ (20/60)", "3/5 = 0.6"],
  ["Independent events", "P(A) = 0.3, P(B) = 0.6", "0.3 × 0.6", "0.18"],
  ["Dependent events", "Two red marbles without replacement from 5 red, 3 blue", "5/8 × 4/7", "5/14 ≈ 0.357"],
  ["Probability tree path", "P(A) = 0.6, P(B | A) = 0.5", "0.6 × 0.5", "0.3"],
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

function ReferenceFormulaGroup({ group }: { group: FormulaGroupData }) {
  return (
    <div className="sd-ref-block">
      <h3 className="sd-ref-block-title">{group.title}</h3>
      <ul className="sd-ref-list">
        {group.rows.map((row) => (
          <li key={row.name} className="sd-ref-row cp-ref-row">
            <p className="sd-ref-name">{row.name}</p>
            <div className="sd-ref-formula cp-ref-formula" role="img" aria-label={row.aria}>
              <Tex display>{row.tex}</Tex>
            </div>
            <p className="sd-ref-note">{row.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProbabilityReferenceSection({
  parts,
  progress,
  onGoToPart,
  onComplete,
}: ProbabilityReferenceSectionProps) {
  const total = parts.length;
  const completedCount = parts.filter((part) => progress.sections[part.id] === true).length;
  const pendingParts = parts.filter(
    (part) => part.id !== "reference" && progress.sections[part.id] !== true,
  );
  const completed = progress.completed;
  const bestScore = progress.quiz
    ? ` Your best quiz score is ${progress.quiz.best} out of ${progress.quiz.total}.`
    : "";
  const nextLesson = getLesson("distributions");

  return (
    <section className="lesson-section sd-section cp-section sd-reference-section" aria-labelledby="cp-reference-title">
      <header className="part-header">
        <p className="eyebrow">13 — Formula Reference</p>
        <h1 id="cp-reference-title" className="part-title">Formula Reference</h1>
        <p className="part-lead">
          You have reached the end of Counting &amp; Probability. Use this page to review the big ideas,
          check every formula and variable in one place, revisit the conditions that make each rule valid,
          and mark the lesson complete when you are ready.
        </p>
      </header>

      <div className="sd-recap-grid">
        <article className="info-card sd-recap-card">
          <h2 className="sd-recap-title">A reliable problem-solving sequence</h2>
          <ol className="sd-recap-steps">
            <li><strong>Describe the experiment.</strong> Identify outcomes, the sample space, and the event or events in the question.</li>
            <li><strong>Count correctly.</strong> Use systematic listing, a table, a tree, or the FCP. Decide whether order matters before choosing a permutation or combination.</li>
            <li><strong>Choose the right rule.</strong> Complement for “not” and “at least one”; addition rule for “or”; multiplication for “and” / stages.</li>
            <li><strong>Check conditions.</strong> Equally likely outcomes for basic probability; 0 ≤ r ≤ n for counting; P(B) &gt; 0 for conditional probability; branch sums of 1 for trees.</li>
            <li><strong>Interpret the result.</strong> Give the answer as a fraction, decimal, or percent, check it lies from 0 to 1, and state what it means in context.</li>
          </ol>
        </article>

        <article className="info-card sd-recap-card">
          <h2 className="sd-recap-title">Choose the right tool</h2>
          <div className="table-scroll">
            <table className="sd-table sd-recap-table">
              <caption className="sr-only">Guide for choosing a counting or probability rule</caption>
              <thead>
                <tr>
                  <th scope="col">Question to ask</th>
                  <th scope="col">Tool to use</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sd-table-key">Do different orders count as different results?</td>
                  <td>Permutation P(n,r)</td>
                  <td>Order matters: positions, roles, rankings, codes, or sequences.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Is the result just a group with no roles?</td>
                  <td>Combination C(n,r)</td>
                  <td>Swapping selected objects gives the same group, so divide by r!.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Does knowing B restrict the sample space?</td>
                  <td>Conditional probability P(A | B)</td>
                  <td>The denominator becomes P(B), the known event.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Does the first event change the second probability?</td>
                  <td>Dependent events: P(A) × P(B | A)</td>
                  <td>Without replacement, counts change after the first draw.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            “Or” usually means inclusive or: A ∪ B includes outcomes where both happen. “At least one” is
            the complement of “none.” “Both” is the intersection A ∩ B, not the union.
          </p>
        </article>
      </div>

      <div className="sd-formula-sheet cp-formula-sheet">
        <div className="sd-formula-sheet-head">
          <span className="pill pill-accent">Reference sheet</span>
          <h2 className="sd-ref-sheet-title">Counting &amp; Probability formula sheet</h2>
          <p className="sd-small-note">
            Every required formula in one place, with each variable and notation explained. Spoken
            descriptions are included for screen readers.
          </p>
        </div>
        <div className="sd-ref-groups cp-ref-groups">
          {FORMULA_GROUPS.map((group) => (
            <ReferenceFormulaGroup key={group.title} group={group} />
          ))}
        </div>
      </div>

      <div className="cp-ref-symbols sd-ref-symbols" aria-label="Symbols at a glance">
        <h3 className="sd-ref-block-title">Symbols at a glance</h3>
        <dl className="sd-ref-symbol-grid">
          {SYMBOLS.map((symbol) => (
            <div key={symbol.tex}>
              <dt><Tex>{symbol.tex}</Tex></dt>
              <dd>{symbol.meaning}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="info-card cp-recap-table-card">
        <h3 className="panel-title">Worked example for every rule</h3>
        <p className="sd-small-note">Use these quick checks to verify you can apply each formula correctly.</p>
        <div className="table-scroll">
          <table className="sd-table">
            <caption className="sr-only">Worked example for each counting and probability formula</caption>
            <thead>
              <tr>
                <th scope="col">Rule</th>
                <th scope="col">Example</th>
                <th scope="col">Working</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {WORKED_ROWS.map((row) => (
                <tr key={String(row[0])}>
                  {row.map((cell, index) => (
                    <td key={index} className={index === 0 ? "sd-table-key" : undefined}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="callout callout-warn sd-callout cp-callout">
        <span className="callout-mark" aria-hidden="true">!</span>
        <div>
          <p className="callout-title">Conditions and edge cases to remember</p>
          <p className="callout-text">
            <RichText text={String.raw`**Probability bounds:** $0 \le P(A) \le 1$ for every event; an impossible event has probability 0, and a certain event has probability 1. **Equally likely outcomes:** the basic counting formula requires them. **Counting:** n and r must be whole numbers with $0 \le r \le n$; $0! = 1$; selecting 0 objects gives 1 way; selecting more objects than exist is undefined. **Conditional probability:** requires $P(B) > 0$; if $P(B) = 0$, $P(A \mid B)$ is undefined, not 0. **Trees:** every branch probability lies from 0 to 1 and the branches leaving each node sum to 1; path probabilities multiply along a path, and probabilities of mutually exclusive final outcomes add. **Mutually exclusive vs independent:** mutually exclusive means $P(A \cap B) = 0$; independent means $P(A \cap B) = P(A)P(B)$. With nonzero probabilities, mutually exclusive events cannot be independent.`} />
          </p>
        </div>
      </div>

      {/* Lesson navigation and next preview */}
      <aside className="sd-next-card" aria-labelledby="cp-next-title">
        <div className="sd-next-copy">
          <span className="pill pill-accent">Next in Probability &amp; Statistics</span>
          <h2 id="cp-next-title" className="sd-next-title">Distributions</h2>
          <blockquote className="sd-next-quote">
            Counting and probability measure single events. The next step is to describe the whole pattern
            of a random variable: which values occur, how often, and with what center and spread.
          </blockquote>
          <p className="rule-text">
            <RichText text="**Counting & Probability** gives you the language of uncertainty: counting outcomes systematically, computing probabilities, and using unions, intersections, complements, and conditional probability to reason about compound events. **Distributions** will build on these ideas to describe random variables and their probability patterns as a whole." />
          </p>
          <div className="sd-next-formulas" aria-label="Probability notation preview">
            <span className="geo-formula-chip"><Tex>{"P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}"}</Tex></span>
            <span className="geo-formula-chip"><Tex>{"P(A \\cup B) = P(A) + P(B) - P(A \\cap B)"}</Tex></span>
          </div>

          <nav className="sd-ref-nav" aria-label="Lesson navigation">
            <Link href="/lessons/describing-data" className="button button-ghost">
              ← Previous lesson: Describing Data
            </Link>
            {nextLesson ? (
              <Link href={`/lessons/${nextLesson.slug}`} className="button button-ghost">
                Next lesson: {nextLesson.title}
                <ArrowRight />
              </Link>
            ) : (
              <button type="button" className="button button-ghost" disabled aria-disabled="true">
                Next lesson: Distributions · Coming soon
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
              : "Distributions is planned next in the Probability & Statistics sequence. This button will link to it as soon as the lesson is published."}
          </p>
          <p className="sd-next-note">
            You have reached the end of Counting &amp; Probability and its twenty-one-question knowledge check.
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
                You finished all {total} parts of Counting &amp; Probability.{bestScore}
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("experiment")}>
                  Revisit the Probability Lab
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
