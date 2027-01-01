"use client";

import { ParabolaPlot, type PlotWindow } from "@/components/graph/ParabolaPlot";
import { Math, RichText } from "@/components/ui/Math";

interface Application {
  tag: string;
  title: string;
  scenario: string;
  model: string;
  variables: { symbol: string; meaning: string }[];
  question: string;
  steps: string[];
  graph?: {
    a: number; b: number; c: number; window: PlotWindow; caption: string;
    xLabel: string; yLabel: string;
  };
}

const APPLICATIONS: Application[] = [
  {
    tag: "Physics · Motion",
    title: "Projectile motion and trajectories",
    scenario:
      "A ball is launched upward from a platform. A simplified model gives its height $h$ in meters after $t$ seconds. This model ignores air resistance, which keeps the example clear.",
    model: "h(t) = -4.9t^2 + 19.6t + 1",
    variables: [
      { symbol: "h", meaning: "height of the ball above the ground, in meters" },
      { symbol: "t", meaning: "time after launch, in seconds" },
    ],
    question: "When does the ball reach its maximum height, and how high is it?",
    steps: [
      "The graph is a parabola that opens downward because $a = -4.9 < 0$. Its highest point is the vertex.",
      "The time at the vertex is $t = -\\dfrac{b}{2a} = -\\dfrac{19.6}{2(-4.9)} = 2$ seconds.",
      "Substitute $t = 2$: $h(2) = -4.9(2)^2 + 19.6(2) + 1 = -19.6 + 39.2 + 1 = 20.6$ meters.",
      "The ball reaches its maximum height of $20.6$ meters two seconds after launch.",
    ],
    graph: {
      a: -4.9, b: 19.6, c: 1,
      window: { xMin: -0.5, xMax: 4.8, yMin: -2, yMax: 24 },
      caption: "Height of the ball against time. The vertex is the highest point.",
      xLabel: "time t (seconds)", yLabel: "height h (meters)",
    },
  },
  {
    tag: "Optimization",
    title: "Maximum and minimum problems",
    scenario:
      "Some of the most useful questions in mathematics ask for the best possible value. For example: two numbers add up to 12. What is the largest product they can have?",
    model: "P(x) = x(12 - x) = -x^2 + 12x",
    variables: [
      { symbol: "x", meaning: "the first number; the second number is 12 − x" },
      { symbol: "P", meaning: "the product of the two numbers" },
    ],
    question: "Which pair of numbers gives the largest product?",
    steps: [
      "Let the first number be $x$. Then the second is $12 - x$, so the product is $P(x) = x(12 - x) = -x^2 + 12x$.",
      "The graph opens downward because $a = -1 < 0$, so the maximum product is at the vertex.",
      "The vertex is at $x = -\\dfrac{b}{2a} = -\\dfrac{12}{2(-1)} = 6$. The second number is also $12 - 6 = 6$.",
      "The product is $P(6) = 6 \\cdot 6 = 36$. Splitting 12 into 6 and 6 gives the largest product.",
    ],
  },
  {
    tag: "Geometry · Design",
    title: "Area optimization",
    scenario:
      "A gardener has 20 meters of fencing and one straight wall. They want to fence a rectangular garden using the wall as one side, with fencing on the other three sides. What dimensions give the largest possible area?",
    model: "A(x) = x(20 - 2x) = -2x^2 + 20x",
    variables: [
      { symbol: "x", meaning: "length of each side perpendicular to the wall, in meters" },
      { symbol: "20 - 2x", meaning: "length of the side parallel to the wall, in meters" },
      { symbol: "A", meaning: "enclosed area, in square meters" },
    ],
    question: "What is the largest area the gardener can enclose?",
    steps: [
      "Two sides of length $x$ use $2x$ meters of fence. The third side has length $20 - 2x$ meters. We need $0 < x < 10$ so that this side has positive length.",
      "Area $= x(20 - 2x) = 20x - 2x^2 = -2x^2 + 20x$.",
      "This parabola opens downward, so the vertex gives the maximum: $x = -\\dfrac{b}{2a} = -\\dfrac{20}{2(-2)} = 5$.",
      "The third side is $20 - 2(5) = 10$ meters. The area is $A(5) = 5 \\cdot 10 = 50$ square meters. The best dimensions are 5 m by 10 m.",
    ],
    graph: {
      a: -2, b: 20, c: 0,
      window: { xMin: -1, xMax: 11, yMin: -5, yMax: 56 },
      caption: "Area against side length x. The highest point is at x = 5.",
      xLabel: "side length x (meters)", yLabel: "area A (square meters)",
    },
  },
  {
    tag: "Engineering · Design",
    title: "Shaping a parabolic arch",
    scenario:
      "Designers use quadratic curves for arches and other structures. Suppose a designer models the shape of a small footbridge arch with the equation below, where the vertex is at the center of the arch.",
    model: "h(x) = -0.25x^2 + 4",
    variables: [
      { symbol: "x", meaning: "horizontal distance from the center of the arch, in meters" },
      { symbol: "h", meaning: "height of the arch above the ground, in meters" },
    ],
    question: "How wide is the arch at ground level, and how high is it at the center?",
    steps: [
      "At ground level $h = 0$, so $-0.25x^2 + 4 = 0$. Rearranging gives $x^2 = 16$, so $x = 4$ or $x = -4$.",
      "The arch meets the ground 4 meters on each side of the center, so its width is $8$ meters.",
      "At the center $x = 0$, the height is $h(0) = 4$ meters. This is the vertex $(0, 4)$, the highest point of the arch.",
    ],
    graph: {
      a: -0.25, b: 0, c: 4,
      window: { xMin: -5, xMax: 5, yMin: -1.5, yMax: 5.5 },
      caption: "Arch height against distance from the center. Ground level is h = 0.",
      xLabel: "distance x (meters)", yLabel: "height h (meters)",
    },
  },
  {
    tag: "Business · Modeling",
    title: "Revenue and profit models",
    scenario:
      "A school club sells T-shirts. At \\$12 each, they sell 100 shirts at a school event. They estimate that for each \\$1 increase in price, they sell 4 fewer shirts. This is a simple linear estimate of demand.",
    model: "R(x) = (12 + x)(100 - 4x) = -4x^2 + 52x + 1200",
    variables: [
      { symbol: "x", meaning: "price increase in dollars" },
      { symbol: "12 + x", meaning: "new price of one shirt, in dollars" },
      { symbol: "100 - 4x", meaning: "estimated number of shirts sold" },
      { symbol: "R", meaning: "total revenue, in dollars" },
    ],
    question: "What price increase gives the greatest revenue, and what is that revenue?",
    steps: [
      "Expand: $R(x) = 1200 - 48x + 100x - 4x^2 = -4x^2 + 52x + 1200$.",
      "The graph opens downward, so revenue is greatest at the vertex: $x = -\\dfrac{b}{2a} = -\\dfrac{52}{2(-4)} = 6.5$.",
      "A price increase of \\$6.50 gives a price of \\$18.50. The estimate is $100 - 4(6.5) = 74$ shirts, a whole number.",
      "The revenue is $R(6.5) = -4(6.5)^2 + 52(6.5) + 1200 = -169 + 338 + 1200 = 1369$, or \\$1,369. That is more than the original $12 \\times 100 = 1,200$.",
    ],
    graph: {
      a: -4, b: 52, c: 1200,
      window: { xMin: -1, xMax: 14, yMin: 1000, yMax: 1400 },
      caption: "Revenue against price increase x. The vertex is the highest revenue.",
      xLabel: "price increase x (dollars)", yLabel: "revenue R (dollars)",
    },
  },
];

export function ApplicationsSection() {
  return (
    <section className="apps-section" aria-labelledby="apps-heading">
      <div className="tab-intro">
        <h2 id="apps-heading" className="tab-title">Real-World Applications</h2>
        <p className="tab-lead">
          Quadratic functions describe many real situations: the path of a thrown object, the best
          shape for a garden, or the price that brings in the most revenue. For each example, read the
          situation, check the model, and follow how the mathematics answers the question.
        </p>
      </div>

      <div className="app-list">
        {APPLICATIONS.map((app, index) => (
          <article key={app.title} className="app-card">
            <header className="app-card-head">
              <span className="app-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <span className="app-tag">{app.tag}</span>
                <h3 className="app-title">{app.title}</h3>
              </div>
            </header>

            <div className="app-card-grid">
              <div className="app-story">
                <div className="app-block">
                  <h4 className="app-block-label">The situation</h4>
                  <p className="prose"><RichText text={app.scenario} /></p>
                </div>
                <div className="app-block">
                  <h4 className="app-block-label">The question</h4>
                  <p className="app-question"><RichText text={app.question} /></p>
                </div>
                <div className="app-block">
                  <h4 className="app-block-label">How the mathematics answers it</h4>
                  <ol className="app-steps">
                    {app.steps.map((step, i) => (
                      <li key={i}><RichText text={step} /></li>
                    ))}
                  </ol>
                </div>
              </div>

              <aside className="app-model">
                <div className="app-model-box">
                  <span className="app-model-label">Quadratic model</span>
                  <Math display className="app-model-equation">{app.model}</Math>
                </div>
                <div className="app-vars">
                  <span className="app-vars-label">What the variables mean</span>
                  <dl>
                    {app.variables.map((variable) => (
                      <div key={variable.symbol} className="app-var-row">
                        <dt><Math>{variable.symbol}</Math></dt>
                        <dd>{variable.meaning}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                {app.graph && (
                  <figure className="app-graph">
                    <div className="dark-canvas">
                      <ParabolaPlot
                        a={app.graph.a}
                        b={app.graph.b}
                        c={app.graph.c}
                        window={app.graph.window}
                        variant="mini"
                        height={210}
                        markers="all"
                        pointLabels={false}
                        ariaLabel={app.graph.caption}
                      />
                    </div>
                    <figcaption className="figure-caption">
                      {app.graph.caption}
                      <span className="app-axis-note">
                        Horizontal axis: {app.graph.xLabel}. Vertical axis: {app.graph.yLabel}.
                      </span>
                    </figcaption>
                  </figure>
                )}
              </aside>
            </div>
          </article>
        ))}
      </div>

      <div className="callout">
        <span className="callout-mark" aria-hidden="true">i</span>
        <div>
          <p className="callout-title">About these models</p>
          <p className="callout-text">
            Each model is a simplified description of a situation. Real data can be more complex.
            Profit is revenue minus costs, so if costs also change linearly with the number of items,
            profit is another quadratic model. A useful model is one that answers your question well
            enough and whose limits you understand.
          </p>
        </div>
      </div>
    </section>
  );
}
