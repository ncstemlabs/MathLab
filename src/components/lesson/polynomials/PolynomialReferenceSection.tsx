"use client";

import Link from "next/link";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { getLesson, type LessonPart } from "@/lib/lessons";
import type { LessonProgress, SectionId } from "@/lib/progress";

interface PolynomialReferenceSectionProps {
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
    title: "Polynomial structure and degree",
    rows: [
      {
        name: "General polynomial form",
        tex: String.raw`P(x) = a_n x^n + a_{n-1}x^{n-1} + \cdots + a_1 x + a_0, \qquad a_n \ne 0`,
        aria: "P of x equals a sub n times x to the n, plus a sub n minus 1 times x to the n minus 1, plus and so on, plus a sub 1 times x, plus a sub 0, where a sub n is not zero",
        note: "x is the variable; each a_k is a real coefficient; each exponent is a non-negative whole number; a_0 is the constant term. The degree is n, the greatest exponent with a nonzero coefficient, and a_n is the leading coefficient. Missing powers have coefficient 0. Negative and decimal coefficients are allowed. For the zero polynomial every coefficient is 0, so its degree is undefined. A nonzero constant has degree 0.",
      },
      {
        name: "Degree of a product",
        tex: String.raw`\deg(A \cdot B) = \deg(A) + \deg(B) \qquad (A \ne 0,\; B \ne 0)`,
        aria: "The degree of the product of two nonzero polynomials equals the sum of their degrees",
        note: "Multiply the leading terms to see why: (a_m x^m)(b_n x^n) = a_m b_n x^{m+n}, and a_m b_n is nonzero because both factors are nonzero. Example: (2x³ + 1)(x⁴ − 3x + 5) has degree 3 + 4 = 7. If either factor is the zero polynomial, the product is 0 and its degree is undefined, so the rule does not apply.",
      },
    ],
  },
  {
    title: "Special products",
    rows: [
      {
        name: "Square of a sum",
        tex: String.raw`(a + b)^2 = a^2 + 2ab + b^2`,
        aria: "a plus b squared equals a squared plus 2 a b plus b squared",
        note: "Expand (a + b)(a + b) to get a² + ab + ab + b². Use it to expand binomials quickly, such as (x + 4)² = x² + 8x + 16, or to recognise a perfect-square trinomial when factoring. It is not equal to a² + b²: the two middle products 2ab must be included.",
      },
      {
        name: "Square of a difference",
        tex: String.raw`(a - b)^2 = a^2 - 2ab + b^2`,
        aria: "a minus b squared equals a squared minus 2 a b plus b squared",
        note: "Expand (a − b)(a − b) to get a² − ab − ab + b². Example: (3x − 2)² = 9x² − 12x + 4. The last term is still positive because (−b)² = b². The middle term has a minus sign.",
      },
      {
        name: "Difference of squares",
        tex: String.raw`a^2 - b^2 = (a - b)(a + b)`,
        aria: "a squared minus b squared equals a minus b times a plus b",
        note: "Expand the right side: a² + ab − ab − b²; the middle terms cancel. Use it to factor expressions such as 4x² − 25 = (2x − 5)(2x + 5) and x⁴ − 16 = (x² − 4)(x² + 4) = (x − 2)(x + 2)(x² + 4). Check that no factor can be factored further over the stated number system.",
      },
    ],
  },
  {
    title: "Division, zeros, and factors",
    rows: [
      {
        name: "Polynomial division identity",
        tex: String.raw`\text{Dividend} = \text{Divisor} \times \text{Quotient} + \text{Remainder}`,
        aria: "Dividend equals divisor times quotient plus remainder",
        note: "Written with polynomials: P(x) = D(x)Q(x) + R(x), where D(x) is not the zero polynomial. The division process stops when R = 0 or deg R < deg D. If deg P < deg D then Q = 0 and R = P. The identity is the check for every division: multiply divisor by quotient and add the remainder. Example: 2x³ − 3x² + 4x − 1 = (x − 2)(2x² + x + 6) + 11.",
      },
      {
        name: "Remainder Theorem",
        tex: String.raw`\text{The remainder when } P(x) \text{ is divided by } (x - c) \text{ is } P(c).`,
        aria: "The remainder when P of x is divided by x minus c is P of c",
        note: "Divide by the monic linear divisor x − c: P(x) = (x − c)Q(x) + R with R constant. Substituting x = c gives P(c) = R. Example: dividing x³ + 2x² − 5x + 1 by x + 2 means c = −2, so the remainder is P(−2) = −8 + 8 + 10 + 1 = 11. For a general linear divisor a x − b, the remainder is P(b/a); synthetic division as taught in this lesson applies only to x − c.",
      },
      {
        name: "Factor Theorem",
        tex: String.raw`P(c) = 0 \iff (x - c) \text{ is a factor of } P(x)`,
        aria: "P of c equals zero if and only if x minus c is a factor of P of x",
        note: "The Remainder Theorem gives P(c) = R, so P(c) = 0 exactly when the remainder is 0, which happens exactly when x − c divides P(x) evenly. Example: for P(x) = x³ − 3x² + 4x − 12, P(3) = 27 − 27 + 12 − 12 = 0, so x − 3 is a factor and P(x) = (x − 3)(x² + 4). If P(c) is nonzero, x − c is not a factor. This theorem applies to x − c (monic linear divisors).",
      },
    ],
  },
];

const EXTRA_FACTS: { title: string; tex: string; note: string }[] = [
  {
    title: "End behavior",
    tex: String.raw`\text{even degree: same direction at both ends} \qquad \text{odd degree: opposite directions at both ends}`,
    note: "For nonzero polynomials with positive leading coefficient: even degree gives both ends rising; odd degree gives left end falling and right end rising. A negative leading coefficient reverses both directions. Lower-degree terms do not change end behavior.",
  },
  {
    title: "Zeros and turning-point bounds",
    tex: String.raw`\text{at most } n \text{ real zeros (with multiplicity)} \qquad \text{at most } n - 1 \text{ turning points}`,
    note: "For a nonzero polynomial of degree n. These are upper bounds, not exact counts: a degree-n polynomial can have fewer real zeros, or none, and fewer turning points. An odd-multiplicity zero crosses the x-axis; an even-multiplicity zero touches and turns. The y-intercept is (0, a_0).",
  },
  {
    title: "Synthetic division conditions",
    tex: String.raw`\text{synthetic division applies only to divisors of the form } x - c`,
    note: "The divisor must be linear with leading coefficient 1. Write x + 3 as x − (−3), so c = −3; x = x − 0, so c = 0. Use long division for non-monic divisors such as 2x − 1 and for divisors of degree 2 or higher. The zero polynomial is never a valid divisor. Insert 0 for missing powers when listing coefficients.",
  },
];

const SYMBOLS: { tex: string; meaning: string }[] = [
  { tex: "P(x)", meaning: "Polynomial function in the variable x; P(c) is its value at x = c" },
  { tex: "a_n", meaning: "Leading coefficient: coefficient of the highest nonzero power of x" },
  { tex: "n", meaning: "Degree of a nonzero polynomial: the greatest exponent with a nonzero coefficient" },
  { tex: "a_0", meaning: "Constant term; the y-intercept of the graph is (0, a₀)" },
  { tex: "(x - c)", meaning: "Monic linear factor or divisor; its zero is x = c" },
  { tex: "Q(x),\\; R(x)", meaning: "Quotient and remainder in polynomial division; deg R < deg D or R = 0" },
  { tex: "\\deg", meaning: "Degree of a nonzero polynomial; the degree of the zero polynomial is undefined" },
  { tex: "\\iff", meaning: "“If and only if”: both directions are true" },
];

const WORKED_ROWS: (string | number)[][] = [
  ["General polynomial form", "P(x) = −2x⁴ + 3x² − 8", "Standard form already; leading term −2x⁴", "Degree 4, leading coefficient −2, constant −8"],
  ["Degree of a product", "(2x³ + 1)(x⁴ − 3x + 5)", "Leading terms: 2x³ · x⁴ = 2x⁷", "Degree 3 + 4 = 7; leading coefficient 2"],
  ["Square of a sum", "(x + 4)²", "x² + 2(x)(4) + 4²", "x² + 8x + 16"],
  ["Square of a difference", "(3x − 2)²", "(3x)² − 2(3x)(2) + 2²", "9x² − 12x + 4"],
  ["Difference of squares", "(2x − 5)(2x + 5)", "(2x)² − 5²", "4x² − 25"],
  ["Polynomial division identity", "(2x³ − 3x² + 4x − 1) ÷ (x − 2)", "Q = 2x² + x + 6, R = 11", "(x − 2)(2x² + x + 6) + 11"],
  ["Remainder Theorem", "P(x) = x³ + 2x² − 5x + 1 by x + 2", "c = −2; P(−2) = −8 + 8 + 10 + 1", "Remainder = 11"],
  ["Factor Theorem", "P(x) = x³ − 3x² + 4x − 12; test x − 3", "P(3) = 27 − 27 + 12 − 12 = 0", "x − 3 is a factor; P(x) = (x − 3)(x² + 4)"],
  ["Synthetic division", "(x³ − 3x² + 4x − 12) ÷ (x − 3)", "Coefficients 1, −3, 4, −12; c = 3", "Quotient x² + 4; remainder 0"],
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
          <li key={row.name} className="sd-ref-row">
            <p className="sd-ref-name">{row.name}</p>
            <div className="sd-ref-formula" role="img" aria-label={row.aria}>
              <Tex display>{row.tex}</Tex>
            </div>
            <p className="sd-ref-note">{row.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PolynomialReferenceSection({
  parts,
  progress,
  onGoToPart,
  onComplete,
}: PolynomialReferenceSectionProps) {
  const total = parts.length;
  const completedCount = parts.filter((part) => progress.sections[part.id] === true).length;
  const pendingParts = parts.filter(
    (part) => part.id !== "reference" && progress.sections[part.id] !== true,
  );
  const completed = progress.completed;
  const bestScore = progress.quiz
    ? ` Your best quiz score is ${progress.quiz.best} out of ${progress.quiz.total}.`
    : "";
  const nextLesson = getLesson("functions-transformations");

  return (
    <section className="lesson-section sd-section pl-section sd-reference-section" aria-labelledby="pl-reference-title">
      <header className="part-header">
        <p className="eyebrow">13 — Formula Reference</p>
        <h1 id="pl-reference-title" className="part-title">Formula Reference</h1>
        <p className="part-lead">
          You have reached the end of Polynomials. Use this page to review the structure of a polynomial, every
          required formula in one place, the conditions that make each rule valid, and the edge cases worth
          remembering. Mark the lesson complete when you are ready.
        </p>
      </header>

      <div className="sd-recap-grid">
        <article className="info-card sd-recap-card">
          <h2 className="sd-recap-title">A reliable polynomial workflow</h2>
          <ol className="sd-recap-steps">
            <li><strong>Write in standard form.</strong> Combine like terms, order powers from highest to lowest, and identify the degree and leading coefficient. Remember that the zero polynomial has undefined degree.</li>
            <li><strong>Choose the operation or tool.</strong> Add and subtract like terms; multiply by distributing every term; divide with long division, or with synthetic division only for x − c with leading coefficient 1.</li>
            <li><strong>Factor in a sensible order.</strong> GCF first, then count terms: difference of squares for two terms, trinomial patterns or AC method for three, grouping for four. Keep factoring until each factor is irreducible over the stated number system.</li>
            <li><strong>Check every result.</strong> Multiply factors back, use Dividend = Divisor × Quotient + Remainder, or substitute c to check P(c) = 0 and P(c) = remainder.</li>
            <li><strong>Connect algebra to the graph.</strong> Degree and leading coefficient give end behavior; real zeros give x-intercepts; multiplicity decides cross or touch; the constant term gives the y-intercept; use at most n real zeros and at most n − 1 turning points as bounds.</li>
          </ol>
        </article>

        <article className="info-card sd-recap-card">
          <h2 className="sd-recap-title">Choose the right tool</h2>
          <div className="table-scroll">
            <table className="sd-table sd-recap-table">
              <caption className="sr-only">Guide for choosing a polynomial method</caption>
              <thead>
                <tr>
                  <th scope="col">Question to ask</th>
                  <th scope="col">Tool to use</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sd-table-key">Is the divisor x − c with leading coefficient 1?</td>
                  <td>Synthetic division</td>
                  <td>Writes only coefficients; the last entry is remainder P(c).</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Is the divisor non-monic or degree 2 or higher?</td>
                  <td>Polynomial long division</td>
                  <td>Works for every nonzero polynomial divisor; stop when deg R &lt; deg D.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Does the expression have a common factor in every term?</td>
                  <td>Greatest common factor first</td>
                  <td>Removes the largest common coefficient and lowest common power of x before other methods.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Is the polynomial a difference of two squares?</td>
                  <td>a² − b² = (a − b)(a + b)</td>
                  <td>Two terms with a minus sign; check whether either factor factors again.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Do you need only the remainder of division by x − c?</td>
                  <td>Remainder Theorem: P(c)</td>
                  <td>Substitution gives the remainder without full division.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            “Fully factored” depends on the number system: x² − 2 is irreducible over the integers but factors over the
            reals as (x − √2)(x + √2); x² + 1 has no real linear factors.
          </p>
        </article>
      </div>

      <div className="sd-formula-sheet">
        <div className="sd-formula-sheet-head">
          <span className="pill pill-accent">Reference sheet</span>
          <h2 className="sd-ref-sheet-title">Polynomials formula sheet</h2>
          <p className="sd-small-note">
            Every required formula in one place, with each variable, notation, and application explained. Spoken
            descriptions are included for screen readers.
          </p>
        </div>
        <div className="sd-ref-groups">
          {FORMULA_GROUPS.map((group) => (
            <ReferenceFormulaGroup key={group.title} group={group} />
          ))}
        </div>
      </div>

      <div className="sd-ref-symbols" aria-label="Symbols at a glance">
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

      <div className="info-card pl-ref-extra">
        <h3 className="sd-ref-block-title">Three facts worth keeping nearby</h3>
        <ul className="pl-ref-extra-list">
          {EXTRA_FACTS.map((fact) => (
            <li key={fact.title}>
              <h4 className="panel-title">{fact.title}</h4>
              <div className="pl-ref-extra-math"><Tex display>{fact.tex}</Tex></div>
              <p className="sd-small-note">{fact.note}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="info-card pl-recap-table-card">
        <h3 className="panel-title">Worked example for every rule</h3>
        <p className="sd-small-note">Use these quick checks to verify that you can apply each formula correctly.</p>
        <div className="table-scroll">
          <table className="sd-table">
            <caption className="sr-only">Worked example for each polynomial formula</caption>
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

      <div className="callout callout-warn sd-callout pl-callout">
        <span className="callout-mark" aria-hidden="true">!</span>
        <div>
          <p className="callout-title">Conditions and edge cases to remember</p>
          <p className="callout-text">
            <RichText text={String.raw`**Zero polynomial:** all coefficients are 0 and the degree is undefined; it has no nonzero leading coefficient and no unique factorization. **Constant polynomial:** a nonzero constant has degree 0 and no variable factors. **Polynomial test:** exponents must be non-negative whole numbers; negative and decimal coefficients are fine, but negative or fractional exponents and division by a variable are not. **Missing powers:** insert 0 coefficients for long and synthetic division. **Division:** the divisor can never be the zero polynomial; the remainder is 0 or has lower degree than the divisor. **Synthetic division:** only for divisors of the form x − c with leading coefficient 1, never for 2x − 1 or x² + 1. **Factor and Remainder Theorems:** stated for x − c; P(c) = 0 if and only if x − c is a factor, and P(c) is the remainder. **Graphs:** a nonzero degree-n polynomial has at most n real zeros counted with multiplicity and at most n − 1 turning points — not exactly n real zeros. Odd multiplicity crosses; even multiplicity touches and turns. **Exact vs approximate:** exact zeros are integers, fractions, or simplified radicals; values marked approximate are numerical estimates. **Factoring scope:** never call a factorization complete unless every factor is irreducible over the stated number system.`} />
          </p>
        </div>
      </div>

      <aside className="sd-next-card" aria-labelledby="pl-next-title">
        <div className="sd-next-copy">
          <span className="pill pill-accent">Next in Algebra</span>
          <h2 id="pl-next-title" className="sd-next-title">Functions &amp; Transformations</h2>
          <blockquote className="sd-next-quote">
            Polynomials are one family of functions with reliable structure. The next step is to see how whole
            functions can be shifted, stretched, reflected, and combined.
          </blockquote>
          <p className="rule-text">
            <RichText text="**Polynomials** gave you the algebra of sums of powers: classifying, adding, multiplying, factoring, dividing, and connecting zeros and factors to graphs. **Functions & Transformations** will build on these function ideas to describe how graphs change when the input or output is transformed." />
          </p>
          <div className="sd-next-formulas" aria-label="Polynomial formula preview">
            <span className="geo-formula-chip"><Tex>{"(a + b)^2 = a^2 + 2ab + b^2"}</Tex></span>
            <span className="geo-formula-chip"><Tex>{"P(x) = (x - c)Q(x) + P(c)"}</Tex></span>
          </div>

          <nav className="sd-ref-nav" aria-label="Lesson navigation">
            <Link href="/lessons/exponents-logarithms" className="button button-ghost">
              ← Previous lesson: Exponents &amp; Logarithms
            </Link>
            {nextLesson ? (
              <Link href={`/lessons/${nextLesson.slug}`} className="button button-ghost">
                Next lesson: {nextLesson.title}
                <ArrowRight />
              </Link>
            ) : (
              <button type="button" className="button button-ghost" disabled aria-disabled="true">
                Next lesson: Functions &amp; Transformations · Coming soon
              </button>
            )}
          </nav>
        </div>
        <div className="sd-next-action">
          <Link href="/subjects" className="button button-soft">
            Browse Algebra
          </Link>
          <p className="sd-next-note">
            {nextLesson
              ? "Continue to the next Algebra lesson."
              : "Functions & Transformations is planned next in the Algebra sequence. This button will link to it as soon as the lesson is published."}
          </p>
          <p className="sd-next-note">
            You have reached the end of Polynomials and its twenty-five-question knowledge check.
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
                You finished all {total} parts of Polynomials.{bestScore}
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("experiment")}>
                  Revisit the Polynomial Explorer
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
