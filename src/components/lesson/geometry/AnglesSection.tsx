"use client";

import { AngleExplorer, AngleTypeExplorer } from "@/components/lesson/geometry/AngleExplorer";
import { AnglePairLab, VerticalAnglesLab } from "@/components/lesson/geometry/AnglePairsLab";
import { NumericPractice, type PracticeQuestion } from "@/components/lesson/exponents/NumericPractice";
import { Math as Tex, RichText } from "@/components/ui/Math";

const PAIR_QUESTIONS: PracticeQuestion[] = [
  {
    id: "pair-complement",
    label: "Practice · Complementary",
    prompt: "Angles $A$ and $B$ are complementary. If $A = 37^\\circ$, find $B$.",
    answer: 53,
    tolerance: 0.01,
    answerTex: "53^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "Complementary angles add to $90^\\circ$: $A + B = 90^\\circ$, so $B = 90^\\circ - 37^\\circ = 53^\\circ$. Check: $37^\\circ + 53^\\circ = 90^\\circ$.",
  },
  {
    id: "pair-supplement",
    label: "Practice · Supplementary",
    prompt: "Angles $A$ and $B$ are supplementary. If $A = 124^\\circ$, find $B$.",
    answer: 56,
    tolerance: 0.01,
    answerTex: "56^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "Supplementary angles add to $180^\\circ$: $B = 180^\\circ - 124^\\circ = 56^\\circ$. Check: $124^\\circ + 56^\\circ = 180^\\circ$.",
  },
  {
    id: "pair-complement-2",
    label: "Practice · Complement",
    prompt: "What is the complement of a $63^\\circ$ angle?",
    answer: 27,
    tolerance: 0.01,
    answerTex: "27^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "The complement is the angle that adds to $90^\\circ$: $90^\\circ - 63^\\circ = 27^\\circ$. Check: $63^\\circ + 27^\\circ = 90^\\circ$.",
  },
  {
    id: "pair-algebra",
    label: "Practice · Algebra",
    prompt: "An angle is $18^\\circ$ larger than its complement. Find the smaller angle.",
    answer: 36,
    tolerance: 0.01,
    answerTex: "36^\\circ",
    help: "Enter the smaller angle in degrees.",
    explanation:
      "Let the smaller angle be $x$. Then its complement is $x + 18^\\circ$. They add to $90^\\circ$: $x + (x + 18) = 90$, so $2x = 72$ and $x = 36$. Check: $36^\\circ + 54^\\circ = 90^\\circ$, and $54^\\circ$ is $18^\\circ$ larger than $36^\\circ$.",
  },
];

const VERTICAL_QUESTIONS: PracticeQuestion[] = [
  {
    id: "vertical-opposite",
    label: "Practice · Vertical angles",
    prompt: "Two straight lines cross. One of the angles is $125^\\circ$. What is the measure of the angle vertically opposite to it?",
    answer: 125,
    tolerance: 0.01,
    answerTex: "125^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "Vertical angles are equal, so the angle opposite $125^\\circ$ is also $125^\\circ$. Its adjacent angles are $180^\\circ - 125^\\circ = 55^\\circ$.",
  },
  {
    id: "vertical-adjacent",
    label: "Practice · Linear pair",
    prompt: "Two straight lines cross. One of the angles is $125^\\circ$. What is the measure of an adjacent angle?",
    answer: 55,
    tolerance: 0.01,
    answerTex: "55^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "Adjacent angles on a straight line form a linear pair, so they add to $180^\\circ$: $180^\\circ - 125^\\circ = 55^\\circ$.",
  },
];

export function AnglesSection() {
  return (
    <section className="lesson-section geo-section" aria-labelledby="angles-title">
      <header className="part-header">
        <p className="eyebrow">01 — Understanding Angles</p>
        <h1 id="angles-title" className="part-title">Understanding Angles</h1>
        <p className="part-lead">
          An angle measures turn. In this section you will name the parts of an angle, classify
          angles by size, and use complementary, supplementary, vertical, and adjacent relationships
          to find unknown measures.
        </p>
      </header>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">What is an angle?</h2>
        </div>

        <p className="prose">
          An <strong>angle</strong> is the amount of rotation between two rays that share a common
          endpoint. The shared endpoint is the <strong>vertex</strong>. The two rays are the{" "}
          <strong>sides</strong> of the angle. We can think of one side as the starting position
          (the <strong>initial side</strong>) and the other as the ending position (the{" "}
          <strong>terminal side</strong>).
        </p>

        <div className="general-form-card">
          <p className="general-form-label">Anatomy of an angle</p>
          <div className="component-grid">
            <div className="component-card">
              <span className="component-symbol">V</span>
              <p className="component-name">Vertex</p>
              <p className="component-desc">
                The common endpoint where the two rays meet. In the diagram it is the centre point.
              </p>
            </div>
            <div className="component-card">
              <span className="component-symbol">→</span>
              <p className="component-name">Rays and sides</p>
              <p className="component-desc">
                Each ray starts at the vertex and goes on forever in one direction. The initial
                side is fixed; the terminal side rotates.
              </p>
            </div>
            <div className="component-card">
              <span className="component-symbol">°</span>
              <p className="component-name">Degrees</p>
              <p className="component-desc">
                A full turn is 360°. One degree is 1/360 of a full turn, so a quarter turn is 90°.
              </p>
            </div>
          </div>
          <div className="general-form-example">
            <p className="geo-note-line">
              <strong>Angle notation.</strong> Three letters name an angle, and the middle letter is
              always the vertex: <Tex>{"\\angle ABC"}</Tex> is the angle at <Tex>{"B"}</Tex> formed by
              rays <Tex>{"BA"}</Tex> and <Tex>{"BC"}</Tex>. It is the same angle as{" "}
              <Tex>{"\\angle CBA"}</Tex>. When no other angle shares vertex <Tex>{"B"}</Tex>, we can
              write <Tex>{"\\angle B"}</Tex>. A Greek letter such as <Tex>{"\\theta"}</Tex> often
              labels an angle whose measure we want to find.
            </p>
          </div>
        </div>

        <div className="angle-explorer-block">
          <AngleExplorer />
        </div>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">↻</span>
          <div>
            <p className="callout-title">The size of an angle depends on the turn, not on the rays&apos; length</p>
            <p className="callout-text">
              <RichText text="Extending the rays does not change the angle, because the opening between them is the same. What matters is how far the terminal side rotates from the initial side around the vertex. Notice also that one ray and the full circle give an angle of 360°: the terminal side has made one complete turn." />
            </p>
          </div>
        </div>
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Types of angles</h2>
        </div>

        <p className="prose">
          Angles are classified by their measure. A right angle is exactly 90°, a straight angle is
          exactly 180°, and a full rotation is exactly 360°. The other types lie strictly between
          these values. Pick a card to load an example into the explorer, then drag the blue ray to
          see the classification change live.
        </p>

        <AngleTypeExplorer />

        <div className="callout callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Watch the exact boundaries</p>
            <p className="callout-text">
              <RichText text="The classifications use the exact measure: $0^\circ < \theta < 90^\circ$ is acute, $\theta = 90^\circ$ is right, $90^\circ < \theta < 180^\circ$ is obtuse, $\theta = 180^\circ$ is straight, $180^\circ < \theta < 360^\circ$ is reflex, and $\theta = 360^\circ$ is a full rotation. An angle of $89.9^\circ$ is acute; an angle of $90.1^\circ$ is obtuse. At $\theta = 0^\circ$ the two rays coincide and the opening has closed." />
            </p>
          </div>
        </div>
      </div>

      {/* Part C */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part C</span>
          <h2 className="block-title">Complementary and supplementary angles</h2>
        </div>

        <p className="prose">
          Two angles that add to 90° are <strong>complementary</strong>. Each angle is the{" "}
          <strong>complement</strong> of the other. Two angles that add to 180° are{" "}
          <strong>supplementary</strong>, and each is the <strong>supplement</strong> of the other.
          For example, a 37° angle has a complement of 53° and a supplement of 143°.
        </p>

        <div className="split-panel">
          <div className="info-card">
            <span className="pill pill-accent">Complementary</span>
            <h3 className="panel-title"><Tex>{"A + B = 90^\\circ"}</Tex></h3>
            <p className="rule-text">
              <RichText text="Together, complementary angles make a right angle. If one angle is $A$, the other is $90^\circ - A$. Both angles must be acute (greater than $0^\circ$ and less than $90^\circ$)." />
            </p>
          </div>
          <div className="info-card">
            <span className="pill pill-accent">Supplementary</span>
            <h3 className="panel-title"><Tex>{"A + B = 180^\\circ"}</Tex></h3>
            <p className="rule-text">
              <RichText text="Together, supplementary angles make a straight angle. If one angle is $A$, the other is $180^\circ - A$. One of the two may be acute, right, or obtuse, but both cannot be obtuse." />
            </p>
          </div>
        </div>

        <div className="callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Position does not matter for complements and supplements</p>
            <p className="callout-text">
              <RichText text="Complementary and supplementary angles do not have to be next to each other. A $40^\circ$ angle on one side of the page and a $50^\circ$ angle on the other side are still complementary. Position matters for adjacent angles, vertical angles, and linear pairs, which you will meet in Part D." />
            </p>
          </div>
        </div>

        <AnglePairLab />

        <NumericPractice
          questions={PAIR_QUESTIONS}
          title="Find the missing angle"
        />
      </div>

      {/* Part D */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part D</span>
          <h2 className="block-title">Vertical and adjacent angles</h2>
        </div>

        <p className="prose">
          <strong>Adjacent angles</strong> share a vertex and a side, and their interiors do not
          overlap. <strong>Vertical angles</strong> are the opposite angles formed when two straight
          lines cross. A <strong>linear pair</strong> is a pair of adjacent angles whose non-common
          sides form a straight line, so the two angles add to 180°.
        </p>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">∴</span>
          <div>
            <p className="callout-title">Why vertically opposite angles are equal</p>
            <p className="callout-text">
              <RichText text="Label the four angles around the intersection 1, 2, 3, and 4 in order. Angles 1 and 2 form a linear pair, so $1 + 2 = 180^\circ$. Angles 2 and 3 also form a linear pair, so $2 + 3 = 180^\circ$. Both sums equal $180^\circ$, so $1 + 2 = 2 + 3$. Subtract angle 2 from both sides: angle 1 equals angle 3. The same argument shows angle 2 equals angle 4." />
            </p>
          </div>
        </div>

        <VerticalAnglesLab />

        <NumericPractice
          questions={VERTICAL_QUESTIONS}
          title="Use vertical angles and linear pairs"
        />
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Understanding Angles</h3>
        <ul className="summary-list">
          <li><RichText text="An angle is a rotation between two rays that share a vertex. It is measured in degrees, with one full turn equal to $360^\circ$." /></li>
          <li><RichText text="Angles are acute ($0^\circ < \theta < 90^\circ$), right ($90^\circ$), obtuse ($90^\circ < \theta < 180^\circ$), straight ($180^\circ$), reflex ($180^\circ < \theta < 360^\circ$), or a full rotation ($360^\circ$)." /></li>
          <li><RichText text="Complementary angles add to $90^\circ$; supplementary angles add to $180^\circ$. The relationship is about the sum, not about position." /></li>
          <li><RichText text="When two straight lines cross, vertical angles are equal and adjacent angles form linear pairs that add to $180^\circ$." /></li>
        </ul>
      </div>
    </section>
  );
}
