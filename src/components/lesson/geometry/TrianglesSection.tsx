"use client";

import { TriangleFigure } from "@/components/graph/TriangleFigure";
import { MiniChoiceDeck, type MiniChoiceQuestion } from "@/components/lesson/geometry/MiniChoiceDeck";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { triangleFromAngles, triangleFromSSS, type Triangle } from "@/lib/geometry";

const EQUILATERAL: Triangle = {
  A: { x: 0, y: 0 },
  B: { x: 6, y: 0 },
  C: { x: 3, y: 3 * Math.sqrt(3) },
};
const ISOSCELES: Triangle =
  triangleFromSSS(5, 5, 6) ?? { A: { x: 0, y: 0 }, B: { x: 6, y: 0 }, C: { x: 3, y: 4 } };
const SCALENE: Triangle =
  triangleFromSSS(4, 5, 6) ?? { A: { x: 0, y: 0 }, B: { x: 6, y: 0 }, C: { x: 2, y: 4 } };
const ACUTE: Triangle =
  triangleFromSSS(5, 6, 7) ?? { A: { x: 0, y: 0 }, B: { x: 7, y: 0 }, C: { x: 3, y: 5 } };
const RIGHT: Triangle = { A: { x: 0, y: 0 }, B: { x: 4, y: 0 }, C: { x: 0, y: 3 } };
const OBTUSE: Triangle =
  triangleFromAngles(120, 35) ?? { A: { x: 0, y: 0 }, B: { x: 1, y: 0 }, C: { x: -0.2, y: 0.4 } };

const PARTS_POINTS: Triangle = {
  A: { x: 0, y: 0 },
  B: { x: 6, y: 0 },
  C: { x: 2.2, y: 4.2 },
};

const CLASSIFY_QUESTIONS: MiniChoiceQuestion[] = [
  {
    id: "cls-equilateral",
    prompt: "A triangle has side lengths 6, 6, and 6. Classify it by its sides.",
    choices: [
      {
        id: "a",
        text: "Equilateral",
        correct: true,
        feedback: "Correct. All three sides have the same length, so the triangle is equilateral.",
      },
      {
        id: "b",
        text: "Isosceles",
        feedback: "An equilateral triangle does have at least two equal sides, but when all three sides are equal, the more specific name is equilateral.",
      },
      {
        id: "c",
        text: "Scalene",
        feedback: "A scalene triangle has three sides of different lengths. Here all three sides are 6.",
      },
    ],
    explanation:
      "All three sides are equal, so the triangle is equilateral. Its three angles are also equal: each is 180° ÷ 3 = 60°.",
  },
  {
    id: "cls-isosceles",
    prompt: "A triangle has side lengths 4, 4, and 7. Classify it by its sides.",
    choices: [
      {
        id: "a",
        text: "Equilateral",
        feedback: "Only two sides are equal (4 and 4). The third side is 7, so the triangle is not equilateral.",
      },
      {
        id: "b",
        text: "Isosceles",
        correct: true,
        feedback: "Correct. Two sides have the same length, so the triangle is isosceles.",
      },
      {
        id: "c",
        text: "Scalene",
        feedback: "A scalene triangle has no equal sides. Here two sides are both 4.",
      },
    ],
    explanation:
      "Two sides are equal, so the triangle is isosceles. The angles opposite the equal sides are also equal (the base angles). Note that 4 + 4 = 8 > 7, so these lengths do form a triangle.",
  },
  {
    id: "cls-scalene",
    prompt: "A triangle has side lengths 5, 7, and 9. Classify it by its sides.",
    choices: [
      {
        id: "a",
        text: "Equilateral",
        feedback: "None of the sides are equal, so the triangle is not equilateral.",
      },
      {
        id: "b",
        text: "Isosceles",
        feedback: "An isosceles triangle needs at least two equal sides. The sides 5, 7, and 9 are all different.",
      },
      {
        id: "c",
        text: "Scalene",
        correct: true,
        feedback: "Correct. All three side lengths are different, so the triangle is scalene.",
      },
    ],
    explanation:
      "All three sides have different lengths, so the triangle is scalene. Check the triangle inequality: 5 + 7 = 12 > 9, so the sides do form a triangle.",
  },
  {
    id: "cls-acute",
    prompt: "A triangle has interior angles 50°, 60°, and 70°. Classify it by its angles.",
    choices: [
      {
        id: "a",
        text: "Acute",
        correct: true,
        feedback: "Correct. Every interior angle is less than 90°.",
      },
      {
        id: "b",
        text: "Right",
        feedback: "A right triangle has one angle of exactly 90°. None of these angles is 90°.",
      },
      {
        id: "c",
        text: "Obtuse",
        feedback: "An obtuse triangle has one angle greater than 90°. All three angles here are less than 90°.",
      },
    ],
    explanation:
      "All three interior angles (50°, 60°, and 70°) are acute, so the triangle is an acute triangle. Their sum is 180°, as required.",
  },
  {
    id: "cls-right",
    prompt: "A triangle has interior angles 90°, 35°, and 55°. Classify it by its angles.",
    choices: [
      {
        id: "a",
        text: "Acute",
        feedback: "An acute triangle has all three angles less than 90°. Here one angle is exactly 90°.",
      },
      {
        id: "b",
        text: "Right",
        correct: true,
        feedback: "Correct. One interior angle is exactly 90°, so the triangle is a right triangle.",
      },
      {
        id: "c",
        text: "Obtuse",
        feedback: "An obtuse triangle has an angle greater than 90°. The largest angle here is exactly 90°.",
      },
    ],
    explanation:
      "One angle is exactly 90°, so the triangle is a right triangle. The side opposite the right angle is the hypotenuse. The other two angles are complementary: 35° + 55° = 90°.",
  },
  {
    id: "cls-obtuse",
    prompt: "A triangle has interior angles 120°, 40°, and 20°. Classify it by its angles.",
    choices: [
      {
        id: "a",
        text: "Acute",
        feedback: "An acute triangle has every angle less than 90°. Here 120° is greater than 90°.",
      },
      {
        id: "b",
        text: "Right",
        feedback: "A right triangle has one 90° angle. There is no 90° angle here.",
      },
      {
        id: "c",
        text: "Obtuse",
        correct: true,
        feedback: "Correct. One interior angle is greater than 90°, so the triangle is obtuse.",
      },
    ],
    explanation:
      "Because 120° > 90°, the triangle is obtuse. The other two angles must be acute, since 120° + 40° + 20° = 180° and any further angle over 90° would push the sum above 180°.",
  },
];

function TypeCard({
  badge,
  title,
  children,
  figure,
  tone,
}: {
  badge: string;
  title: string;
  children: React.ReactNode;
  figure: React.ReactNode;
  tone: "blue" | "amber" | "green";
}) {
  return (
    <article className={`geo-type-card geo-type-${tone}`}>
      <div className="dark-canvas geo-canvas-card geo-type-figure">{figure}</div>
      <div className="geo-type-copy">
        <span className={`pill ${tone === "blue" ? "pill-accent" : "pill-soft"}`}>{badge}</span>
        <h3 className="geo-type-title">{title}</h3>
        {children}
      </div>
    </article>
  );
}

export function TrianglesSection() {
  return (
    <section className="lesson-section geo-section" aria-labelledby="triangles-title">
      <header className="part-header">
        <p className="eyebrow">03 — Understanding Triangles</p>
        <h1 id="triangles-title" className="part-title">Understanding Triangles</h1>
        <p className="part-lead">
          A triangle is the simplest closed shape made from straight sides, yet it has a rich set of
          properties. Learn its parts, then classify triangles by their sides and by their angles.
        </p>
      </header>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">What is a triangle?</h2>
        </div>

        <p className="prose">
          A <strong>triangle</strong> is a closed figure formed by three line segments that meet
          end to end. It has three sides, three vertices, three interior angles, and three exterior
          angles. The triangle with vertices <Tex>{"A"}</Tex>, <Tex>{"B"}</Tex>, and{" "}
          <Tex>{"C"}</Tex> is written <Tex>{"\\triangle ABC"}</Tex>.
        </p>

        <div className="geo-split">
          <figure className="geo-figure-panel">
            <div className="dark-canvas geo-canvas-card">
              <TriangleFigure
                points={PARTS_POINTS}
                width={460}
                height={300}
                pad={58}
                showAngles
                sideNameText={["a", "b", "c"]}
                exteriorAt={["C"]}
                angleColors={{ A: "#5fa8ff", B: "#ffb547", C: "#3ddc97" }}
                ariaLabel="Triangle A B C with interior angles marked at each vertex, sides labelled a, b, and c opposite the matching vertices, and one exterior angle shown at vertex C."
              />
            </div>
            <figcaption className="figure-caption">
              Triangle <Tex>{"ABC"}</Tex>. Side <Tex>{"a"}</Tex> is opposite angle <Tex>{"A"}</Tex>, side{" "}
              <Tex>{"b"}</Tex> is opposite <Tex>{"B"}</Tex>, and side <Tex>{"c"}</Tex> is opposite{" "}
              <Tex>{"C"}</Tex>. The pink arc shows one exterior angle at <Tex>{"C"}</Tex>, formed by
              extending side <Tex>{"AC"}</Tex> beyond <Tex>{"C"}</Tex>.
            </figcaption>
          </figure>

          <div className="fact-grid">
            <div className="fact-card">
              <span className="fact-symbol fact-vertex" aria-hidden="true" />
              <h3 className="fact-title">Three sides</h3>
              <p className="fact-text">
                The segments <Tex>{"AB"}</Tex>, <Tex>{"BC"}</Tex>, and <Tex>{"CA"}</Tex>. A side is named
                with the lowercase letter of the vertex it is opposite: <Tex>{"a = BC"}</Tex>,{" "}
                <Tex>{"b = CA"}</Tex>, <Tex>{"c = AB"}</Tex>.
              </p>
            </div>
            <div className="fact-card">
              <span className="fact-symbol fact-axis" aria-hidden="true" />
              <h3 className="fact-title">Three vertices</h3>
              <p className="fact-text">
                The three corners <Tex>{"A"}</Tex>, <Tex>{"B"}</Tex>, and <Tex>{"C"}</Tex>. Each vertex
                is where two sides meet. The plural of vertex is vertices.
              </p>
            </div>
            <div className="fact-card">
              <span className="fact-symbol fact-root" aria-hidden="true" />
              <h3 className="fact-title">Three interior angles</h3>
              <p className="fact-text">
                Inside the triangle at each vertex: <Tex>{"\\angle A"}</Tex>, <Tex>{"\\angle B"}</Tex>,
                and <Tex>{"\\angle C"}</Tex>. They always have positive measures and add to 180°.
              </p>
            </div>
            <div className="fact-card">
              <span className="fact-symbol fact-yint" aria-hidden="true" />
              <h3 className="fact-title">Three exterior angles</h3>
              <p className="fact-text">
                At each vertex, extend one side. The angle between the extension and the other side
                is an exterior angle. It forms a linear pair with the interior angle at that vertex,
                so the two add to 180°.
              </p>
            </div>
          </div>
        </div>

        <div className="callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Naming sides and angles</p>
            <p className="callout-text">
              <RichText text="Use uppercase letters for vertices and angles, and the matching lowercase letter for the opposite side. In $\triangle ABC$, the side opposite $\angle A$ is $a = BC$. This convention keeps formulas compact: the triangle inequality $a + b > c$ uses side lengths, and the exterior angle theorem uses interior angles." />
            </p>
          </div>
        </div>
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Classifying triangles by sides</h2>
        </div>

        <p className="prose">
          Triangles are sorted by how many sides are equal. The matching angles follow: angles
          opposite equal sides are equal.
        </p>

        <div className="geo-type-list">
          <TypeCard
            tone="blue"
            badge="3 equal sides"
            title="Equilateral triangle"
            figure={
              <TriangleFigure
                points={EQUILATERAL}
                width={420}
                height={270}
                pad={56}
                showAngles
                sideText={["6", "6", "6"]}
                ticks={[1, 1, 1]}
                ariaLabel="Equilateral triangle with three equal sides of length 6 and three interior angles of 60 degrees."
              />
            }
          >
            <ul className="geo-bullet-list">
              <li>All three sides have the same length.</li>
              <li>All three interior angles are equal, and each measures 60°.</li>
              <li>It is also isosceles, but the name equilateral is more specific.</li>
            </ul>
            <div className="geo-formula-chip">
              <Tex>{"A = B = C = 60^\\circ"}</Tex>
            </div>
          </TypeCard>

          <TypeCard
            tone="amber"
            badge="At least 2 equal sides"
            title="Isosceles triangle"
            figure={
              <TriangleFigure
                points={ISOSCELES}
                width={420}
                height={270}
                pad={56}
                showAngles
                sideText={["5", "5", "6"]}
                ticks={[1, 1, 0]}
                ariaLabel="Isosceles triangle with two sides of length 5, a base of length 6, and two equal base angles."
              />
            }
          >
            <ul className="geo-bullet-list">
              <li>At least two sides have the same length.</li>
              <li>The angles opposite the equal sides are equal. They are called the base angles.</li>
              <li>
                In this example the base angles are both about 53.1°, and the vertex angle opposite
                the base is about 73.8°.
              </li>
            </ul>
            <div className="geo-formula-chip">
              <Tex>{"\\text{base angles are equal}"}</Tex>
            </div>
          </TypeCard>

          <TypeCard
            tone="green"
            badge="All sides different"
            title="Scalene triangle"
            figure={
              <TriangleFigure
                points={SCALENE}
                width={420}
                height={270}
                pad={56}
                showAngles
                sideText={["4", "5", "6"]}
                ticks={[1, 2, 3]}
                ariaLabel="Scalene triangle with side lengths 4, 5, and 6, and three different interior angles."
              />
            }
          >
            <ul className="geo-bullet-list">
              <li>All three side lengths are different.</li>
              <li>All three interior angles are different.</li>
              <li>
                The largest angle is always opposite the longest side; the smallest angle is opposite
                the shortest side.
              </li>
            </ul>
            <div className="geo-formula-chip">
              <Tex>{"a \\ne b,\\; b \\ne c,\\; c \\ne a"}</Tex>
            </div>
          </TypeCard>
        </div>
      </div>

      {/* Part C */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part C</span>
          <h2 className="block-title">Classifying triangles by angles</h2>
        </div>

        <p className="prose">
          Triangles are also sorted by their largest interior angle. Every triangle has at least two
          acute angles, because if two angles were 90° or more, they would already use up at least
          180° and leave nothing for the third angle.
        </p>

        <div className="geo-type-list">
          <TypeCard
            tone="green"
            badge="All angles < 90°"
            title="Acute triangle"
            figure={
              <TriangleFigure
                points={ACUTE}
                width={420}
                height={270}
                pad={56}
                showAngles
                ariaLabel="Acute triangle in which all three interior angles are less than 90 degrees."
              />
            }
          >
            <ul className="geo-bullet-list">
              <li>All three interior angles are acute (less than 90°).</li>
              <li>In this example the angles are about 44.4°, 57.1°, and 78.5°.</li>
            </ul>
          </TypeCard>

          <TypeCard
            tone="blue"
            badge="One angle = 90°"
            title="Right triangle"
            figure={
              <TriangleFigure
                points={RIGHT}
                width={420}
                height={270}
                pad={56}
                showAngles
                rightAt={["A"]}
                sideText={["5", "3", "4"]}
                ariaLabel="Right triangle with a 90 degree angle at vertex A, legs of length 3 and 4, and hypotenuse of length 5."
              />
            }
          >
            <ul className="geo-bullet-list">
              <li>One interior angle is exactly 90°.</li>
              <li>The side opposite the right angle is the hypotenuse; here it has length 5.</li>
              <li>The other two angles are acute and complementary: their sum is 90°.</li>
            </ul>
            <div className="geo-formula-chip">
              <Tex>{"\\angle A = 90^\\circ"}</Tex>
            </div>
          </TypeCard>

          <TypeCard
            tone="amber"
            badge="One angle > 90°"
            title="Obtuse triangle"
            figure={
              <TriangleFigure
                points={OBTUSE}
                width={420}
                height={270}
                pad={56}
                showAngles
                ariaLabel="Obtuse triangle with one interior angle of 120 degrees and two acute angles."
              />
            }
          >
            <ul className="geo-bullet-list">
              <li>One interior angle is greater than 90°.</li>
              <li>The other two angles must be acute.</li>
              <li>The side opposite the obtuse angle is the longest side.</li>
            </ul>
            <div className="geo-formula-chip">
              <Tex>{"120^\\circ + 35^\\circ + 25^\\circ = 180^\\circ"}</Tex>
            </div>
          </TypeCard>
        </div>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">∴</span>
          <div>
            <p className="callout-title">Why a triangle cannot have two right or two obtuse angles</p>
            <p className="callout-text">
              <RichText text="The three interior angles add to $180^\circ$, and each angle is greater than $0^\circ$. Two right angles would add to $90^\circ + 90^\circ = 180^\circ$, leaving $0^\circ$ for the third angle. Two obtuse angles would add to more than $180^\circ$. So a triangle has at most one right angle and at most one obtuse angle. That leaves exactly three possibilities: acute, right, or obtuse." />
            </p>
          </div>
        </div>

        <MiniChoiceDeck
          questions={CLASSIFY_QUESTIONS}
          label="Practice · Classification"
          title="Classify each triangle"
        />
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Understanding Triangles</h3>
        <ul className="summary-list">
          <li><RichText text="A triangle has three sides, three vertices, three interior angles, and three exterior angles. We write $\triangle ABC$ and name a side with the lowercase letter of the opposite vertex." /></li>
          <li><RichText text="By sides: equilateral (three equal sides, angles 60°), isosceles (at least two equal sides, equal base angles), or scalene (all sides different)." /></li>
          <li><RichText text="By angles: acute (all angles less than $90^\circ$), right (one $90^\circ$ angle), or obtuse (one angle greater than $90^\circ$)." /></li>
          <li><RichText text="A triangle can have at most one right angle or one obtuse angle, because the three interior angles add to $180^\circ$." /></li>
        </ul>
      </div>
    </section>
  );
}
