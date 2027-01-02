"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import { DataTable, FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck, StepList } from "@/components/lesson/stats/ui";

/* --------------------------------------------------------------------------
   06 — Polynomial Division
   -------------------------------------------------------------------------- */

const SYNTHETIC_ROWS = [
  { label: "Coefficients of dividend", values: ["2", "−3", "4", "−1"] },
  { label: "Multiply by c = 2", values: ["—", "4", "2", "12"] },
  { label: "Bring down and add", values: ["2", "1", "6", "11"] },
];

export function DivisionSection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-division-title">
      <SectionHeader
        id="pl-division-title"
        eyebrow="06 — Understand"
        title="Polynomial Division"
        lead="Polynomial division is the same idea as whole-number division with a remainder. You repeatedly subtract multiples of the divisor until what remains has smaller degree than the divisor."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Dividend, divisor, quotient, and remainder</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`In $17 \div 5$, we get quotient 3 and remainder 2 because $17 = 5 \cdot 3 + 2$, and the remainder 2 is smaller than the divisor 5. Polynomial division follows the same pattern. For polynomials $P(x)$, $D(x)$, $Q(x)$, and $R(x)$: $P(x)$ is the **dividend**, $D(x)$ the **divisor**, $Q(x)$ the **quotient**, and $R(x)$ the **remainder**.`} />
          </p>
          <p>
            <RichText text="The divisor must be a nonzero polynomial. Division by the zero polynomial is undefined, just as division by the number zero is undefined." />
          </p>
        </div>

        <FormulaBlock label="Polynomial division identity">
          {String.raw`\text{Dividend} = \text{Divisor} \times \text{Quotient} + \text{Remainder}`}
        </FormulaBlock>

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Two conditions on the remainder</p>
            <p className="callout-text">
              <RichText text={String.raw`The division process stops when the remainder is the zero polynomial or when $\deg R < \deg D$. The quotient is zero when $\deg P < \deg D$, and then the remainder is the whole dividend. Because the degree of the remainder is lower, it cannot be divided by the divisor again using polynomial terms.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Long division</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Long division works for any nonzero polynomial divisor. Write both polynomials in standard form, including zero coefficients for missing powers. Then repeat four moves:" />
          </p>
        </div>

        <ol className="pl-method-steps">
          <li><strong>Divide</strong> the leading term of the current polynomial by the leading term of the divisor. Write the result in the quotient.</li>
          <li><strong>Multiply</strong> that quotient term by the entire divisor.</li>
          <li><strong>Subtract</strong> the product from the current polynomial. Subtract every term, so signs inside the product change.</li>
          <li><strong>Bring down</strong> the next term. Repeat until the remainder has lower degree than the divisor or is zero.</li>
        </ol>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example · Long division with a nonzero remainder</span>
          <h3 className="panel-title">(2x³ − 3x² + 4x − 1) ÷ (x − 2)</h3>
          <StepList
            steps={[
              {
                title: "Step 1 · Divide the leading terms",
                body: String.raw`$2x^3 \div x = 2x^2$. Write $2x^2$ in the quotient. Multiply: $2x^2(x - 2) = 2x^3 - 4x^2$. Subtract: $(2x^3 - 3x^2) - (2x^3 - 4x^2) = x^2$. Bring down $+4x$ to get $x^2 + 4x$.`,
              },
              {
                title: "Step 2 · Divide again",
                body: String.raw`$x^2 \div x = x$. Multiply: $x(x - 2) = x^2 - 2x$. Subtract: $(x^2 + 4x) - (x^2 - 2x) = 6x$. Bring down $-1$ to get $6x - 1$.`,
              },
              {
                title: "Step 3 · Divide one last time",
                body: String.raw`$6x \div x = 6$. Multiply: $6(x - 2) = 6x - 12$. Subtract: $(6x - 1) - (6x - 12) = 11$.`,
              },
              {
                title: "Stop and read the answer",
                body: String.raw`The remainder 11 has degree 0, which is lower than the divisor's degree 1, so the division is finished. Quotient: $Q(x) = 2x^2 + x + 6$. Remainder: $R(x) = 11$.`,
              },
            ]}
          />

          <div className="pl-identity-preview">
            <span className="pl-eyebrow">Check with the division identity</span>
            <div className="pl-step-math">
              <Tex display>{String.raw`2x^3 - 3x^2 + 4x - 1 = (x - 2)(2x^2 + x + 6) + 11`}</Tex>
            </div>
            <p className="sd-small-note">
              Multiply the divisor by the quotient: (x − 2)(2x² + x + 6) = 2x³ − 3x² + 4x − 12. Add 11 to get the
              original dividend 2x³ − 3x² + 4x − 1.
            </p>
          </div>
        </div>

        <div className="pl-compare-grid">
          <article className="info-card pl-compare-card">
            <span className="pill pill-accent">Quotient and remainder</span>
            <div className="pl-work-math"><Tex>{String.raw`\dfrac{P(x)}{D(x)} = Q(x) + \dfrac{R(x)}{D(x)}`}</Tex></div>
            <p className="sd-small-note">
              For this example: (2x³ − 3x² + 4x − 1) ÷ (x − 2) = 2x² + x + 6 + 11/(x − 2).
            </p>
          </article>
          <article className="info-card pl-compare-card">
            <span className="pill pill-accent">Degree bookkeeping</span>
            <p className="sd-example-line">deg P = deg D + deg Q when Q ≠ 0.</p>
            <p className="sd-example-line">deg R &lt; deg D, or R = 0.</p>
            <p className="sd-small-note">
              Here deg P = 3, deg D = 1, deg Q = 2, and deg R = 0 &lt; 1.
            </p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Synthetic division</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Synthetic division is a compact shortcut for dividing by a **linear monic divisor** of the form $x - c$, where the coefficient of $x$ is 1. The number $c$ can be positive, negative, or zero. For example, $x + 3 = x - (-3)$, so $c = -3$. Synthetic division writes only the coefficients and the number $c$.`} />
          </p>
          <p>
            <RichText text={String.raw`Synthetic division is **not** appropriate for divisors such as $2x - 1$ (leading coefficient 2) or $x^2 + 1$ (degree 2). Use long division for those. It is also never used with the zero divisor.`} />
          </p>
        </div>

        <div className="pl-method-grid">
          <article className="info-card pl-compare-card">
            <span className="pill pill-accent">Synthetic division is suitable for</span>
            <ul className="pl-list">
              <li>x − 2 (c = 2)</li>
              <li>x + 5 (c = −5)</li>
              <li>x (c = 0)</li>
              <li>x − 1/2 (c = 1/2)</li>
            </ul>
          </article>
          <article className="info-card pl-compare-card">
            <span className="pill pill-warn">Use long division instead for</span>
            <ul className="pl-list">
              <li>2x − 1 (leading coefficient 2)</li>
              <li>x² − 9 (degree 2)</li>
              <li>−x + 4 (leading coefficient −1)</li>
              <li>x² + x + 1 (degree 2)</li>
            </ul>
          </article>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example · Synthetic division</span>
          <h3 className="panel-title">(2x³ − 3x² + 4x − 1) ÷ (x − 2), so c = 2</h3>
          <p className="sd-small-note">
            Write the coefficients of the dividend in descending order: 2, −3, 4, −1. There are no missing powers.
            Bring down the first coefficient, then multiply by c = 2 and add at each column.
          </p>
          <div className="table-scroll">
            <table className="sd-table pl-synth-table">
              <caption className="sr-only">Synthetic division of 2x cubed minus 3x squared plus 4x minus 1 by x minus 2</caption>
              <thead>
                <tr>
                  <th scope="col">Row</th>
                  <th scope="col"><Tex>x^3</Tex></th>
                  <th scope="col"><Tex>x^2</Tex></th>
                  <th scope="col"><Tex>x</Tex></th>
                  <th scope="col">constant</th>
                </tr>
              </thead>
              <tbody>
                {SYNTHETIC_ROWS.map((row) => (
                  <tr key={row.label} className={row.label.startsWith("Bring") ? "pl-synth-sum-row" : undefined}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((value, index) => (
                      <td key={index} className={row.label.startsWith("Bring") && index === row.values.length - 1 ? "is-remainder" : undefined}>
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pl-synth-explain">
            <p className="sd-example-line"><strong>Column 1:</strong> bring down 2.</p>
            <p className="sd-example-line"><strong>Column 2:</strong> 2 × 2 = 4; add to −3 to get 1.</p>
            <p className="sd-example-line"><strong>Column 3:</strong> 2 × 1 = 2; add to 4 to get 6.</p>
            <p className="sd-example-line"><strong>Column 4:</strong> 2 × 6 = 12; add to −1 to get 11.</p>
          </div>
          <p className="sd-small-note">
            The bottom row is 2, 1, 6, 11. The last entry, 11, is the remainder. The entries before it, 2, 1, 6, are
            the quotient coefficients from highest degree down: 2x² + 1x + 6. So the quotient is 2x² + x + 6 and the
            remainder is 11, matching long division.
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Synthetic division and polynomial roots</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Synthetic division by $x - c$ gives the remainder $P(c)$ directly. If the remainder is 0, then $P(c) = 0$: $c$ is a zero of the polynomial and $x - c$ is a factor. In the example above, $P(2) = 11 \ne 0$, so $x - 2$ is not a factor of $2x^3 - 3x^2 + 4x - 1$.`} />
          </p>
          <p>
            <RichText text={String.raw`Missing powers matter in synthetic division: write a 0 for every missing power so the columns stay aligned. For example, dividing $x^3 - 8$ by $x - 2$ uses coefficients $1, 0, 0, -8$, not just $1, -8$.`} />
          </p>
        </div>

        <DataTable
          caption="Edge cases in polynomial division"
          headers={["Situation", "What happens", "Example"]}
          rows={[
            ["Zero dividend", "Quotient 0, remainder 0 for any nonzero divisor.", "0 ÷ (x + 2) = 0 with remainder 0"],
            ["Dividend degree lower than divisor degree", "Quotient 0, remainder is the whole dividend.", "(x + 1) ÷ (x² + 3): Q = 0, R = x + 1"],
            ["Zero remainder", "The divisor divides the dividend evenly; quotient has no fraction part.", "(x² − 9) ÷ (x − 3) = x + 3, R = 0"],
            ["Zero divisor", "Not allowed; polynomial division by 0 is undefined.", "0 can never be the divisor"],
            ["Non-monic linear divisor", "Long division works; synthetic division is not offered.", "(6x² + x − 2) ÷ (2x − 1)"],
            ["Missing powers", "Insert zero coefficients as placeholders.", "x³ − 1 ÷ (x − 1) uses 1, 0, 0, −1"],
          ]}
        />
      </div>

      <div className="part-block pl-check-block">
        <div className="part-label-row">
          <span className="part-letter">E</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>

        <QuickCheck
          label="Quick check 1 · When synthetic division applies"
          prompt="For which divisor is synthetic division appropriate?"
          options={[
            { text: "$x + 6$", correct: true, feedback: "Correct. x + 6 = x − (−6) has the form x − c, with leading coefficient 1, so c = −6." },
            { text: "$2x + 6$", feedback: "The leading coefficient is 2, not 1. Synthetic division as taught here requires a monic linear divisor x − c; use long division." },
            { text: "$x^2 - 6$", feedback: "This divisor has degree 2. Synthetic division applies only to linear divisors of the form x − c." },
            { text: "$\\dfrac{1}{x - 6}$", feedback: "This is not a polynomial divisor. The divisor must be a nonzero polynomial." },
          ]}
          explanation="Synthetic division applies only to divisors of the form x − c with leading coefficient 1. x + 6 = x − (−6) fits, with c = −6."
        />

        <QuickCheck
          label="Quick check 2 · Remainder from substitution"
          prompt="What is the remainder when $P(x) = 2x^3 - 3x^2 + 4x - 1$ is divided by $x - 2$?"
          options={[
            { text: "$11$", correct: true, feedback: "Correct. P(2) = 2(8) − 3(4) + 4(2) − 1 = 16 − 12 + 8 − 1 = 11." },
            { text: "$0$", feedback: "P(2) = 11, not 0. A remainder of 0 would mean x − 2 is a factor." },
            { text: "$−1$", feedback: "−1 is the constant term of the dividend, not P(2). Substitute x = 2 into every term." },
            { text: "$2$", feedback: "2 is the value of c from the divisor x − 2, not the remainder. Evaluate P(2)." },
          ]}
          explanation="By the Remainder Theorem (developed in the next topic), the remainder is P(2). P(2) = 2(2)³ − 3(2)² + 4(2) − 1 = 16 − 12 + 8 − 1 = 11."
        />

        <ShortAnswerCheck
          label="Short check · Remainder Theorem"
          prompt="Use substitution to find the remainder when $x^3 - 2x^2 + 4x - 3$ is divided by $x - 1$."
          answer={0}
          placeholder="Enter the remainder"
          explanation="The remainder equals P(1) = 1³ − 2(1²) + 4(1) − 3 = 1 − 2 + 4 − 3 = 0. Because the remainder is 0, x − 1 is a factor."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   07 — Factoring Polynomials
   -------------------------------------------------------------------------- */

export function FactoringSection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-factoring-title">
      <SectionHeader
        id="pl-factoring-title"
        eyebrow="07 — Understand"
        title="Factoring Polynomials"
        lead="Factoring is polynomial multiplication in reverse. You start with a sum and rewrite it as a product of factors. Multiplying the factors back must always return the original polynomial."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Reversing multiplication</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Multiplying $(x + 2)(x + 3)$ gives $x^2 + 5x + 6$. Factoring runs the process backward: from $x^2 + 5x + 6$, recover $(x + 2)(x + 3)$. A **factorization** is correct exactly when multiplying its factors gives the original polynomial.`} />
          </p>
          <p>
            <RichText text={String.raw`Always ask two questions: **What kind of expression is this?** and **Can any factor be factored further?** A result such as $2x(x^2 - 9)$ is a product, but it is not fully factored over the integers because $x^2 - 9 = (x - 3)(x + 3)$. The complete factorization is $2x(x - 3)(x + 3)$.`} />
          </p>
        </div>

        <ol className="pl-method-steps">
          <li><strong>Factor out the greatest common factor (GCF) first.</strong> Include the greatest common integer factor and the lowest power of x that appears in every term.</li>
          <li><strong>Count the terms inside the remaining polynomial.</strong> Two terms may be a difference of squares; three terms may fit a trinomial pattern; four terms may factor by grouping.</li>
          <li><strong>Check every factor again.</strong> A difference of squares or a trinomial can appear as one of the factors.</li>
          <li><strong>Multiply to verify.</strong> Expand the product and confirm it matches the original polynomial.</li>
        </ol>

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">“Fully factored” always depends on the number system</p>
            <p className="callout-text">
              <RichText text={String.raw`A factorization is complete only over a stated set of numbers. Over the integers, $x^2 - 2$ cannot be factored further; over the real numbers it factors as $(x - \sqrt{2})(x + \sqrt{2})$. Over the real numbers, $x^2 + 1$ cannot be factored into linear factors with real coefficients; over the complex numbers it is $(x - i)(x + i)$. When a tool or a person says “fully factored,” the number system must be clear. The Factoring Laboratory states the scope of each result.`} />
            </p>
          </div>
        </div>

        <div className="callout sd-callout pl-callout pl-callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Zero and constant polynomials</p>
            <p className="callout-text">
              <RichText text="The zero polynomial has every coefficient equal to 0 and its degree is undefined. Every polynomial divides 0, so it has no unique factorization into nonzero polynomial factors; the laboratory reports it separately and does not pretend to factor it. A nonzero constant, such as 7, has no variable factors because its degree is 0." />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Greatest common factor</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The GCF of the terms is the largest factor that divides every term exactly. For coefficients, it is the greatest common divisor of the integer coefficients. For the variable, take the smallest exponent that appears in every term." />
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 1 · GCF first, then factor further</span>
          <h3 className="panel-title">6x³ − 9x² + 3x</h3>
          <StepList
            steps={[
              { title: "Find the GCF of the coefficients", body: String.raw`The greatest common divisor of 6, 9, and 3 is 3.` },
              { title: "Find the GCF of the variable parts", body: String.raw`The terms contain $x^3$, $x^2$, and $x^1$. The lowest power is $x$, so the GCF is $3x$.` },
              { title: "Factor out the GCF", body: String.raw`$6x^3 - 9x^2 + 3x = 3x(2x^2 - 3x + 1)$` },
              { title: "Factor the remaining quadratic", body: String.raw`$2x^2 - 3x + 1 = (2x - 1)(x - 1)$` },
              { title: "Write the complete factorization", body: String.raw`$6x^3 - 9x^2 + 3x = 3x(2x - 1)(x - 1)$` },
            ]}
          />
          <p className="sd-small-note">
            Check: 3x(2x − 1)(x − 1) = 3x(2x² − 3x + 1) = 6x³ − 9x² + 3x. If you factor out only 3x and stop at
            3x(2x² − 3x + 1), the result is not fully factored because the quadratic still factors.
          </p>
        </div>

        <div className="pl-example-grid">
          <article className="info-card pl-example-card">
            <h3 className="panel-title">8x² + 12x</h3>
            <p className="pl-work-math"><Tex>{String.raw`= 4x(2x + 3)`}</Tex></p>
            <p className="sd-small-note">GCF of 8 and 12 is 4; common x power is x.</p>
          </article>
          <article className="info-card pl-example-card">
            <h3 className="panel-title">−5x³ + 10x²</h3>
            <p className="pl-work-math"><Tex>{String.raw`= -5x^2(x - 2)`}</Tex></p>
            <p className="sd-small-note">Factoring out a negative GCF makes the inside leading term positive.</p>
          </article>
          <article className="info-card pl-example-card">
            <h3 className="panel-title">0.5x² + 1.5x</h3>
            <p className="pl-work-math"><Tex>{String.raw`= 0.5x(x + 3)`}</Tex></p>
            <p className="sd-small-note">Decimal coefficients can share a decimal factor. Extract the greatest common factor.</p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Factoring quadratic trinomials</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`For a quadratic $x^2 + bx + c$ with leading coefficient 1, look for two numbers $p$ and $q$ such that $pq = c$ and $p + q = b$. Then $x^2 + bx + c = (x + p)(x + q)$. The product $c$ controls the signs; the sum $b$ chooses the pair.`} />
          </p>
        </div>

        <div className="pl-example-grid pl-example-grid-3">
          <article className="info-card pl-example-card">
            <h3 className="panel-title">x² + 5x + 6</h3>
            <p className="sd-example-line">Product 6, sum 5 → 2 and 3</p>
            <p className="pl-work-math"><Tex>{String.raw`= (x + 2)(x + 3)`}</Tex></p>
          </article>
          <article className="info-card pl-example-card">
            <h3 className="panel-title">x² − 2x − 15</h3>
            <p className="sd-example-line">Product −15, sum −2 → −5 and 3</p>
            <p className="pl-work-math"><Tex>{String.raw`= (x - 5)(x + 3)`}</Tex></p>
          </article>
          <article className="info-card pl-example-card">
            <h3 className="panel-title">x² − 7x + 12</h3>
            <p className="sd-example-line">Product 12, sum −7 → −3 and −4</p>
            <p className="pl-work-math"><Tex>{String.raw`= (x - 3)(x - 4)`}</Tex></p>
          </article>
        </div>

        <div className="prose">
          <p>
            <RichText text={String.raw`When the leading coefficient is not 1, the product needed is $a \cdot c$, and the sum is still $b$. Split the middle term using those two numbers, then factor by grouping. This is often called the AC method.`} />
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 2 · Non-monic quadratic</span>
          <h3 className="panel-title">2x² + 7x + 6</h3>
          <StepList
            steps={[
              { title: "Multiply a and c", body: String.raw`$a \cdot c = 2 \cdot 6 = 12$. We need two numbers with product 12 and sum $b = 7$.` },
              { title: "Find the pair", body: String.raw`The numbers 3 and 4 have product 12 and sum 7.` },
              { title: "Split the middle term", body: String.raw`$2x^2 + 3x + 4x + 6$` },
              { title: "Factor by grouping", body: String.raw`$x(2x + 3) + 2(2x + 3) = (2x + 3)(x + 2)$` },
            ]}
          />
          <p className="sd-small-note">
            Check: (2x + 3)(x + 2) = 2x² + 4x + 3x + 6 = 2x² + 7x + 6.
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 3 · Challenging non-monic quadratic</span>
          <h3 className="panel-title">6x² + 11x − 35</h3>
          <StepList
            steps={[
              { title: "Compute the target product", body: String.raw`$a \cdot c = 6 \cdot (-35) = -210$. Find two numbers with product $-210$ and sum $11$.` },
              { title: "Find the pair", body: String.raw`The numbers 21 and $-10$ work: $21 \cdot (-10) = -210$ and $21 + (-10) = 11$.` },
              { title: "Split the middle term", body: String.raw`$6x^2 + 21x - 10x - 35$` },
              { title: "Group and factor", body: String.raw`$3x(2x + 7) - 5(2x + 7) = (2x + 7)(3x - 5)$` },
            ]}
          />
          <p className="sd-small-note">
            Check: (2x + 7)(3x − 5) = 6x² − 10x + 21x − 35 = 6x² + 11x − 35.
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Special products and factoring by grouping</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Recognising the special products from Topic 5 lets you factor in one step. A **difference of squares** $a^2 - b^2$ factors as $(a - b)(a + b)$. A **perfect-square trinomial** $a^2 \pm 2ab + b^2$ factors as $(a \pm b)^2$.`} />
          </p>
        </div>

        <DataTable
          caption="Factoring special products"
          headers={["Polynomial", "Pattern", "Factored form", "Check"]}
          rows={[
            ["4x² − 25", "Difference of squares: a = 2x, b = 5", "(2x − 5)(2x + 5)", "4x² − 10x + 10x − 25 = 4x² − 25"],
            ["9x² − 12x + 4", "Perfect square: a = 3x, b = 2", "(3x − 2)²", "9x² − 12x + 4"],
            ["x² + 12x + 36", "Perfect square: a = x, b = 6", "(x + 6)²", "x² + 12x + 36"],
            ["x⁴ − 16", "Difference of squares twice", "(x − 2)(x + 2)(x² + 4)", "x⁴ − 16; x² + 4 has no real zeros"],
          ]}
        />

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 4 · Factoring completely by repeated patterns</span>
          <h3 className="panel-title">x⁴ − 16</h3>
          <StepList
            steps={[
              { title: "Recognise a difference of squares", body: String.raw`$x^4 - 16 = (x^2)^2 - 4^2 = (x^2 - 4)(x^2 + 4)$` },
              { title: "Factor x² − 4 again", body: String.raw`$x^2 - 4 = (x - 2)(x + 2)$` },
              { title: "Check the remaining factor", body: String.raw`$x^2 + 4$ cannot be written as a product of polynomials with real coefficients of lower degree, so it is irreducible over the reals.` },
              { title: "Final result over the reals", body: String.raw`$x^4 - 16 = (x - 2)(x + 2)(x^2 + 4)$` },
            ]}
          />
          <p className="sd-small-note">
            Stopping at (x² − 4)(x² + 4) would not be complete over the reals, because x² − 4 factors further.
          </p>
        </div>

        <div className="prose">
          <p>
            <RichText text="Some polynomials with four terms have no common factor in all four terms, but share a common factor in pairs. Group the terms, factor each pair, and look for a common binomial factor." />
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 5 · Factoring by grouping</span>
          <h3 className="panel-title">x³ + 3x² + 2x + 6</h3>
          <StepList
            steps={[
              { title: "Group the first two terms and the last two terms", body: String.raw`$(x^3 + 3x^2) + (2x + 6)$` },
              { title: "Factor out the GCF of each group", body: String.raw`$x^2(x + 3) + 2(x + 3)$` },
              { title: "Factor out the common binomial (x + 3)", body: String.raw`$(x + 3)(x^2 + 2)$` },
              { title: "Check whether any factor factors further", body: String.raw`$x^2 + 2 > 0$ for every real x, so it has no real linear factors. The result is complete over the reals.` },
            ]}
          />
          <p className="sd-small-note">
            Check: (x + 3)(x² + 2) = x³ + 2x + 3x² + 6 = x³ + 3x² + 2x + 6.
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 6 · Grouping and continuing</span>
          <h3 className="panel-title">x³ − 2x² − 9x + 18</h3>
          <StepList
            steps={[
              { title: "Group in pairs", body: String.raw`$(x^3 - 2x^2) - (9x - 18)$` },
              { title: "Factor each group", body: String.raw`$x^2(x - 2) - 9(x - 2)$` },
              { title: "Factor out (x − 2)", body: String.raw`$(x - 2)(x^2 - 9)$` },
              { title: "Factor the difference of squares", body: String.raw`$(x - 2)(x - 3)(x + 3)$` },
            ]}
          />
          <p className="sd-small-note">
            In the second group, factoring out −9 gives −9(x − 2), which matches the first group&apos;s (x − 2) factor.
          </p>
        </div>

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Choosing a factoring path</p>
            <p className="callout-text">
              <RichText text={String.raw`First take out the GCF. Then look at the number of terms: two terms → try $a^2 - b^2$; three terms → try a trinomial pattern or the AC method; four terms → try grouping. Always check each factor for another round of factoring, and multiply back at the end. If a quadratic has negative discriminant, such as $x^2 + 1$ (discriminant $0^2 - 4(1)(1) = -4$), it has no real linear factors.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block pl-check-block">
        <div className="part-label-row">
          <span className="part-letter">E</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>

        <QuickCheck
          label="Quick check 1 · Greatest common factor"
          prompt="Factor $8x^3 + 12x^2$ completely over the integers."
          options={[
            { text: "$4x^2(2x + 3)$", correct: true, feedback: "Correct. The GCF of 8 and 12 is 4, and the lowest power of x is x². The factor 2x + 3 has no further common factor." },
            { text: "$4x(2x^2 + 3x)$", feedback: "This is equal to the original expression, but it is not fully factored: the factor 2x² + 3x still has a common factor x." },
            { text: "$2x^2(4x + 6)$", feedback: "This is equal to the original expression, but 4x + 6 still has a common factor 2. Factor out the greatest common factor 4x² instead." },
            { text: "$x^2(8x + 12)$", feedback: "Only x² was factored out. The coefficients 8 and 12 still share the factor 4." },
          ]}
          explanation="The GCF of 8x³ and 12x² is 4x². Dividing each term by 4x² gives 2x + 3, so 8x³ + 12x² = 4x²(2x + 3)."
        />

        <QuickCheck
          label="Quick check 2 · Non-monic trinomial"
          prompt="Factor $3x^2 + 10x + 8$."
          options={[
            { text: "$(3x + 4)(x + 2)$", correct: true, feedback: "Correct. (3x + 4)(x + 2) = 3x² + 6x + 4x + 8 = 3x² + 10x + 8." },
            { text: "$(3x + 2)(x + 4)$", feedback: "This expands to 3x² + 14x + 8, not 3x² + 10x + 8. Check the middle term." },
            { text: "$(3x + 8)(x + 1)$", feedback: "This expands to 3x² + 11x + 8. The middle coefficient should be 10." },
            { text: "$(3x + 4)(x - 2)$", feedback: "This expands to 3x² − 2x − 8, not 3x² + 10x + 8. Check both the middle term and the constant sign." },
          ]}
          explanation="Using the AC method: a·c = 3 · 8 = 24. The pair 4 and 6 has product 24 and sum 10. Split the middle term: 3x² + 4x + 6x + 8 = x(3x + 4) + 2(3x + 4) = (3x + 4)(x + 2)."
        />

        <QuickCheck
          label="Quick check 3 · Complete factorization"
          prompt="Which is the complete factorization of $2x^3 - 18x$ over the integers?"
          options={[
            { text: "$2x(x - 3)(x + 3)$", correct: true, feedback: "Correct. First factor out 2x to get 2x(x² − 9), then factor the difference of squares x² − 9 = (x − 3)(x + 3)." },
            { text: "$2x(x^2 - 9)$", feedback: "This is a valid step, but it is not complete: x² − 9 is a difference of squares and factors as (x − 3)(x + 3)." },
            { text: "$2(x^3 - 9x)$", feedback: "The common factor x was not removed, and the expression inside still has common factor x. Factor out 2x." },
            { text: "$2x(x - 3)^2$", feedback: "(x − 3)² = x² − 6x + 9, so 2x(x − 3)² = 2x³ − 12x² + 18x, which is not the original polynomial." },
          ]}
          explanation="2x³ − 18x = 2x(x² − 9) = 2x(x − 3)(x + 3). Multiply to check: (x − 3)(x + 3) = x² − 9, and 2x(x² − 9) = 2x³ − 18x."
        />

        <ShortAnswerCheck
          label="Short check · Factoring a simple trinomial"
          prompt="The trinomial $x^2 - 7x + 10$ factors as $(x - a)(x - b)$ with $a < b$. Enter the value of $a$."
          answer={2}
          placeholder="Enter a"
          explanation="Two numbers with product 10 and sum −7 are −2 and −5. So x² − 7x + 10 = (x − 2)(x − 5), and a = 2. Check: (x − 2)(x − 5) = x² − 7x + 10."
        />
      </div>
    </section>
  );
}
