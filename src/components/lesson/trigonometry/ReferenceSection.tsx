"use client";

import Link from "next/link";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { getLesson, type LessonPart } from "@/lib/lessons";
import type { LessonProgress, SectionId } from "@/lib/progress";

interface ReferenceSectionProps {
  parts: LessonPart[];
  progress: LessonProgress;
  onGoToPart: (part: SectionId) => void;
  onComplete: () => void;
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6.3 10.2l2.5 2.5 4.9-5.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const SPECIAL_ROWS = [
  { angle: "30^\\circ", sin: "\\dfrac{1}{2}", cos: "\\dfrac{\\sqrt{3}}{2}", tan: "\\dfrac{\\sqrt{3}}{3}", spokenSin: "1 over 2", spokenCos: "square root of 3 over 2", spokenTan: "square root of 3 over 3" },
  { angle: "45^\\circ", sin: "\\dfrac{\\sqrt{2}}{2}", cos: "\\dfrac{\\sqrt{2}}{2}", tan: "1", spokenSin: "square root of 2 over 2", spokenCos: "square root of 2 over 2", spokenTan: "1" },
  { angle: "60^\\circ", sin: "\\dfrac{\\sqrt{3}}{2}", cos: "\\dfrac{1}{2}", tan: "\\sqrt{3}", spokenSin: "square root of 3 over 2", spokenCos: "1 over 2", spokenTan: "square root of 3" },
];

export function ReferenceSection({
  parts,
  progress,
  onGoToPart,
  onComplete,
}: ReferenceSectionProps) {
  const total = parts.length;
  const completedCount = parts.filter((part) => progress.sections[part.id] === true).length;
  const pendingParts = parts.filter(
    (part) => part.id !== "reference" && progress.sections[part.id] !== true,
  );
  const completed = progress.completed;
  const bestScore = progress.quiz
    ? ` Your best quiz score is ${progress.quiz.best} out of ${progress.quiz.total}.`
    : "";
  const nextLesson = getLesson("unit-circle");

  return (
    <section className="lesson-section trig-section trig-reference-section" aria-labelledby="trig-reference-title">
      <header className="part-header">
        <p className="eyebrow">10 — Formula Reference</p>
        <h1 id="trig-reference-title" className="part-title">Formula Reference</h1>
        <p className="part-lead">
          You have reached the end of Right Triangles &amp; Trigonometric Ratios. Use this page to
          check the big ideas, keep every formula in one place, preview what comes next, and mark
          the lesson complete when you are ready.
        </p>
      </header>

      <div className="trig-recap-grid">
        <article className="trig-recap-card">
          <h2 className="trig-recap-title">Right triangles and the Pythagorean theorem</h2>
          <p className="rule-text">
            <RichText text="A right triangle has exactly one $90^\circ$ angle. The two sides that form it are the legs $a$ and $b$, and the side opposite it is the hypotenuse $c$, which is always the longest side. The two acute angles are complementary: $A + B = 90^\circ$." />
          </p>
          <div className="trig-recap-math"><Tex display>{"a^2 + b^2 = c^2"}</Tex></div>
          <p className="rule-text">
            <RichText text="The theorem comes from areas of squares on the sides. It holds only for right triangles. To find a leg, rearrange: $a^2 = c^2 - b^2$." />
          </p>
        </article>

        <article className="trig-recap-card">
          <h2 className="trig-recap-title">Why the ratios work</h2>
          <p className="rule-text">
            <RichText text="Triangles with equal corresponding angles are similar, so their corresponding sides are proportional. All right triangles sharing an acute angle $\theta$ are similar. Therefore the ratios opposite/hypotenuse, adjacent/hypotenuse, and opposite/adjacent depend only on $\theta$, not on the triangle's size." />
          </p>
          <p className="rule-text">
            <RichText text="Opposite and adjacent are defined relative to the reference angle. Changing the reference angle swaps them; the hypotenuse never changes." />
          </p>
        </article>

        <article className="trig-recap-card">
          <h2 className="trig-recap-title">SOH-CAH-TOA</h2>
          <ul className="trig-recap-list">
            <li aria-label="SOH: sine theta equals opposite over hypotenuse"><strong>SOH:</strong> <Tex>{"\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}"}</Tex></li>
            <li aria-label="CAH: cosine theta equals adjacent over hypotenuse"><strong>CAH:</strong> <Tex>{"\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}"}</Tex></li>
            <li aria-label="TOA: tangent theta equals opposite over adjacent"><strong>TOA:</strong> <Tex>{"\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}"}</Tex></li>
          </ul>
          <p className="rule-text">
            <RichText text="Sine and cosine compare a leg with the hypotenuse and are always between 0 and 1 for acute angles. Tangent compares the two legs and measures steepness." />
          </p>
        </article>

        <article className="trig-recap-card">
          <h2 className="trig-recap-title">Solving triangles</h2>
          <ul className="trig-recap-list">
            <li><strong>Missing side:</strong> label opposite, adjacent, and hypotenuse; choose the ratio containing the known and unknown sides; substitute; rearrange; calculate in degree mode; include units.</li>
            <li><strong>Missing angle:</strong> write the ratio, then apply the matching inverse: <Tex>{"\\sin^{-1}"}</Tex>, <Tex>{"\\cos^{-1}"}</Tex>, or <Tex>{"\\tan^{-1}"}</Tex>.</li>
            <li><strong>Notation:</strong> <Tex>{"\\sin^{-1}(x)"}</Tex> means the inverse function, not the reciprocal <Tex>{"1/\\sin x"}</Tex>.</li>
            <li><strong>Special angles:</strong> derive 30°, 45°, and 60° from half an equilateral triangle and half a square.</li>
          </ul>
        </article>
      </div>

      <div className="trig-reference-card" id="formula-sheet">
        <div className="reference-head">
          <div>
            <span className="pill pill-accent">Revisit any time</span>
            <h2 className="reference-title">Formula reference sheet</h2>
            <p className="rule-text">
              <RichText text="Keep these formulas together. Each one is a relationship between an angle and the sides of a **right** triangle, with all angles in degrees for this lesson." />
            </p>
          </div>
        </div>

        <div className="trig-reference-grid">
          <div className="trig-reference-block">
            <h3 className="trig-reference-title">Pythagorean theorem</h3>
            <ul className="trig-reference-list">
              <li>
                <span className="trig-reference-formula" aria-label="a squared plus b squared equals c squared"><Tex>{"a^2 + b^2 = c^2"}</Tex></span>
                <span className="trig-reference-note">Legs <Tex>{"a, b"}</Tex>; hypotenuse <Tex>{"c"}</Tex> opposite the 90° angle</span>
              </li>
              <li>
                <span className="trig-reference-formula" aria-label="c equals the square root of a squared plus b squared"><Tex>{"c = \\sqrt{a^2 + b^2}"}</Tex></span>
                <span className="trig-reference-note">Find the hypotenuse from the two legs</span>
              </li>
              <li>
                <span className="trig-reference-formula" aria-label="a equals the square root of c squared minus b squared"><Tex>{"a = \\sqrt{c^2 - b^2}"}</Tex></span>
                <span className="trig-reference-note">Find a leg; the hypotenuse must be strictly longer than the known leg</span>
              </li>
              <li>
                <span className="trig-reference-formula" aria-label="A plus B equals 90 degrees"><Tex>{"A + B = 90^\\circ"}</Tex></span>
                <span className="trig-reference-note">The two acute angles of a right triangle are complementary</span>
              </li>
            </ul>
          </div>

          <div className="trig-reference-block">
            <h3 className="trig-reference-title">The three ratios</h3>
            <ul className="trig-reference-list">
              <li>
                <span className="trig-reference-formula" aria-label="sine theta equals opposite over hypotenuse"><Tex>{"\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}"}</Tex></span>
                <span className="trig-reference-note">Sine · SOH · compares the leg across from <Tex>{"\\theta"}</Tex> with the hypotenuse</span>
              </li>
              <li>
                <span className="trig-reference-formula" aria-label="cosine theta equals adjacent over hypotenuse"><Tex>{"\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}"}</Tex></span>
                <span className="trig-reference-note">Cosine · CAH · compares the leg touching <Tex>{"\\theta"}</Tex> with the hypotenuse</span>
              </li>
              <li>
                <span className="trig-reference-formula" aria-label="tangent theta equals opposite over adjacent"><Tex>{"\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}"}</Tex></span>
                <span className="trig-reference-note">Tangent · TOA · compares the two legs; measures steepness</span>
              </li>
            </ul>
          </div>

          <div className="trig-reference-block">
            <h3 className="trig-reference-title">Inverse trigonometric functions</h3>
            <ul className="trig-reference-list">
              <li>
                <span className="trig-reference-formula" aria-label="theta equals inverse sine of opposite over hypotenuse"><Tex>{"\\theta = \\sin^{-1}\\!\\left(\\dfrac{\\text{opposite}}{\\text{hypotenuse}}\\right)"}</Tex></span>
                <span className="trig-reference-note">Find an angle from the opposite side and hypotenuse</span>
              </li>
              <li>
                <span className="trig-reference-formula" aria-label="theta equals inverse cosine of adjacent over hypotenuse"><Tex>{"\\theta = \\cos^{-1}\\!\\left(\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}\\right)"}</Tex></span>
                <span className="trig-reference-note">Find an angle from the adjacent side and hypotenuse</span>
              </li>
              <li>
                <span className="trig-reference-formula" aria-label="theta equals inverse tangent of opposite over adjacent"><Tex>{"\\theta = \\tan^{-1}\\!\\left(\\dfrac{\\text{opposite}}{\\text{adjacent}}\\right)"}</Tex></span>
                <span className="trig-reference-note">Find an angle from the two legs</span>
              </li>
              <li>
                <span className="trig-reference-formula" aria-label="inverse sine of x is not equal to 1 over sine x"><Tex>{"\\sin^{-1}(x) \\ne \\dfrac{1}{\\sin x}"}</Tex></span>
                <span className="trig-reference-note"><Tex>{"\\sin^{-1}"}</Tex> is the inverse function (angle out), not the reciprocal</span>
              </li>
            </ul>
          </div>

          <div className="trig-reference-block">
            <h3 className="trig-reference-title">Special-angle ratios</h3>
            <div className="trig-special-table-wrap">
              <table className="trig-special-table trig-ref-special-table">
                <thead>
                  <tr>
                    <th scope="col">θ</th>
                    <th scope="col"><Tex>{"\\sin\\theta"}</Tex></th>
                    <th scope="col"><Tex>{"\\cos\\theta"}</Tex></th>
                    <th scope="col"><Tex>{"\\tan\\theta"}</Tex></th>
                  </tr>
                </thead>
                <tbody>
                  {SPECIAL_ROWS.map((row) => (
                    <tr key={row.angle}>
                      <th scope="row"><Tex>{row.angle}</Tex></th>
                      <td aria-label={`sine equals ${row.spokenSin}`}><Tex>{row.sin}</Tex></td>
                      <td aria-label={`cosine equals ${row.spokenCos}`}><Tex>{row.cos}</Tex></td>
                      <td aria-label={`tangent equals ${row.spokenTan}`}><Tex>{row.tan}</Tex></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="trig-reference-note trig-reference-note-block">
              Derive 30° and 60° from half an equilateral triangle (sides <Tex>{"1 : \\sqrt{3} : 2"}</Tex>);
              derive 45° from half a unit square (legs 1, hypotenuse <Tex>{"\\sqrt{2}"}</Tex>).
            </p>
          </div>
        </div>

        <div className="callout callout-warn trig-reference-conditions">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Conditions and precision</p>
            <p className="callout-text">
              <RichText text="The Pythagorean theorem and these ratios apply to **right triangles**. Opposite and adjacent are always relative to the chosen reference angle, and the hypotenuse is always across from the right angle. Use **degree mode** on calculators for every example in this lesson; radians are introduced with the unit circle. Round only at the end, keep exact radicals or fractions when an exact answer is requested, and check that the hypotenuse is the longest side." />
            </p>
          </div>
        </div>
      </div>

      {/* Curriculum connection */}
      <aside className="trig-next-card" aria-labelledby="next-lesson-title">
        <div className="trig-next-copy">
          <span className="pill pill-accent">Next in the trigonometry unit</span>
          <h2 id="next-lesson-title" className="trig-next-title">Unit Circle</h2>
          <blockquote className="trig-next-quote">
            &ldquo;Right-triangle trigonometry explains how sine, cosine, and tangent relate to the
            sides of a triangle. But what happens when angles go beyond 90°, or when we want to
            understand trigonometry for every possible angle?&rdquo;
          </blockquote>
          <p className="rule-text">
            <RichText text="Right triangles can only describe acute angles between $0^\circ$ and $90^\circ$. The **unit circle** — a circle of radius 1 centered at the origin — removes that limit. Place an angle $\theta$ in standard position; its ray meets the circle at a point whose coordinates are $(\cos\theta, \sin\theta)$. This expands sine, cosine, and tangent to angles of any size: past $90^\circ$, past $180^\circ$, negative angles, and full rotations. It also introduces radians and is the bridge to the graphs of sine and cosine in the next lesson." />
          </p>
          <div className="trig-next-formulas" aria-label="Unit circle preview formulas">
            <span className="geo-formula-chip"><Tex>{"(x, y) = (\\cos\\theta, \\sin\\theta)"}</Tex></span>
            <span className="geo-formula-chip"><Tex>{"x^2 + y^2 = 1"}</Tex></span>
            <span className="geo-formula-chip"><Tex>{"\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}"}</Tex></span>
          </div>
        </div>
        <div className="trig-next-action">
          {nextLesson ? (
            <Link className="button button-primary button-lg" href={`/lessons/${nextLesson.slug}`}>
              Continue to Unit Circle
              <ArrowRight />
            </Link>
          ) : (
            <>
              <button type="button" className="button button-ghost button-lg" disabled aria-disabled="true">
                Unit Circle · Coming soon
              </button>
              <p className="trig-next-note">
                The Unit Circle lesson is planned for this trigonometry unit. This button will link
                to it as soon as the lesson is published.
              </p>
            </>
          )}
          <p className="trig-next-note">
            After the Unit Circle comes <strong>Graphs of Sine &amp; Cosine</strong>, where the same
            ratios become repeating waves.
          </p>
        </div>
      </aside>

      <div className={`completion-card${completed ? " is-complete" : ""}`} aria-live="polite">
        {completed ? (
          <div className="completion-main">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">Lesson complete</h2>
              <p className="completion-text">
                You finished all {total} parts of Right Triangles &amp; Trigonometric Ratios.{bestScore}
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("lab")}>
                  Revisit the Trigonometry Lab
                </button>
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("test")}>
                  Review the Knowledge Check
                </button>
              </div>
            </div>
          </div>
        ) : pendingParts.length === 0 ? (
          <div className="completion-main">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">One last step</h2>
              <p className="completion-text">
                You have completed {completedCount} of {total} parts. Mark the lesson complete to save
                your finished status in this browser.
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-primary button-lg" onClick={onComplete}>
                  Mark lesson complete
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="completion-main is-pending">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">Finish the remaining parts to complete the lesson</h2>
              <p className="completion-text">
                You have completed {completedCount} of {total} parts. The completion button unlocks
                when every section is finished. Remaining:
              </p>
              <div className="completion-pending-list">
                {pendingParts.map((part) => (
                  <button
                    key={part.id}
                    type="button"
                    className="completion-pending-link"
                    onClick={() => onGoToPart(part.id)}
                  >
                    <span className="completion-pending-num">{part.number}</span>
                    <span>{part.title}</span>
                    <ArrowRight />
                  </button>
                ))}
              </div>
              <div className="completion-actions">
                <button type="button" className="button button-primary button-lg" disabled>
                  Mark lesson complete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
