"use client";

import { NumericPractice, type PracticeQuestion } from "@/components/lesson/exponents/NumericPractice";
import { InequalityExperiment } from "@/components/lesson/geometry/InequalityExperiment";
import { AngleSumProof, ExteriorAngleProof } from "@/components/lesson/geometry/TheoremProofs";
import { Math as Tex, RichText } from "@/components/ui/Math";

const ANGLE_SUM_QUESTIONS: PracticeQuestion[] = [
  {
    id: "sum-third",
    label: "Practice · Angle sum",
    prompt: "In $\\triangle ABC$, $\\angle A = 65^\\circ$ and $\\angle B = 48^\\circ$. Find $\\angle C$.",
    answer: 67,
    tolerance: 0.01,
    answerTex: "67^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "The interior angles of a triangle add to $180^\\circ$: $65^\\circ + 48^\\circ + C = 180^\\circ$. Since $65 + 48 = 113$, $C = 180^\\circ - 113^\\circ = 67^\\circ$.",
  },
  {
    id: "sum-isosceles",
    label: "Practice · Isosceles",
    prompt: "In an isosceles triangle, the vertex angle is $36^\\circ$. Find the measure of each base angle.",
    answer: 72,
    tolerance: 0.01,
    answerTex: "72^\\circ",
    help: "Enter one base angle in degrees.",
    explanation:
      "The two base angles are equal because they are opposite the equal sides. Let each base angle be $x$. Then $36^\\circ + x + x = 180^\\circ$, so $2x = 144^\\circ$ and $x = 72^\\circ$. Check: $36^\\circ + 72^\\circ + 72^\\circ = 180^\\circ$.",
  },
  {
    id: "sum-algebra",
    label: "Practice · Algebra",
    prompt: "The interior angles of a triangle measure $x$, $x + 10^\\circ$, and $x + 20^\\circ$. Find $x$.",
    answer: 50,
    tolerance: 0.01,
    answerTex: "50^\\circ",
    help: "Enter the value of x in degrees.",
    explanation:
      "The three angles add to $180^\\circ$: $x + (x + 10) + (x + 20) = 180$. Combine like terms: $3x + 30 = 180$, so $3x = 150$ and $x = 50$. The angles are $50^\\circ$, $60^\\circ$, and $70^\\circ$; their sum is $180^\\circ$.",
  },
];

const EXTERIOR_QUESTIONS: PracticeQuestion[] = [
  {
    id: "ext-remote",
    label: "Practice · Exterior angle",
    prompt: "An exterior angle of a triangle measures $128^\\circ$. One remote interior angle measures $61^\\circ$. Find the other remote interior angle.",
    answer: 67,
    tolerance: 0.01,
    answerTex: "67^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "The exterior angle equals the sum of the two remote interior angles: $128^\\circ = 61^\\circ + x$, so $x = 67^\\circ$.",
  },
  {
    id: "ext-adjacent",
    label: "Practice · Linear pair",
    prompt: "An exterior angle at vertex $C$ measures $121^\\circ$. Find the measure of the interior angle at $C$.",
    answer: 59,
    tolerance: 0.01,
    answerTex: "59^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "The exterior angle and the adjacent interior angle at $C$ form a linear pair on the extended side, so they add to $180^\\circ$: $180^\\circ - 121^\\circ = 59^\\circ$. The two remote interior angles must add to $121^\\circ$ as well: $59^\\circ + 58^\\circ + 63^\\circ = 180^\\circ$.",
  },
  {
    id: "ext-other",
    label: "Practice · Exterior angle",
    prompt: "In a triangle, the exterior angle at $A$ is $110^\\circ$. One remote interior angle is $45^\\circ$. Find the other remote interior angle.",
    answer: 65,
    tolerance: 0.01,
    answerTex: "65^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "The exterior angle at $A$ equals the sum of the two remote interior angles: $110^\\circ = 45^\\circ + x$, so $x = 65^\\circ$. Check: the interior angle at $A$ is $180^\\circ - 110^\\circ = 70^\\circ$, and $70^\\circ + 45^\\circ + 65^\\circ = 180^\\circ$.",
  },
];

const INEQUALITY_QUESTIONS: PracticeQuestion[] = [
  {
    id: "ineq-largest-int",
    label: "Practice · Triangle inequality",
    prompt: "Two sides of a triangle are $6\\text{ cm}$ and $9\\text{ cm}$. The third side is a whole number of centimetres. What is the largest possible length of the third side?",
    answer: 14,
    tolerance: 0.01,
    answerTex: "14\\text{ cm}",
    help: "Enter a whole number of centimetres.",
    explanation:
      "The two known sides add to $6 + 9 = 15\\text{ cm}$, so the third side must be strictly less than $15\\text{ cm}$: $x < 15$. The largest whole number less than 15 is 14. Check the other inequalities: $6 + 14 = 20 > 9$ and $9 + 14 = 23 > 6$. All three hold, so $14\\text{ cm}$ works.",
  },
  {
    id: "ineq-smallest-int",
    label: "Practice · Triangle inequality",
    prompt: "Two sides of a triangle are $8\\text{ cm}$ and $11\\text{ cm}$. The third side is a whole number of centimetres. What is the smallest possible length of the third side?",
    answer: 4,
    tolerance: 0.01,
    answerTex: "4\\text{ cm}",
    help: "Enter a whole number of centimetres.",
    explanation:
      "The third side $x$ must satisfy $8 + x > 11$, so $x > 3$. The smallest whole number greater than 3 is 4. Check: $4 + 8 = 12 > 11$, $8 + 11 = 19 > 4$, and $11 + 4 = 15 > 8$. All three inequalities hold.",
  },
  {
    id: "ineq-isosceles",
    label: "Practice · Triangle inequality",
    prompt: "An isosceles triangle has two sides of length $5\\text{ cm}$. The third side is a whole number of centimetres. What is the largest possible length of the third side?",
    answer: 9,
    tolerance: 0.01,
    answerTex: "9\\text{ cm}",
    help: "Enter a whole number of centimetres.",
    explanation:
      "The two equal sides add to $5 + 5 = 10\\text{ cm}$. The third side $x$ must be strictly less than 10, so $x < 10$. The largest whole number less than 10 is 9. Check: $5 + 9 = 14 > 5$. So $9\\text{ cm}$ is valid, while $10\\text{ cm}$ would make a flat straight line.",
  },
];

export function TheoremsSection() {
  return (
    <section className="lesson-section geo-section" aria-labelledby="theorems-title">
      <header className="part-header">
        <p className="eyebrow">04 — The Triangle Theorems</p>
        <h1 id="theorems-title" className="part-title">The Triangle Theorems</h1>
        <p className="part-lead">
          Three theorems explain how the angles and sides of a triangle fit together. Do not just
          memorise them: follow each proof, see where every step comes from, and test the results
          yourself.
        </p>
      </header>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">Triangle angle sum theorem</h2>
        </div>

        <p className="prose">
          The three interior angles of every triangle add to exactly 180°, a straight angle. This is
          one of the most useful facts in geometry: if you know two angles of a triangle, you can
          always find the third.
        </p>
        <Tex display className="formula-panel">{"A + B + C = 180^\\circ"}</Tex>

        <AngleSumProof />

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">∴</span>
          <div>
            <p className="callout-title">Why the proof works in one sentence</p>
            <p className="callout-text">
              <RichText text="A line drawn through one vertex parallel to the opposite side lets alternate interior angles move angles A and B next to angle C. Together the three angles fill a straight angle, which is $180^\circ$. The proof works for every triangle because every triangle has three angles whose sum must equal the straight angle created at that vertex." />
            </p>
          </div>
        </div>

        <div className="geo-worked-grid">
          <article className="worked-card">
            <div className="worked-head">
              <span className="pill pill-accent">Worked example 1</span>
              <h3 className="worked-title">Find the third angle</h3>
            </div>
            <ol className="worked-steps">
              <li>
                <p>
                  In <Tex>{"\\triangle ABC"}</Tex>, <Tex>{"\\angle A = 65^\\circ"}</Tex> and{" "}
                  <Tex>{"\\angle B = 48^\\circ"}</Tex>. Find <Tex>{"\\angle C"}</Tex>.
                </p>
              </li>
              <li>
                <p className="worked-step-title">Write the angle sum equation</p>
                <Tex display>{"A + B + C = 180^\\circ"}</Tex>
              </li>
              <li>
                <p className="worked-step-title">Substitute the known angles and solve</p>
                <Tex display>{"65^\\circ + 48^\\circ + C = 180^\\circ"}</Tex>
                <Tex display>{"113^\\circ + C = 180^\\circ \\;\\Rightarrow\\; C = 67^\\circ"}</Tex>
              </li>
            </ol>
            <div className="worked-answer">
              <span className="worked-answer-label">Angle C</span>
              <Tex>{"67^\\circ"}</Tex>
            </div>
          </article>

          <article className="worked-card">
            <div className="worked-head">
              <span className="pill pill-accent">Worked example 2</span>
              <h3 className="worked-title">Use isosceles symmetry</h3>
            </div>
            <ol className="worked-steps">
              <li>
                <p>
                  In an isosceles triangle, the vertex angle is <Tex>{"36^\\circ"}</Tex>. Find each
                  base angle.
                </p>
              </li>
              <li>
                <p className="worked-step-title">Let the equal base angles be x</p>
                <p>
                  The base angles are equal because they are opposite the two equal sides, so both
                  measures are <Tex>{"x"}</Tex>.
                </p>
              </li>
              <li>
                <p className="worked-step-title">Use the angle sum theorem</p>
                <Tex display>{"36^\\circ + x + x = 180^\\circ"}</Tex>
                <Tex display>{"2x = 144^\\circ \\;\\Rightarrow\\; x = 72^\\circ"}</Tex>
              </li>
            </ol>
            <div className="worked-answer">
              <span className="worked-answer-label">Each base angle</span>
              <Tex>{"72^\\circ"}</Tex>
            </div>
          </article>
        </div>

        <NumericPractice
          questions={ANGLE_SUM_QUESTIONS}
          title="Find the missing angle"
        />
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Exterior angle theorem</h2>
        </div>

        <p className="prose">
          An <strong>exterior angle</strong> of a triangle is formed by one side of the triangle and
          the extension of an adjacent side. The two interior angles that are not next to it are
          called the <strong>remote interior angles</strong>. The exterior angle theorem says that
          the exterior angle equals the sum of the two remote interior angles.
        </p>
        <Tex display className="formula-panel">{"\\text{Exterior angle} = \\text{remote interior angle 1} + \\text{remote interior angle 2}"}</Tex>

        <ExteriorAngleProof />

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">∴</span>
          <div>
            <p className="callout-title">Why it works, step by step</p>
            <p className="callout-text">
              <RichText text="The exterior angle and the interior angle at the same vertex form a linear pair, so together they make $180^\circ$. The triangle angle sum theorem also gives $A + B + C = 180^\circ$, so the two remote interior angles together make $180^\circ - C$ as well. Both the exterior angle and the sum of the remote interior angles equal $180^\circ - C$, so they are equal to each other." />
            </p>
          </div>
        </div>

        <article className="worked-card">
          <div className="worked-head">
            <span className="pill pill-accent">Worked example</span>
            <h3 className="worked-title">Find both unknown angles</h3>
          </div>
          <ol className="worked-steps">
            <li>
              <p>
                The exterior angle at vertex <Tex>{"C"}</Tex> measures <Tex>{"121^\\circ"}</Tex>. One
                remote interior angle is <Tex>{"\\angle A = 58^\\circ"}</Tex>. Find the other remote
                interior angle <Tex>{"\\angle B"}</Tex> and the interior angle at <Tex>{"C"}</Tex>.
              </p>
            </li>
            <li>
              <p className="worked-step-title">Use the exterior angle theorem</p>
              <Tex display>{"\\text{Exterior} = A + B"}</Tex>
              <Tex display>{"121^\\circ = 58^\\circ + B \\;\\Rightarrow\\; B = 63^\\circ"}</Tex>
            </li>
            <li>
              <p className="worked-step-title">Use the linear pair for the interior angle at C</p>
              <Tex display>{"C = 180^\\circ - 121^\\circ = 59^\\circ"}</Tex>
            </li>
            <li>
              <p className="worked-step-title">Check with the triangle angle sum</p>
              <Tex display>{"58^\\circ + 63^\\circ + 59^\\circ = 180^\\circ"}</Tex>
              <p>Both answers are consistent.</p>
            </li>
          </ol>
          <div className="worked-answer">
            <span className="worked-answer-label">Angle B</span>
            <Tex>{"63^\\circ"}</Tex>
            <span className="worked-answer-label">Interior angle C</span>
            <Tex>{"59^\\circ"}</Tex>
          </div>
        </article>

        <div className="callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">The exterior angle is larger than either remote interior angle</p>
            <p className="callout-text">
              <RichText text="The exterior angle is the sum of two positive angles, so it is larger than each one separately. In the example above, the exterior angle is $121^\circ$, which is greater than both $58^\circ$ and $63^\circ$. This is a quick way to check whether an answer is reasonable." />
            </p>
          </div>
        </div>

        <NumericPractice
          questions={EXTERIOR_QUESTIONS}
          title="Apply the exterior angle theorem"
        />
      </div>

      {/* Part C */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part C</span>
          <h2 className="block-title">Triangle inequality theorem</h2>
        </div>

        <p className="prose">
          Three lengths can form a triangle only if every pair of sides adds to more than the third
          side. This is the <strong>triangle inequality theorem</strong>. Think of walking from one
          end of the longest side to the other: going straight along that side is the shortest
          route. Going by way of the third vertex uses the other two sides, so those two sides must
          add to more than the longest side.
        </p>
        <Tex display className="formula-panel">{"a + b > c, \\qquad b + c > a, \\qquad c + a > b"}</Tex>

        <InequalityExperiment />

        <div className="callout callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">The inequality must be strict</p>
            <p className="callout-text">
              <RichText text="If two sides add to exactly the third side, for example $2 + 3 = 5$, the three sides lie flat on a straight line. The figure has zero area and is called degenerate; it is not a triangle. If the sum is less than the third side, the sides cannot even meet. So $a + b > c$ uses $>$, not $\\ge$. The longest side is always opposite the largest angle." />
            </p>
          </div>
        </div>

        <NumericPractice
          questions={INEQUALITY_QUESTIONS}
          title="Explore the possible third side"
        />
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from The Triangle Theorems</h3>
        <ul className="summary-list">
          <li><RichText text="Triangle angle sum theorem: the three interior angles of a triangle add to $180^\circ$. The proof uses a parallel line through one vertex and alternate interior angles." /></li>
          <li><RichText text="Exterior angle theorem: an exterior angle equals the sum of the two remote interior angles. It works because both the exterior angle and the two remote interior angles equal $180^\circ$ minus the adjacent interior angle." /></li>
          <li><RichText text="Triangle inequality theorem: $a + b > c$, $b + c > a$, and $c + a > b$. Equality gives a flat, degenerate figure, not a triangle." /></li>
        </ul>
      </div>
    </section>
  );
}
