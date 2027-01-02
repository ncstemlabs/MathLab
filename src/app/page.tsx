import Link from "next/link";
import { ParabolaPlot } from "@/components/graph/ParabolaPlot";
import { FeaturedLessonCard } from "@/components/home/FeaturedLessonCard";
import { SubjectLibrary } from "@/components/home/SubjectLibrary";
import { Math } from "@/components/ui/Math";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Interactive mathematics</p>
            <h1 className="hero-title">
              Mathematics,
              <br />
              understood.
            </h1>
            <p className="hero-lead">
              Go beyond memorizing formulas. Explore the ideas, experiment with the mathematics, and
              understand why everything works.
            </p>
            <div className="hero-actions">
              <Link href="/lessons/quadratics" className="button button-primary button-lg">
                Explore Mathematics
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="/explore" className="button button-ghost button-lg">
                How MathLab works
              </Link>
            </div>
            <ul className="hero-facts" aria-label="MathLab features">
              <li>Visual explanations</li>
              <li>Interactive laboratory</li>
              <li>No account needed</li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="hero-canvas">
              <div className="hero-canvas-head">
                <div>
                  <span className="canvas-eyebrow">Quadratic laboratory</span>
                  <Math display className="hero-equation">{"f(x) = x^2 - 2x - 3"}</Math>
                </div>
                <span className="canvas-badge">Δ = 16</span>
              </div>
              <ParabolaPlot
                a={1}
                b={-2}
                c={-3}
                markers="all"
                ariaLabel="Graph of f of x equals x squared minus 2 x minus 3. It opens upward, has a vertex at (1, minus 4), and crosses the x axis at minus 1 and 3."
              />
              <div className="canvas-legend" aria-hidden="true">
                <span><i className="legend-dot dot-curve" />f(x)</span>
                <span><i className="legend-dot dot-vertex" />Vertex</span>
                <span><i className="legend-dot dot-root" />Roots</span>
                <span><i className="legend-dot dot-yint" />y-intercept</span>
              </div>
              <p className="hero-canvas-caption">
                A parabola is the graph of a quadratic function. Its roots, vertex, and symmetry line
                all come from the coefficients in the equation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-featured" id="featured" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Featured lesson</p>
            <h2 id="featured-heading" className="section-title">Begin with Quadratics &amp; Parabolas</h2>
            <p className="section-lead">
              Nine complete lessons are open now. Begin with quadratics in four connected stages:
              understand the ideas, derive the formula, experiment in the lab, and test your
              knowledge, then continue to exponents, geometry, right-triangle trigonometry, the
              unit circle, describing data, counting and probability, circles, and polynomials.
            </p>
          </div>
          <FeaturedLessonCard />
          <div className="next-lesson-strip">
            <div className="next-lesson-copy">
              <span className="pill pill-accent">Lesson 02 · Algebra</span>
              <div>
                <h3 className="next-lesson-title">Exponents &amp; Logarithms</h3>
                <p className="next-lesson-text">
                  Discover what powers and logarithms mean, then explore their graphs, inverse
                  relationship, and real-world uses in eight interactive sections.
                </p>
              </div>
            </div>
            <Link href="/lessons/exponents-logarithms" className="button button-ghost">
              Open Lesson 02
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="next-lesson-strip">
            <div className="next-lesson-copy">
              <span className="pill pill-accent">Lesson 03 · Geometry</span>
              <div>
                <h3 className="next-lesson-title">Angles &amp; Triangles</h3>
                <p className="next-lesson-text">
                  Explore angles, parallel lines, triangle theorems, and the four triangle centers
                  through animated proofs and a draggable Triangle Lab.
                </p>
              </div>
            </div>
            <Link href="/lessons/angles-triangles" className="button button-ghost">
              Open Lesson 03
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="next-lesson-strip">
            <div className="next-lesson-copy">
              <span className="pill pill-accent">Lesson 04 · Trigonometry</span>
              <div>
                <h3 className="next-lesson-title">Right Triangles &amp; Trigonometric Ratios</h3>
                <p className="next-lesson-text">
                  Discover why sine, cosine, and tangent are ratios fixed by an angle. Explore ten
                  sections with a draggable right-triangle lab, a Pythagorean laboratory, and a
                  special-angle explorer.
                </p>
              </div>
            </div>
            <Link href="/lessons/right-triangles" className="button button-ghost">
              Open Lesson 04
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="next-lesson-strip">
            <div className="next-lesson-copy">
              <span className="pill pill-accent">Lesson 05 · Trigonometry</span>
              <div>
                <h3 className="next-lesson-title">The Unit Circle</h3>
                <p className="next-lesson-text">
                  Discover how angles, coordinates, sine, and cosine connect through one radius-1
                  circle. Explore radians, exact special angles, reference and coterminal angles,
                  and a draggable unit-circle lab.
                </p>
              </div>
            </div>
            <Link href="/lessons/unit-circle" className="button button-ghost">
              Open Lesson 05
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="next-lesson-strip">
            <div className="next-lesson-copy">
              <span className="pill pill-accent">Lesson 07 · Probability &amp; Statistics</span>
              <div>
                <h3 className="next-lesson-title">Describing Data</h3>
                <p className="next-lesson-text">
                  Summarize, visualize, and interpret real data. Explore types of data, center,
                  spread, variance, outliers, and shape, then experiment with live statistics in
                  the Data Explorer and compare datasets.
                </p>
              </div>
            </div>
            <Link href="/lessons/describing-data" className="button button-ghost">
              Open Lesson 07
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="next-lesson-strip">
            <div className="next-lesson-copy">
              <span className="pill pill-accent">Lesson 08 · Probability &amp; Statistics</span>
              <div>
                <h3 className="next-lesson-title">Counting &amp; Probability</h3>
                <p className="next-lesson-text">
                  Count outcomes systematically and reason about uncertainty. Explore factorials,
                  permutations, combinations, conditional probability, and independence, then run
                  real simulations in the five-part Probability Lab.
                </p>
              </div>
            </div>
            <Link href="/lessons/counting-probability" className="button button-ghost">
              Open Lesson 08
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="next-lesson-strip">
            <div className="next-lesson-copy">
              <span className="pill pill-accent">Lesson 10 · Geometry</span>
              <div>
                <h3 className="next-lesson-title">Circles</h3>
                <p className="next-lesson-text">
                  Explore circumference, area, arcs and sectors, inscribed angles, chords,
                  tangents, and the equation of a circle. Includes six interactive derivations
                  and the six-lab Circle Explorer.
                </p>
              </div>
            </div>
            <Link href="/lessons/circles" className="button button-ghost">
              Open Lesson 10
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="next-lesson-strip">
            <div className="next-lesson-copy">
              <span className="pill pill-accent">Lesson 11 · Algebra</span>
              <div>
                <h3 className="next-lesson-title">Polynomials</h3>
                <p className="next-lesson-text">
                  Build, combine, factor, divide, and graph polynomials. Explore nine concept topics,
                  eight interactive derivations, the five-lab Polynomial Explorer, and a
                  twenty-five-question knowledge check.
                </p>
              </div>
            </div>
            <Link href="/lessons/polynomials" className="button button-ghost">
              Open Lesson 11
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-subjects" aria-labelledby="subjects-heading">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Subject library</p>
            <h2 id="subjects-heading" className="section-title">A clear path through mathematics</h2>
            <p className="section-lead">
              MathLab grows one subject at a time. Algebra now has three complete lessons:
              Quadratics &amp; Parabolas, Exponents &amp; Logarithms, and Polynomials. Geometry
              offers Angles &amp; Triangles and Circles, Trigonometry continues with Right Triangles
              &amp; Trigonometric Ratios and The Unit Circle, and Probability &amp; Statistics opens
              with Describing Data and continues with Counting &amp; Probability; the other subjects
              show what is planned next.
            </p>
          </div>
          <SubjectLibrary />
        </div>
      </section>

      <section className="section home-closing">
        <div className="container">
          <div className="closing-panel">
            <div>
              <p className="eyebrow">Ready when you are</p>
              <h2 className="closing-title">See why the quadratic formula works.</h2>
              <p className="closing-text">
                No sign-up, no backend, no distractions. Your progress stays in this browser, and you
                can start or revisit any part of the lesson at any time.
              </p>
            </div>
            <Link href="/lessons/quadratics" className="button button-primary button-lg">
              Open the lesson
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
