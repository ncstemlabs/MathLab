"use client";

import { PolynomialPlot } from "@/components/graph/PolynomialCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { DataTable, FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck, StepList } from "@/components/lesson/stats/ui";
import type { Poly } from "@/lib/polynomials";

/* --------------------------------------------------------------------------
   08 — Polynomial Zeros and Roots
   -------------------------------------------------------------------------- */

export function ZerosRootsSection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-zeros-title">
      <SectionHeader
        id="pl-zeros-title"
        eyebrow="08 — Understand"
        title="Polynomial Zeros and Roots"
        lead="A zero of a polynomial is an input that makes its value 0. Zeros, factors, and x-intercepts are three views of the same idea, and two theorems connect them to polynomial division."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Zeros, roots, and x-intercepts</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`A number $c$ is a **zero** of a polynomial $P(x)$ when $P(c) = 0$. The equation $P(x) = 0$ has $c$ as a **root** (or solution), and the graph of $y = P(x)$ has an **x-intercept** at the point $(c, 0)$. For real-valued polynomials, real zeros and x-intercepts are the same numbers viewed in two ways: algebraically and graphically.`} />
          </p>
          <p>
            <RichText text={String.raw`The **Zero Product Property** says that a product equals 0 only when at least one factor equals 0. So a factored polynomial such as $P(x) = (x - 2)(x - 3)$ equals 0 when $x = 2$ or $x = 3$. Those are its zeros, and its graph crosses the x-axis at $(2, 0)$ and $(3, 0)$.`} />
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 1 · Finding zeros from factors</span>
          <h3 className="panel-title">P(x) = x² − 5x + 6 = (x − 2)(x − 3)</h3>
          <StepList
            steps={[
              { title: "Set the polynomial equal to 0", body: String.raw`$x^2 - 5x + 6 = 0$` },
              { title: "Factor the quadratic", body: String.raw`$(x - 2)(x - 3) = 0$` },
              { title: "Apply the Zero Product Property", body: String.raw`$x - 2 = 0$ or $x - 3 = 0$` },
              { title: "Solve each simple equation", body: String.raw`$x = 2$ or $x = 3$. The zeros are 2 and 3; the x-intercepts are $(2, 0)$ and $(3, 0)$.` },
            ]}
          />
        </div>

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Not every polynomial has real zeros</p>
            <p className="callout-text">
              <RichText text={String.raw`$P(x) = x^2 + 1$ is never 0 for a real number $x$, because $x^2 \ge 0$ and adding 1 makes the value at least 1. It has no real zeros and no x-intercepts. Its zeros are the two complex numbers $i$ and $-i$, which are not real and do not lie on the real x-axis. A nonzero polynomial can have fewer than its degree in real zeros, or none at all.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Repeated roots and multiplicity</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`When a factor $(x - c)$ appears more than once in a factorization, the zero $c$ is **repeated**. The **multiplicity** of $c$ is the exponent of $(x - c)$ in the factorization: if $P(x) = (x - c)^m \cdot Q(x)$ with $Q(c) \ne 0$, then $c$ has multiplicity $m$.`} />
          </p>
          <p>
            <RichText text={String.raw`Multiplicity counts a repeated zero separately when we count zeros. For $P(x) = (x - 1)^2(x + 2)$, the zero 1 has multiplicity 2 and the zero $-2$ has multiplicity 1. The degree is 3, and there are 3 real zeros counted with multiplicity, but only 2 distinct real zeros.`} />
          </p>
        </div>

        <DataTable
          caption="Multiplicity of zeros in factored polynomials"
          headers={["Polynomial", "Zeros and multiplicities", "Degree", "Distinct real zeros", "Real zeros counted with multiplicity"]}
          rows={[
            ["(x − 2)(x − 3)", "2 (multiplicity 1), 3 (multiplicity 1)", "2", "2", "2"],
            ["(x − 2)²", "2 (multiplicity 2)", "2", "1", "2"],
            ["(x − 1)²(x + 2)", "1 (multiplicity 2), −2 (multiplicity 1)", "3", "2", "3"],
            ["x³ − 3x = x(x − √3)(x + √3)", "0, √3, −√3 (each multiplicity 1)", "3", "3", "3"],
            ["x² + 1", "No real zeros", "2", "0", "0"],
          ]}
        />

        <p className="sd-small-note">
          Complex zeros also count toward the total degree, but only real zeros appear as x-intercepts. A repeated zero
          with even multiplicity gives a graph that touches the x-axis; an odd multiplicity crosses it. Topic 9 explores
          this graphically.
        </p>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">The Factor Theorem</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Factoring $x^2 - 5x + 6$ gave $(x - 2)(x - 3)$. Each zero $c$ produced a factor $(x - c)$. The **Factor Theorem** states that this connection always works, in both directions:`} />
          </p>
        </div>

        <FormulaBlock label="Factor Theorem">
          {String.raw`P(c) = 0 \iff (x - c) \text{ is a factor of } P(x)`}
        </FormulaBlock>

        <p className="sd-small-note">
          The symbol ↔ means “if and only if”: either statement implies the other. The theorem applies to any nonzero
          polynomial and any number c.
        </p>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 2 · Using the Factor Theorem</span>
          <h3 className="panel-title">Is (x − 3) a factor of P(x) = x³ − 3x² + 4x − 12?</h3>
          <StepList
            steps={[
              { title: "Evaluate P(3)", body: String.raw`$P(3) = 3^3 - 3(3^2) + 4(3) - 12 = 27 - 27 + 12 - 12 = 0$` },
              { title: "Apply the Factor Theorem", body: String.raw`Because $P(3) = 0$, the binomial $x - 3$ is a factor of $P(x)$.` },
              { title: "Confirm by division", body: String.raw`Dividing $x^3 - 3x^2 + 4x - 12$ by $x - 3$ gives quotient $x^2 + 4$ and remainder 0, so $P(x) = (x - 3)(x^2 + 4)$.` },
            ]}
          />
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 3 · When the value is not zero</span>
          <h3 className="panel-title">Is (x − 4) a factor of P(x) = x² − 5x + 6?</h3>
          <p className="pl-work-math"><Tex display>{String.raw`P(4) = 4^2 - 5(4) + 6 = 16 - 20 + 6 = 2 \ne 0`}</Tex></p>
          <p className="sd-small-note">
            Because P(4) = 2, not 0, x − 4 is not a factor. Dividing by x − 4 would leave remainder 2. Remember that a
            nonzero value does not mean the polynomial has no factors at all; it only means x − 4 is not one of them.
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">The Remainder Theorem</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Dividing a polynomial by a linear divisor $x - c$ leaves a remainder that is either 0 or a constant, because the remainder must have lower degree than the degree-1 divisor. The **Remainder Theorem** says that this constant is exactly $P(c)$:`} />
          </p>
        </div>

        <FormulaBlock label="Remainder Theorem">
          {String.raw`\text{The remainder when } P(x) \text{ is divided by } (x - c) \text{ is } P(c).`}
        </FormulaBlock>

        <div className="prose">
          <p>
            <RichText text={String.raw`Why? Write the division identity $P(x) = (x - c)Q(x) + R$, where $R$ is a constant. Substitute $x = c$: the term $(c - c)Q(c)$ becomes 0, leaving $P(c) = R$. When $R = 0$, the Factor Theorem follows immediately.`} />
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 4 · Remainder without dividing</span>
          <h3 className="panel-title">Find the remainder when P(x) = 2x³ − 3x² + 4x − 1 is divided by x − 2.</h3>
          <StepList
            steps={[
              { title: "Identify c", body: String.raw`The divisor is $x - 2$, so $c = 2$.` },
              { title: "Evaluate P(c)", body: String.raw`$P(2) = 2(2^3) - 3(2^2) + 4(2) - 1 = 16 - 12 + 8 - 1 = 11$` },
              { title: "State the remainder", body: String.raw`The remainder is 11. This matches the long and synthetic division results from Topic 6.` },
            ]}
          />
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 5 · A negative c</span>
          <h3 className="panel-title">Find the remainder when P(x) = x³ + 2x² − 5x + 1 is divided by x + 2.</h3>
          <StepList
            steps={[
              { title: "Rewrite the divisor as x − c", body: String.raw`$x + 2 = x - (-2)$, so $c = -2$.` },
              { title: "Evaluate P(−2) carefully", body: String.raw`$P(-2) = (-2)^3 + 2(-2)^2 - 5(-2) + 1 = -8 + 8 + 10 + 1 = 11$` },
              { title: "State the remainder", body: String.raw`The remainder is 11. Because $P(-2) = 11 \ne 0$, $x + 2$ is not a factor of $P(x)$.` },
            ]}
          />
        </div>

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Factor Theorem and Remainder Theorem together</p>
            <p className="callout-text">
              <RichText text={String.raw`The Remainder Theorem gives the remainder $P(c)$ for any $c$. The Factor Theorem is the special case $P(c) = 0$: zero remainder means $x - c$ divides $P(x)$ evenly, so $x - c$ is a factor and $c$ is a zero. This lets you test candidate zeros quickly by substitution instead of doing full division.`} />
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
          label="Quick check 1 · Zeros and multiplicity"
          prompt="What are the zeros of $P(x) = (x - 3)(x + 2)^2$ and their multiplicities?"
          options={[
            { text: "$3$ (multiplicity 1) and $-2$ (multiplicity 2)", correct: true, feedback: "Correct. The factor (x − 3) appears once, giving zero 3 of multiplicity 1. The factor (x + 2)² gives zero −2 of multiplicity 2." },
            { text: "$3$ (multiplicity 2) and $-2$ (multiplicity 1)", feedback: "The exponents are swapped. (x + 2) is squared, so −2 has multiplicity 2; (x − 3) has multiplicity 1." },
            { text: "$3$ and $2$, each multiplicity 1", feedback: "Watch the signs: x + 2 = 0 gives x = −2, not 2. Also the squared factor gives multiplicity 2." },
            { text: "$-3$ and $2$", feedback: "Solve each factor equal to zero: x − 3 = 0 gives x = 3; x + 2 = 0 gives x = −2. The signs reverse." },
          ]}
          explanation="Set each factor equal to zero. x − 3 = 0 gives x = 3, appearing once, so multiplicity 1. (x + 2)² = 0 gives x = −2, with exponent 2, so multiplicity 2."
        />

        <QuickCheck
          label="Quick check 2 · Using the Factor Theorem"
          prompt="Which of these is a factor of $P(x) = x^3 - 4x^2 + x + 6$?"
          options={[
            { text: "$x - 2$", correct: true, feedback: "Correct. P(2) = 8 − 16 + 2 + 6 = 0, so by the Factor Theorem x − 2 is a factor." },
            { text: "$x - 1$", feedback: "P(1) = 1 − 4 + 1 + 6 = 4, not 0. So x − 1 is not a factor." },
            { text: "$x + 2$", feedback: "P(−2) = −8 − 16 − 2 + 6 = −20, not 0. So x + 2 is not a factor." },
            { text: "$x + 4$", feedback: "P(−4) = −64 − 64 − 4 + 6 = −126, not 0. So x + 4 is not a factor." },
          ]}
          explanation="By the Factor Theorem, x − c is a factor exactly when P(c) = 0. Testing c = 2: P(2) = 2³ − 4(2²) + 2 + 6 = 8 − 16 + 2 + 6 = 0. So x − 2 is a factor."
        />

        <ShortAnswerCheck
          label="Short check · Remainder Theorem with a negative c"
          prompt="Find the remainder when $P(x) = x^3 + 2x^2 - 5x + 1$ is divided by $x + 2$."
          answer={11}
          placeholder="Enter the remainder"
          explanation="x + 2 = x − (−2), so c = −2. The remainder is P(−2) = (−2)³ + 2(−2)² − 5(−2) + 1 = −8 + 8 + 10 + 1 = 11."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   09 — Polynomial Graphs and End Behavior
   -------------------------------------------------------------------------- */

const GALLERY: {
  testId: string;
  title: string;
  coeffs: Poly;
  facts: string[];
}[] = [
  {
    testId: "graph-gallery-linear",
    title: "Linear: y = 2x − 3",
    coeffs: [-3, 2],
    facts: [
      "Degree 1, positive leading coefficient 2.",
      "End behavior: left falls, right rises.",
      "One zero at x = 3/2; one x-intercept (3/2, 0).",
      "y-intercept (0, −3). No turning points.",
    ],
  },
  {
    testId: "graph-gallery-quadratic",
    title: "Quadratic: y = x² − 4",
    coeffs: [-4, 0, 1],
    facts: [
      "Degree 2 (even), positive leading coefficient 1.",
      "End behavior: both ends rise.",
      "Two zeros at x = −2 and x = 2; both cross the x-axis.",
      "y-intercept (0, −4). One turning point at (0, −4), a minimum.",
    ],
  },
  {
    testId: "graph-gallery-cubic",
    title: "Cubic: y = x³ − 3x",
    coeffs: [0, -3, 0, 1],
    facts: [
      "Degree 3 (odd), positive leading coefficient 1.",
      "End behavior: left falls, right rises.",
      "Three zeros: −√3, 0, and √3; each has multiplicity 1 and crosses.",
      "y-intercept (0, 0). Two turning points; at most 2 for a cubic.",
    ],
  },
  {
    testId: "graph-gallery-quartic",
    title: "Quartic: y = x⁴ − 5x² + 4",
    coeffs: [4, 0, -5, 0, 1],
    facts: [
      "Degree 4 (even), positive leading coefficient 1.",
      "End behavior: both ends rise.",
      "Four real zeros: −2, −1, 1, and 2; each crosses.",
      "y-intercept (0, 4). Three turning points; at most 3 for a quartic.",
    ],
  },
  {
    testId: "graph-gallery-repeated",
    title: "Repeated zero: y = (x − 1)²(x + 2) = x³ − 3x + 2",
    coeffs: [2, -3, 0, 1],
    facts: [
      "Degree 3 (odd), positive leading coefficient 1.",
      "End behavior: left falls, right rises.",
      "Zero x = 1 has multiplicity 2: the graph touches and turns.",
      "Zero x = −2 has multiplicity 1: the graph crosses. Two turning points.",
      "Real zeros counted with multiplicity: 2 + 1 = 3.",
    ],
  },
  {
    testId: "graph-gallery-no-roots",
    title: "No real zeros: y = x² + 1",
    coeffs: [1, 0, 1],
    facts: [
      "Degree 2 (even), positive leading coefficient 1.",
      "End behavior: both ends rise.",
      "No real zeros and no x-intercepts.",
      "y-intercept (0, 1). One turning point at (0, 1), a minimum.",
      "At most 2 real zeros is an upper bound, not a promise of 2 zeros.",
    ],
  },
];

function EndBehaviorArrow({ left, right }: { left: "up" | "down" | "flat"; right: "up" | "down" | "flat" }) {
  const glyph = (direction: "up" | "down" | "flat") => (direction === "up" ? "↗" : direction === "down" ? "↘" : "→");
  return (
    <span className="pl-end-visual" aria-hidden="true">
      <span>{glyph(left)}</span>
      <span className="pl-end-dash">—</span>
      <span>{glyph(right)}</span>
    </span>
  );
}

export function GraphsSection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-graphs-title">
      <SectionHeader
        id="pl-graphs-title"
        eyebrow="09 — Understand"
        title="Polynomial Graphs and End Behavior"
        lead="The degree and leading coefficient control the ends of a polynomial graph. The factors and their multiplicities control where the graph meets the x-axis. Together they give a reliable sketch without plotting hundreds of points."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Features of a polynomial graph</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A polynomial function is defined for every real number, so its graph is a smooth, continuous curve with no breaks, holes, or vertical asymptotes. Its important features are the intercepts, the turning points, and the behavior at the far left and far right." />
          </p>
        </div>

        <div className="pl-feature-grid">
          <article className="info-card pl-feature-card">
            <h3 className="panel-title">End behavior</h3>
            <p className="sd-example-line">What y does as x → −∞ and as x → +∞.</p>
            <p className="sd-small-note">Controlled by the degree (even or odd) and the sign of the leading coefficient.</p>
          </article>
          <article className="info-card pl-feature-card">
            <h3 className="panel-title">Zeros and x-intercepts</h3>
            <p className="sd-example-line">Real zeros c give points (c, 0) where the graph meets the x-axis.</p>
            <p className="sd-small-note">Multiplicity decides whether the curve crosses or touches and turns.</p>
          </article>
          <article className="info-card pl-feature-card">
            <h3 className="panel-title">y-intercept</h3>
            <p className="sd-example-line">Evaluate f(0). The graph meets the y-axis at (0, a₀).</p>
            <p className="sd-small-note">The constant term is the y-intercept.</p>
          </article>
          <article className="info-card pl-feature-card">
            <h3 className="panel-title">Turning points</h3>
            <p className="sd-example-line">Local maxima and minima where the graph changes direction.</p>
            <p className="sd-small-note">A degree-n polynomial has at most n − 1 turning points.</p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">End behavior: four patterns</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`For very large values of $|x|$, the leading term $a_nx^n$ dominates every lower-degree term. So the end behavior depends only on two things: whether the degree $n$ is even or odd, and whether the leading coefficient $a_n$ is positive or negative.`} />
          </p>
        </div>

        <div className="pl-end-table-wrap">
          <div className="table-scroll">
            <table className="sd-table pl-end-table">
              <caption className="sr-only">End behavior patterns for polynomials</caption>
              <thead>
                <tr>
                  <th scope="col">Degree</th>
                  <th scope="col">Leading coefficient</th>
                  <th scope="col">Left end</th>
                  <th scope="col">Right end</th>
                  <th scope="col">Sketch</th>
                  <th scope="col">Example</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sd-table-key">Even</td>
                  <td>Positive (aₙ &gt; 0)</td>
                  <td>Rises (y → +∞)</td>
                  <td>Rises (y → +∞)</td>
                  <td><EndBehaviorArrow left="up" right="up" /> Both ends rise</td>
                  <td>y = x², y = x⁴ − 5x² + 4</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Even</td>
                  <td>Negative (aₙ &lt; 0)</td>
                  <td>Falls (y → −∞)</td>
                  <td>Falls (y → −∞)</td>
                  <td><EndBehaviorArrow left="down" right="down" /> Both ends fall</td>
                  <td>y = −x², y = −x⁴ + 3x²</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Odd</td>
                  <td>Positive (aₙ &gt; 0)</td>
                  <td>Falls (y → −∞)</td>
                  <td>Rises (y → +∞)</td>
                  <td><EndBehaviorArrow left="down" right="up" /> Left falls, right rises</td>
                  <td>y = x³, y = x³ − 3x</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Odd</td>
                  <td>Negative (aₙ &lt; 0)</td>
                  <td>Rises (y → +∞)</td>
                  <td>Falls (y → −∞)</td>
                  <td><EndBehaviorArrow left="up" right="down" /> Left rises, right falls</td>
                  <td>y = −x³, y = −x³ + 4x</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Even degree looks alike at both ends; odd degree looks opposite</p>
            <p className="callout-text">
              <RichText text={String.raw`For an even-degree polynomial with positive leading coefficient, both ends point the same way: up. For an odd-degree polynomial with positive leading coefficient, the ends point in opposite directions: down on the left and up on the right. A negative leading coefficient flips both directions. Lower-degree terms can change the middle of the graph and the number of turning points, but they never change the end behavior.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Zeros, multiplicity, and turning points</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`A real zero $c$ with **odd multiplicity** generally crosses the x-axis: the sign of $P(x)$ changes at $c$. A zero with **even multiplicity** generally touches the x-axis and turns around: the sign of $P(x)$ is the same on both sides, so the graph stays on one side. When an odd multiplicity is greater than 1, the graph crosses with a flattened, S-shaped pause at the intercept.`} />
          </p>
        </div>

        <div className="pl-compare-grid">
          <article className="info-card pl-compare-card">
            <span className="pill pill-accent">Odd multiplicity → crosses</span>
            <p className="pl-work-math"><Tex>{String.raw`P(x) = (x - 1)(x + 2)\quad \text{at } x = 1`}</Tex></p>
            <p className="sd-example-line">Simple root (multiplicity 1): sign changes, curve cuts straight across.</p>
            <p className="pl-work-math"><Tex>{String.raw`P(x) = (x - 1)^3(x + 2)\quad \text{at } x = 1`}</Tex></p>
            <p className="sd-example-line">Multiplicity 3: sign still changes, so the curve crosses, but it flattens near the intercept.</p>
          </article>
          <article className="info-card pl-compare-card">
            <span className="pill pill-accent">Even multiplicity → touches</span>
            <p className="pl-work-math"><Tex>{String.raw`P(x) = (x - 1)^2(x + 2)\quad \text{at } x = 1`}</Tex></p>
            <p className="sd-example-line">Multiplicity 2: sign does not change; the curve touches the x-axis and turns back.</p>
            <p className="pl-work-math"><Tex>{String.raw`P(x) = (x - 1)^4(x + 2)\quad \text{at } x = 1`}</Tex></p>
            <p className="sd-example-line">Multiplicity 4: still touches and turns, but the curve is flatter at the intercept.</p>
          </article>
        </div>

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">“At most” is an upper bound</p>
            <p className="callout-text">
              <RichText text={String.raw`For a nonzero polynomial of degree $n$ with real coefficients: it has **at most** $n$ real zeros, counted with multiplicity, and **at most** $n - 1$ turning points. These are upper bounds, not counts that must be reached. A degree-4 polynomial can have 0, 1, 2, 3, or 4 distinct real zeros; it does not have exactly 4 real zeros. For example, $x^4 + 1$ has degree 4 but no real zeros, and $x^3$ has degree 3 but no turning points (the graph flattens at the origin without turning around).`} />
            </p>
          </div>
        </div>

        <DataTable
          caption="Upper bounds on real zeros and turning points by degree"
          headers={["Degree n", "At most n real zeros (with multiplicity)", "At most n − 1 turning points", "Example reaching the zero maximum", "Example reaching the turning maximum"]}
          rows={[
            ["1", "1", "0", "2x − 3: one zero at 3/2", "A line has no turning points"],
            ["2", "2", "1", "x² − 4: zeros −2, 2", "x² − 4: one turning point at (0, −4)"],
            ["3", "3", "2", "x³ − 3x: zeros −√3, 0, √3", "x³ − 3x: turning points at (−1, 2) and (1, −2)"],
            ["4", "4", "3", "x⁴ − 5x² + 4: zeros −2, −1, 1, 2", "x⁴ − 5x² + 4: three turning points"],
          ]}
        />
        <p className="sd-small-note">
          None of these counts is guaranteed to reach its maximum. A quadratic can have 0 real zeros, such as x² + 1.
          A cubic has at most 2 turning points, but x³ has 0. A nonzero polynomial of degree n never has more than n
          real zeros or more than n − 1 turning points.
        </p>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Polynomial graphs gallery</h2>
        </div>
        <div className="prose">
          <p>
            Each graph below is plotted from its polynomial and its zeros and turning points are calculated from the
            expression. Use the Polynomial Graph Explorer in Experiment 4 to change the coefficients and see these
            features update live.
          </p>
        </div>

        <div className="pl-graph-gallery">
          {GALLERY.map((item) => (
            <figure key={item.testId} className="pl-gallery-card" data-testid={item.testId}>
              <figcaption className="pl-gallery-title">{item.title}</figcaption>
              <PolynomialPlot
                coeffs={item.coeffs}
                compact
                height={220}
                testId={`${item.testId}-plot`}
                ariaLabel={`Graph of ${item.title}. ${item.facts.join(" ")}`}
              />
              <ul className="pl-gallery-facts">
                {item.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </figure>
          ))}
        </div>

        <div className="pl-compare-grid">
          <article className="info-card pl-compare-card">
            <span className="pill pill-accent">Linear, quadratic, cubic, quartic</span>
            <ul className="pl-list">
              <li><strong>Linear (degree 1):</strong> a straight line. At most 1 real zero and 0 turning points.</li>
              <li><strong>Quadratic (degree 2):</strong> a parabola. At most 2 real zeros and 1 turning point.</li>
              <li><strong>Cubic (degree 3):</strong> opposite end directions. At most 3 real zeros and 2 turning points.</li>
              <li><strong>Quartic (degree 4):</strong> same end directions. At most 4 real zeros and 3 turning points.</li>
            </ul>
          </article>
          <article className="info-card pl-compare-card">
            <span className="pill pill-accent">From equation to sketch</span>
            <ol className="pl-list pl-list-numbered">
              <li>Find the degree and leading coefficient → end behavior.</li>
              <li>Evaluate f(0) → y-intercept.</li>
              <li>Factor and solve f(x) = 0 → real zeros.</li>
              <li>Check each factor&apos;s multiplicity → cross or touch.</li>
              <li>Use at most n − 1 turning points as a check; connect smoothly.</li>
            </ol>
          </article>
        </div>
      </div>

      <div className="part-block pl-check-block">
        <div className="part-label-row">
          <span className="part-letter">E</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>

        <QuickCheck
          label="Quick check 1 · End behavior"
          prompt="Describe the end behavior of $f(x) = -2x^4 + 5x^2 - 1$."
          options={[
            { text: "Both ends fall: as x → −∞, f(x) → −∞ and as x → +∞, f(x) → −∞", correct: true, feedback: "Correct. Degree 4 is even and the leading coefficient −2 is negative, so both ends fall." },
            { text: "Both ends rise: as x → −∞, f(x) → +∞ and as x → +∞, f(x) → +∞", feedback: "This would be right if the leading coefficient were positive. Here the leading coefficient is −2, so both ends point down." },
            { text: "Left end falls, right end rises", feedback: "Opposite end directions happen for odd-degree polynomials. The degree here is 4, which is even, so both ends point the same way." },
            { text: "Left end rises, right end falls", feedback: "Opposite end directions happen for odd-degree polynomials. Degree 4 is even, and the negative leading coefficient makes both ends fall." },
          ]}
          explanation="The highest power is −2x⁴. The degree 4 is even, so both ends point the same way. The leading coefficient −2 is negative, so both ends fall."
        />

        <QuickCheck
          label="Quick check 2 · Multiplicity on a graph"
          prompt="How does the graph of $f(x) = (x - 2)^3(x + 1)^2$ behave at its zeros?"
          options={[
            { text: "Crosses the x-axis at x = 2 and touches the x-axis at x = −1", correct: true, feedback: "Correct. At x = 2 the factor has odd multiplicity 3, so the graph crosses. At x = −1 the factor has even multiplicity 2, so the graph touches and turns." },
            { text: "Touches the x-axis at x = 2 and crosses the x-axis at x = −1", feedback: "The multiplicities are swapped. (x − 2) has odd multiplicity 3 (crosses); (x + 1)² has even multiplicity 2 (touches)." },
            { text: "Crosses the x-axis at both x = 2 and x = −1", feedback: "An even multiplicity gives a touch-and-turn, not a crossing. At x = −1 the multiplicity is 2." },
            { text: "Touches the x-axis at both x = 2 and x = −1", feedback: "An odd multiplicity gives a crossing. At x = 2 the multiplicity is 3." },
          ]}
          explanation="Zeros come from the factors: x = 2 has multiplicity 3 (odd → crosses); x = −1 has multiplicity 2 (even → touches and turns around)."
        />

        <QuickCheck
          label="Quick check 3 · Degree bounds"
          prompt="A nonzero polynomial has degree 5. Which statement must be true?"
          options={[
            { text: "It has at most 5 real zeros and at most 4 turning points", correct: true, feedback: "Correct. Degree n gives at most n real zeros counted with multiplicity and at most n − 1 turning points. For n = 5, those bounds are 5 and 4." },
            { text: "It has exactly 5 real zeros and exactly 4 turning points", feedback: "These are upper bounds, not exact counts. For example, x⁵ has only one real zero and zero turning points." },
            { text: "It has at most 4 real zeros and at most 5 turning points", feedback: "The bounds are swapped. Zeros are at most n = 5; turning points are at most n − 1 = 4." },
            { text: "It must have 4 turning points", feedback: "Turning points are not guaranteed. x⁵ is increasing everywhere, so it has zero turning points." },
          ]}
          explanation="A nonzero degree-n polynomial has at most n real zeros counted with multiplicity and at most n − 1 turning points. For degree 5: at most 5 real zeros and at most 4 turning points. It does not need to reach either maximum."
        />

        <ShortAnswerCheck
          label="Short check · Maximum number of turning points"
          prompt="A nonzero polynomial has degree 4. What is the maximum possible number of turning points?"
          answer={3}
          placeholder="Enter the maximum number"
          explanation="A degree-n polynomial has at most n − 1 turning points. For n = 4, that is at most 4 − 1 = 3. This is an upper bound; some quartics have fewer."
        />
      </div>
    </section>
  );
}
