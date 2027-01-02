"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";

interface LogApplication {
  tag: string;
  title: string;
  scenario: string;
  relationshipTex: string;
  variables: { symbolTex: string; meaning: string }[];
  question: string;
  steps: string[];
  meaning: string;
}

const APPLICATIONS: LogApplication[] = [
  {
    tag: "Growth · Population and money",
    title: "Exponential growth: populations and compound growth",
    scenario:
      "A town has 12,000 residents and grows by about 5% each year. The same type of model describes money that earns a fixed percentage each year: an account that starts with \\$2,000 and earns 4% annual interest, compounded once per year. In both cases, the amount is multiplied by the same factor every year.",
    relationshipTex: "A(t) = A_0(1 + r)^t",
    variables: [
      { symbolTex: "A(t)", meaning: "the population or account value after t years" },
      { symbolTex: "A_0", meaning: "the starting value (12,000 people or \\$2,000)" },
      { symbolTex: "r", meaning: "the annual growth rate as a decimal (0.05 means 5%)" },
      { symbolTex: "t", meaning: "the number of years" },
    ],
    question: "What is the population after 10 years, and what is the account worth after 10 years?",
    steps: [
      "For the town, substitute $A_0 = 12000$, $r = 0.05$, and $t = 10$: $A(10) = 12000(1.05)^{10}$.",
      "Evaluate the power and multiply: $1.05^{10} \\approx 1.6289$, so $A(10) \\approx 12000 \\times 1.6289 \\approx 19{,}547$ people.",
      "For the account, substitute $A_0 = 2000$, $r = 0.04$, and $t = 10$: $A(10) = 2000(1.04)^{10}$.",
      "Evaluate: $1.04^{10} \\approx 1.480244$, so $A(10) \\approx 2000 \\times 1.480244 \\approx 2960.49$. The account is worth about \\$2,960.49.",
    ],
    meaning:
      "After 10 years the town has about 19,547 residents (a rise of about 7,547 people), and the account has grown by about \\$960.49. The town adds more people each year than the year before, because 5% is taken of a larger population. Repeated multiplication by a factor greater than 1 is the signature of exponential growth.",
  },
  {
    tag: "Decay · Radioactive materials",
    title: "Exponential decay: radioactive half-life",
    scenario:
      "Some nuclei are unstable and change into other nuclei over time. The time it takes for half of a radioactive sample to decay is called its half-life. Suppose a sample starts with 80 mg of a substance whose half-life is 8 days.",
    relationshipTex: "A(t) = A_0 \\left(\\frac{1}{2}\\right)^{t/h}",
    variables: [
      { symbolTex: "A(t)", meaning: "the mass remaining after t days, in milligrams" },
      { symbolTex: "A_0", meaning: "the starting mass, 80 mg" },
      { symbolTex: "h", meaning: "the half-life, 8 days" },
      { symbolTex: "t", meaning: "the elapsed time, in days" },
    ],
    question: "How much of the 80 mg sample remains after 24 days?",
    steps: [
      "First find how many half-lives have passed: $\\dfrac{t}{h} = \\dfrac{24}{8} = 3$.",
      "Substitute into the model: $A(24) = 80\\left(\\dfrac{1}{2}\\right)^3$.",
      "Evaluate the power: $\\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8}$. So $A(24) = 80 \\times \\dfrac{1}{8} = 10$ mg.",
      "Check step by step: after 8 days, 40 mg remain; after 16 days, 20 mg remain; after 24 days, 10 mg remain.",
    ],
    meaning:
      "After 24 days, 10 mg remains — one-eighth of the original 80 mg. Each half-life cuts the remaining amount in half. The base 1/2 is between 0 and 1, so the amount decreases exponentially and approaches 0 without ever reaching it in this model.",
  },
  {
    tag: "Chemistry · Acidity",
    title: "pH: measuring acidity on a logarithmic scale",
    scenario:
      "The acidity of a solution is described by its hydrogen-ion concentration, written [H⁺] and measured in moles per litre (mol/L). These concentrations can be extremely small, so chemists use pH, a logarithmic scale, to turn them into convenient numbers.",
    relationshipTex: "\\text{pH} = -\\log_{10}\\!\\left([\\text{H}^+]\\right)",
    variables: [
      { symbolTex: "\\text{pH}", meaning: "the acidity value of the solution" },
      { symbolTex: "[\\text{H}^+]", meaning: "hydrogen-ion concentration in moles per litre (mol/L)" },
    ],
    question:
      "What is the pH of a solution with [H⁺] = 1 × 10⁻⁴ mol/L? How does pH 3 compare with pH 4?",
    steps: [
      "Substitute the concentration into the formula: $\\text{pH} = -\\log_{10}(1 \\times 10^{-4})$.",
      "Because $1 \\times 10^{-4} = 10^{-4}$, the logarithm is $-4$. So $\\text{pH} = -(-4) = 4$.",
      "For comparison, a solution with pH 3 has $[\\text{H}^+] = 10^{-3}$ mol/L, because $-\\log_{10}(10^{-3}) = 3$.",
      "Divide the concentrations: $\\dfrac{10^{-3}}{10^{-4}} = 10$. At 25 °C, pure water has $[\\text{H}^+] = 1 \\times 10^{-7}$ mol/L and pH 7, which is neutral.",
    ],
    meaning:
      "The solution has pH 4. Because pH is logarithmic, a drop of 1 pH unit means the hydrogen-ion concentration is 10 times larger: pH 3 has ten times the hydrogen-ion concentration of pH 4. The logarithm compresses a huge range of concentrations into small, readable numbers.",
  },
  {
    tag: "Sound · Intensity",
    title: "Decibels: a logarithmic scale for sound",
    scenario:
      "Sound intensity is the power carried by a sound wave per square metre, measured in watts per square metre (W/m²). The range from quiet sounds to very loud ones is enormous, so sound intensity level is measured in decibels (dB), a logarithmic scale.",
    relationshipTex: "L = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right)",
    variables: [
      { symbolTex: "L", meaning: "the sound intensity level, in decibels (dB)" },
      { symbolTex: "I", meaning: "the intensity of the sound, in W/m²" },
      { symbolTex: "I_0", meaning: "the reference intensity, $1 \\times 10^{-12}$ W/m²" },
    ],
    question: "What is the sound intensity level of a sound with intensity I = 1 × 10⁻⁶ W/m²?",
    steps: [
      "Divide by the reference intensity: $\\dfrac{I}{I_0} = \\dfrac{1 \\times 10^{-6}}{1 \\times 10^{-12}} = 10^6$.",
      "Take the base-10 logarithm: $\\log_{10}(10^6) = 6$.",
      "Multiply by 10: $L = 10 \\times 6 = 60$ dB.",
      "Check another value: $I = 1 \\times 10^{-5}$ W/m² gives $L = 10\\log_{10}(10^7) = 70$ dB, which is 10 dB higher.",
    ],
    meaning:
      "The sound has an intensity level of 60 dB. Because of the logarithm, an increase of 10 dB means the intensity is 10 times greater, and an increase of 20 dB means 100 times greater. A rise of about 3 dB corresponds to roughly doubling the intensity, because $10\\log_{10}(2) \\approx 3.01$ dB.",
  },
  {
    tag: "Algebra · Solving for time",
    title: "Finding how long exponential growth takes",
    scenario:
      "Suppose you invest \\$1,000 at an annual interest rate of 6%, compounded once per year. You want to know how many years it takes for the investment to double to \\$2,000. This time the unknown is in the exponent, so logarithms are exactly the right tool.",
    relationshipTex: "A = P(1 + r)^t \\quad \\Longrightarrow \\quad t = \\frac{\\log(A/P)}{\\log(1 + r)}",
    variables: [
      { symbolTex: "A", meaning: "the final amount (the target, \\$2,000)" },
      { symbolTex: "P", meaning: "the starting amount (\\$1,000)" },
      { symbolTex: "r", meaning: "the annual interest rate as a decimal (0.06)" },
      { symbolTex: "t", meaning: "the time in years" },
    ],
    question: "How many years does it take for the investment to double?",
    steps: [
      "Substitute the known values: $2000 = 1000(1.06)^t$. Divide both sides by 1000: $2 = 1.06^t$.",
      "Take the logarithm of both sides: $\\log(2) = \\log(1.06^t)$. Use the power rule: $\\log(2) = t\\log(1.06)$.",
      "Divide both sides by $\\log(1.06)$: $t = \\dfrac{\\log(2)}{\\log(1.06)} \\approx \\dfrac{0.3010}{0.0253} \\approx 11.9$ years.",
      "Check: $1.06^{11.9} \\approx 2.00$, so $1000(1.06)^{11.9} \\approx 2000$. The doubling time is about 11.9 years.",
    ],
    meaning:
      "It takes about 11.9 years — almost 12 years — for the investment to double. The logarithm is what makes this possible: it moves the unknown exponent down in front of the logarithm so ordinary algebra can solve for t. This is the same reason logarithms are used to find doubling times, decay times, and how long a population takes to reach a target.",
  },
];

export function LogApplicationsSection() {
  return (
    <section className="lesson-section logapps-section" aria-labelledby="logapps-title">
      <header className="part-header">
        <p className="eyebrow">06 — Real-World Applications</p>
        <h1 id="logapps-title" className="part-title">Real-World Applications</h1>
        <p className="part-lead">
          Logarithms appear wherever a quantity grows or shrinks by a repeated factor, wherever a
          range of values is too wide to read on a normal scale, or wherever the unknown sits in an
          exponent. Here are five accessible examples.
        </p>
      </header>

      <div className="app-list">
        {APPLICATIONS.map((app, index) => (
          <article key={app.title} className="app-card">
            <header className="app-card-head">
              <span className="app-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <span className="app-tag">{app.tag}</span>
                <h2 className="app-title">{app.title}</h2>
              </div>
            </header>

            <div className="app-card-grid">
              <div className="app-story">
                <div className="app-block">
                  <h3 className="app-block-label">The situation</h3>
                  <p className="prose"><RichText text={app.scenario} /></p>
                </div>
                <div className="app-block">
                  <h3 className="app-block-label">The question</h3>
                  <p className="app-question"><RichText text={app.question} /></p>
                </div>
                <div className="app-block">
                  <h3 className="app-block-label">Working through it</h3>
                  <ol className="app-steps">
                    {app.steps.map((step, stepIndex) => (
                      <li key={stepIndex}><RichText text={step} /></li>
                    ))}
                  </ol>
                </div>
              </div>

              <aside className="app-model" aria-label={`Model and meaning for ${app.title}`}>
                <div className="app-model-box">
                  <span className="app-model-label">Mathematical relationship</span>
                  <Tex display className="app-model-equation">{app.relationshipTex}</Tex>
                </div>
                <div className="app-vars">
                  <span className="app-vars-label">What the variables mean</span>
                  <dl>
                    {app.variables.map((variable) => (
                      <div key={variable.symbolTex} className="app-var-row">
                        <dt><Tex>{variable.symbolTex}</Tex></dt>
                        <dd><RichText text={variable.meaning} /></dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="callout app-meaning">
                  <span className="callout-mark" aria-hidden="true">→</span>
                  <div>
                    <p className="callout-title">What the result means</p>
                    <p className="callout-text"><RichText text={app.meaning} /></p>
                  </div>
                </div>
              </aside>
            </div>
          </article>
        ))}
      </div>

      <div className="callout callout-accent">
        <span className="callout-mark" aria-hidden="true">i</span>
        <div>
          <p className="callout-title">Why logarithms matter outside the classroom</p>
          <p className="callout-text">
            <RichText text="Exponential and logarithmic models are simplified descriptions of real situations. Their common thread is a repeated factor: growth multiplies by a factor greater than 1, and decay multiplies by a factor between 0 and 1. Logarithms turn those multiplicative steps into addition and bring unknown exponents down to the ordinary level. That is why the same mathematics describes populations, loans, radioactivity, acidity, sound, and doubling times." />
          </p>
        </div>
      </div>
    </section>
  );
}
