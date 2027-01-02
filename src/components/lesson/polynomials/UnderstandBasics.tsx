"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { DataTable, FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck } from "@/components/lesson/stats/ui";

/* --------------------------------------------------------------------------
   01 — What Are Polynomials?
   -------------------------------------------------------------------------- */

const VOCAB = [
  { term: "Variable", definition: "A letter that represents a number. In this lesson the variable is x.", example: "In 3x² − 5x + 2, the variable is x." },
  { term: "Coefficient", definition: "The number that multiplies a power of the variable.", example: "In −5x, the coefficient is −5." },
  { term: "Constant term", definition: "The term with no variable, equal to the coefficient of x⁰.", example: "In 3x² − 5x + 2, the constant is 2." },
  { term: "Term", definition: "One addend of a polynomial: a coefficient times a power of x.", example: "3x², −5x, and 2 are the three terms of 3x² − 5x + 2." },
  { term: "Exponent", definition: "The non-negative whole number that tells how many times x is used as a factor.", example: "In x⁴, the exponent is 4 and x⁴ = x · x · x · x." },
  { term: "Degree", definition: "The greatest exponent whose coefficient is nonzero. The degree of the zero polynomial is undefined.", example: "3x² − 5x + 2 has degree 2." },
  { term: "Leading coefficient", definition: "The coefficient of the term with the highest power after writing the polynomial in standard form.", example: "In −x³ + 4x, the leading coefficient is −1." },
  { term: "Standard form", definition: "Write the terms in descending order of exponent, combine like terms, and drop zero-coefficient terms.", example: "x + 3x² − 1 in standard form is 3x² + x − 1." },
];

const POLY_CLASSIFY_ITEMS: { tex: string; polynomial: boolean; reason: string }[] = [
  { tex: "4x^3 - 2x + 7", polynomial: true, reason: "Every exponent (3, 1, and 0) is a non-negative whole number. It is a cubic polynomial." },
  { tex: "x^{-2} + 5", polynomial: false, reason: "The exponent −2 is negative. x^{-2} means 1/x², which is division by a variable." },
  { tex: "\\sqrt{x} + 2", polynomial: false, reason: "√x = x^{1/2} has a fractional exponent, so this is not a polynomial." },
  { tex: "5", polynomial: true, reason: "A single number is a constant polynomial. Its degree is 0 (for any nonzero constant)." },
  { tex: "\\dfrac{2}{x} + 1", polynomial: false, reason: "The variable is in the denominator. 2/x = 2x^{-1} has a negative exponent." },
  { tex: "2^x - 3", polynomial: false, reason: "The variable is in the exponent. This is an exponential expression, not a polynomial." },
  { tex: "0", polynomial: true, reason: "Zero is the zero polynomial. It is a polynomial, but its degree is undefined because no coefficient is nonzero." },
];

function PolynomialClassificationExercise() {
  const [answers, setAnswers] = useState<Record<number, "polynomial" | "not">>({});
  const answered = Object.keys(answers).length;
  const correctCount = POLY_CLASSIFY_ITEMS.reduce((count, item, index) => {
    const answer = answers[index];
    return count + (answer === (item.polynomial ? "polynomial" : "not") ? 1 : 0);
  }, 0);

  return (
    <div className="pl-exercise-card" data-testid="classification-exercise">
      <div className="pl-exercise-head">
        <div>
          <h3 className="panel-title">Classify each expression</h3>
          <p className="sd-small-note">
            Choose <strong>Polynomial</strong> or <strong>Not a polynomial</strong>. Feedback appears immediately for each choice.
          </p>
        </div>
        <div className="pl-exercise-score" aria-live="polite">
          <strong>{correctCount}</strong> / {POLY_CLASSIFY_ITEMS.length} correct · {answered} answered
          <button
            type="button"
            className="button button-ghost pl-small-button"
            onClick={() => setAnswers({})}
            data-testid="classification-reset"
          >
            Reset
          </button>
        </div>
      </div>
      <ul className="pl-classify-list">
        {POLY_CLASSIFY_ITEMS.map((item, index) => {
          const answer = answers[index];
          const expected = item.polynomial ? "polynomial" : "not";
          const isCorrect = answer === expected;
          return (
            <li key={item.tex} className={`pl-classify-item${answer ? (isCorrect ? " is-correct" : " is-wrong") : ""}`} data-testid={`classify-item-${index}`}>
              <div className="pl-classify-row">
                <div className="pl-classify-expr">
                  <Tex>{item.tex}</Tex>
                </div>
                <div className="pl-classify-buttons" role="group" aria-label={`Classify ${item.tex}`}>
                  <button
                    type="button"
                    className={`pl-choice-button${answer === "polynomial" ? " is-selected" : ""}`}
                    aria-pressed={answer === "polynomial"}
                    onClick={() => setAnswers((current) => ({ ...current, [index]: "polynomial" }))}
                    data-testid={`classify-item-${index}-polynomial`}
                  >
                    Polynomial
                  </button>
                  <button
                    type="button"
                    className={`pl-choice-button${answer === "not" ? " is-selected" : ""}`}
                    aria-pressed={answer === "not"}
                    onClick={() => setAnswers((current) => ({ ...current, [index]: "not" }))}
                    data-testid={`classify-item-${index}-not`}
                  >
                    Not a polynomial
                  </button>
                </div>
              </div>
              {answer && (
                <p className={`pl-feedback-line${isCorrect ? " is-correct" : " is-wrong"}`} role="status" data-testid={`classify-feedback-${index}`}>
                  <strong>{isCorrect ? "Correct." : `Not quite. This is ${item.polynomial ? "a polynomial" : "not a polynomial"}.`}</strong>{" "}
                  {item.reason}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function PolynomialsBasicsSection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-basics-title">
      <SectionHeader
        id="pl-basics-title"
        eyebrow="01 — Understand"
        title="What Are Polynomials?"
        lead="A polynomial is a sum of terms built from a variable, real-number coefficients, and non-negative whole-number exponents. Once you can recognise a polynomial, you can classify it and predict how it behaves."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">The building blocks</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`A **polynomial in one variable** $x$ is an algebraic expression that is a sum of terms of the form $a_k x^k$, where each coefficient $a_k$ is a real number and each exponent $k$ is a non-negative whole number: $0, 1, 2, 3, \ldots$`} />
          </p>
          <p>
            <RichText text={String.raw`Written in **standard form**, a degree-$n$ polynomial lists its powers from largest to smallest. The number $a_n$ is nonzero, so the highest power really is $x^n$:`} />
          </p>
        </div>

        <FormulaBlock label="General form of a polynomial in x">
          {String.raw`P(x) = a_n x^n + a_{n-1}x^{n-1} + \cdots + a_2x^2 + a_1x + a_0, \qquad a_n \ne 0`}
        </FormulaBlock>
        <p className="sd-small-note">
          <RichText text={String.raw`Each $a_k$ is a real number and $n$ is a non-negative whole number. The dots mean the pattern continues through every whole-number power from $n$ down to $0$. A missing power, such as the $x^3$ term in $2x^4 - 5x + 1$, simply has coefficient $0$.`} />
        </p>

        <div className="pl-vocab-grid">
          {VOCAB.map((item) => (
            <article key={item.term} className="info-card pl-vocab-card">
              <h3 className="panel-title">{item.term}</h3>
              <p className="prose">{item.definition}</p>
              <p className="sd-example-line"><strong>Example:</strong> {item.example}</p>
            </article>
          ))}
        </div>

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Three useful edge cases</p>
            <p className="callout-text">
              <RichText text={String.raw`**Constant polynomial:** a nonzero number such as $7$ has degree 0, because $7 = 7x^0$. **Zero polynomial:** the polynomial $0$ has every coefficient equal to 0, so its degree is undefined; there is no highest power with a nonzero coefficient. **Decimals and negatives:** coefficients such as $-0.5$ or $-3$ are allowed. The exponent is what must be a non-negative whole number.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Polynomials and non-polynomials</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A single expression can look complicated and still be a polynomial. The test is always the same: rewrite it as a sum of terms, then check that every exponent of x is a non-negative whole number and that no variable appears in a denominator or inside another operation." />
          </p>
        </div>

        <DataTable
          caption="Examples of polynomial and non-polynomial expressions"
          headers={["Expression", "Polynomial in x?", "Standard form or reason"]}
          rows={[
            ["3x⁴ − 2x² + 7", "Yes", "Already in standard form. Degree 4."],
            ["−0.5x³ + 2.5x − 1", "Yes", "Decimal and negative coefficients are allowed. Degree 3."],
            ["5", "Yes", "Constant polynomial. Degree 0."],
            ["0", "Yes", "Zero polynomial. Degree undefined."],
            ["(x + 2)(x − 3)", "Yes", "A product of polynomials; expands to x² − x − 6."],
            ["x⁻² + 5", "No", "Negative exponent: x⁻² = 1/x²."],
            ["√x + 2", "No", "Fractional exponent: √x = x^(1/2)."],
            ["2/x + 1", "No", "Variable in the denominator: 2/x = 2x⁻¹."],
            ["2ˣ − 3", "No", "Variable in the exponent; this is exponential, not polynomial."],
          ]}
        />

        <p className="sd-small-note">
          Parentheses and products are fine: (x + 2)(x − 3) is a polynomial written in factored form. It is not in
          standard form until you multiply it out.
        </p>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Why exponents must be whole numbers</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`A whole-number exponent means repeated multiplication: $x^4 = x \cdot x \cdot x \cdot x$, and $x^0 = 1$ for every nonzero $x$. This makes a polynomial a sum of simple products, so its values are defined for every real number $x$.`} />
          </p>
          <p>
            <RichText text={String.raw`A negative exponent such as $x^{-2}$ means $\dfrac{1}{x^2}$, which is undefined at $x = 0$. A fractional exponent such as $x^{1/2}$ means $\sqrt{x}$, which is not a real number for negative $x$. Expressions like these do not have the structure of a polynomial, and their graphs and algebra follow different rules. That is why ordinary polynomial expressions exclude negative exponents, fractional exponents, variables in denominators, and variables in exponents.`} />
          </p>
        </div>

        <div className="pl-compare-grid">
          <article className="info-card pl-compare-card">
            <span className="pill pill-accent">Allowed in a polynomial term</span>
            <ul className="pl-list">
              <li>Any real coefficient: 3, −5, 0.25, 1/2, 0</li>
              <li>A variable raised to 0: x⁰ = 1</li>
              <li>Non-negative whole-number exponents: x, x², x³, x¹⁰</li>
              <li>A zero coefficient: 0x² contributes nothing to the standard form</li>
            </ul>
          </article>
          <article className="info-card pl-compare-card">
            <span className="pill pill-warn">Not a polynomial term</span>
            <ul className="pl-list">
              <li>Negative exponents: x⁻¹, x⁻²</li>
              <li>Fractional exponents: x^(1/2), x^(2/3)</li>
              <li>Division by a variable: 3/x, 1/(x + 1)</li>
              <li>Variable exponents: 2ˣ, xˣ</li>
            </ul>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Interactive classification exercise</h2>
        </div>
        <PolynomialClassificationExercise />
      </div>

      <div className="part-block pl-check-block">
        <div className="part-label-row">
          <span className="part-letter">E</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>

        <QuickCheck
          label="Quick check 1 · Degree and leading coefficient"
          prompt="For $P(x) = 7x^4 - 3x^2 + 8$, what are the degree and the leading coefficient?"
          options={[
            { text: "Degree 4; leading coefficient 7", correct: true, feedback: "Correct. The highest power with a nonzero coefficient is x⁴, and its coefficient is 7." },
            { text: "Degree 4; leading coefficient 8", feedback: "8 is the constant term, not the coefficient of the highest power. The leading coefficient belongs to x⁴." },
            { text: "Degree 2; leading coefficient −3", feedback: "−3 is the coefficient of x², but x⁴ is a higher power with a nonzero coefficient." },
            { text: "Degree 7; leading coefficient 4", feedback: "This confuses the coefficient 7 with the degree. The degree is the exponent, not the coefficient." },
          ]}
          explanation="In standard form the highest power is x⁴, so the degree is 4. The number multiplying x⁴ is 7, so the leading coefficient is 7."
        />

        <QuickCheck
          label="Quick check 2 · Recognising polynomials"
          prompt="Which expression is **not** a polynomial in x?"
          options={[
            { text: "$0$", feedback: "Zero is the zero polynomial. It is a polynomial, but its degree is undefined." },
            { text: "$11$", feedback: "11 is a constant polynomial of degree 0." },
            { text: "$-2.5x^3$", feedback: "The coefficient is a decimal and the exponent 3 is a non-negative whole number, so this is a polynomial term." },
            { text: "$x^{-1} + 4$", correct: true, feedback: "Correct. x⁻¹ = 1/x has a negative exponent, so the expression is not a polynomial." },
          ]}
          explanation="A polynomial exponent must be a non-negative whole number. x⁻¹ has exponent −1, so x⁻¹ + 4 is not a polynomial."
        />

        <ShortAnswerCheck
          label="Short check · Coefficient of a missing-looking term"
          prompt="Write the coefficient of $x^2$ in $4x^3 - 7x^2 + x - 9$."
          answer={-7}
          placeholder="Enter the coefficient"
          explanation="In standard form the x² term is −7x², so its coefficient is −7. The exponent 2 goes with −7, not with 4."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   02 — Types and Degrees of Polynomials
   -------------------------------------------------------------------------- */

const DEGREE_CLASSIFY_ITEMS: {
  tex: string;
  degree: string;
  terms: string;
  reason: string;
}[] = [
  { tex: "7", degree: "0", terms: "monomial", reason: "A nonzero constant has degree 0 and one nonzero term, so it is a constant monomial." },
  { tex: "-3x^2 + 7x", degree: "2", terms: "binomial", reason: "The highest power is x², and there are two nonzero terms." },
  { tex: "2x^4 - x^3 + 5x^2 - 8", degree: "4", terms: "four", reason: "The highest power is x⁴. Four nonzero terms have no special -nomial name." },
  { tex: "x^5", degree: "5", terms: "monomial", reason: "One nonzero term of degree 5: a higher-degree monomial." },
  { tex: "0", degree: "undefined", terms: "zero", reason: "Every coefficient is 0. The zero polynomial has no nonzero terms and its degree is undefined." },
  { tex: "2x^3 - 4x + 1", degree: "3", terms: "trinomial", reason: "Degree 3, three nonzero terms. The missing x² term has coefficient 0 and is not counted." },
];

const DEGREE_OPTIONS = ["0", "1", "2", "3", "4", "5", "undefined"];
const TERM_OPTIONS = [
  { value: "monomial", label: "Monomial (1)" },
  { value: "binomial", label: "Binomial (2)" },
  { value: "trinomial", label: "Trinomial (3)" },
  { value: "four", label: "Four or more terms" },
  { value: "zero", label: "No nonzero terms" },
];

function DegreeClassificationExercise() {
  const [answers, setAnswers] = useState<Record<number, { degree?: string; terms?: string }>>({});
  const completeCount = DEGREE_CLASSIFY_ITEMS.filter((item, index) => {
    const answer = answers[index];
    return answer?.degree === item.degree && answer?.terms === item.terms;
  }).length;

  const update = (index: number, key: "degree" | "terms", value: string) => {
    setAnswers((current) => ({ ...current, [index]: { ...current[index], [key]: value } }));
  };

  return (
    <div className="pl-exercise-card" data-testid="degree-exercise">
      <div className="pl-exercise-head">
        <div>
          <h3 className="panel-title">Name the degree and the term count</h3>
          <p className="sd-small-note">
            For each polynomial, choose its degree and its type by number of nonzero terms. Each row turns green when both choices are correct.
          </p>
        </div>
        <div className="pl-exercise-score" aria-live="polite">
          <strong>{completeCount}</strong> / {DEGREE_CLASSIFY_ITEMS.length} fully correct
          <button
            type="button"
            className="button button-ghost pl-small-button"
            onClick={() => setAnswers({})}
            data-testid="degree-reset"
          >
            Reset
          </button>
        </div>
      </div>
      <ul className="pl-degree-list">
        {DEGREE_CLASSIFY_ITEMS.map((item, index) => {
          const answer = answers[index] ?? {};
          const bothChosen = answer.degree !== undefined && answer.terms !== undefined;
          const correct = answer.degree === item.degree && answer.terms === item.terms;
          const degreeWrong = answer.degree !== undefined && answer.degree !== item.degree;
          const termsWrong = answer.terms !== undefined && answer.terms !== item.terms;
          return (
            <li key={item.tex} className={`pl-degree-item${bothChosen ? (correct ? " is-correct" : " is-wrong") : ""}`} data-testid={`degree-item-${index}`}>
              <div className="pl-degree-row">
                <div className="pl-classify-expr"><Tex>{item.tex}</Tex></div>
                <label className="pl-inline-field">
                  <span className="sd-field-label">Degree</span>
                  <select
                    className={`sd-input pl-select${degreeWrong ? " is-wrong" : ""}`}
                    value={answer.degree ?? ""}
                    onChange={(event) => update(index, "degree", event.target.value)}
                    aria-label={`Degree of ${item.tex}`}
                    data-testid={`degree-item-${index}-degree`}
                  >
                    <option value="">Choose…</option>
                    {DEGREE_OPTIONS.map((option) => (
                      <option key={option} value={option}>{option === "undefined" ? "Undefined" : option}</option>
                    ))}
                  </select>
                </label>
                <label className="pl-inline-field">
                  <span className="sd-field-label">Nonzero terms</span>
                  <select
                    className={`sd-input pl-select${termsWrong ? " is-wrong" : ""}`}
                    value={answer.terms ?? ""}
                    onChange={(event) => update(index, "terms", event.target.value)}
                    aria-label={`Term type of ${item.tex}`}
                    data-testid={`degree-item-${index}-terms`}
                  >
                    <option value="">Choose…</option>
                    {TERM_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </label>
              </div>
              {bothChosen && (
                <p className={`pl-feedback-line${correct ? " is-correct" : " is-wrong"}`} role="status" data-testid={`degree-feedback-${index}`}>
                  <strong>{correct ? "Correct." : "Not quite."}</strong>{" "}
                  {correct ? item.reason : `Check each choice. ${degreeWrong ? "The degree is the highest exponent with a nonzero coefficient. " : ""}${termsWrong ? "Count only terms with nonzero coefficients after combining like terms. " : ""}Adjust the choices above.`}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function TypesDegreesSection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-types-title">
      <SectionHeader
        id="pl-types-title"
        eyebrow="02 — Understand"
        title="Types and Degrees of Polynomials"
        lead="Polynomials are named in two ways: by their degree (the highest nonzero power) and by their number of nonzero terms. Both names come from standard form."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Degree and leading coefficient</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`The **degree** of a nonzero polynomial is the greatest exponent whose coefficient is not zero. In standard form, that is simply the exponent of the first term. The **leading coefficient** is the coefficient of that term.`} />
          </p>
          <p>
            <RichText text={String.raw`Look carefully at missing powers and zero coefficients. In $0x^4 + 3x^2 - 5$, the $x^4$ term is 0, so it is not a term at all: the polynomial is $3x^2 - 5$, with degree 2. The zero polynomial has no nonzero coefficient, so its degree is **undefined**.`} />
          </p>
        </div>

        <div className="pl-example-grid">
          <article className="info-card pl-example-card">
            <h3 className="panel-title">6x⁵ − 2x³ + x − 4</h3>
            <p className="sd-example-line">Highest nonzero power: x⁵</p>
            <p className="sd-example-line"><strong>Degree:</strong> 5 · <strong>Leading coefficient:</strong> 6</p>
          </article>
          <article className="info-card pl-example-card">
            <h3 className="panel-title">−x⁴ + 3x − 8</h3>
            <p className="sd-example-line">Missing x³ and x² terms have coefficient 0.</p>
            <p className="sd-example-line"><strong>Degree:</strong> 4 · <strong>Leading coefficient:</strong> −1</p>
          </article>
          <article className="info-card pl-example-card">
            <h3 className="panel-title">9 (a constant)</h3>
            <p className="sd-example-line">9 = 9x⁰. The constant is the leading term.</p>
            <p className="sd-example-line"><strong>Degree:</strong> 0 · <strong>Leading coefficient:</strong> 9</p>
          </article>
          <article className="info-card pl-example-card">
            <h3 className="panel-title">0 (the zero polynomial)</h3>
            <p className="sd-example-line">No coefficient is nonzero.</p>
            <p className="sd-example-line"><strong>Degree:</strong> undefined · <strong>Leading coefficient:</strong> none</p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Names by degree</h2>
        </div>
        <DataTable
          caption="Polynomials named by degree, with standard form and examples"
          headers={["Name", "Degree", "General form", "Example"]}
          rows={[
            ["Constant", "0", "a₀ (a₀ ≠ 0)", "7"],
            ["Linear", "1", "a₁x + a₀ (a₁ ≠ 0)", "−4x + 9"],
            ["Quadratic", "2", "a₂x² + a₁x + a₀ (a₂ ≠ 0)", "3x² − 5x + 2"],
            ["Cubic", "3", "a₃x³ + a₂x² + a₁x + a₀ (a₃ ≠ 0)", "x³ − 8"],
            ["Quartic", "4", "a₄x⁴ + … + a₀ (a₄ ≠ 0)", "−2x⁴ + x³ − 5x + 1"],
            ["Higher degree", "5 or more", "aₙxⁿ + … + a₀ (aₙ ≠ 0)", "5x⁶ − x² (degree 6)"],
          ]}
        />
        <p className="sd-small-note">
          The zero polynomial is not assigned a degree. It is a polynomial with no nonzero terms, and it gets its own
          category in this lesson.
        </p>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Names by number of terms</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="After writing a polynomial in standard form and combining like terms, count the terms whose coefficients are nonzero. One term is a **monomial**, two terms make a **binomial**, and three terms make a **trinomial**. A polynomial with four or more terms has no special -nomial name." />
          </p>
        </div>
        <DataTable
          caption="Classifying polynomials by standard form, degree, and number of terms"
          headers={["Expression", "Standard form", "Degree", "Leading coefficient", "Terms"]}
          rows={[
            ["7", "7", "0", "7", "Monomial (constant)"],
            ["−4x + 9", "−4x + 9", "1", "−4", "Binomial (linear)"],
            ["3x² − 5x + 2", "3x² − 5x + 2", "2", "3", "Trinomial (quadratic)"],
            ["x³ − 8", "x³ − 8", "3", "1", "Binomial (cubic)"],
            ["−2x⁴ + x³ − 5x + 1", "−2x⁴ + x³ − 5x + 1", "4", "−2", "Four terms (quartic)"],
            ["5x⁶ − x²", "5x⁶ − x²", "6", "5", "Binomial (higher degree)"],
            ["0", "0", "Undefined", "None", "No nonzero terms"],
          ]}
        />

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Simplify before you classify</p>
            <p className="callout-text">
              <RichText text={String.raw`$2x^2 + 3x - x^2 + 5$ looks like it has four terms, but the like terms $2x^2$ and $-x^2$ combine to $x^2$. The standard form is $x^2 + 3x + 5$: a quadratic trinomial. Always combine like terms first.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Interactive classification exercise</h2>
        </div>
        <DegreeClassificationExercise />
      </div>

      <div className="part-block pl-check-block">
        <div className="part-label-row">
          <span className="part-letter">E</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>

        <QuickCheck
          label="Quick check 1 · Reading degree and leading coefficient"
          prompt="What are the degree and leading coefficient of $4x^2 - 7x^5 + 2x$?"
          options={[
            { text: "Degree 5; leading coefficient −7", correct: true, feedback: "Correct. First write the polynomial in standard form: −7x⁵ + 4x² + 2x. The highest power is 5 and its coefficient is −7." },
            { text: "Degree 5; leading coefficient 4", feedback: "4 is the coefficient of x², not of x⁵. The leading coefficient goes with the highest power." },
            { text: "Degree 2; leading coefficient 4", feedback: "This reads only the first term as written. The polynomial is not in standard form; x⁵ is a higher power than x²." },
            { text: "Degree 3; leading coefficient 2", feedback: "There is no x³ term. Count the exponents that actually appear: 5, 2, and 1." },
          ]}
          explanation="Standard form orders powers from largest to smallest: −7x⁵ + 4x² + 2x. The degree is 5 and the leading coefficient is −7."
        />

        <QuickCheck
          label="Quick check 2 · Combine like terms first"
          prompt="Classify $9x^4 - 2x^4 + x^3$ after simplifying."
          options={[
            { text: "Quartic binomial with leading coefficient 7", correct: true, feedback: "Correct. 9x⁴ − 2x⁴ = 7x⁴, so the standard form is 7x⁴ + x³: degree 4 and two terms." },
            { text: "Quartic trinomial with leading coefficient 9", feedback: "The two x⁴ terms are like terms and must be combined first. After combining, only two terms remain." },
            { text: "Cubic binomial with leading coefficient 1", feedback: "The x⁴ terms do not disappear; they combine to 7x⁴, which is still degree 4." },
            { text: "Degree 4 with three terms and leading coefficient 7", feedback: "The coefficient 7 is right, but after combining 9x⁴ − 2x⁴ there are only two terms: 7x⁴ and x³." },
          ]}
          explanation="Combine like terms before classifying: 9x⁴ − 2x⁴ + x³ = 7x⁴ + x³. That is a quartic binomial with leading coefficient 7."
        />

        <ShortAnswerCheck
          label="Short check · Degree of a higher-degree polynomial"
          prompt="Write the degree of $3x^6 - x^4 + 2x - 9$."
          answer={6}
          placeholder="Enter the degree"
          explanation="The highest power with a nonzero coefficient is x⁶, so the degree is 6. The coefficient 3 is the leading coefficient, not the degree."
        />
      </div>
    </section>
  );
}
