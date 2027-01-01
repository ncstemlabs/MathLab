"use client";

import { ConversionActivity } from "@/components/lesson/exponents/ConversionActivity";
import { Math as Tex, RichText } from "@/components/ui/Math";

const POWER_TABLE = [
  { n: "1", value: "2" },
  { n: "10", value: "2.5937" },
  { n: "100", value: "2.7048" },
  { n: "1000", value: "2.7169" },
  { n: "1,000,000", value: "2.71828" },
];

export function DiscoverySection() {
  return (
    <section className="lesson-section discovery-section" aria-labelledby="discover-title">
      <header className="part-header">
        <p className="eyebrow">02 — Discovering Logarithms</p>
        <h1 id="discover-title" className="part-title">Discovering Logarithms</h1>
        <p className="part-lead">
          A logarithm is not a new kind of arithmetic. It is a question about an exponent. Once you
          see the question behind the notation, logarithms become a clear and useful tool.
        </p>
      </header>

      {/* Opening question */}
      <div className="general-form-card discovery-hook">
        <p className="general-form-label">Start with a question</p>
        <h2 className="discovery-question">
          If 2 raised to some power equals 8, what is that power?
        </h2>
        <div className="discovery-reveal">
          <Tex display>{"2^? = 8"}</Tex>
          <span className="discovery-arrow" aria-hidden="true">→</span>
          <Tex display>{"2^3 = 8"}</Tex>
        </div>
        <p className="prose">
          The power is 3, because <Tex>{"2 \\times 2 \\times 2 = 8"}</Tex>. Writing that answer as a
          logarithm gives a new symbol for the same statement:
        </p>
        <div className="equivalence-card">
          <Tex display>{"2^3 = 8 \\quad \\Longleftrightarrow \\quad \\log_2(8) = 3"}</Tex>
          <p className="equivalence-caption">
            We read <Tex>{"\\log_2(8) = 3"}</Tex> as &ldquo;log base 2 of 8 equals 3.&rdquo; It means
            exactly the same thing as <Tex>{"2^3 = 8"}</Tex>.
          </p>
        </div>
      </div>

      {/* Central intuition */}
      <div className="intuition-card">
        <span className="intuition-label">The central idea</span>
        <p className="intuition-question">
          A logarithm answers the question:
        </p>
        <p className="intuition-quote">
          What exponent do I need to raise this base to in order to get this number?
        </p>
        <div className="intuition-formula">
          <Tex display>{"\\log_b(x) = y \\quad \\Longleftrightarrow \\quad b^y = x"}</Tex>
        </div>
        <p className="intuition-note">
          <RichText text="Here $b$ is the base, $x$ is the argument (the number you want to reach), and $y$ is the logarithm (the exponent you need). Every fact in this lesson comes back to this one sentence." />
        </p>
      </div>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">Understanding logarithmic notation</h2>
        </div>

        <p className="prose">
          The notation <Tex>{"\\log_b(x) = y"}</Tex> has three parts. Read it from the inside out:
          the small <Tex>{"b"}</Tex> is the base, the number in parentheses is the argument, and the
          answer <Tex>{"y"}</Tex> is the logarithm — the exponent on the base.
        </p>

        <div className="general-form-card">
          <p className="general-form-label">Logarithmic form and exponential form</p>
          <Tex display className="general-form-equation">{"\\log_b(x) = y \\quad \\Longleftrightarrow \\quad b^y = x"}</Tex>
          <div className="component-grid">
            <div className="component-card">
              <span className="component-symbol"><Tex>{"b"}</Tex></span>
              <p className="component-name">Base</p>
              <p className="component-desc">
                The number that is raised to a power. It sits below the line in <Tex>{"\\log_b"}</Tex>.
              </p>
            </div>
            <div className="component-card">
              <span className="component-symbol"><Tex>{"x"}</Tex></span>
              <p className="component-name">Argument</p>
              <p className="component-desc">
                The number you want to reach. It goes inside the parentheses in <Tex>{"\\log_b(x)"}</Tex>.
              </p>
            </div>
            <div className="component-card">
              <span className="component-symbol"><Tex>{"y"}</Tex></span>
              <p className="component-name">Logarithm (result)</p>
              <p className="component-desc">
                The exponent you need. It is the value of the logarithm, and it becomes the exponent
                in <Tex>{"b^y = x"}</Tex>.
              </p>
            </div>
          </div>
          <p className="general-form-example">
            <RichText text="Some books write $\log_b x$ without parentheses. It means the same as $\log_b(x)$: the argument is $x$." />
          </p>
        </div>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">?</span>
          <div>
            <p className="callout-title">Ask the question every time</p>
            <p className="callout-text">
              <RichText text="Instead of memorizing a rule, ask: **base to what power gives the argument?** For $\log_3(81)$: 3 to what power gives 81? Since $3^4 = 81$, the answer is 4." />
            </p>
          </div>
        </div>

        <h3 className="sub-title">Worked examples</h3>
        <p className="prose">
          Each logarithm below is checked by converting it back into exponential form. The conversion
          is the proof that the answer is correct.
        </p>

        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Logarithm</th>
                <th scope="col">The question</th>
                <th scope="col">Check in exponential form</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row"><Tex>{"\\log_2(8) = 3"}</Tex></th>
                <td>2 to what power gives 8?</td>
                <td><Tex>{"2^3 = 2 \\times 2 \\times 2 = 8"}</Tex></td>
              </tr>
              <tr>
                <th scope="row"><Tex>{"\\log_3(81) = 4"}</Tex></th>
                <td>3 to what power gives 81?</td>
                <td><Tex>{"3^4 = 3 \\times 3 \\times 3 \\times 3 = 81"}</Tex></td>
              </tr>
              <tr>
                <th scope="row"><Tex>{"\\log_{10}(100) = 2"}</Tex></th>
                <td>10 to what power gives 100?</td>
                <td><Tex>{"10^2 = 10 \\times 10 = 100"}</Tex></td>
              </tr>
              <tr>
                <th scope="row"><Tex>{"\\log_5(1) = 0"}</Tex></th>
                <td>5 to what power gives 1?</td>
                <td><Tex>{"5^0 = 1"}</Tex> (any nonzero base to the power 0 is 1)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="split-panel">
          <div className="info-card">
            <h3 className="panel-title">Logarithms can be zero, negative, or not whole numbers</h3>
            <ul className="summary-list">
              <li><RichText text="$\log_5(1) = 0$, because $5^0 = 1$." /></li>
              <li><RichText text="$\log_2\!\left(\frac{1}{2}\right) = -1$, because $2^{-1} = \frac{1}{2}$. A negative logarithm is allowed; a negative argument is not." /></li>
              <li><RichText text="$\log_2(3) \approx 1.5850$, because $2^{1.5850} \approx 3$. The exponent does not need to be a whole number." /></li>
            </ul>
          </div>
          <div className="callout callout-warn discovery-domain">
            <span className="callout-mark" aria-hidden="true">!</span>
            <div>
              <p className="callout-title">Which values are allowed?</p>
              <p className="callout-text">
                <RichText text="For a real logarithm $\log_b(x)$: the base must satisfy $b > 0$ and $b \ne 1$, and the argument must satisfy $x > 0$. A positive base raised to any real power is always positive, so it can never equal 0 or a negative number. Also $1^y = 1$ for every $y$, so base 1 can never produce anything except 1. Expressions like $\log_2(0)$, $\log_2(-8)$, and $\log_1(8)$ are undefined as real numbers." />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Converting between forms</h2>
        </div>

        <p className="prose">
          Converting between exponential and logarithmic form is the most useful skill in this lesson.
          Notice what moves: the <strong>base stays the base</strong>. The result of the power becomes
          the argument of the logarithm, and the exponent becomes the logarithm&apos;s value.
        </p>

        <div className="swap-panel" aria-label="How the parts move between forms">
          <div className="swap-row">
            <span className="swap-label">Exponential</span>
            <div className="swap-equation"><Tex display>{"4^3 = 64"}</Tex></div>
            <span className="swap-roles"><Tex>{"4 = \\text{base}"}</Tex>, <Tex>{"3 = \\text{exponent}"}</Tex>, <Tex>{"64 = \\text{result}"}</Tex></span>
          </div>
          <span className="swap-arrow" aria-hidden="true">↕</span>
          <div className="swap-row">
            <span className="swap-label">Logarithmic</span>
            <div className="swap-equation"><Tex display>{"\\log_4(64) = 3"}</Tex></div>
            <span className="swap-roles"><Tex>{"4 = \\text{base}"}</Tex>, <Tex>{"64 = \\text{argument}"}</Tex>, <Tex>{"3 = \\text{logarithm}"}</Tex></span>
          </div>
        </div>

        <p className="prose">
          Try the activity below. First you will convert exponential equations into logarithmic form.
          Then the activity reverses direction and asks you to convert logarithmic equations back into
          exponential form. Every answer comes with an explanation.
        </p>

        <ConversionActivity />
      </div>

      {/* Part C */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part C</span>
          <h2 className="block-title">Special logarithms: base 10 and base e</h2>
        </div>

        <p className="prose">
          Two bases appear so often that they have their own short names: base 10 and base{" "}
          <Tex>{"e"}</Tex>. Your calculator normally has one key for each.
        </p>

        <div className="special-log-grid">
          <article className="info-card special-log-card">
            <span className="pill pill-accent">Common logarithm</span>
            <h3 className="panel-title"><Tex>{"\\log(x) = \\log_{10}(x)"}</Tex></h3>
            <p className="rule-text">
              <RichText text="When no base is written, $\log$ means base 10. Base 10 matches our decimal number system, so common logarithms are convenient for powers of ten and for scales such as pH and decibels." />
            </p>
            <div className="special-log-values">
              <Tex>{"\\log(1) = 0"}</Tex>
              <Tex>{"\\log(10) = 1"}</Tex>
              <Tex>{"\\log(100) = 2"}</Tex>
              <Tex>{"\\log(1000) = 3"}</Tex>
            </div>
          </article>

          <article className="info-card special-log-card">
            <span className="pill pill-accent">Natural logarithm</span>
            <h3 className="panel-title"><Tex>{"\\ln(x) = \\log_e(x)"}</Tex></h3>
            <p className="rule-text">
              <RichText text="$\ln$ is the logarithm with base $e$, where $e \approx 2.71828$. It is called the natural logarithm because $e$ appears naturally in continuous growth and decay. In science and calculus, $\ln$ is the standard logarithm." />
            </p>
            <div className="special-log-values">
              <Tex>{"\\ln(1) = 0"}</Tex>
              <Tex>{"\\ln(e) = 1"}</Tex>
              <Tex>{"\\ln(e^2) = 2"}</Tex>
              <Tex>{"\\ln(e^3) = 3"}</Tex>
            </div>
          </article>
        </div>

        <h3 className="sub-title">What is e?</h3>
        <p className="prose">
          You do not need advanced mathematics to understand <Tex>{"e"}</Tex>. Like <Tex>{"\\pi"}</Tex>, it
          is a fixed irrational number: its decimal digits go on forever without repeating. It comes
          from a question about repeated growth. Imagine a quantity that is multiplied by{" "}
          <Tex>{"\\left(1 + \\frac{1}{n}\\right)"}</Tex> a total of <Tex>{"n"}</Tex> times. As{" "}
          <Tex>{"n"}</Tex> gets larger, the result approaches <Tex>{"e"}</Tex>.
        </p>

        <div className="split-panel">
          <div className="table-scroll">
            <table className="values-table">
              <caption>Approaching e = 2.718281828… as n grows</caption>
              <thead>
                <tr>
                  <th scope="col"><Tex>{"n"}</Tex></th>
                  <th scope="col"><Tex>{"\\left(1 + \\frac{1}{n}\\right)^n"}</Tex></th>
                </tr>
              </thead>
              <tbody>
                {POWER_TABLE.map((row) => (
                  <tr key={row.n}>
                    <td>{row.n}</td>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="info-card">
            <h3 className="panel-title">Why e and ln are useful</h3>
            <ul className="summary-list">
              <li><RichText text="$e$ is the base that turns repeated growth into smooth, continuous growth. Models such as $A = Pe^{rt}$ use it." /></li>
              <li><RichText text="$\ln(x)$ undoes $e^x$: $\ln(e^x) = x$. This makes it the natural tool for solving for an unknown exponent." /></li>
              <li><RichText text="Both $\log$ (base 10) and $\ln$ (base $e$) are available on calculators, so change of base lets us compute logarithms with any base." /></li>
            </ul>
            <div className="e-value-chip">
              <span className="e-value-label">The constant</span>
              <Tex display>{"e \\approx 2.718281828\\ldots"}</Tex>
            </div>
          </div>
        </div>

        <div className="callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">A note on notation</p>
            <p className="callout-text">
              <RichText text="In this lesson, $\log(x)$ with no base written means $\log_{10}(x)$, and $\ln(x)$ means $\log_e(x)$. Some advanced textbooks use $\log$ for the natural logarithm instead. The base is always determined by the convention of the book or calculator you are using." />
            </p>
          </div>
        </div>
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Discovering Logarithms</h3>
        <ul className="summary-list">
          <li><RichText text="A logarithm asks: what exponent on this base produces this number? In symbols, $\log_b(x) = y$ means $b^y = x$." /></li>
          <li><RichText text="For real logarithms, the base must satisfy $b > 0$ and $b \ne 1$, and the argument must satisfy $x > 0$." /></li>
          <li><RichText text="To convert from exponential form, keep the base, move the result into the logarithm, and set the logarithm equal to the exponent." /></li>
          <li><RichText text="Common logarithms use base 10 and are written $\log(x)$. Natural logarithms use base $e \approx 2.71828$ and are written $\ln(x)$." /></li>
        </ul>
      </div>
    </section>
  );
}
