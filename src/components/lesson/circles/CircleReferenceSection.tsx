"use client";

import Link from "next/link";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { getLesson, type LessonPart } from "@/lib/lessons";
import type { LessonProgress, SectionId } from "@/lib/progress";

interface CircleReferenceSectionProps {
  parts: LessonPart[];
  progress: LessonProgress;
  onGoToPart: (part: SectionId) => void;
  onComplete: () => void;
}

interface FormulaRow {
  concept: string;
  tex: string;
  aria: string;
  when: string;
}

const FORMULA_ROWS: FormulaRow[] = [
  {
    concept: "Diameter",
    tex: "d = 2r",
    aria: "d equals 2 r",
    when: "Use when you know the radius r, or to convert between diameter and radius with r = d ÷ 2. Applies to every circle with r > 0.",
  },
  {
    concept: "Circumference",
    tex: "C = 2\\pi r",
    aria: "C equals 2 pi r",
    when: "Use when the radius is known. C is the distance around the circle, so the units are length units.",
  },
  {
    concept: "Circumference",
    tex: "C = \\pi d",
    aria: "C equals pi d",
    when: "Use when the diameter is known. It is equivalent to 2πr because d = 2r.",
  },
  {
    concept: "Area",
    tex: "A = \\pi r^2",
    aria: "A equals pi r squared",
    when: "Use for the flat surface inside the circle. The radius is squared; if you know the diameter, halve it first. Units are square units.",
  },
  {
    concept: "Arc length (degrees)",
    tex: "s = \\dfrac{\\theta}{360^\\circ} \\cdot 2\\pi r",
    aria: "s equals theta over 360 degrees times 2 pi r",
    when: "Use when the central angle θ is in degrees. The arc is the fraction θ/360° of the whole circumference. Result is a length.",
  },
  {
    concept: "Sector area (degrees)",
    tex: "A = \\dfrac{\\theta}{360^\\circ} \\cdot \\pi r^2",
    aria: "A equals theta over 360 degrees times pi r squared",
    when: "Use when the central angle θ is in degrees. The sector is the fraction θ/360° of the whole circle area. Result is an area.",
  },
  {
    concept: "Arc length (radians)",
    tex: "s = r\\theta",
    aria: "s equals r theta, with theta in radians",
    when: "Use only when θ is in radians. A full turn is 2π rad. Never substitute a degree measure into this formula.",
  },
  {
    concept: "Sector area (radians)",
    tex: "A = \\tfrac{1}{2} r^2 \\theta",
    aria: "A equals one half r squared theta, with theta in radians",
    when: "Use only when θ is in radians. It is the fraction θ/(2π) of πr². Result is an area in square units.",
  },
  {
    concept: "Inscribed angle",
    tex: "\\theta = \\tfrac{1}{2} \\times \\text{intercepted arc}",
    aria: "theta equals one half times the intercepted arc",
    when: "Use when the vertex lies on the circle and the sides are chords. The intercepted arc does not contain the vertex. The central angle on the same arc equals twice the inscribed angle.",
  },
  {
    concept: "Circle equation",
    tex: "(x - h)^2 + (y - k)^2 = r^2",
    aria: "x minus h squared plus y minus k squared equals r squared",
    when: "Use on the coordinate plane for a circle with centre (h, k) and radius r > 0. At the origin it becomes x² + y² = r². The right side is r², not r.",
  },
];

const PROPERTY_ROWS: { title: string; tex: string; note: string }[] = [
  {
    title: "Central angle and minor arc",
    tex: "\\text{minor arc} = \\text{central angle}",
    note: "A central angle has its vertex at the centre. The minor arc between its endpoints has the same measure. Minor and major arcs add to 360°.",
  },
  {
    title: "Inscribed angles on the same arc",
    tex: "\\angle ACB = \\angle ADB",
    note: "Inscribed angles that intercept the same arc are equal. An angle inscribed in a semicircle intercepts 180° and is always 90°.",
  },
  {
    title: "Perpendicular from centre to chord",
    tex: "OM \\perp AB \\Rightarrow AM = MB",
    note: "The perpendicular from the centre bisects the chord. Half the chord, the distance from the centre, and the radius form a right triangle: d² + (c/2)² = r².",
  },
  {
    title: "Equal chords",
    tex: "AB = CD \\Rightarrow \\angle AOB = \\angle COD",
    note: "In the same circle or congruent circles, equal chords subtend equal central angles, cut off equal arcs, and are equidistant from the centre.",
  },
  {
    title: "Perpendicular bisector of a chord",
    tex: "\\text{perp. bisector of } AB \\text{ passes through } O",
    note: "Every point on the perpendicular bisector of a chord is equidistant from its endpoints. The centre is equidistant from both endpoints, so it lies on that line.",
  },
  {
    title: "Tangent at the point of tangency",
    tex: "OT \\perp PT",
    note: "A tangent touches the circle at exactly one point. The radius drawn to that point is perpendicular to the tangent, giving a 90° angle.",
  },
  {
    title: "Two tangents from an external point",
    tex: "PA = PB",
    note: "Tangent segments from the same external point to a circle are equal in length. They are matching sides of two congruent right triangles.",
  },
];

const WORKED_ROWS: string[][] = [
  ["Perimeter and area", "r = 7 cm", "C = 2π(7) = 14π ≈ 43.98 cm", "A = π(7)² = 49π ≈ 153.94 cm²"],
  ["Diameter to radius", "d = 16 m", "r = 8 m", "C = 16π ≈ 50.27 m; A = 64π ≈ 201.06 m²"],
  ["Arc length in degrees", "r = 9, θ = 80°", "s = (80/360)(18π) = 4π", "s ≈ 12.57 units"],
  ["Sector area in degrees", "r = 9, θ = 80°", "A = (80/360)(81π) = 18π", "A ≈ 56.55 square units"],
  ["Arc length in radians", "r = 6, θ = 2π/3", "s = 6(2π/3) = 4π", "s ≈ 12.57 units"],
  ["Sector area in radians", "r = 6, θ = 2π/3", "A = ½(36)(2π/3) = 12π", "A ≈ 37.70 square units"],
  ["Inscribed angle", "intercepted arc = 124°", "θ = ½(124°)", "θ = 62°"],
  ["Chord distance", "r = 13, chord c = 24", "d² + 12² = 13²", "d = 5 units"],
  ["Tangent length", "r = 8, OP = 17", "t² + 8² = 17²", "t = 15 units"],
  ["Circle equation", "centre (2, −3), r = 5", "(x − 2)² + (y − (−3))² = 5²", "(x − 2)² + (y + 3)² = 25"],
  ["Point on a circle", "test (5, 1) in (x − 2)² + (y + 3)² = 25", "(5 − 2)² + (1 + 3)² = 9 + 16 = 25", "Yes, the point lies on the circle."],
];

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

export function CircleReferenceSection({
  parts,
  progress,
  onGoToPart,
  onComplete,
}: CircleReferenceSectionProps) {
  const total = parts.length;
  const completedCount = parts.filter((part) => progress.sections[part.id] === true).length;
  const pendingParts = parts.filter(
    (part) => part.id !== "reference" && progress.sections[part.id] !== true,
  );
  const completed = progress.completed;
  const bestScore = progress.quiz
    ? ` Your best quiz score is ${progress.quiz.best} out of ${progress.quiz.total}.`
    : "";
  const nextLesson = getLesson("proof-reasoning");

  return (
    <section className="lesson-section sd-section ci-section sd-reference-section" aria-labelledby="ci-reference-title">
      <header className="part-header">
        <p className="eyebrow">13 — Formula Reference</p>
        <h1 id="ci-reference-title" className="part-title">Formula Reference</h1>
        <p className="part-lead">
          You have reached the end of Circles. Use this page to check the big ideas, review every required formula with the
          conditions for using it, and mark the lesson complete when you are ready.
        </p>
      </header>

      <div className="sd-recap-grid">
        <article className="info-card sd-recap-card">
          <h2 className="sd-recap-title">A reliable circle workflow</h2>
          <ol className="sd-recap-steps">
            <li><strong>Name what you know.</strong> Is the given length a radius, diameter, chord, or tangent segment? A diameter is twice the radius, so convert before substituting.</li>
            <li><strong>Match the formula to the quantity.</strong> Circumference and arc length are lengths. Area and sector area are areas. Check that the units of the answer match the question.</li>
            <li><strong>Check the angle unit.</strong> Use θ/360° with degrees. Use s = rθ and A = ½r²θ only with radians. Convert with 180° = π rad when needed.</li>
            <li><strong>Look for a right triangle.</strong> Chord problems use d² + (c/2)² = r². Tangent problems use t² + r² = OP². The right angle is at the midpoint of the chord or at the point of tangency.</li>
            <li><strong>Connect angles and arcs.</strong> A central angle equals its arc. An inscribed angle is half its intercepted arc. Angles inscribed on the same arc are equal, and an angle in a semicircle is 90°.</li>
            <li><strong>Read circle equations carefully.</strong> Centre (h, k) comes from the numbers subtracted inside the brackets; radius is the positive square root of the right side. Check a point by substituting its coordinates.</li>
          </ol>
        </article>

        <article className="info-card sd-recap-card">
          <h2 className="sd-recap-title">Choose the right relationship</h2>
          <div className="table-scroll">
            <table className="sd-table sd-recap-table">
              <caption className="sr-only">Guide for choosing a circle formula or property</caption>
              <thead>
                <tr>
                  <th scope="col">Question to ask</th>
                  <th scope="col">Use</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sd-table-key">Distance around the edge?</td>
                  <td>C = 2πr = πd</td>
                  <td>Circumference is proportional to r and d.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Surface inside the circle?</td>
                  <td>A = πr²</td>
                  <td>Area is proportional to r², so it uses square units.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Part of the edge or part of the area?</td>
                  <td>Multiply by θ/360° (or θ/2π)</td>
                  <td>A sector and its arc are the same fraction of the whole circle as the central angle is of a full turn.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Vertex on the circle?</td>
                  <td>Inscribed angle = ½ intercepted arc</td>
                  <td>The central angle on the same arc is twice as large.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Chord, radius, and distance from the centre?</td>
                  <td>d² + (c/2)² = r²</td>
                  <td>The perpendicular from the centre bisects the chord and forms a right triangle.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Tangent touching a circle at T?</td>
                  <td>OT ⟂ tangent; equal tangents from P</td>
                  <td>Right triangles give the Pythagorean theorem and congruent tangent pairs.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Circle on the coordinate plane?</td>
                  <td>(x − h)² + (y − k)² = r²</td>
                  <td>The distance from (h, k) to (x, y) is r (Pythagorean theorem).</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            “Exact” answers keep π or radicals, such as 14π cm or 4π units. “Approximate” answers use a decimal value of π and
            are rounded. State which kind you are giving.
          </p>
        </article>
      </div>

      <div className="sd-formula-sheet ci-ref-sheet">
        <div className="sd-formula-sheet-head">
          <span className="pill pill-accent">Reference sheet</span>
          <h2 className="sd-ref-sheet-title">Circles formula sheet</h2>
          <p className="sd-small-note">
            Every required formula in one place, with its variables and the conditions for using it. Spoken descriptions are
            included for screen readers.
          </p>
        </div>
        <div className="table-scroll">
          <table className="sd-table ci-ref-table" data-testid="circle-formula-table">
            <caption className="sr-only">Circle formulas with conditions for use</caption>
            <thead>
              <tr>
                <th scope="col">Concept</th>
                <th scope="col">Formula</th>
                <th scope="col">When it applies</th>
              </tr>
            </thead>
            <tbody>
              {FORMULA_ROWS.map((row, index) => (
                <tr key={`${row.concept}-${index}`}>
                  <th scope="row" className="ci-ref-concept">{row.concept}</th>
                  <td className="ci-ref-formula">
                    <span role="img" aria-label={row.aria}>
                      <Tex>{row.tex}</Tex>
                    </span>
                  </td>
                  <td className="ci-ref-when">{row.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="ci-progression">
        <h3 className="panel-title">Chord and tangent properties</h3>
        <div className="ci-prop-grid">
          {PROPERTY_ROWS.map((row) => (
            <article key={row.title} className="info-card ci-prop-card">
              <h4 className="panel-title">{row.title}</h4>
              <div className="ci-prop-formula"><Tex>{row.tex}</Tex></div>
              <p className="sd-small-note">{row.note}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="ci-example-block">
        <h3 className="panel-title">Worked example for every rule</h3>
        <p className="sd-small-note">Use these quick checks to verify that you can apply each formula correctly.</p>
        <div className="table-scroll">
          <table className="sd-table ci-table">
            <caption className="sr-only">Worked example for each circle formula</caption>
            <thead>
              <tr>
                <th scope="col">Rule</th>
                <th scope="col">Given</th>
                <th scope="col">Working</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {WORKED_ROWS.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={index} className={index === 0 ? "sd-table-key" : undefined}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="callout callout-warn sd-callout ci-callout">
        <span className="callout-mark" aria-hidden="true">!</span>
        <div>
          <p className="callout-title">Conditions and edge cases to remember</p>
          <p className="callout-text">
            <RichText text={String.raw`**Radius:** must be positive. A circle cannot have radius 0 or a negative radius. **Diameter:** always $d = 2r$, and a diameter is the longest chord. **Angle units:** $s = r\theta$ and $A = \frac{1}{2}r^2\theta$ require $\theta$ in radians; the $\theta/360^\circ$ formulas require degrees. **Central angle vs arc:** a minor arc and its central angle have equal measures; the major arc is $360^\circ$ minus the minor arc. **Inscribed angle:** vertex must be on the circle, and the intercepted arc does not contain the vertex. Its measure is half the arc, never double. **Semicircle:** an angle inscribed in a semicircle is $90^\circ$. **Chord:** the perpendicular from the **centre** bisects the chord; equal chords need the same circle or congruent circles. **Tangent:** the right angle is at the point of tangency, not at the centre; equal tangent segments come from the same **external** point. **Circle equation:** $(x - h)^2 + (y - k)^2 = r^2$ with $r > 0$; the right side is $r^2$, and the signs inside the brackets are opposite to the centre coordinates. **Exact vs approximate:** answers written with $\pi$ are exact; decimals are approximations. **Angle conversion:** $180^\circ = \pi$ radians and $360^\circ = 2\pi$ radians.`} />
          </p>
        </div>
      </div>

      <aside className="sd-next-card" aria-labelledby="ci-next-title">
        <div className="sd-next-copy">
          <span className="pill pill-accent">Next in Geometry</span>
          <h2 id="ci-next-title" className="sd-next-title">Proof &amp; Reasoning</h2>
          <blockquote className="sd-next-quote">
            Circles give you a collection of theorems that are connected by right triangles, isosceles triangles, and
            symmetry. The next step is to organise those connections into clear logical proofs.
          </blockquote>
          <p className="rule-text">
            <RichText text="**Circles** showed how definitions and a few core theorems explain circumference, area, arcs, sectors, chords, tangents, and coordinate equations. **Proof & Reasoning** will build on these ideas to justify each conclusion from stated assumptions and known theorems." />
          </p>
          <div className="sd-next-formulas" aria-label="Circle formula preview">
            <span className="geo-formula-chip"><Tex>{"A = \\pi r^2"}</Tex></span>
            <span className="geo-formula-chip"><Tex>{"\\theta = \\tfrac{1}{2}\\,\\widehat{AB}"}</Tex></span>
            <span className="geo-formula-chip"><Tex>{"(x - h)^2 + (y - k)^2 = r^2"}</Tex></span>
          </div>

          <nav className="sd-ref-nav" aria-label="Lesson navigation">
            <Link href="/lessons/angles-triangles" className="button button-ghost">
              ← Previous lesson: Angles &amp; Triangles
            </Link>
            {nextLesson ? (
              <Link href={`/lessons/${nextLesson.slug}`} className="button button-ghost">
                Next lesson: {nextLesson.title}
                <ArrowRight />
              </Link>
            ) : (
              <button type="button" className="button button-ghost" disabled aria-disabled="true">
                Next lesson: Proof &amp; Reasoning · Coming soon
              </button>
            )}
          </nav>
        </div>
        <div className="sd-next-action">
          <Link href="/subjects" className="button button-soft">
            Browse Geometry
          </Link>
          <p className="sd-next-note">
            {nextLesson
              ? "Continue to the next Geometry lesson."
              : "Proof & Reasoning is planned next in the Geometry sequence. This button will link to it as soon as the lesson is published."}
          </p>
          <p className="sd-next-note">
            You have reached the end of Circles and its fourteen-question knowledge check.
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
                You finished all {total} parts of Circles.{bestScore}
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("experiment")}>
                  Revisit the Circle Explorer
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
