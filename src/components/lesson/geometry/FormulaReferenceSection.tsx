"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import type { LessonPart } from "@/lib/lessons";
import type { LessonProgress, SectionId } from "@/lib/progress";

interface FormulaReferenceSectionProps {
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

export function FormulaReferenceSection({
  parts,
  progress,
  onGoToPart,
  onComplete,
}: FormulaReferenceSectionProps) {
  const total = parts.length;
  const completedCount = parts.filter((part) => progress.sections[part.id] === true).length;
  const pendingParts = parts.filter(
    (part) => part.id !== "reference" && progress.sections[part.id] !== true,
  );
  const completed = progress.completed;
  const bestScore = progress.quiz
    ? ` Your best quiz score is ${progress.quiz.best} out of ${progress.quiz.total}.`
    : "";

  return (
    <section className="lesson-section summary-section geo-reference-section" aria-labelledby="reference-title">
      <header className="part-header">
        <p className="eyebrow">09 — Formula Reference</p>
        <h1 id="reference-title" className="part-title">Formula Reference</h1>
        <p className="part-lead">
          You have reached the end of Angles &amp; Triangles. Use this page to check the big ideas,
          keep the formula sheet handy whenever you need a rule, and mark the lesson complete when
          you are ready.
        </p>
      </header>

      <div className="recap-grid">
        <article className="recap-card">
          <h2 className="recap-title">Classifying angles</h2>
          <p className="rule-text">
            <RichText text="An angle measures the rotation between two rays that share a vertex. Its size in degrees decides its name:" />
          </p>
          <ul className="recap-formulas">
            <li><Tex>{"0^\\circ < \\theta < 90^\\circ"}</Tex> — acute</li>
            <li><Tex>{"\\theta = 90^\\circ"}</Tex> — right</li>
            <li><Tex>{"90^\\circ < \\theta < 180^\\circ"}</Tex> — obtuse</li>
            <li><Tex>{"\\theta = 180^\\circ"}</Tex> — straight</li>
            <li><Tex>{"180^\\circ < \\theta < 360^\\circ"}</Tex> — reflex</li>
            <li><Tex>{"\\theta = 360^\\circ"}</Tex> — full rotation</li>
          </ul>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">Angle pairs and parallel lines</h2>
          <p className="rule-text">
            <RichText text="Complementary angles make a right angle; supplementary angles make a straight angle. Vertical angles are always equal, and a linear pair is always supplementary. When two parallel lines are cut by a transversal, corresponding, alternate interior, and alternate exterior angles are equal, while same-side interior angles are supplementary." />
          </p>
          <div className="recap-math">
            <Tex>{"A + B = 90^\\circ \\qquad A + B = 180^\\circ"}</Tex>
          </div>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">Triangles by sides and angles</h2>
          <p className="rule-text">
            <RichText text="By sides: equilateral (three equal sides and three 60° angles), isosceles (at least two equal sides and equal base angles), or scalene (all sides different). By angles: acute (all angles under 90°), right (one 90° angle), or obtuse (one angle over 90°). A triangle has at most one right or obtuse angle, and the largest angle is opposite the longest side." />
          </p>
          <div className="recap-math">
            <Tex>{"\\text{equilateral: } A = B = C = 60^\\circ"}</Tex>
          </div>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">Why the triangle theorems work</h2>
          <p className="rule-text">
            <RichText text="A line drawn through one vertex parallel to the opposite side lets alternate interior angles move two interior angles next to the third, and together they fill a straight angle: $180^\circ$. For an exterior angle, both the exterior angle and the sum of the two remote interior angles equal $180^\circ$ minus the adjacent interior angle, so they are equal." />
          </p>
          <div className="recap-math">
            <Tex>{"A + B + C = 180^\\circ, \\qquad \\text{exterior} = A + B"}</Tex>
          </div>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">Triangle inequality</h2>
          <p className="rule-text">
            <RichText text="Three lengths form a triangle only when the sum of any two sides is strictly greater than the third side. If two sides add to exactly the third, the figure is a flat, degenerate line, not a triangle. If the sum is less, the sides cannot even close." />
          </p>
          <div className="recap-math">
            <Tex>{"a + b > c, \\qquad a + c > b, \\qquad b + c > a"}</Tex>
          </div>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">Special lines and the four centers</h2>
          <ul className="recap-formulas">
            <li><strong>Medians</strong> (vertex to midpoint) meet at the <strong>centroid G</strong>.</li>
            <li><strong>Altitudes</strong> (vertex perpendicular to the opposite side) meet at the <strong>orthocenter H</strong>.</li>
            <li><strong>Perpendicular bisectors</strong> (through a midpoint, perpendicular to a side) meet at the <strong>circumcenter O</strong>, center of the circumcircle.</li>
            <li><strong>Angle bisectors</strong> (split a vertex angle into two equal angles) meet at the <strong>incenter I</strong>, center of the incircle.</li>
          </ul>
        </article>
      </div>

      <div className="reference-card" id="formula-sheet">
        <div className="reference-head">
          <div>
            <span className="pill pill-accent">Revisit any time</span>
            <h2 className="reference-title">Formula reference sheet</h2>
            <p className="rule-text">
              <RichText text="Keep these rules together. Each formula is a relationship between the parts of an angle, a triangle, or a pair of parallel lines." />
            </p>
          </div>
        </div>

        <div className="reference-grid">
          <div className="reference-block">
            <h3 className="reference-block-title">Angles and angle pairs</h3>
            <ul className="reference-list">
              <li>
                <span className="reference-formula"><Tex>{"A + B = 90^\\circ"}</Tex></span>
                <span className="reference-note">Complementary angles</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"A + B = 180^\\circ"}</Tex></span>
                <span className="reference-note">Supplementary angles</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\angle 1 = \\angle 3"}</Tex></span>
                <span className="reference-note">Vertical angles are equal</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\angle 1 + \\angle 2 = 180^\\circ"}</Tex></span>
                <span className="reference-note">Linear pair (adjacent angles on a straight line)</span>
              </li>
            </ul>
          </div>

          <div className="reference-block">
            <h3 className="reference-block-title">Parallel lines cut by a transversal</h3>
            <ul className="reference-list">
              <li>
                <span className="reference-formula"><Tex>{"\\text{corresponding}"}</Tex></span>
                <span className="reference-note">Equal (when the lines are parallel)</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\text{alternate interior}"}</Tex></span>
                <span className="reference-note">Equal (when the lines are parallel)</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\text{alternate exterior}"}</Tex></span>
                <span className="reference-note">Equal (when the lines are parallel)</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\text{same-side interior}"}</Tex></span>
                <span className="reference-note">Supplementary: add to <Tex>{"180^\\circ"}</Tex> (when the lines are parallel)</span>
              </li>
            </ul>
          </div>

          <div className="reference-block">
            <h3 className="reference-block-title">Triangles: angles, sides, and area</h3>
            <ul className="reference-list">
              <li>
                <span className="reference-formula"><Tex>{"A + B + C = 180^\\circ"}</Tex></span>
                <span className="reference-note">Triangle angle sum theorem</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\text{Exterior angle} = A + B"}</Tex></span>
                <span className="reference-note">Exterior angle theorem: the exterior angle equals the sum of the two remote interior angles</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"a + b > c"}</Tex></span>
                <span className="reference-note">Triangle inequality (strict): the sum of any two sides is greater than the third</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"a + c > b"}</Tex></span>
                <span className="reference-note">Triangle inequality</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"b + c > a"}</Tex></span>
                <span className="reference-note">Triangle inequality</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\text{Area} = \\tfrac{1}{2} \\times \\text{base} \\times \\text{height}"}</Tex></span>
                <span className="reference-note">The height is perpendicular to the base</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"P = a + b + c"}</Tex></span>
                <span className="reference-note">Perimeter of a triangle</span>
              </li>
            </ul>
          </div>

          <div className="reference-block">
            <h3 className="reference-block-title">Special lines and centers</h3>
            <ul className="reference-list">
              <li>
                <span className="reference-formula"><Tex>{"\\text{medians} \\to G"}</Tex></span>
                <span className="reference-note">Centroid: balance point, always inside; divides each median <Tex>{"2 : 1"}</Tex> from the vertex</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\text{altitudes} \\to H"}</Tex></span>
                <span className="reference-note">Orthocenter: inside for acute, at the right-angle vertex for right, outside for obtuse</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\text{perpendicular bisectors} \\to O"}</Tex></span>
                <span className="reference-note">Circumcenter: center of the circumcircle through all three vertices</span>
              </li>
              <li>
                <span className="reference-formula"><Tex>{"\\text{angle bisectors} \\to I"}</Tex></span>
                <span className="reference-note">Incenter: center of the incircle touching all three sides; always inside</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="callout callout-warn reference-domain">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Conditions to remember</p>
            <p className="callout-text">
              <RichText text="The equal-angle and supplementary-angle relationships for transversals need the two lines to be parallel; vertical angles and linear pairs hold for any two intersecting lines. The triangle inequality must be strict: if $a + b = c$, the sides make a flat line, not a triangle. The exterior angle theorem uses the two **remote** interior angles, not the adjacent interior angle. The triangle area formula needs the perpendicular height, not a slanted side." />
            </p>
          </div>
        </div>
      </div>

      <div className={`completion-card${completed ? " is-complete" : ""}`} aria-live="polite">
        {completed ? (
          <div className="completion-main">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">Lesson complete</h2>
              <p className="completion-text">
                You finished all {total} parts of Angles &amp; Triangles.{bestScore}
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("lab")}>
                  Revisit the Triangle Lab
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
