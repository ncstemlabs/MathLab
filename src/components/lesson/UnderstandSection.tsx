"use client";

import { ParabolaPlot, type PlotWindow } from "@/components/graph/ParabolaPlot";
import { Math, RichText } from "@/components/ui/Math";

const GALLERY_SQUARE: PlotWindow = { xMin: -4, xMax:4, yMin: -5, yMax: 5 };
const GALLERY_WIDTH: PlotWindow = { xMin: -4, xMax: 4, yMin: -3, yMax: 8 };
const TABLE_WINDOW: PlotWindow = { xMin: -4, xMax: 4, yMin: -2, yMax: 10 };

function MiniFigure({
  a, b, c, window: win, caption, equation, height = 190,
}: {
  a: number; b: number; c: number; window: PlotWindow; caption: string; equation: string; height?: number;
}) {
  return (
    <figure className="mini-figure">
      <div className="mini-canvas">
        <ParabolaPlot
          a={a} b={b} c={c} window={win} variant="mini" height={height}
          markers="roots" pointLabels={false} axisLine={false}
          ariaLabel={`Graph of ${caption}`}
        />
      </div>
      <figcaption className="mini-caption">
        <span className="mini-equation"><Math>{equation}</Math></span>
        <span className="mini-caption-text">{caption}</span>
      </figcaption>
    </figure>
  );
}

function CaseCard({
  tag, title, equation, points, verdict, verdictClass, para, window: win, caption,
}: {
  tag: string; title: string; equation: string; points: string[]; verdict: string;
  verdictClass: string; para: { a: number; b: number; c: number }; window: PlotWindow; caption: string;
}) {
  return (
    <article className="case-card">
      <div className="case-graph">
        <ParabolaPlot
          a={para.a} b={para.b} c={para.c} window={win} variant="mini" height={185}
          markers="all" pointLabels={false}
          ariaLabel={`Graph of ${caption}`}
          className="case-plot"
        />
      </div>
      <div className="case-body">
        <span className="case-tag">{tag}</span>
        <h4 className="case-title">{title}</h4>
        <Math display className="case-equation">{equation}</Math>
        <ul className="case-points">
          {points.map((point) => (
            <li key={point}><RichText text={point} /></li>
          ))}
        </ul>
        <span className={`case-verdict ${verdictClass}`}><RichText text={verdict} /></span>
      </div>
    </article>
  );
}

export function UnderstandSection() {
  return (
    <section className="lesson-section" aria-labelledby="understand-title">
      <header className="part-header">
        <p className="eyebrow">01 — Understand</p>
        <h1 id="understand-title" className="part-title">What is a quadratic?</h1>
        <p className="part-lead">
          A quadratic is a question about a squared quantity. In this part you will learn what makes an
          equation quadratic, how quadratic functions draw parabolas, and what the roots of an equation
          look like on a graph.
        </p>
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* PART A                                                            */}
      {/* ---------------------------------------------------------------- */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">What are quadratics?</h2>
        </div>

        <p className="prose">
          <strong>An equation</strong> is a statement that two expressions have the same value. The
          equation <Math>{"x + 3 = 7"}</Math> says that <Math>{"x + 3"}</Math> and <Math>{"7"}</Math>{" "}
          are equal. To <strong>solve</strong> an equation means to find every value of the variable
          that makes the statement true. For <Math>{"x + 3 = 7"}</Math>, the only solution is{" "}
          <Math>{"x = 4"}</Math>, because <Math>{"4 + 3 = 7"}</Math>.
        </p>

        <h3 className="sub-title">Exponents count repeated multiplication</h3>
        <p className="prose">
          In the expression <Math>{"x^2"}</Math>, the small 2 is an <strong>exponent</strong>. An
          exponent tells you how many copies of the base are multiplied together:
        </p>
        <div className="equation-row">
          <Math display>{"x^2 = x \\cdot x"}</Math>
          <Math display>{"x^3 = x \\cdot x \\cdot x"}</Math>
          <Math display>{"x^1 = x"}</Math>
        </div>
        <p className="prose">
          The exponent is not a multiplier. <Math>{"x^2"}</Math> does not mean <Math>{"2x"}</Math>; it
          means <Math>{"x"}</Math> multiplied by itself. If <Math>{"x = 5"}</Math>, then{" "}
          <Math>{"x^2 = 25"}</Math>, while <Math>{"2x = 10"}</Math>.
        </p>

        <div className="callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Degree</p>
            <p className="callout-text">
              The <strong>degree</strong> of an equation in one variable is the highest power of that
              variable. The equation <Math>{"3x - 5 = 0"}</Math> has degree 1. The equation{" "}
              <Math>{"x^2 - 4 = 0"}</Math> has degree 2.
            </p>
          </div>
        </div>

        <h3 className="sub-title">What makes an equation quadratic?</h3>
        <p className="prose">
          A <strong>quadratic equation</strong> is a polynomial equation in one variable whose highest
          power is 2. The word comes from the Latin <em>quadratus</em>, meaning &ldquo;made square&rdquo;.
          The highest exponent must be exactly 2, and its coefficient must not be zero. That squared
          term is what makes a quadratic behave differently from a linear equation. There are no{" "}
          <Math>{"x^3"}</Math> or higher terms, and the variable never appears in a denominator or
          under a square root.
        </p>

        <div className="general-form-card">
          <p className="general-form-label">General form of a quadratic equation</p>
          <Math display className="general-form-equation">{"ax^2 + bx + c = 0, \\qquad a \\ne 0"}</Math>
          <div className="component-grid">
            <div className="component-card">
              <span className="component-symbol"><Math>{"a"}</Math></span>
              <p className="component-name">Coefficient of the squared term</p>
              <p className="component-desc">
                Multiplies <Math>{"x^2"}</Math>. It controls how wide the parabola is and whether it
                opens upward or downward. It cannot be zero.
              </p>
            </div>
            <div className="component-card">
              <span className="component-symbol"><Math>{"b"}</Math></span>
              <p className="component-name">Coefficient of the linear term</p>
              <p className="component-desc">
                Multiplies <Math>{"x"}</Math>. It helps set where the vertex sits and where the axis of
                symmetry lies. It can be zero.
              </p>
            </div>
            <div className="component-card">
              <span className="component-symbol"><Math>{"c"}</Math></span>
              <p className="component-name">Constant term</p>
              <p className="component-desc">
                The term with no <Math>{"x"}</Math>. It tells you where the parabola crosses the
                y-axis, at <Math>{"(0, c)"}</Math>. It can be zero.
              </p>
            </div>
          </div>
          <p className="general-form-example">
            <RichText text="Example: in $3x^2 - 5x + 2 = 0$, we have $a = 3$, $b = -5$, and $c = 2$. The minus sign belongs to the coefficient $b$." />
          </p>
        </div>

        <div className="callout callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Why must a ≠ 0?</p>
            <p className="callout-text">
              <RichText text="If $a = 0$, the $x^2$ term vanishes: $0x^2 + bx + c$ becomes just $bx + c$. For example, $0x^2 + 3x - 1 = 0$ is really $3x - 1 = 0$, a linear equation. Without the squared term, the equation is no longer quadratic. The values of $b$ and $c$, however, may be zero: $x^2 - 9 = 0$ and $-2x^2 + x = 0$ are both quadratic." />
            </p>
          </div>
        </div>

        <h3 className="sub-title">Linear vs quadratic</h3>
        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Linear equation</th>
                <th scope="col">Quadratic equation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Highest power</th>
                <td>1</td>
                <td>2</td>
              </tr>
              <tr>
                <th scope="row">General form</th>
                <td><Math>{"ax + b = 0"}</Math>, <Math>{"a \\ne 0"}</Math></td>
                <td><Math>{"ax^2 + bx + c = 0"}</Math>, <Math>{"a \\ne 0"}</Math></td>
              </tr>
              <tr>
                <th scope="row">Graph</th>
                <td>A straight line</td>
                <td>A parabola (a U-shaped curve)</td>
              </tr>
              <tr>
                <th scope="row">Real solutions</th>
                <td>Exactly one</td>
                <td>Zero, one, or two</td>
              </tr>
              <tr>
                <th scope="row">Example</th>
                <td><Math>{"2x - 6 = 0"}</Math> gives <Math>{"x = 3"}</Math></td>
                <td><Math>{"x^2 - 4 = 0"}</Math> gives <Math>{"x = 2"}</Math> or <Math>{"x = -2"}</Math></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="sub-title">Examples and non-examples</h3>
        <ul className="check-list">
          {[
            { ok: true, text: "$4x^2 - 3x + 7 = 0$ is quadratic: the highest power of $x$ is 2, with $a = 4$, $b = -3$, and $c = 7$." },
            { ok: true, text: "$x^2 = 16$ is quadratic: subtract 16 from both sides to write it in general form as $x^2 - 16 = 0$, so $a = 1$, $b = 0$, and $c = -16$." },
            { ok: true, text: "$2x^2 = 5x - 3$ is quadratic: rearrange to $2x^2 - 5x + 3 = 0$, with $a = 2$, $b = -5$, and $c = 3$." },
            { ok: false, text: "$5x + 2 = 0$ is not quadratic: the highest power of $x$ is 1, so it is linear." },
            { ok: false, text: "$x^3 - 2x^2 + x = 0$ is not quadratic: the highest power is 3, so it is cubic." },
            { ok: false, text: "$\\frac{2}{x^2} + x = 0$ is not quadratic: $x$ is in the denominator, so it is not a polynomial equation." },
            { ok: false, text: "$\\sqrt{x} + x = 0$ is not quadratic: the variable is under a square root, so it is not a polynomial equation." },
            { ok: false, text: "$0x^2 + 3x - 1 = 0$ is not quadratic: $a = 0$, so the $x^2$ term disappears and the equation is really $3x - 1 = 0$." },
          ].map((item, index) => (
            <li key={index} className={`check-item ${item.ok ? "is-yes" : "is-no"}`}>
              <span className="check-badge" aria-label={item.ok ? "Quadratic" : "Not quadratic"}>
                {item.ok ? "✓" : "✕"}
              </span>
              <span><RichText text={item.text} /></span>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* PART B                                                            */}
      {/* ---------------------------------------------------------------- */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Understanding parabolas</h2>
        </div>

        <p className="prose">
          Replace the &ldquo;= 0&rdquo; with a name for the output, and a quadratic equation becomes a{" "}
          <strong>quadratic function</strong>:
        </p>
        <Math display className="formula-panel">{"f(x) = ax^2 + bx + c"}</Math>
        <p className="prose">
          A function is a rule. You give it an input <Math>{"x"}</Math>, and it gives back exactly one
          output <Math>{"f(x)"}</Math>. For example, for <Math>{"f(x) = x^2 - 2x - 3"}</Math>, the
          input <Math>{"x = 4"}</Math> gives the output <Math>{"f(4) = 16 - 8 - 3 = 5"}</Math>. When
          you plot every input together with its output as the point <Math>{"(x, f(x))"}</Math>, the
          points form a curve called a parabola.
        </p>

        <div className="callout">
          <span className="callout-mark" aria-hidden="true">≠</span>
          <div>
            <p className="callout-title">Equation or function?</p>
            <p className="callout-text">
              <RichText text="A **quadratic function** like $f(x) = x^2 - 2x - 3$ is a rule with a graph. A **quadratic equation** like $x^2 - 2x - 3 = 0$ is a question: for which inputs is the output equal to zero? The solutions are $x = -1$ and $x = 3$. Those same numbers are the x-intercepts of the function's graph." />
            </p>
          </div>
        </div>

        <h3 className="sub-title">What is a parabola?</h3>
        <p className="prose">
          A <strong>parabola</strong> is a smooth curve shaped like a U or an upside-down U. It is
          symmetric: one side is a mirror image of the other. Every quadratic function draws a
          parabola that opens upward or downward, and every parabola of this form comes from a
          quadratic function.
        </p>

        <h3 className="sub-title">Why does it curve?</h3>
        <p className="prose">
          Look at the table of values for <Math>{"f(x) = x^2"}</Math>. Each time <Math>{"x"}</Math>{" "}
          increases by 1, the output changes by a different amount: <Math>{"-1, +1, +3, +5, +7"}</Math>.
          The change is not constant. For a linear function like <Math>{"y = 2x + 1"}</Math>, equal
          steps in <Math>{"x"}</Math> always give equal steps in <Math>{"y"}</Math>, so the graph is
          straight. For a quadratic, the <Math>{"x^2"}</Math> term grows faster as{" "}
          <Math>{"|x|"}</Math> increases: doubling <Math>{"x"}</Math> multiplies <Math>{"x^2"}</Math>{" "}
          by 4. That steadily changing rate of change bends the graph into a curve.
        </p>

        <div className="split-panel">
          <div className="table-scroll">
            <table className="values-table">
              <caption>Values of f(x) = x²</caption>
              <thead>
                <tr>
                  <th scope="col"><Math>{"x"}</Math></th>
                  <th scope="col"><Math>{"f(x)"}</Math></th>
                  <th scope="col">Change in <Math>{"f(x)"}</Math></th>
                </tr>
              </thead>
              <tbody>
                {[
                  [-3, 9, "—"], [-2, 4, "−5"], [-1, 1, "−3"], [0, 0, "−1"],
                  [1, 1, "+1"], [2, 4, "+3"], [3, 9, "+5"],
                ].map(([x, y, diff]) => (
                  <tr key={String(x)}>
                    <td>{x as number}</td>
                    <td>{y as number}</td>
                    <td>{diff as string}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figure className="figure-panel">
            <div className="dark-canvas">
              <ParabolaPlot
                a={1} b={0} c={0} window={TABLE_WINDOW} height={240}
                markers="all" pointLabels={false} axisLine={false}
                ariaLabel="Graph of f of x equals x squared, a U-shaped parabola with its lowest point at the origin."
              />
            </div>
            <figcaption className="figure-caption">
              <Math>{"f(x) = x^2"}</Math> has its turning point at <Math>{"(0, 0)"}</Math>.
            </figcaption>
          </figure>
        </div>

        <h3 className="sub-title">Opening upward or downward</h3>
        <p className="prose">
          The sign of <Math>{"a"}</Math> decides which way the parabola opens. When{" "}
          <Math>{"a > 0"}</Math>, the <Math>{"ax^2"}</Math> term is positive for large positive and
          large negative inputs, so both arms rise: the parabola opens upward like a cup. When{" "}
          <Math>{"a < 0"}</Math>, both arms fall: the parabola opens downward like an arch. The
          parabola below opens downward even though its vertex is above the x-axis.
        </p>
        <div className="gallery gallery-2">
          <MiniFigure a={1} b={0} c={0} window={GALLERY_SQUARE} equation="f(x) = x^2" caption="a = 1 > 0: opens upward" height={200} />
          <MiniFigure a={-1} b={0} c={0} window={GALLERY_SQUARE} equation="f(x) = -x^2" caption="a = −1 < 0: opens downward" height={200} />
        </div>

        <h3 className="sub-title">How a controls the width</h3>
        <p className="prose">
          The size of <Math>{"|a|"}</Math> (the absolute value of <Math>{"a"}</Math>) decides how wide
          the parabola is compared with <Math>{"y = x^2"}</Math>. If <Math>{"|a| > 1"}</Math>, the{" "}
          <Math>{"x^2"}</Math> term grows faster, so the arms rise or fall more steeply and the
          parabola is <strong>narrower</strong>. If <Math>{"0 < |a| < 1"}</Math>, the term grows more
          slowly and the parabola is <strong>wider</strong>. If <Math>{"|a| = 1"}</Math>, it has the
          same width as <Math>{"y = x^2"}</Math>.
        </p>
        <div className="gallery gallery-3">
          <MiniFigure a={2} b={0} c={0} window={GALLERY_WIDTH} equation="f(x) = 2x^2" caption="|a| = 2 > 1: narrower" height={180} />
          <MiniFigure a={1} b={0} c={0} window={GALLERY_WIDTH} equation="f(x) = x^2" caption="|a| = 1: reference width" height={180} />
          <MiniFigure a={0.5} b={0} c={0} window={GALLERY_WIDTH} equation="f(x) = \tfrac{1}{2}x^2" caption="|a| = 0.5 < 1: wider" height={180} />
        </div>

        <h3 className="sub-title">Vertex, axis of symmetry, and intercepts</h3>
        <p className="prose">
          Every parabola has one turning point, called the <strong>vertex</strong>, and one vertical{" "}
          <strong>axis of symmetry</strong> that passes through it. The graph is a mirror image on
          either side of that line. The vertex is the lowest point when the parabola opens upward and
          the highest point when it opens downward.
        </p>

        <figure className="diagram-panel">
          <div className="diagram-head">
            <div>
              <span className="canvas-eyebrow">Anatomy of a parabola</span>
              <Math className="diagram-equation">{"f(x) = x^2 - 2x - 3"}</Math>
            </div>
            <div className="canvas-legend" aria-hidden="true">
              <span><i className="legend-dot dot-vertex" />Vertex</span>
              <span><i className="legend-dot dot-root" />Roots</span>
              <span><i className="legend-dot dot-yint" />y-intercept</span>
            </div>
          </div>
          <ParabolaPlot
            a={1} b={-2} c={-3} markers="all"
            ariaLabel="Graph of f of x equals x squared minus 2 x minus 3. The parabola opens upward with vertex (1, minus 4), axis of symmetry x = 1, roots at minus 1 and 3, and y-intercept minus 3."
          />
        </figure>

        <div className="fact-grid">
          <div className="fact-card">
            <span className="fact-symbol fact-vertex" aria-hidden="true" />
            <h4 className="fact-title">Vertex</h4>
            <p className="fact-text">
              <RichText text="The turning point. Its x-coordinate is always $x = -\dfrac{b}{2a}$. The y-coordinate is the value of the function there." />
            </p>
            <Math className="fact-example">{"x = -\\dfrac{-2}{2(1)} = 1, \\quad f(1) = -4"}</Math>
          </div>
          <div className="fact-card">
            <span className="fact-symbol fact-axis" aria-hidden="true" />
            <h4 className="fact-title">Axis of symmetry</h4>
            <p className="fact-text">
              <RichText text="The vertical line $x = -\dfrac{b}{2a}$ through the vertex. The left and right sides of the parabola mirror each other across it." />
            </p>
            <Math className="fact-example">{"x = 1"}</Math>
          </div>
          <div className="fact-card">
            <span className="fact-symbol fact-yint" aria-hidden="true" />
            <h4 className="fact-title">y-intercept</h4>
            <p className="fact-text">
              <RichText text="Where the graph crosses the y-axis. Put $x = 0$: $f(0) = c$. So the point is always $(0, c)$." />
            </p>
            <Math className="fact-example">{"(0, -3)"}</Math>
          </div>
          <div className="fact-card">
            <span className="fact-symbol fact-root" aria-hidden="true" />
            <h4 className="fact-title">x-intercepts</h4>
            <p className="fact-text">
              <RichText text="Where the graph crosses the x-axis. Put $f(x) = 0$ and solve. These inputs are the roots of the equation." />
            </p>
            <Math className="fact-example">{"(-1, 0) \\text{ and } (3, 0)"}</Math>
          </div>
        </div>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">↗</span>
          <div>
            <p className="callout-title">Minimum and maximum values</p>
            <p className="callout-text">
              <RichText text="When $a > 0$, the vertex is the lowest point, so the **minimum value** of the function is its y-coordinate. When $a < 0$, the vertex is the highest point, so its y-coordinate is the **maximum value**. An upward-opening parabola has no maximum (its arms rise forever), and a downward-opening parabola has no minimum. The extreme value is $c - \dfrac{b^2}{4a}$, reached at $x = -\dfrac{b}{2a}$." />
            </p>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* PART C                                                            */}
      {/* ---------------------------------------------------------------- */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part C</span>
          <h2 className="block-title">Understanding roots</h2>
        </div>

        <p className="prose">
          A <strong>root</strong> of the quadratic equation <Math>{"ax^2 + bx + c = 0"}</Math> (also
          called a <strong>solution</strong> or a <strong>zero</strong>) is a number that makes the
          equation true when you substitute it for <Math>{"x"}</Math>. Geometrically, the roots are
          exactly the <strong>x-intercepts</strong> of the graph of <Math>{"y = ax^2 + bx + c"}</Math>:
          the points where the output is zero.
        </p>
        <p className="prose">
          You can always check a root by substituting it. For <Math>{"x^2 - 2x - 3 = 0"}</Math>:
        </p>
        <div className="equation-row">
          <Math display>{"x = 3: \\quad 3^2 - 2(3) - 3 = 9 - 6 - 3 = 0 \\;\\checkmark"}</Math>
          <Math display>{"x = -1: \\quad (-1)^2 - 2(-1) - 3 = 1 + 2 - 3 = 0 \\;\\checkmark"}</Math>
        </div>
        <p className="prose">
          A parabola can meet the x-axis in three different ways. Each case gives a different number of
          real roots.
        </p>

        <div className="case-grid">
          <CaseCard
            tag="Case 1"
            title="Two distinct real roots"
            equation="x^2 - 2x - 3 = 0"
            points={[
              "Factor: $(x - 3)(x + 1) = 0$.",
              "So $x = 3$ or $x = -1$.",
            ]}
            verdict="The parabola crosses the x-axis twice."
            verdictClass="verdict-two"
            para={{ a: 1, b: -2, c: -3 }}
            window={{ xMin: -4, xMax: 5, yMin: -6, yMax: 4 }}
            caption="y = x squared minus 2 x minus 3, crossing the x-axis twice"
          />
          <CaseCard
            tag="Case 2"
            title="One repeated real root"
            equation="x^2 - 2x + 1 = 0"
            points={[
              "Factor: $(x - 1)^2 = 0$.",
              "So $x = 1$ is the only solution (a repeated root).",
            ]}
            verdict="The parabola touches the x-axis at its vertex."
            verdictClass="verdict-one"
            para={{ a: 1, b: -2, c: 1 }}
            window={{ xMin: -2.5, xMax: 4.5, yMin: -2, yMax: 6 }}
            caption="y = x squared minus 2 x plus 1, touching the x-axis once at x = 1"
          />
          <CaseCard
            tag="Case 3"
            title="No real roots"
            equation="x^2 + 4 = 0"
            points={[
              "Subtract 4: $x^2 = -4$.",
              "No real number squares to a negative number.",
            ]}
            verdict="The parabola never touches the x-axis."
            verdictClass="verdict-none"
            para={{ a: 1, b: 0, c: 4 }}
            window={{ xMin: -4, xMax: 4, yMin: -1, yMax: 9 }}
            caption="y = x squared plus 4, staying above the x-axis"
          />
        </div>

        <p className="prose">
          The third case is important: <strong>not every quadratic equation has a real-number
          solution</strong>. The graph of <Math>{"y = x^2 + 4"}</Math> is a perfectly good parabola, but
          it stays above the x-axis because <Math>{"x^2 \\ge 0"}</Math> for every real number, so{" "}
          <Math>{"x^2 + 4 \\ge 4"}</Math>. Later, in the Experiment section, you will meet the
          discriminant: one number, <Math>{"b^2 - 4ac"}</Math>, that tells you which of these three
          cases you have before you draw anything.
        </p>

        <div className="summary-panel">
          <h3 className="summary-title">Key ideas from Understand</h3>
          <ul className="summary-list">
            <li><RichText text="A quadratic equation can be written as $ax^2 + bx + c = 0$ with $a \ne 0$. Its degree is 2." /></li>
            <li><RichText text="The graph of a quadratic function $f(x) = ax^2 + bx + c$ is a parabola. The sign of $a$ sets the direction, and $|a|$ sets the width." /></li>
            <li><RichText text="The vertex is at $x = -\dfrac{b}{2a}$, on the axis of symmetry. The y-intercept is $(0, c)$." /></li>
            <li><RichText text="Roots are the x-intercepts. A quadratic equation has two, one, or no real roots." /></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
