"use client";

import Link from "next/link";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { getLesson, type LessonPart } from "@/lib/lessons";
import type { LessonProgress, SectionId } from "@/lib/progress";

interface UnitCircleReferenceSectionProps {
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

export function UnitCircleReferenceSection({
  parts,
  progress,
  onGoToPart,
  onComplete,
}: UnitCircleReferenceSectionProps) {
  const total = parts.length;
  const completedCount = parts.filter((part) => progress.sections[part.id] === true).length;
  const pendingParts = parts.filter(
    (part) => part.id !== "reference" && progress.sections[part.id] !== true,
  );
  const completed = progress.completed;
  const bestScore = progress.quiz
    ? ` Your best quiz score is ${progress.quiz.best} out of ${progress.quiz.total}.`
    : "";
  const nextLesson = getLesson("graphs-sine-cosine");

  return (
    <section className="lesson-section uc-section uc-reference-sheet-section" aria-labelledby="uc-reference-sheet-title">
      <header className="part-header">
        <p className="eyebrow">10 — Formula Reference</p>
        <h1 id="uc-reference-sheet-title" className="part-title">Formula Reference</h1>
        <p className="part-lead">
          You have reached the end of The Unit Circle. Use this page to check the big ideas, keep
          every formula in one place, preview what comes next, and mark the lesson complete when you
          are ready.
        </p>
      </header>

      <div className="uc-recap-grid">
        <article className="uc-recap-card">
          <h2 className="uc-recap-title">One circle, one equation</h2>
          <p className="rule-text">
            <RichText text="The **unit circle** is centered at the origin with radius exactly $1$. Every point $(x, y)$ on it is one unit from the origin, so the Pythagorean theorem gives the circle equation:" />
          </p>
          <div className="uc-recap-math"><Tex display>{"x^2 + y^2 = 1"}</Tex></div>
          <p className="rule-text">
            <RichText text="For an angle $\theta$ measured counterclockwise from the positive x-axis, the terminal side meets the circle at $(\cos\theta, \sin\theta)$. The x-coordinate is cosine and the y-coordinate is sine." />
          </p>
        </article>

        <article className="uc-recap-card">
          <h2 className="uc-recap-title">From right triangles to every angle</h2>
          <p className="rule-text">
            <RichText text="In Lesson 04, $\cos\theta = \dfrac{\text{adjacent}}{\text{hypotenuse}}$ and $\sin\theta = \dfrac{\text{opposite}}{\text{hypotenuse}}$. On the unit circle the hypotenuse is $1$, so the horizontal component is $x$ and the vertical component is $y$:" />
          </p>
          <div className="uc-recap-math"><Tex display>{"\\cos\\theta = x \\qquad \\sin\\theta = y \\qquad \\tan\\theta = \\dfrac{y}{x} = \\dfrac{\\sin\\theta}{\\cos\\theta}"}</Tex></div>
          <p className="rule-text">
            <RichText text="The coordinate signs extend these ratios beyond $90^\circ$: sine follows $y$, cosine follows $x$. Tangent is **undefined when $x = \cos\theta = 0$**, which happens on the y-axis at $90^\circ$, $270^\circ$, and every coterminal angle." />
          </p>
        </article>

        <article className="uc-recap-card">
          <h2 className="uc-recap-title">Radians measure arc length</h2>
          <p className="rule-text">
            <RichText text="A radian is the angle that cuts off an arc equal to the radius. For a circle of radius $r$, the angle in radians is arc length divided by radius: $\theta = \dfrac{s}{r}$, so $s = r\theta$. On the unit circle $r = 1$, so the radian measure equals the arc length." />
          </p>
          <div className="uc-recap-math"><Tex display>{"360^\\circ = 2\\pi \\qquad 180^\\circ = \\pi \\qquad 90^\\circ = \\dfrac{\\pi}{2}"}</Tex></div>
          <p className="rule-text">
            <RichText text="Convert with $\text{Radians} = \text{Degrees} \times \dfrac{\pi}{180}$ and $\text{Degrees} = \text{Radians} \times \dfrac{180}{\pi}$." />
          </p>
        </article>

        <article className="uc-recap-card">
          <h2 className="uc-recap-title">Reference angles and coterminal angles</h2>
          <p className="rule-text">
            <RichText text="A **reference angle** is the smallest positive angle between the terminal side and the x-axis. It is always between $0^\circ$ and $90^\circ$ and gives the magnitude of the coordinates; the quadrant gives the signs." />
          </p>
          <div className="uc-recap-math"><Tex display>{"\\theta + 360^\\circ k \\qquad \\theta + 2\\pi k"}</Tex></div>
          <p className="rule-text">
            <RichText text="Adding whole turns gives **coterminal angles** with the same terminal point, so they have the same sine, cosine, and tangent values. Positive angles rotate counterclockwise; negative angles rotate clockwise. Angles can be negative or larger than $360^\circ$." />
          </p>
          <p className="rule-text">
            <Link href="/lessons/right-triangles#ratios" className="text-link">Review right-triangle ratios in Lesson 04</Link>
          </p>
        </article>
      </div>

      {/* Formula sheet */}
      <div className="uc-formula-sheet">
        <div className="uc-formula-sheet-head">
          <span className="pill pill-accent">Reference sheet</span>
          <h2 className="uc-reference-title">The Unit Circle formula sheet</h2>
          <p className="uc-small-note">Every formula in one place. Spoken labels are included for screen readers.</p>
        </div>

        <div className="uc-formula-sheet-grid">
          <div className="uc-reference-block">
            <h3 className="uc-reference-block-title">Unit circle and coordinates</h3>
            <ul className="uc-reference-list">
              <li>
                <span className="uc-reference-formula" aria-label="Equation of the unit circle: x squared plus y squared equals 1">
                  <Tex display>{"x^2 + y^2 = 1"}</Tex>
                </span>
                <span className="uc-reference-note">Center at the origin, radius exactly 1.</span>
              </li>
              <li>
                <span className="uc-reference-formula" aria-label="Coordinates of a point on the unit circle: open parenthesis cosine theta comma sine theta close parenthesis">
                  <Tex display>{"(x, y) = (\\cos\\theta,\\; \\sin\\theta)"}</Tex>
                </span>
                <span className="uc-reference-note">The point where the terminal side meets the circle.</span>
              </li>
            </ul>
          </div>

          <div className="uc-reference-block">
            <h3 className="uc-reference-block-title">Trigonometric relationships</h3>
            <ul className="uc-reference-list">
              <li>
                <span className="uc-reference-formula" aria-label="cosine theta equals x">
                  <Tex display>{"\\cos\\theta = x"}</Tex>
                </span>
                <span className="uc-reference-note">Cosine is the horizontal coordinate.</span>
              </li>
              <li>
                <span className="uc-reference-formula" aria-label="sine theta equals y">
                  <Tex display>{"\\sin\\theta = y"}</Tex>
                </span>
                <span className="uc-reference-note">Sine is the vertical coordinate.</span>
              </li>
              <li>
                <span className="uc-reference-formula" aria-label="tangent theta equals y over x, which equals sine theta over cosine theta">
                  <Tex display>{"\\tan\\theta = \\dfrac{y}{x} = \\dfrac{\\sin\\theta}{\\cos\\theta}"}</Tex>
                </span>
                <span className="uc-reference-note">Undefined when x = cos θ = 0, at 90°, 270°, and coterminal angles.</span>
              </li>
            </ul>
          </div>

          <div className="uc-reference-block">
            <h3 className="uc-reference-block-title">Degree–radian conversion</h3>
            <ul className="uc-reference-list">
              <li>
                <span className="uc-reference-formula" aria-label="Radians equals degrees times pi over 180">
                  <Tex display>{"\\text{Radians} = \\text{Degrees} \\times \\dfrac{\\pi}{180}"}</Tex>
                </span>
                <span className="uc-reference-note">Multiply degrees by π/180.</span>
              </li>
              <li>
                <span className="uc-reference-formula" aria-label="Degrees equals radians times 180 over pi">
                  <Tex display>{"\\text{Degrees} = \\text{Radians} \\times \\dfrac{180}{\\pi}"}</Tex>
                </span>
                <span className="uc-reference-note">Multiply radians by 180/π.</span>
              </li>
              <li className="uc-reference-key-row">
                <span className="uc-reference-formula" aria-label="360 degrees equals 2 pi radians, 180 degrees equals pi radians, 90 degrees equals pi over 2 radians">
                  <Tex>{"360^\\circ = 2\\pi \\quad 180^\\circ = \\pi \\quad 90^\\circ = \\dfrac{\\pi}{2}"}</Tex>
                </span>
                <span className="uc-reference-note">Key angle equivalents.</span>
              </li>
            </ul>
          </div>

          <div className="uc-reference-block">
            <h3 className="uc-reference-block-title">Arc length</h3>
            <ul className="uc-reference-list">
              <li>
                <span className="uc-reference-formula" aria-label="arc length s equals r times theta, when theta is in radians">
                  <Tex display>{"s = r\\theta"}</Tex>
                </span>
                <span className="uc-reference-note">θ must be in radians. r is the radius, s is the arc length.</span>
              </li>
              <li>
                <span className="uc-reference-formula" aria-label="theta equals s over r">
                  <Tex display>{"\\theta = \\dfrac{s}{r}"}</Tex>
                </span>
                <span className="uc-reference-note">On the unit circle r = 1, so s = θ and the radian measure equals the arc length.</span>
              </li>
            </ul>
          </div>

          <div className="uc-reference-block">
            <h3 className="uc-reference-block-title">Coterminal angles</h3>
            <ul className="uc-reference-list">
              <li>
                <span className="uc-reference-formula" aria-label="theta plus 360 degrees times k">
                  <Tex display>{"\\theta + 360^\\circ k"}</Tex>
                </span>
                <span className="uc-reference-note">Degrees, where k is any integer.</span>
              </li>
              <li>
                <span className="uc-reference-formula" aria-label="theta plus 2 pi times k">
                  <Tex display>{"\\theta + 2\\pi k"}</Tex>
                </span>
                <span className="uc-reference-note">Radians, where k is any integer.</span>
              </li>
              <li>
                <span className="uc-reference-note">Coterminal angles share the same terminal side and the same trigonometric values.</span>
              </li>
            </ul>
          </div>

          <div className="uc-reference-block">
            <h3 className="uc-reference-block-title">Reference angles by quadrant</h3>
            <ul className="uc-reference-list uc-reference-list-tight">
              <li>
                <span className="uc-reference-rule" aria-label="Quadrant 1: reference angle equals theta in degrees or radians">
                  <span className="uc-reference-quad">QI</span>
                  <span className="uc-ref-rule-pair">
                    <span className="uc-ref-rule-tag">deg or rad</span>
                    <Tex>{"\\theta_{\\text{ref}} = \\theta"}</Tex>
                  </span>
                </span>
              </li>
              <li>
                <span className="uc-reference-rule" aria-label="Quadrant 2: in degrees, reference angle equals 180 degrees minus theta; in radians, reference angle equals pi minus theta">
                  <span className="uc-reference-quad">QII</span>
                  <span className="uc-ref-rule-pair">
                    <span className="uc-ref-rule-tag">deg</span>
                    <Tex>{"\\theta_{\\text{ref}} = 180^\\circ - \\theta"}</Tex>
                  </span>
                  <span className="uc-ref-rule-pair">
                    <span className="uc-ref-rule-tag">rad</span>
                    <Tex>{"\\theta_{\\text{ref}} = \\pi - \\theta"}</Tex>
                  </span>
                </span>
              </li>
              <li>
                <span className="uc-reference-rule" aria-label="Quadrant 3: in degrees, reference angle equals theta minus 180 degrees; in radians, reference angle equals theta minus pi">
                  <span className="uc-reference-quad">QIII</span>
                  <span className="uc-ref-rule-pair">
                    <span className="uc-ref-rule-tag">deg</span>
                    <Tex>{"\\theta_{\\text{ref}} = \\theta - 180^\\circ"}</Tex>
                  </span>
                  <span className="uc-ref-rule-pair">
                    <span className="uc-ref-rule-tag">rad</span>
                    <Tex>{"\\theta_{\\text{ref}} = \\theta - \\pi"}</Tex>
                  </span>
                </span>
              </li>
              <li>
                <span className="uc-reference-rule" aria-label="Quadrant 4: in degrees, reference angle equals 360 degrees minus theta; in radians, reference angle equals 2 pi minus theta">
                  <span className="uc-reference-quad">QIV</span>
                  <span className="uc-ref-rule-pair">
                    <span className="uc-ref-rule-tag">deg</span>
                    <Tex>{"\\theta_{\\text{ref}} = 360^\\circ - \\theta"}</Tex>
                  </span>
                  <span className="uc-ref-rule-pair">
                    <span className="uc-ref-rule-tag">rad</span>
                    <Tex>{"\\theta_{\\text{ref}} = 2\\pi - \\theta"}</Tex>
                  </span>
                </span>
              </li>
            </ul>
            <p className="uc-reference-note uc-reference-note-block">
              Use the degree rule with an angle in degrees and the radian rule with an angle in radians. The reference angle is always between 0° and 90° (0 and π/2 radians).
            </p>
          </div>
        </div>

        <div className="uc-ref-signs" aria-label="Quadrant signs summary">
          <div className="uc-ref-signs-intro">
            <h3 className="uc-reference-block-title">Signs by quadrant</h3>
            <p className="uc-reference-note">Read signs from the coordinates: sine follows y, cosine follows x, tangent is y/x.</p>
          </div>
          <div className="uc-ref-signs-grid">
            <div className="uc-ref-sign-cell">
              <span className="uc-ref-sign-q">I</span>
              <span>x + · y +</span>
              <span className="uc-ref-sign-func">sin + · cos + · tan +</span>
            </div>
            <div className="uc-ref-sign-cell">
              <span className="uc-ref-sign-q">II</span>
              <span>x − · y +</span>
              <span className="uc-ref-sign-func">sin + · cos − · tan −</span>
            </div>
            <div className="uc-ref-sign-cell">
              <span className="uc-ref-sign-q">III</span>
              <span>x − · y −</span>
              <span className="uc-ref-sign-func">sin − · cos − · tan +</span>
            </div>
            <div className="uc-ref-sign-cell">
              <span className="uc-ref-sign-q">IV</span>
              <span>x + · y −</span>
              <span className="uc-ref-sign-func">sin − · cos + · tan −</span>
            </div>
          </div>
        </div>
      </div>

      <div className="callout callout-warn uc-reference-conditions">
        <span className="callout-mark" aria-hidden="true">!</span>
        <div>
          <p className="callout-title">Conditions and precision</p>
          <p className="callout-text">
            <RichText text="Use **radians** whenever you use $s = r\theta$ or the coterminal form $\theta + 2\pi k$. Tangent is undefined when $x = \cos\theta = 0$; never write a number for it. Keep exact radicals such as $\dfrac{\sqrt{3}}{2}$ when an exact value is requested, and round decimals only at the end. Check the quadrant to confirm the signs of your coordinates." />
          </p>
        </div>
      </div>

      {/* Curriculum connection */}
      <aside className="uc-next-card" aria-labelledby="uc-next-lesson-title">
        <div className="uc-next-copy">
          <span className="pill pill-accent">Next in the trigonometry unit</span>
          <h2 id="uc-next-lesson-title" className="uc-next-title">Graphs of Sine &amp; Cosine</h2>
          <blockquote className="uc-next-quote">
            We&apos;ve discovered that sine and cosine describe the vertical and horizontal
            coordinates of a rotating point on the unit circle. What happens when that point keeps
            rotating? Its coordinates create two repeating waves.
          </blockquote>
          <p className="rule-text">
            <RichText text="So far we have looked at one position of the rotating point at a time. If the point keeps moving around the circle at a steady rate, its **y-coordinate (sine)** and **x-coordinate (cosine)** repeat the same pattern every full turn. Plotting those coordinates against the angle turns **circular motion into periodic functions**: smooth, repeating waves. The next lesson connects one full rotation of $360^\circ$ (or $2\pi$ radians) to one complete cycle of each wave, and shows how amplitude, period, and shifts change the graph." />
          </p>
          <div className="uc-next-formulas" aria-label="Graphs of sine and cosine preview">
            <span className="geo-formula-chip"><Tex>{"y = \\sin\\theta"}</Tex></span>
            <span className="geo-formula-chip"><Tex>{"y = \\cos\\theta"}</Tex></span>
            <span className="geo-formula-chip"><Tex>{"\\text{one cycle} = 360^\\circ = 2\\pi\\text{ rad}"}</Tex></span>
          </div>
        </div>
        <div className="uc-next-action">
          {nextLesson ? (
            <Link className="button button-primary button-lg" href={`/lessons/${nextLesson.slug}`}>
              Continue to Graphs of Sine &amp; Cosine
              <ArrowRight />
            </Link>
          ) : (
            <>
              <button type="button" className="button button-ghost button-lg" disabled aria-disabled="true">
                Graphs of Sine &amp; Cosine · Coming soon
              </button>
              <p className="uc-next-note">
                This lesson is planned next in the trigonometry sequence. This button will link to it
                as soon as the lesson is published.
              </p>
            </>
          )}
          <p className="uc-next-note">
            You have reached the end of the Unit Circle lesson and its fifteen-question knowledge
            check.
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
                You finished all {total} parts of The Unit Circle.{bestScore}
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("lab")}>
                  Revisit the Unit Circle Lab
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
