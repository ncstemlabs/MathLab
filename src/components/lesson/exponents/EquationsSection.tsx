"use client";

import { NumericPractice, type PracticeQuestion } from "@/components/lesson/exponents/NumericPractice";
import { Math as Tex, RichText } from "@/components/ui/Math";

const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: "solve-1",
    label: "Practice · Convert to exponential form",
    prompt: "Solve $\\log_2(x) = 5$ for $x$.",
    answer: 32,
    help: "Enter the value of x.",
    explanation:
      "Rewrite the logarithm in exponential form: $2^5 = x$. Since $2^5 = 32$, $x = 32$. The domain requires $x > 0$, and 32 is positive. Check: $\\log_2(32) = 5$ because $2^5 = 32$.",
  },
  {
    id: "solve-2",
    label: "Practice · Solve with one step inside",
    prompt: "Solve $\\log_3(x + 2) = 2$ for $x$.",
    answer: 7,
    help: "Enter the value of x.",
    explanation:
      "Convert to exponential form: $x + 2 = 3^2 = 9$. Subtract 2 from both sides: $x = 7$. The argument is $x + 2 = 9 > 0$, so the logarithm is defined. Check: $\\log_3(9) = 2$.",
  },
  {
    id: "solve-3",
    label: "Practice · Check for extraneous solutions",
    prompt: "Solve $\\log_4(x) + \\log_4(x - 3) = 1$ for $x$.",
    answer: 4,
    help: "Enter the valid value of x.",
    explanation:
      "The arguments must be positive, so $x > 3$. Use the product rule: $\\log_4(x(x-3)) = 1$. Convert to exponential form: $x(x-3) = 4^1 = 4$. Expand and rearrange: $x^2 - 3x - 4 = 0$, which factors as $(x-4)(x+1)=0$. The candidates are $x = 4$ and $x = -1$. Reject $x = -1$ because $x - 3 = -4$ is negative, so $\\log_4(-4)$ is undefined. Check $x = 4$: $\\log_4(4) + \\log_4(1) = 1 + 0 = 1$. The solution is $x = 4$.",
  },
];

function BasicCard({
  equation,
  steps,
  check,
  domain,
}: {
  equation: string;
  steps: { label: string; tex: string }[];
  check: string;
  domain: string;
}) {
  return (
    <article className="info-card equation-card">
      <div className="equation-card-top"><Tex display>{equation}</Tex></div>
      <div className="equation-card-steps">
        {steps.map((step) => (
          <div key={step.label} className="equation-mini-step">
            <span className="equation-mini-label">{step.label}</span>
            <Tex display>{step.tex}</Tex>
          </div>
        ))}
      </div>
      <p className="rule-text"><RichText text={domain} /></p>
      <p className="rule-text"><RichText text={check} /></p>
    </article>
  );
}

export function EquationsSection() {
  return (
    <section className="lesson-section equations-section" aria-labelledby="equations-title">
      <header className="part-header">
        <p className="eyebrow">04 — Solving Logarithmic Equations</p>
        <h1 id="equations-title" className="part-title">Solving Logarithmic Equations</h1>
        <p className="part-lead">
          To solve an equation with a logarithm, rewrite it in exponential form. Then solve the
          resulting equation and check every answer in the original equation.
        </p>
      </header>

      <p className="prose">
        A <strong>logarithmic equation</strong> has the variable inside a logarithm, such as{" "}
        <Tex>{"\\log_2(x) = 3"}</Tex>. An <strong>exponential equation</strong> has the variable in
        the exponent, such as <Tex>{"2^x = 8"}</Tex>. They are different types of equations, but they
        are solved by converting between the two forms.
      </p>

      <div className="table-scroll">
        <table className="compare-table">
          <thead>
            <tr>
              <th scope="col">Type</th>
              <th scope="col">Where is the variable?</th>
              <th scope="col">Example</th>
              <th scope="col">First move</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Logarithmic</th>
              <td>Inside a logarithm</td>
              <td><Tex>{"\\log_2(x) = 3"}</Tex></td>
              <td>Rewrite as <Tex>{"x = 2^3"}</Tex>, so <Tex>{"x = 8"}</Tex>.</td>
            </tr>
            <tr>
              <th scope="row">Exponential</th>
              <td>In the exponent</td>
              <td><Tex>{"2^x = 32"}</Tex></td>
              <td>Write <Tex>{"32 = 2^5"}</Tex>, so <Tex>{"x = 5"}</Tex>.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="callout callout-warn">
        <span className="callout-mark" aria-hidden="true">!</span>
        <div>
          <p className="callout-title">Before you solve, find the domain</p>
          <p className="callout-text">
            <RichText text="Every argument of every logarithm must be positive. A logarithm also needs a valid base: $b > 0$ and $b \ne 1$. Write down the domain conditions first. Any candidate that makes an argument zero or negative must be rejected, even if it solves the equation after you combine logarithms." />
          </p>
        </div>
      </div>

      <div className="general-form-card">
        <p className="general-form-label">A reliable five-step method</p>
        <ol className="method-steps">
          <li><RichText text="**Find the domain.** Set every logarithm argument greater than zero and solve those conditions." /></li>
          <li><RichText text="**Combine logarithms if needed.** Use the product, quotient, and power rules to write one logarithm with the same base on each side." /></li>
          <li><RichText text="**Rewrite in exponential form.** Use $\log_b(x) = y \iff b^y = x$, or $\log_b(A) = \log_b(B) \iff A = B$ when both sides are single logarithms with the same base." /></li>
          <li><RichText text="**Solve the resulting equation.** This may be linear, quadratic, or rational." /></li>
          <li><RichText text="**Check every candidate in the original equation.** Accept only values that satisfy the domain and make the original equation true. Reject extraneous solutions." /></li>
        </ol>
      </div>

      {/* Basic examples */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Examples</span>
          <h2 className="block-title">Basic logarithmic equations</h2>
        </div>

        <p className="prose">
          Start with one logarithm by itself. Converting to exponential form immediately gives the
          value of the argument. Each step below is written out, followed by a check in the original
          equation.
        </p>

        <div className="equation-card-grid">
          <BasicCard
            equation="\log_2(x) = 3"
            steps={[
              { label: "Convert to exponential form", tex: "2^3 = x" },
              { label: "Evaluate the power", tex: "x = 8" },
            ]}
            domain="Domain: $x > 0$. The candidate $x = 8$ satisfies this."
            check="Check in the original equation: $\log_2(8) = 3$ because $2^3 = 8$. So $x = 8$ is the solution."
          />
          <BasicCard
            equation="\log_3(x + 1) = 2"
            steps={[
              { label: "Convert to exponential form", tex: "3^2 = x + 1" },
              { label: "Evaluate the power", tex: "9 = x + 1" },
              { label: "Subtract 1 from both sides", tex: "x = 8" },
            ]}
            domain="Domain: $x + 1 > 0$, so $x > -1$. The candidate $x = 8$ satisfies this."
            check="Check in the original equation: $\log_3(8 + 1) = \log_3(9) = 2$ because $3^2 = 9$. So $x = 8$ is the solution."
          />
          <BasicCard
            equation="\log_{10}(x) = 2"
            steps={[
              { label: "Convert to exponential form", tex: "10^2 = x" },
              { label: "Evaluate the power", tex: "x = 100" },
            ]}
            domain="Domain: $x > 0$. The candidate $x = 100$ satisfies this."
            check="Check in the original equation: $\log_{10}(100) = 2$ because $10^2 = 100$. So $x = 100$ is the solution."
          />
        </div>
      </div>

      {/* Harder examples */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Examples</span>
          <h2 className="block-title">More challenging equations with properties</h2>
        </div>

        <p className="prose">
          When an equation has more than one logarithm, combine them into a single logarithm first.
          This can produce a quadratic or rational equation — and it can also produce candidate
          solutions that do not belong in the original equation.
        </p>

        <article className="worked-card">
          <header className="worked-head">
            <span className="pill pill-accent">Example 1 · Product rule</span>
            <h3 className="worked-title"><Tex>{"\\log_2(x) + \\log_2(x + 2) = 3"}</Tex></h3>
          </header>
          <ol className="worked-steps">
            <li>
              <span className="worked-step-title">Find the domain</span>
              <p><RichText text="The arguments must be positive: $x > 0$ and $x + 2 > 0$. The second condition gives $x > -2$, and together they give $x > 0$." /></p>
            </li>
            <li>
              <span className="worked-step-title">Combine the logarithms</span>
              <p><RichText text="Both logarithms have base 2. Use the product rule, $\log_b(M) + \log_b(N) = \log_b(MN)$:" /></p>
              <Tex display>{"\\log_2(x(x + 2)) = 3"}</Tex>
            </li>
            <li>
              <span className="worked-step-title">Rewrite in exponential form</span>
              <p><RichText text="A logarithm equal to 3 means the argument equals $2^3$:" /></p>
              <Tex display>{"x(x + 2) = 2^3 = 8"}</Tex>
            </li>
            <li>
              <span className="worked-step-title">Solve the quadratic equation</span>
              <Tex display>{"x^2 + 2x - 8 = 0"}</Tex>
              <Tex display>{"(x + 4)(x - 2) = 0"}</Tex>
              <p><RichText text="So the candidates are $x = -4$ and $x = 2$." /></p>
            </li>
            <li>
              <span className="worked-step-title">Check each candidate in the original equation</span>
              <ul className="check-list">
                <li className="check-item is-no">
                  <span className="check-badge" aria-label="Rejected">✕</span>
                  <span><RichText text="For $x = -4$: the arguments become $x = -4$ and $x + 2 = -2$. Both are negative, so $\log_2(-4)$ and $\log_2(-2)$ are undefined. Reject $x = -4$ as an extraneous solution." /></span>
                </li>
                <li className="check-item is-yes">
                  <span className="check-badge" aria-label="Accepted">✓</span>
                  <span><RichText text="For $x = 2$: $\log_2(2) + \log_2(4) = 1 + 2 = 3$. Both arguments are positive, so this works." /></span>
                </li>
              </ul>
            </li>
          </ol>
          <div className="worked-answer">
            <span className="worked-answer-label">Solution</span>
            <Tex display>{"x = 2"}</Tex>
          </div>
        </article>

        <article className="worked-card">
          <header className="worked-head">
            <span className="pill pill-accent">Example 2 · Quotient rule</span>
            <h3 className="worked-title"><Tex>{"\\log_5(x + 1) - \\log_5(x - 1) = 1"}</Tex></h3>
          </header>
          <ol className="worked-steps">
            <li>
              <span className="worked-step-title">Find the domain</span>
              <p><RichText text="We need $x + 1 > 0$ and $x - 1 > 0$. That is $x > -1$ and $x > 1$, so together $x > 1$." /></p>
            </li>
            <li>
              <span className="worked-step-title">Combine the logarithms</span>
              <p><RichText text="Use the quotient rule, $\log_b(M) - \log_b(N) = \log_b\!\left(\frac{M}{N}\right)$:" /></p>
              <Tex display>{"\\log_5\\!\\left(\\frac{x + 1}{x - 1}\\right) = 1"}</Tex>
            </li>
            <li>
              <span className="worked-step-title">Rewrite in exponential form</span>
              <Tex display>{"\\frac{x + 1}{x - 1} = 5^1 = 5"}</Tex>
            </li>
            <li>
              <span className="worked-step-title">Solve the rational equation</span>
              <p><RichText text="Multiply both sides by $x - 1$. This is allowed because $x > 1$, so $x - 1 \ne 0$:" /></p>
              <Tex display>{"x + 1 = 5(x - 1)"}</Tex>
              <Tex display>{"x + 1 = 5x - 5"}</Tex>
              <Tex display>{"6 = 4x"}</Tex>
              <Tex display>{"x = \\frac{6}{4} = \\frac{3}{2} = 1.5"}</Tex>
            </li>
            <li>
              <span className="worked-step-title">Check the candidate in the original equation</span>
              <p><RichText text="The domain requires $x > 1$, and $x = 1.5$ satisfies it. Check the values in the original equation:" /></p>
              <Tex display>{"\\log_5(2.5) - \\log_5(0.5) = \\log_5\\!\\left(\\frac{2.5}{0.5}\\right) = \\log_5(5) = 1 \\;\\checkmark"}</Tex>
              <p><RichText text="Both arguments, $2.5$ and $0.5$, are positive. The solution is valid." /></p>
            </li>
          </ol>
          <div className="worked-answer">
            <span className="worked-answer-label">Solution</span>
            <Tex display>{"x = \\frac{3}{2}"}</Tex>
          </div>
        </article>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Why extraneous solutions appear</p>
            <p className="callout-text">
              <RichText text="Combining logarithms changes where an expression is defined. For instance, $\log_2(x(x+2))$ is defined at $x = -4$ (the product is positive), but the original expression $\log_2(x) + \log_2(x+2)$ is not, because each separate argument must be positive. That is why you must always check in the **original** equation, not just the combined one." />
            </p>
          </div>
        </div>
      </div>

      {/* Practice */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Practice</span>
          <h2 className="block-title">Try solving three equations</h2>
        </div>
        <p className="prose">
          Work through each equation on your own first, then enter the value of <Tex>{"x"}</Tex>.
          The third question includes a candidate that must be rejected, so check the domain.
        </p>
        <NumericPractice questions={PRACTICE_QUESTIONS} title="Equation practice" />
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Solving Logarithmic Equations</h3>
        <ul className="summary-list">
          <li><RichText text="A logarithmic equation has the variable inside a logarithm. Rewrite it in exponential form using $\log_b(x) = y \iff b^y = x$." /></li>
          <li><RichText text="Find the domain first: every logarithm argument must be positive, and every base must satisfy $b > 0$ and $b \ne 1$." /></li>
          <li><RichText text="Use the product, quotient, and power rules to combine multiple logarithms before converting." /></li>
          <li><RichText text="Always substitute every candidate back into the original equation. Reject any candidate that makes an argument zero or negative." /></li>
        </ul>
      </div>
    </section>
  );
}
