"use client";

import { NumericPractice, type PracticeQuestion } from "@/components/lesson/exponents/NumericPractice";
import { Math as Tex, RichText } from "@/components/ui/Math";

interface LogRule {
  id: string;
  number: string;
  name: string;
  formula: string;
  intuition: string;
  derivation: string[];
  exampleTex: string;
  exampleNote: string;
  domain: string;
  practice: PracticeQuestion;
}

const LOG_RULES: LogRule[] = [
  {
    id: "product",
    number: "01",
    name: "Product rule",
    formula: "\\log_b(MN) = \\log_b(M) + \\log_b(N)",
    intuition:
      "Raising a base to a sum multiplies the results. So asking for the exponent of a product is the same as adding the two exponents.",
    derivation: [
      "Let $u = \\log_b(M)$ and $v = \\log_b(N)$. By the definition of a logarithm, this means $M = b^u$ and $N = b^v$.",
      "Multiply the two expressions: $MN = b^u \\cdot b^v = b^{u+v}$, using the product rule for exponents.",
      "Convert back to logarithmic form. The exponent on $b$ that gives $MN$ is $u+v$, so $\\log_b(MN) = u + v$.",
      "Replace $u$ and $v$: $\\log_b(MN) = \\log_b(M) + \\log_b(N)$.",
    ],
    exampleTex: "\\log_2(8 \\cdot 16) = \\log_2(8) + \\log_2(16) = 3 + 4 = 7",
    exampleNote:
      "Check: $8 \\cdot 16 = 128$, and $128 = 2^7$, so $\\log_2(128) = 7$.",
    domain: "$b > 0$, $b \\ne 1$, $M > 0$, and $N > 0$.",
    practice: {
      id: "practice-log-product",
      label: "Practice · Product rule",
      prompt: "If $\\log_2(M) = 3$ and $\\log_2(N) = 4$, what is $\\log_2(MN)$?",
      answer: 7,
      help: "Enter a number.",
      explanation:
        "The product rule says $\\log_2(MN) = \\log_2(M) + \\log_2(N) = 3 + 4 = 7$. Check with the numbers: $M = 2^3 = 8$ and $N = 2^4 = 16$, so $MN = 128 = 2^7$.",
    },
  },
  {
    id: "quotient",
    number: "02",
    name: "Quotient rule",
    formula: "\\log_b\\!\\left(\\frac{M}{N}\\right) = \\log_b(M) - \\log_b(N)",
    intuition:
      "Raising a base to a difference divides the results. So the exponent needed for a quotient is the difference of the two exponents.",
    derivation: [
      "Let $u = \\log_b(M)$ and $v = \\log_b(N)$, so $M = b^u$ and $N = b^v$.",
      "Divide the expressions: $\\dfrac{M}{N} = \\dfrac{b^u}{b^v} = b^{u-v}$, using the quotient rule for exponents.",
      "Convert back to logarithmic form: $\\log_b\\!\\left(\\dfrac{M}{N}\\right) = u - v$.",
      "Replace $u$ and $v$: $\\log_b\\!\\left(\\dfrac{M}{N}\\right) = \\log_b(M) - \\log_b(N)$.",
    ],
    exampleTex: "\\log_2\\!\\left(\\frac{32}{4}\\right) = \\log_2(32) - \\log_2(4) = 5 - 2 = 3",
    exampleNote:
      "Check: $32 \\div 4 = 8$, and $\\log_2(8) = 3$. Division inside one logarithm becomes subtraction of two logarithms.",
    domain: "$b > 0$, $b \\ne 1$, $M > 0$, and $N > 0$.",
    practice: {
      id: "practice-log-quotient",
      label: "Practice · Quotient rule",
      prompt: "Evaluate $\\log_{10}(1000) - \\log_{10}(10)$ using the quotient rule.",
      answer: 2,
      help: "Enter a number.",
      explanation:
        "The quotient rule combines the difference into one logarithm: $\\log_{10}(1000) - \\log_{10}(10) = \\log_{10}\\!\\left(\\frac{1000}{10}\\right) = \\log_{10}(100) = 2$. Directly: $3 - 1 = 2$.",
    },
  },
  {
    id: "power",
    number: "03",
    name: "Power rule",
    formula: "\\log_b(M^n) = n\\,\\log_b(M)",
    intuition:
      "An exponent inside the logarithm counts repeated multiplication. Taking the logarithm turns that repeated multiplication into repeated addition, which is multiplication by the exponent.",
    derivation: [
      "Let $u = \\log_b(M)$, so $M = b^u$.",
      "Raise both sides to the power $n$: $M^n = (b^u)^n = b^{un}$, using the power-of-a-power rule.",
      "Convert back to logarithmic form: $\\log_b(M^n) = un$.",
      "Replace $u$: $\\log_b(M^n) = n\\,\\log_b(M)$.",
    ],
    exampleTex: "\\log_2(8^4) = 4\\,\\log_2(8) = 4 \\cdot 3 = 12",
    exampleNote:
      "Check: $8^4 = 4096$, and $2^{12} = 4096$, so $\\log_2(4096) = 12$. The exponent 4 moves to the front as a multiplier.",
    domain: "$b > 0$, $b \\ne 1$, $M > 0$, and $n$ is any real number.",
    practice: {
      id: "practice-log-power",
      label: "Practice · Power rule",
      prompt: "Evaluate $\\log_3(81^2)$ using the power rule.",
      answer: 8,
      help: "Enter a number.",
      explanation:
        "Move the exponent 2 to the front: $\\log_3(81^2) = 2\\,\\log_3(81) = 2 \\cdot 4 = 8$. Check: $81^2 = 6561 = 3^8$.",
    },
  },
];

export function PropertiesSection() {
  return (
    <section className="lesson-section properties-section" aria-labelledby="properties-title">
      <header className="part-header">
        <p className="eyebrow">03 — Logarithm Properties</p>
        <h1 id="properties-title" className="part-title">Logarithm Properties</h1>
        <p className="part-lead">
          Logarithms turn multiplication into addition, division into subtraction, and exponents into
          multipliers. Each property comes directly from the exponent rules you already know.
        </p>
      </header>

      <p className="prose">
        A logarithm is an exponent. So every exponent rule has a matching logarithm rule. Where the
        exponent rules combine powers with the same base, the logarithm rules combine logarithms with
        the same base.
      </p>

      <div className="callout callout-warn">
        <span className="callout-mark" aria-hidden="true">!</span>
        <div>
          <p className="callout-title">Domain restrictions for every property</p>
          <p className="callout-text">
            <RichText text="All three properties require a base $b > 0$ with $b \ne 1$, and every logarithm argument must be positive: $M > 0$ and $N > 0$. These conditions cannot be dropped. For example, $\log_2(MN)$ is defined when $MN > 0$, but if both $M$ and $N$ are negative, $\log_2(M)$ and $\log_2(N)$ are not real numbers, so the right-hand side cannot be formed. The properties are identities only where every logarithm involved is defined." />
          </p>
        </div>
      </div>

      <div className="rule-list">
        {LOG_RULES.map((rule) => (
          <article key={rule.id} className="rule-card log-rule-card" aria-labelledby={`log-rule-${rule.id}-title`}>
            <header className="rule-head">
              <span className="rule-index">{rule.number}</span>
              <div className="rule-head-main">
                <h2 id={`log-rule-${rule.id}-title`} className="rule-title">{rule.name}</h2>
                <div className="rule-formula"><Tex display>{rule.formula}</Tex></div>
              </div>
            </header>

            <p className="rule-intuition"><RichText text={rule.intuition} /></p>

            <div className="rule-block">
              <h3 className="rule-label">Why it works</h3>
              <ol className="rule-derivation">
                {rule.derivation.map((step, stepIndex) => (
                  <li key={stepIndex}><RichText text={step} /></li>
                ))}
              </ol>
            </div>

            <div className="rule-split">
              <div className="rule-block">
                <h3 className="rule-label">Worked example</h3>
                <div className="rule-example"><Tex display>{rule.exampleTex}</Tex></div>
                <p className="rule-text"><RichText text={rule.exampleNote} /></p>
              </div>
              <div className="rule-block rule-domain">
                <h3 className="rule-label">Domain watch</h3>
                <p className="rule-text"><RichText text={rule.domain} /></p>
              </div>
            </div>

            <NumericPractice questions={[rule.practice]} compact />
          </article>
        ))}
      </div>

      <div className="callout callout-warn">
        <span className="callout-mark" aria-hidden="true">✕</span>
        <div>
          <p className="callout-title">These rules do not work for addition</p>
          <p className="callout-text">
            <RichText text="There is no simple logarithm rule for a sum inside the argument. For example, $\log_2(4 + 4) = \log_2(8) = 3$, but $\log_2(4) + \log_2(4) = 2 + 2 = 4$. They are not equal. Also, $\log_b(MN)$ is not $\log_b(M) \cdot \log_b(N)$: $\log_2(4 \cdot 8) = \log_2(32) = 5$, while $\log_2(4) \cdot \log_2(8) = 2 \cdot 3 = 6$." />
          </p>
        </div>
      </div>

      {/* Change of base */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Formula</span>
          <h2 className="block-title">Change of base</h2>
        </div>

        <p className="prose">
          Most calculators have keys for base 10 (<Tex>{"\\log"}</Tex>) and base <Tex>{"e"}</Tex> (
          <Tex>{"\\ln"}</Tex>), but not for bases like 2 or 5. The change-of-base formula rewrites any
          logarithm using a base your calculator has.
        </p>

        <div className="general-form-card">
          <p className="general-form-label">Change-of-base formula</p>
          <Tex display className="general-form-equation">{"\\log_b(x) = \\frac{\\log_c(x)}{\\log_c(b)}"}</Tex>
          <div className="equation-row">
            <Tex display>{"\\log_b(x) = \\frac{\\log(x)}{\\log(b)}"}</Tex>
            <Tex display>{"\\log_b(x) = \\frac{\\ln(x)}{\\ln(b)}"}</Tex>
          </div>
          <p className="general-form-example">
            <RichText text="Use any valid new base $c$: $c > 0$ and $c \ne 1$. The first version uses common logarithms (base 10), and the second uses natural logarithms (base $e$). The original base must also satisfy $b > 0$, $b \ne 1$, and the argument must satisfy $x > 0$." />
          </p>
        </div>

        <div className="rule-card log-rule-card">
          <div className="rule-block">
            <h3 className="rule-label">Why it works</h3>
            <ol className="rule-derivation">
              <li><RichText text="Start with $y = \log_b(x)$. By definition, $b^y = x$." /></li>
              <li><RichText text="Take $\log_c$ of both sides: $\log_c(b^y) = \log_c(x)$." /></li>
              <li><RichText text="Use the power rule on the left: $y\,\log_c(b) = \log_c(x)$." /></li>
              <li><RichText text="Divide both sides by $\log_c(b)$, which is not zero because $b \ne 1$: $y = \dfrac{\log_c(x)}{\log_c(b)}$. Since $y = \log_b(x)$, the formula follows." /></li>
            </ol>
          </div>

          <div className="rule-block">
            <h3 className="rule-label">Numerical example</h3>
            <p className="rule-text">
              <RichText text="A calculator has no $\log_2$ key. To find $\log_2(7)$, use natural logarithms:" />
            </p>
            <div className="rule-example">
              <Tex display>{"\\log_2(7) = \\frac{\\ln(7)}{\\ln(2)} \\approx \\frac{1.945910}{0.693147} \\approx 2.8074"}</Tex>
            </div>
            <p className="rule-text">
              <RichText text="Check by converting back: $2^{2.8074} \approx 7$. The answer is consistent with the definition. Another example: $\log_5(20) = \dfrac{\ln(20)}{\ln(5)} \approx \dfrac{2.995732}{1.609438} \approx 1.8614$, and $5^{1.8614} \approx 20$." />
            </p>
          </div>

          <div className="table-scroll">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">Logarithm</th>
                  <th scope="col">Change of base with ln</th>
                  <th scope="col">Approximate value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row"><Tex>{"\\log_2(7)"}</Tex></th>
                  <td><Tex>{"\\dfrac{\\ln(7)}{\\ln(2)}"}</Tex></td>
                  <td><Tex>{"2.8074"}</Tex></td>
                </tr>
                <tr>
                  <th scope="row"><Tex>{"\\log_5(20)"}</Tex></th>
                  <td><Tex>{"\\dfrac{\\ln(20)}{\\ln(5)}"}</Tex></td>
                  <td><Tex>{"1.8614"}</Tex></td>
                </tr>
                <tr>
                  <th scope="row"><Tex>{"\\log_7(100)"}</Tex></th>
                  <td><Tex>{"\\dfrac{\\ln(100)}{\\ln(7)}"}</Tex></td>
                  <td><Tex>{"2.3666"}</Tex></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="rule-text">
            <RichText text="Why is this useful? It turns any logarithm into a ratio of two logarithms your calculator can evaluate. It also shows that every logarithm is a constant multiple of every other logarithm: $\log_b(x) = \dfrac{1}{\ln(b)} \cdot \ln(x)$." />
          </p>
        </div>
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Logarithm properties at a glance</h3>
        <ul className="summary-list">
          <li><RichText text="**Product rule:** $\log_b(MN) = \log_b(M) + \log_b(N)$ — multiplication inside becomes addition outside." /></li>
          <li><RichText text="**Quotient rule:** $\log_b(M/N) = \log_b(M) - \log_b(N)$ — division inside becomes subtraction outside." /></li>
          <li><RichText text="**Power rule:** $\log_b(M^n) = n\log_b(M)$ — an exponent inside becomes a multiplier outside." /></li>
          <li><RichText text="**Change of base:** $\log_b(x) = \dfrac{\log_c(x)}{\log_c(b)}$, so $\log_b(x) = \dfrac{\ln(x)}{\ln(b)}$ or $\dfrac{\log(x)}{\log(b)}$." /></li>
          <li><RichText text="Every property requires $b > 0$, $b \ne 1$, and all arguments positive ($M > 0$, $N > 0$, $x > 0$). None of these rules applies to a sum inside the logarithm." /></li>
        </ul>
      </div>
    </section>
  );
}
