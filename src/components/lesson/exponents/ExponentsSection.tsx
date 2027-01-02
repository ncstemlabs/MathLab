"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import { NumericPractice, type PracticeQuestion } from "@/components/lesson/exponents/NumericPractice";

interface ExponentRule {
  id: string;
  number: string;
  name: string;
  formula: string;
  why: string;
  exampleTex: string;
  exampleNote: string;
  domain: string;
  practice: PracticeQuestion;
}

const RULES: ExponentRule[] = [
  {
    id: "product",
    number: "01",
    name: "Product rule",
    formula: "a^m \\cdot a^n = a^{m+n}",
    why:
      "Write out what each power means. $a^m$ is $m$ copies of $a$ multiplied together, and $a^n$ is $n$ more copies. Multiplying them puts all $m+n$ copies side by side, so the exponent of the product is $m+n$.",
    exampleTex: "2^3 \\cdot 2^4 = (2 \\cdot 2 \\cdot 2)(2 \\cdot 2 \\cdot 2 \\cdot 2) = 2^{3+4} = 2^7 = 128",
    exampleNote:
      "Check the value directly: $2^3 = 8$ and $2^4 = 16$, so $8 \\cdot 16 = 128$, which matches $2^7$.",
    domain:
      "For positive integer exponents, this works for every real base. For general real exponents, we require $a > 0$ so that every power is defined.",
    practice: {
      id: "practice-product",
      label: "Practice · Product rule",
      prompt: "Simplify $2^3 \\times 2^4$ as a single power $2^{?}$. What is the missing exponent?",
      answer: 7,
      help: "Enter the missing exponent.",
      explanation:
        "The bases are the same, so add the exponents: $2^3 \\times 2^4 = 2^{3+4} = 2^7$. The missing exponent is $7$. Check: $8 \\times 16 = 128 = 2^7$.",
    },
  },
  {
    id: "quotient",
    number: "02",
    name: "Quotient rule",
    formula: "\\frac{a^m}{a^n} = a^{m-n}, \\qquad a \\ne 0",
    why:
      "The fraction $a^m / a^n$ has $m$ copies of $a$ on top and $n$ copies below. Any factor that appears on both top and bottom cancels to 1. If $m > n$, exactly $n$ copies cancel and $m-n$ copies stay on top. The later rules for zero and negative exponents extend this pattern to every integer exponent.",
    exampleTex: "\\frac{3^5}{3^2} = \\frac{3 \\cdot 3 \\cdot 3 \\cdot 3 \\cdot 3}{3 \\cdot 3} = 3^{5-2} = 3^3 = 27",
    exampleNote:
      "Check: $3^5 = 243$ and $3^2 = 9$, so $243 \\div 9 = 27 = 3^3$.",
    domain:
      "$a \\ne 0$, because we can never divide by zero. For general real exponents, require $a > 0$.",
    practice: {
      id: "practice-quotient",
      label: "Practice · Quotient rule",
      prompt: "Simplify $\\dfrac{5^6}{5^4}$ as a single power $5^{?}$. What is the missing exponent?",
      answer: 2,
      help: "Enter the missing exponent.",
      explanation:
        "Subtract the exponent of the denominator from the exponent of the numerator: $5^6 / 5^4 = 5^{6-4} = 5^2$. The missing exponent is $2$. Check: $5^6 = 15625$ and $5^4 = 625$, so the quotient is $25 = 5^2$.",
    },
  },
  {
    id: "power-of-power",
    number: "03",
    name: "Power of a power",
    formula: "(a^m)^n = a^{mn}",
    why:
      "$(a^m)^n$ means $n$ copies of $a^m$ multiplied together. Each copy holds $m$ factors of $a$, so there are $n$ groups of $m$ factors altogether. That is $m \\cdot n$ factors of $a$.",
    exampleTex: "(2^3)^4 = 2^3 \\cdot 2^3 \\cdot 2^3 \\cdot 2^3 = 2^{3 \\cdot 4} = 2^{12} = 4096",
    exampleNote:
      "Check: $2^3 = 8$, and $8^4 = 4096 = 2^{12}$.",
    domain:
      "Positive integer exponents work for every real base. For real exponents (including fractions), require $a > 0$ so no fractional power of a negative base appears.",
    practice: {
      id: "practice-power-of-power",
      label: "Practice · Power of a power",
      prompt: "$(3^2)^3 = 3^{?}$. What is the missing exponent?",
      answer: 6,
      help: "Enter the missing exponent.",
      explanation:
        "Multiply the exponents: $(3^2)^3 = 3^{2 \\cdot 3} = 3^6$. The missing exponent is $6$. Check: $3^2 = 9$ and $9^3 = 729 = 3^6$.",
    },
  },
  {
    id: "power-of-product",
    number: "04",
    name: "Power of a product",
    formula: "(ab)^n = a^n b^n",
    why:
      "$(ab)^n$ means $n$ copies of the product $ab$ multiplied together. Multiplication can be regrouped in any order, so all $n$ copies of $a$ combine into $a^n$ and all $n$ copies of $b$ combine into $b^n$.",
    exampleTex: "(2 \\cdot 3)^3 = 6^3 = 216 \\qquad \\text{and} \\qquad 2^3 \\cdot 3^3 = 8 \\cdot 27 = 216",
    exampleNote:
      "Both routes give 216, so $(2 \\cdot 3)^3 = 2^3 \\cdot 3^3$. The exponent applies to every factor inside the parentheses.",
    domain:
      "For positive integer exponents this holds for all real $a$ and $b$. For general real exponents, require $a > 0$ and $b > 0$.",
    practice: {
      id: "practice-power-of-product",
      label: "Practice · Power of a product",
      prompt: "Evaluate $(2 \\times 5)^2$ using the power of a product rule.",
      answer: 100,
      help: "Enter a number.",
      explanation:
        "Apply the exponent to each factor: $(2 \\times 5)^2 = 2^2 \\times 5^2 = 4 \\times 25 = 100$. Check directly: $2 \\times 5 = 10$, and $10^2 = 100$.",
    },
  },
  {
    id: "zero",
    number: "05",
    name: "Zero exponent",
    formula: "a^0 = 1, \\qquad a \\ne 0",
    why:
      "For any nonzero $a$, a number divided by itself equals 1, so $a^n / a^n = 1$. The quotient rule turns the same expression into $a^{n-n} = a^0$. For both results to agree, $a^0$ must equal $1$. The base $0$ is left out because $0^n = 0$ for positive $n$, and $0^0$ is undefined in this course.",
    exampleTex: "7^0 = 1, \\qquad (-4)^0 = 1, \\qquad \\left(\\frac{2}{3}\\right)^0 = 1",
    exampleNote:
      "The base can be positive, negative, or a fraction. As long as the base is not zero, the zero power is 1.",
    domain:
      "$a \\ne 0$. The expression $0^0$ is undefined here.",
    practice: {
      id: "practice-zero",
      label: "Practice · Zero exponent",
      prompt: "Evaluate $(-17)^0$.",
      answer: 1,
      help: "Enter a number.",
      explanation:
        "Any nonzero base raised to the power $0$ equals $1$, so $(-17)^0 = 1$. The base is $-17$, which is not zero. (The expression $0^0$ is undefined in this lesson.)",
    },
  },
  {
    id: "negative",
    number: "06",
    name: "Negative exponent",
    formula: "a^{-n} = \\frac{1}{a^n}, \\qquad a \\ne 0",
    why:
      "Watch the pattern for powers of 2: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$, $2^0 = 1$. Each step divides by 2. Continuing the pattern gives $2^{-1} = \\frac{1}{2}$ and $2^{-2} = \\frac{1}{4}$. In general, $a^{-n}$ means $1$ divided by $a^n$. A negative exponent signals a reciprocal; it does not make the result negative.",
    exampleTex: "5^{-2} = \\frac{1}{5^2} = \\frac{1}{25}, \\qquad \\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}",
    exampleNote:
      "For a fraction raised to a negative power, flip the fraction and make the exponent positive: $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$.",
    domain:
      "$a \\ne 0$, because $a^n$ is in the denominator. For general real exponents, require $a > 0$.",
    practice: {
      id: "practice-negative",
      label: "Practice · Negative exponent",
      prompt: "The value $4^{-2}$ can be written as $\\dfrac{1}{?}$. What number belongs in the denominator?",
      answer: 16,
      help: "Enter the denominator.",
      explanation:
        "$4^{-2} = \\frac{1}{4^2} = \\frac{1}{16}$. The denominator is $16$. The negative exponent takes the reciprocal; it does not make the value negative.",
    },
  },
  {
    id: "fractional",
    number: "07",
    name: "Fractional exponent",
    formula: "a^{1/n} = \\sqrt[n]{a}",
    why:
      "What should $a^{1/n}$ mean? If the exponent rules still hold, then $(a^{1/n})^n = a^{(1/n) \\cdot n} = a^1 = a$. So $a^{1/n}$ must be the number whose $n$th power is $a$, which is exactly the $n$th root $\\sqrt[n]{a}$. For example, $8^{1/3} = 2$ because $2^3 = 8$.",
    exampleTex: "8^{1/3} = \\sqrt[3]{8} = 2, \\qquad 9^{1/2} = \\sqrt{9} = 3, \\qquad 16^{3/4} = (\\sqrt[4]{16})^3 = 2^3 = 8",
    exampleNote:
      "A general fractional exponent works in two steps: the denominator takes the root, and the numerator raises the result to a power.",
    domain:
      "For an even $n$ (such as a square root), $a$ must be $\\ge 0$ for a real root. For an odd $n$, negative bases also work: $\\sqrt[3]{-8} = -2$. For general real exponents, we require $a > 0$.",
    practice: {
      id: "practice-fractional",
      label: "Practice · Fractional exponent",
      prompt: "Evaluate $27^{1/3}$.",
      answer: 3,
      help: "Enter a number.",
      explanation:
        "$27^{1/3} = \\sqrt[3]{27} = 3$, because $3^3 = 27$. The fractional exponent $1/3$ asks for the cube root.",
    },
  },
];

function GrowthComparisonPlot() {
  const W = 520;
  const H = 320;
  const padL = 40;
  const padR = 16;
  const padT = 18;
  const padB = 38;
  const xMin = -0.25;
  const xMax = 6.25;
  const yMin = -1.5;
  const yMax = 42;
  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
  const toY = (y: number) => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);

  const linearPoints = [0, 6].map((x) => `${toX(x).toFixed(2)},${toY(2 * x).toFixed(2)}`).join(" ");
  let expD = "";
  let drawing = false;
  for (let i = 0; i <= 240; i += 1) {
    const x = xMin + (i / 240) * (xMax - xMin);
    const y = Math.pow(2, x);
    if (!Number.isFinite(y) || y > yMax + 1) {
      drawing = false;
      continue;
    }
    const px = toX(x);
    const py = toY(y);
    expD += `${drawing ? " L" : " M"} ${px.toFixed(2)} ${py.toFixed(2)}`;
    drawing = true;
  }

  const HALO = "#0b1322";
  const expColor = "#5fa8ff";
  const linColor = "#ffb547";
  const grid = "rgba(150, 174, 216, 0.11)";
  const axis = "rgba(214, 226, 250, 0.55)";
  const tick = "rgba(196, 210, 236, 0.78)";

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="growth-svg"
      role="img"
      aria-label="Graph comparing linear growth y = 2x with exponential growth y = 2 to the power x. The linear graph is a straight line. The exponential graph curves upward and passes the line, reaching 32 at x = 5 while the line reaches 10."
    >
      <defs>
        <clipPath id="growth-clip">
          <rect x={padL} y={padT} width={W - padL - padR} height={H - padT - padB} rx={6} />
        </clipPath>
      </defs>
      <g aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((x) => (
          <line key={`gx-${x}`} x1={toX(x)} y1={padT} x2={toX(x)} y2={H - padB} stroke={grid} strokeWidth={1} />
        ))}
        {[0, 10, 20, 30, 40].map((y) => (
          <line key={`gy-${y}`} x1={padL} y1={toY(y)} x2={W - padR} y2={toY(y)} stroke={grid} strokeWidth={1} />
        ))}
        <line x1={padL} y1={toY(0)} x2={W - padR} y2={toY(0)} stroke={axis} strokeWidth={1.4} />
        <line x1={toX(0)} y1={padT} x2={toX(0)} y2={H - padB} stroke={axis} strokeWidth={1.4} />
        {[0, 1, 2, 3, 4, 5, 6].map((x) => (
          <text key={`tx-${x}`} x={toX(x)} y={toY(0) + 17} textAnchor="middle" fontSize={11} fill={tick}>{x}</text>
        ))}
        {[10, 20, 30, 40].map((y) => (
          <text key={`ty-${y}`} x={toX(0) - 8} y={toY(y) + 4} textAnchor="end" fontSize={11} fill={tick}>{y}</text>
        ))}
        <text x={toX(0) - 7} y={toY(0) + 17} textAnchor="end" fontSize={11} fill={tick}>0</text>
        <text x={W - padR} y={toY(0) + 30} textAnchor="end" fontSize={11} fontStyle="italic" fill="#9fb0cf">x</text>
        <text x={toX(0) + 8} y={padT + 12} textAnchor="start" fontSize={11} fontStyle="italic" fill="#9fb0cf">y</text>
      </g>

      <g clipPath="url(#growth-clip)">
        <polyline points={linearPoints} fill="none" stroke={linColor} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
        <path d={expD.trim()} fill="none" stroke={expColor} strokeWidth={7} opacity={0.2} strokeLinecap="round" strokeLinejoin="round" />
        <path d={expD.trim()} fill="none" stroke={expColor} strokeWidth={2.9} strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Matching values at x = 1 and x = 2, then the exponential graph pulls ahead */}
      {[1, 2, 3, 4, 5].map((x) => (
        <g key={`pts-${x}`}>
          <circle cx={toX(x)} cy={toY(2 * x)} r={3.5} fill={linColor} stroke={HALO} strokeWidth={1.6} />
          <circle cx={toX(x)} cy={toY(Math.pow(2, x))} r={4} fill={expColor} stroke={HALO} strokeWidth={1.6} />
        </g>
      ))}

      <g aria-hidden="true" fontSize={12} fontWeight={650} style={{ paintOrder: "stroke" }} stroke={HALO} strokeWidth={4} strokeLinejoin="round">
        <text x={toX(4.15)} y={toY(30)} textAnchor="start" fill={expColor}>Exponential: y = 2ˣ</text>
        <text x={toX(3.35)} y={toY(11.5)} textAnchor="start" fill={linColor}>Linear: y = 2x</text>
      </g>
    </svg>
  );
}

export function ExponentsSection() {
  return (
    <section className="lesson-section exponents-section" aria-labelledby="exponents-title">
      <header className="part-header">
        <p className="eyebrow">01 — Understanding Exponents</p>
        <h1 id="exponents-title" className="part-title">Understanding Exponents</h1>
        <p className="part-lead">
          An exponent is a compact way to write repeated multiplication. In this section you will see
          what a power means, why each exponent rule works, and how powers grow into exponential
          functions.
        </p>
      </header>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">What is an exponent?</h2>
        </div>

        <p className="prose">
          Start with <Tex>{"2^3"}</Tex>. The small number 3 is an <strong>exponent</strong>. It tells you
          how many copies of the base are multiplied together. The large number 2 is the{" "}
          <strong>base</strong>, the factor that is being repeated.
        </p>

        <div className="general-form-card">
          <p className="general-form-label">A power of 2</p>
          <Tex display className="general-form-equation">{"2^3 = 2 \\times 2 \\times 2 = 8"}</Tex>
          <div className="component-grid">
            <div className="component-card">
              <span className="component-symbol">2</span>
              <p className="component-name">Base</p>
              <p className="component-desc">The number that is multiplied by itself. Here the base is 2.</p>
            </div>
            <div className="component-card">
              <span className="component-symbol">3</span>
              <p className="component-name">Exponent</p>
              <p className="component-desc">The number of copies of the base. Here there are three factors of 2.</p>
            </div>
            <div className="component-card">
              <span className="component-symbol">8</span>
              <p className="component-name">Power (value)</p>
              <p className="component-desc">The result of the repeated multiplication. The whole expression is also called a power.</p>
            </div>
          </div>
          <p className="general-form-example">
            <RichText text="In general, for a positive integer $n$, $a^n = a \times a \times \cdots \times a$ with $n$ factors. The exponent counts factors; it is not a multiplier." />
          </p>
        </div>

        <div className="callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Exponentiation is repeated multiplication</p>
            <p className="callout-text">
              <RichText text="For a positive integer exponent, exponentiation means multiplying the base by itself that many times. The exponent 1 gives back the base: $a^1 = a$. Later in this section we will give meaning to zero, negative, and fractional exponents in a way that keeps the rules consistent." />
            </p>
          </div>
        </div>

        <h3 className="sub-title">Examples with different bases and exponents</h3>
        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Power</th>
                <th scope="col">Meaning</th>
                <th scope="col">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row"><Tex>{"5^2"}</Tex></th>
                <td><Tex>{"5 \\times 5"}</Tex></td>
                <td><Tex>{"25"}</Tex></td>
              </tr>
              <tr>
                <th scope="row"><Tex>{"2^4"}</Tex></th>
                <td><Tex>{"2 \\times 2 \\times 2 \\times 2"}</Tex></td>
                <td><Tex>{"16"}</Tex></td>
              </tr>
              <tr>
                <th scope="row"><Tex>{"10^3"}</Tex></th>
                <td><Tex>{"10 \\times 10 \\times 10"}</Tex></td>
                <td><Tex>{"1000"}</Tex></td>
              </tr>
              <tr>
                <th scope="row"><Tex>{"(-2)^3"}</Tex></th>
                <td><Tex>{"(-2)(-2)(-2)"}</Tex> — the base is <Tex>{"-2"}</Tex></td>
                <td><Tex>{"-8"}</Tex></td>
              </tr>
              <tr>
                <th scope="row"><Tex>{"\\left(\\frac{2}{3}\\right)^2"}</Tex></th>
                <td><Tex>{"\\frac{2}{3} \\times \\frac{2}{3}"}</Tex></td>
                <td><Tex>{"\\frac{4}{9}"}</Tex></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="callout callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Watch the parentheses with negative bases</p>
            <p className="callout-text">
              <RichText text="In $(-3)^2$, the exponent applies to the whole base $-3$, so $(-3)^2 = (-3)(-3) = 9$. In $-3^2$, the exponent applies only to 3, so $-3^2 = -(3 \times 3) = -9$. Parentheses decide what is being squared." />
            </p>
          </div>
        </div>

        <h3 className="sub-title">Do not mix up these four expressions</h3>
        <p className="prose">
          The base and the exponent are not interchangeable. Compare <Tex>{"3^2"}</Tex>,{" "}
          <Tex>{"2^3"}</Tex>, <Tex>{"3 \\times 2"}</Tex>, and <Tex>{"3 \\times 3"}</Tex>.
        </p>
        <div className="fact-grid">
          <div className="fact-card">
            <span className="fact-symbol fact-axis" aria-hidden="true" />
            <h4 className="fact-title"><Tex>{"3^2 = 3 \\times 3 = 9"}</Tex></h4>
            <p className="fact-text">
              Base 3, exponent 2. It means two factors of 3 multiplied together.
            </p>
          </div>
          <div className="fact-card">
            <span className="fact-symbol fact-vertex" aria-hidden="true" />
            <h4 className="fact-title"><Tex>{"2^3 = 2 \\times 2 \\times 2 = 8"}</Tex></h4>
            <p className="fact-text">
              Base 2, exponent 3. It means three factors of 2 multiplied together.
            </p>
          </div>
          <div className="fact-card">
            <span className="fact-symbol fact-yint" aria-hidden="true" />
            <h4 className="fact-title"><Tex>{"3 \\times 2 = 6"}</Tex></h4>
            <p className="fact-text">
              Ordinary multiplication: one factor of 3 and one factor of 2. There is no repeated
              multiplication here.
            </p>
          </div>
          <div className="fact-card">
            <span className="fact-symbol fact-root" aria-hidden="true" />
            <h4 className="fact-title"><Tex>{"3 \\times 3 = 9"}</Tex></h4>
            <p className="fact-text">
              This is the repeated multiplication that <Tex>{"3^2"}</Tex> abbreviates. Both have the
              same value, 9, but <Tex>{"3^2"}</Tex> is the power notation.
            </p>
          </div>
        </div>
        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">≠</span>
          <div>
            <p className="callout-title">The exponent is not a multiplier</p>
            <p className="callout-text">
              <RichText text="$3^2 = 9$, but $3 \times 2 = 6$. Also $3^2 = 9$ while $2^3 = 8$: changing which number is the base changes the value. Always ask: what is the base, and how many copies are multiplied?" />
            </p>
          </div>
        </div>
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Exponent rules, and why they work</h2>
        </div>

        <p className="prose">
          The rules below are not separate facts to memorize. Each one follows from what an exponent
          means. Read the reason first, then follow the worked example, then try the practice question
          for that rule.
        </p>

        <div className="callout callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Domain conventions used in this lesson</p>
            <p className="callout-text">
              <RichText text="For positive integer exponents, the rules work for every real base (with division by zero excluded). For general real exponents — including fractional and irrational exponents — we take the base to be positive ($a > 0$). A zero base is excluded wherever a negative exponent would require division by zero. These conditions keep every expression a real number." />
            </p>
          </div>
        </div>

        <div className="rule-list">
          {RULES.map((rule) => (
            <article key={rule.id} className="rule-card" aria-labelledby={`rule-${rule.id}-title`}>
              <header className="rule-head">
                <span className="rule-index">{rule.number}</span>
                <div className="rule-head-main">
                  <h3 id={`rule-${rule.id}-title`} className="rule-title">{rule.name}</h3>
                  <div className="rule-formula"><Tex display>{rule.formula}</Tex></div>
                </div>
              </header>

              <div className="rule-block">
                <h4 className="rule-label">Why it works</h4>
                <p className="rule-text"><RichText text={rule.why} /></p>
              </div>

              <div className="rule-split">
                <div className="rule-block">
                  <h4 className="rule-label">Worked example</h4>
                  <div className="rule-example"><Tex display>{rule.exampleTex}</Tex></div>
                  <p className="rule-text"><RichText text={rule.exampleNote} /></p>
                </div>
                <div className="rule-block rule-domain">
                  <h4 className="rule-label">Domain watch</h4>
                  <p className="rule-text"><RichText text={rule.domain} /></p>
                </div>
              </div>

              <NumericPractice questions={[rule.practice]} compact />
            </article>
          ))}
        </div>
      </div>

      {/* Part C */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part C</span>
          <h2 className="block-title">Exponential functions</h2>
        </div>

        <p className="prose">
          A rule like <Tex>{"2^3"}</Tex> uses one fixed exponent. Now let the exponent be the input.
          A function with the variable in the exponent is called an <strong>exponential function</strong>.
        </p>
        <Tex display className="formula-panel">{"f(x) = a^x, \\qquad a > 0, \\quad a \\ne 1"}</Tex>
        <p className="prose">
          The number <Tex>{"a"}</Tex> is the base, and it stays fixed. The input <Tex>{"x"}</Tex> is the
          exponent. Because the exponent is the variable, the output multiplies by the same factor
          every time <Tex>{"x"}</Tex> increases by 1. That is what makes an exponential function grow
          or shrink so quickly.
        </p>

        <div className="split-panel">
          <div className="info-card">
            <h3 className="panel-title">Why must the base be positive?</h3>
            <p className="rule-text">
              <RichText text="If $x$ can be any real number, expressions like $(-2)^{1/2} = \sqrt{-2}$ are not real numbers. A negative base does not give a real-valued function for all real inputs. Requiring $a > 0$ makes $a^x$ defined and positive for every real $x$." />
            </p>
          </div>
          <div className="info-card">
            <h3 className="panel-title">Why can the base not be 1?</h3>
            <p className="rule-text">
              <RichText text="If $a = 1$, then $1^x = 1$ for every $x$. The graph is a horizontal line, the output never changes, and different inputs give the same output. It is not one-to-one, so it has no logarithm inverse. (A base of $0$ also fails: $0^x$ is $0$ for $x>0$ and undefined for $x \le 0$.)" />
            </p>
          </div>
        </div>

        <h3 className="sub-title">Exponential growth and exponential decay</h3>
        <p className="prose">
          The size of the base compared with 1 decides whether the function grows or decays. When{" "}
          <Tex>{"a > 1"}</Tex>, multiplying by <Tex>{"a"}</Tex> makes the output larger at every step:
          this is <strong>exponential growth</strong>. When <Tex>{"0 < a < 1"}</Tex>, multiplying by{" "}
          <Tex>{"a"}</Tex> makes the output smaller at every step: this is <strong>exponential decay</strong>.
        </p>

        <div className="split-panel">
          <div className="info-card">
            <span className="pill pill-accent">Growth · base 2</span>
            <h3 className="panel-title"><Tex>{"f(x) = 2^x"}</Tex></h3>
            <p className="rule-text">
              Each step to the right doubles the output: <Tex>{"1, 2, 4, 8, 16, \\dots"}</Tex>. As{" "}
              <Tex>{"x"}</Tex> moves left, the output is halved each time and approaches 0 without
              ever reaching it.
            </p>
          </div>
          <div className="info-card">
            <span className="pill pill-accent">Decay · base 1/2</span>
            <h3 className="panel-title"><Tex>{"g(x) = \\left(\\frac{1}{2}\\right)^x"}</Tex></h3>
            <p className="rule-text">
              Each step to the right halves the output: <Tex>{"1, \\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\dots"}</Tex>.
              Because <Tex>{"\\left(\\frac{1}{2}\\right)^x = 2^{-x}"}</Tex>, this is the mirror image of{" "}
              <Tex>{"2^x"}</Tex> across the y-axis.
            </p>
          </div>
        </div>

        <div className="split-panel">
          <div className="table-scroll">
            <table className="values-table">
              <caption>Comparing f(x) = 2ˣ and g(x) = (1/2)ˣ</caption>
              <thead>
                <tr>
                  <th scope="col"><Tex>{"x"}</Tex></th>
                  <th scope="col"><Tex>{"-2"}</Tex></th>
                  <th scope="col"><Tex>{"-1"}</Tex></th>
                  <th scope="col"><Tex>{"0"}</Tex></th>
                  <th scope="col"><Tex>{"1"}</Tex></th>
                  <th scope="col"><Tex>{"2"}</Tex></th>
                  <th scope="col"><Tex>{"3"}</Tex></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row"><Tex>{"2^x"}</Tex></th>
                  <td><Tex>{"\\frac{1}{4}"}</Tex></td>
                  <td><Tex>{"\\frac{1}{2}"}</Tex></td>
                  <td>1</td>
                  <td>2</td>
                  <td>4</td>
                  <td>8</td>
                </tr>
                <tr>
                  <th scope="row"><Tex>{"\\left(\\frac{1}{2}\\right)^x"}</Tex></th>
                  <td>4</td>
                  <td>2</td>
                  <td>1</td>
                  <td><Tex>{"\\frac{1}{2}"}</Tex></td>
                  <td><Tex>{"\\frac{1}{4}"}</Tex></td>
                  <td><Tex>{"\\frac{1}{8}"}</Tex></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="info-card">
            <h3 className="panel-title">Features shared by every exponential function</h3>
            <ul className="summary-list">
              <li><RichText text="Domain: every real number. You can raise a positive base to any real power." /></li>
              <li><RichText text="Range: $y > 0$. A positive base raised to any real power is always positive." /></li>
              <li><RichText text="y-intercept: $(0, 1)$, because $a^0 = 1$ for every allowed base." /></li>
              <li><RichText text="Horizontal asymptote: $y = 0$. The graph approaches the x-axis but never touches or crosses it." /></li>
            </ul>
          </div>
        </div>

        <h3 className="sub-title">Linear growth compared with exponential growth</h3>
        <p className="prose">
          A linear function adds the same amount each step. An exponential function multiplies by the
          same factor each step. At first the two can look similar, but repeated multiplication
          eventually overtakes repeated addition by a huge margin.
        </p>

        <div className="split-panel">
          <div className="table-scroll">
            <table className="values-table">
              <caption>Adding 2 each step vs multiplying by 2 each step</caption>
              <thead>
                <tr>
                  <th scope="col"><Tex>{"x"}</Tex></th>
                  <th scope="col">0</th>
                  <th scope="col">1</th>
                  <th scope="col">2</th>
                  <th scope="col">3</th>
                  <th scope="col">4</th>
                  <th scope="col">5</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Linear: <Tex>{"2x"}</Tex></th>
                  <td>0</td>
                  <td>2</td>
                  <td>4</td>
                  <td>6</td>
                  <td>8</td>
                  <td>10</td>
                </tr>
                <tr>
                  <th scope="row">Exponential: <Tex>{"2^x"}</Tex></th>
                  <td>1</td>
                  <td>2</td>
                  <td>4</td>
                  <td>8</td>
                  <td>16</td>
                  <td>32</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figure className="growth-figure">
            <div className="dark-canvas growth-canvas">
              <GrowthComparisonPlot />
            </div>
            <figcaption className="figure-caption">
              The lines cross at <Tex>{"x = 1"}</Tex> and <Tex>{"x = 2"}</Tex>. After that, the
              exponential graph <Tex>{"y = 2^x"}</Tex> rises far faster than the straight line{" "}
              <Tex>{"y = 2x"}</Tex>.
            </figcaption>
          </figure>
        </div>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">≠</span>
          <div>
            <p className="callout-title">Power function or exponential function?</p>
            <p className="callout-text">
              <RichText text="In $f(x) = a^x$, the base is fixed and the exponent is the variable: this is exponential. In $g(x) = x^2$, the exponent is fixed and the base is the variable: this is a power (quadratic) function. The two families behave very differently. You will meet the exponential graphs again in the Interactive Logarithm Lab." />
            </p>
          </div>
        </div>
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Understanding Exponents</h3>
        <ul className="summary-list">
          <li><RichText text="A power $a^n$ means repeated multiplication of the base $a$. The exponent $n$ counts the factors and is not a multiplier." /></li>
          <li><RichText text="The product, quotient, power-of-a-power, and power-of-a-product rules all come from counting or regrouping factors. Zero, negative, and fractional exponents extend those same rules consistently." /></li>
          <li><RichText text="Domains matter: $a \ne 0$ is needed for zero and negative exponents; even roots need nonnegative inputs; general real exponents require $a > 0$." /></li>
          <li><RichText text="An exponential function $f(x) = a^x$ needs $a > 0$ and $a \ne 1$. It grows when $a > 1$, decays when $0 < a < 1$, and always has y-intercept $(0, 1)$ and horizontal asymptote $y = 0$." /></li>
        </ul>
      </div>
    </section>
  );
}
