"use client";

import { MiniChoiceDeck, type MiniChoiceQuestion } from "@/components/lesson/geometry/MiniChoiceDeck";
import { TriangleConstructionDiagram } from "@/components/lesson/geometry/TriangleConstructionDiagram";
import { Math as Tex, RichText } from "@/components/ui/Math";

const CENTER_QUESTIONS: MiniChoiceQuestion[] = [
  {
    id: "special-median",
    prompt: "Which construction connects a vertex of a triangle to the midpoint of the opposite side?",
    choices: [
      {
        id: "a",
        text: "A median",
        correct: true,
        feedback: "Correct. A median goes from a vertex to the midpoint of the opposite side, and the three medians meet at the centroid.",
      },
      {
        id: "b",
        text: "An altitude",
        feedback: "An altitude goes from a vertex to the opposite side and is perpendicular to it, but it does not generally land at the midpoint.",
      },
      {
        id: "c",
        text: "A perpendicular bisector",
        feedback: "A perpendicular bisector passes through the midpoint of a side and is perpendicular to it, but it does not generally pass through the opposite vertex.",
      },
      {
        id: "d",
        text: "An angle bisector",
        feedback: "An angle bisector splits an angle at a vertex into two equal angles. It does not target the midpoint of the opposite side in general.",
      },
    ],
    explanation:
      "A median joins a vertex to the midpoint of the opposite side. All three medians meet at the centroid, which is the balance point of the triangle.",
  },
  {
    id: "special-circumcenter",
    prompt: "The perpendicular bisectors of the three sides of a triangle always meet at one point. What is that point called?",
    choices: [
      {
        id: "a",
        text: "The circumcenter",
        correct: true,
        feedback: "Correct. The circumcenter is the center of the circumcircle, the circle through all three vertices.",
      },
      {
        id: "b",
        text: "The incenter",
        feedback: "The incenter is where the angle bisectors meet. It is the center of the incircle.",
      },
      {
        id: "c",
        text: "The centroid",
        feedback: "The centroid is where the medians meet. It is the balance point.",
      },
      {
        id: "d",
        text: "The orthocenter",
        feedback: "The orthocenter is where the altitudes meet.",
      },
    ],
    explanation:
      "The perpendicular bisectors meet at the circumcenter. It is equidistant from all three vertices, so a circle centered there passes through A, B, and C: the circumcircle.",
  },
  {
    id: "special-incenter",
    prompt: "Which point is the center of the incircle, the circle that touches all three sides of a triangle?",
    choices: [
      {
        id: "a",
        text: "The incenter",
        correct: true,
        feedback: "Correct. The incenter is where the three angle bisectors meet, and it is equally distant from all three sides.",
      },
      {
        id: "b",
        text: "The circumcenter",
        feedback: "The circumcenter is the center of the circumcircle, which passes through the vertices, not through the sides.",
      },
      {
        id: "c",
        text: "The centroid",
        feedback: "The centroid is the balance point where the medians meet.",
      },
      {
        id: "d",
        text: "The orthocenter",
        feedback: "The orthocenter is where the altitudes meet.",
      },
    ],
    explanation:
      "The angle bisectors meet at the incenter. It is the same distance from all three sides, so it is the center of the incircle, which fits inside the triangle and touches all three sides.",
  },
  {
    id: "special-obtuse-orthocenter",
    prompt: "Where is the orthocenter of an obtuse triangle?",
    choices: [
      {
        id: "a",
        text: "Outside the triangle",
        correct: true,
        feedback: "Correct. In an obtuse triangle the altitudes meet outside the triangle, beyond the obtuse vertex.",
      },
      {
        id: "b",
        text: "Always inside the triangle",
        feedback: "The orthocenter is inside for an acute triangle. In an obtuse triangle, the altitude lines meet outside.",
      },
      {
        id: "c",
        text: "At the obtuse vertex",
        feedback: "In a right triangle the orthocenter is at the right-angle vertex. That is not true for an obtuse triangle.",
      },
      {
        id: "d",
        text: "At the midpoint of the longest side",
        feedback: "In a right triangle the circumcenter is at the midpoint of the hypotenuse. The orthocenter of an obtuse triangle is outside the triangle.",
      },
    ],
    explanation:
      "For an obtuse triangle, two of the altitudes fall outside the triangle. The three altitude lines still meet at one point, the orthocenter, and that point lies outside the triangle. For a right triangle the orthocenter is at the right-angle vertex; for an acute triangle it is inside.",
  },
];

const CENTERS = [
  { letter: "G", name: "Centroid", color: "#5fa8ff", construction: "Medians" },
  { letter: "H", name: "Orthocenter", color: "#ffb547", construction: "Altitudes" },
  { letter: "O", name: "Circumcenter", color: "#3ddc97", construction: "Perpendicular bisectors" },
  { letter: "I", name: "Incenter", color: "#c08bff", construction: "Angle bisectors" },
];

function ConstructionBlock({
  part,
  title,
  badge,
  kind,
  children,
}: {
  part: string;
  title: string;
  badge: string;
  kind: "median" | "altitude" | "perp-bisector" | "angle-bisector";
  children: React.ReactNode;
}) {
  return (
    <div className="part-block">
      <div className="part-label-row">
        <span className="part-letter">{part}</span>
        <h2 className="block-title">{title}</h2>
      </div>
      <div className="geo-construction">
        <div className="geo-construction-copy">{children}</div>
        <div className="dark-canvas geo-canvas-card construct-canvas">
          <div className="diagram-head">
            <span className="canvas-eyebrow">{title}</span>
            <span className="canvas-badge">{badge}</span>
          </div>
          <TriangleConstructionDiagram kind={kind} />
        </div>
      </div>
    </div>
  );
}

export function SpecialLinesSection() {
  return (
    <section className="lesson-section geo-section" aria-labelledby="centers-title">
      <header className="part-header">
        <p className="eyebrow">05 — Special Lines in Triangles</p>
        <h1 id="centers-title" className="part-title">Special Lines in Triangles</h1>
        <p className="part-lead">
          Four special constructions appear again and again in geometry. Each one is defined by a
          different rule, and each one meets at its own center. The same triangle is used in every
          diagram below so you can compare them directly.
        </p>
      </header>

      <ConstructionBlock part="Part A" title="Medians and the centroid" badge="Meet at centroid G" kind="median">
        <p className="prose">
          A <strong>median</strong> is a segment that connects a vertex of a triangle to the{" "}
          <strong>midpoint of the opposite side</strong>. Every triangle has three medians, one from
          each vertex.
        </p>
        <p className="prose">
          The three medians always meet at a single point called the{" "}
          <strong>centroid</strong>, labelled <Tex>{"G"}</Tex>. The centroid is the balance point, or
          center of mass, of the triangle. It always lies inside the triangle, and it divides each
          median in the ratio <Tex>{"2 : 1"}</Tex>: the segment from a vertex to the centroid is
          twice as long as the segment from the centroid to the midpoint of the opposite side.
        </p>
        <div className="geo-mini-formulas">
          <div className="geo-formula-chip">
            <Tex>{"AG : GM = 2 : 1"}</Tex>
          </div>
          <div className="geo-formula-chip">
            <Tex>{"\\text{always inside}"}</Tex>
          </div>
        </div>
        <ul className="geo-bullet-list">
          <li>Find the midpoint of the side opposite a vertex.</li>
          <li>Draw the segment from the vertex to that midpoint. That is the median.</li>
          <li>Repeat from the other two vertices. All three medians pass through the centroid G.</li>
        </ul>
      </ConstructionBlock>

      <ConstructionBlock part="Part B" title="Altitudes and the orthocenter" badge="Meet at orthocenter H" kind="altitude">
        <p className="prose">
          An <strong>altitude</strong> is a perpendicular segment from a vertex to the{" "}
          <strong>line containing the opposite side</strong>. It meets that line at the{" "}
          <strong>foot</strong> of the altitude, and the two lines make a right angle there.
        </p>
        <p className="prose">
          Note the phrase “the line containing the opposite side”. The altitude can fall outside the
          triangle when the triangle is obtuse, so we use the extended line of the side. The three
          altitudes (or their extended lines) always meet at one point, the{" "}
          <strong>orthocenter</strong>, labelled <Tex>{"H"}</Tex>.
        </p>
        <div className="geo-mini-formulas">
          <div className="geo-formula-chip">
            <Tex>{"\\text{altitude} \\perp \\text{opposite side}"}</Tex>
          </div>
          <div className="geo-formula-chip">
            <Tex>{"\\text{area} = \\tfrac{1}{2} \\times \\text{base} \\times \\text{height}"}</Tex>
          </div>
        </div>
        <ul className="geo-bullet-list">
          <li>Acute triangle: the orthocenter H is inside the triangle.</li>
          <li>Right triangle: the orthocenter H is at the vertex of the right angle.</li>
          <li>Obtuse triangle: the orthocenter H is outside the triangle.</li>
          <li>An altitude is also the height used in the triangle area formula.</li>
        </ul>
      </ConstructionBlock>

      <ConstructionBlock
        part="Part C"
        title="Perpendicular bisectors and the circumcenter"
        badge="Meet at circumcenter O"
        kind="perp-bisector"
      >
        <p className="prose">
          The <strong>perpendicular bisector</strong> of a side is a line that passes through the{" "}
          <strong>midpoint</strong> of that side and is <strong>perpendicular</strong> to it. Every
          point on a perpendicular bisector is the same distance from the two endpoints of the side.
        </p>
        <p className="prose">
          The perpendicular bisectors of the three sides always meet at one point, the{" "}
          <strong>circumcenter</strong>, labelled <Tex>{"O"}</Tex>. Because O is on the perpendicular
          bisector of every side, it is the same distance from all three vertices. That distance is
          the radius of the <strong>circumcircle</strong>, the circle that passes through{" "}
          <Tex>{"A"}</Tex>, <Tex>{"B"}</Tex>, and <Tex>{"C"}</Tex>.
        </p>
        <div className="geo-mini-formulas">
          <div className="geo-formula-chip">
            <Tex>{"OA = OB = OC"}</Tex>
          </div>
          <div className="geo-formula-chip">
            <Tex>{"\\text{circumcircle passes through } A, B, C"}</Tex>
          </div>
        </div>
        <ul className="geo-bullet-list">
          <li>Acute triangle: the circumcenter O is inside the triangle.</li>
          <li>Right triangle: the circumcenter O is the midpoint of the hypotenuse.</li>
          <li>Obtuse triangle: the circumcenter O is outside the triangle.</li>
          <li>
            Compare with a median: both use a midpoint, but a median is a segment from a vertex and
            is not generally perpendicular to the side.
          </li>
        </ul>
      </ConstructionBlock>

      <ConstructionBlock
        part="Part D"
        title="Angle bisectors and the incenter"
        badge="Meet at incenter I"
        kind="angle-bisector"
      >
        <p className="prose">
          An <strong>angle bisector</strong> is a ray from a vertex that divides the angle into two
          equal angles. In a triangle we draw the segment from the vertex to the opposite side, and
          it splits the interior angle there into two matching halves.
        </p>
        <p className="prose">
          The three angle bisectors always meet at one point, the <strong>incenter</strong>, labelled{" "}
          <Tex>{"I"}</Tex>. Every point on an angle bisector is the same distance from the two sides
          of that angle, so the incenter is the same distance from all three sides. That distance is
          the radius of the <strong>incircle</strong>, the largest circle that fits inside the
          triangle and touches all three sides. The incenter always lies inside the triangle.
        </p>
        <div className="geo-mini-formulas">
          <div className="geo-formula-chip">
            <Tex>{"\\angle BAI = \\angle IAC"}</Tex>
          </div>
          <div className="geo-formula-chip">
            <Tex>{"\\text{incircle touches all three sides}"}</Tex>
          </div>
        </div>
        <ul className="geo-bullet-list">
          <li>Bisect the angle at a vertex with a compass or by measuring equal angles.</li>
          <li>Draw the bisector from the vertex to the opposite side.</li>
          <li>All three angle bisectors pass through the incenter I, which is always inside.</li>
        </ul>
      </ConstructionBlock>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part E</span>
          <h2 className="block-title">Compare the four centers</h2>
        </div>
        <p className="prose">
          In the same scalene triangle, the four centers are four different points. The diagram shows
          all four together, with the circumcircle and incircle for reference. The table below keeps
          the definitions straight.
        </p>

        <div className="geo-construction geo-construction-wide">
          <div className="dark-canvas geo-canvas-card construct-canvas">
            <div className="diagram-head">
              <span className="canvas-eyebrow">All four centers</span>
              <span className="canvas-badge">Scalene triangle ABC</span>
            </div>
            <TriangleConstructionDiagram kind="centers" />
            <div className="center-legend" aria-label="Legend for the four centers">
              {CENTERS.map((center) => (
                <span key={center.letter} className="center-legend-item">
                  <span className="center-legend-dot" style={{ background: center.color }} aria-hidden="true" />
                  <span className="center-legend-letter" style={{ color: center.color }}>{center.letter}</span>
                  <span className="center-legend-name">{center.name}</span>
                  <span className="center-legend-sub">{center.construction}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Construction</th>
                <th scope="col">How it is drawn</th>
                <th scope="col">Meeting point</th>
                <th scope="col">Special property</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Medians</th>
                <td>From a vertex to the midpoint of the opposite side.</td>
                <td>
                  <span className="center-name center-name-blue">Centroid G</span>
                </td>
                <td>Balance point; always inside; divides each median in the ratio 2 : 1.</td>
              </tr>
              <tr>
                <th scope="row">Altitudes</th>
                <td>From a vertex perpendicular to the opposite side (or its extended line).</td>
                <td>
                  <span className="center-name center-name-amber">Orthocenter H</span>
                </td>
                <td>Gives the height of the triangle. Inside for acute, at the right-angle vertex for right, outside for obtuse.</td>
              </tr>
              <tr>
                <th scope="row">Perpendicular bisectors</th>
                <td>Through the midpoint of a side, perpendicular to that side.</td>
                <td>
                  <span className="center-name center-name-green">Circumcenter O</span>
                </td>
                <td>Center of the circumcircle through all three vertices; equally distant from A, B, and C.</td>
              </tr>
              <tr>
                <th scope="row">Angle bisectors</th>
                <td>From a vertex, dividing the angle into two equal angles.</td>
                <td>
                  <span className="center-name center-name-purple">Incenter I</span>
                </td>
                <td>Center of the incircle touching all three sides; equally distant from all three sides; always inside.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="callout callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Do not confuse the four constructions</p>
            <p className="callout-text">
              <RichText text="**Median vs. perpendicular bisector:** a median starts at a vertex and ends at a midpoint. A perpendicular bisector passes through a midpoint and is perpendicular to the side; it does not need to pass through a vertex. **Altitude vs. perpendicular bisector:** both are perpendicular to a side, but an altitude starts at the opposite vertex, while a perpendicular bisector starts at the midpoint of the side. **Angle bisector vs. the others:** an angle bisector splits an angle at a vertex; the other three are defined using vertices, midpoints, or perpendicular directions. In a general scalene triangle none of these lines match. They can coincide in special triangles: for example, in an equilateral triangle all four centers are the same point." />
            </p>
          </div>
        </div>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">A quick way to remember which is which</p>
            <p className="callout-text">
              <RichText text="**M**edian → **M**idpoint → **C**entroid. **A**ltitude → **A** right angle → **O**rthocenter. **P**erpendicular bisector → **P**asses through the midpoint → **C**ircumcenter and **c**ircumcircle. **A**ngle bisector → splits the **a**ngle into two equal parts → **I**ncenter and **i**ncircle." />
            </p>
          </div>
        </div>

        <MiniChoiceDeck
          questions={CENTER_QUESTIONS}
          label="Practice · Special lines and centers"
          title="Which construction or center is it?"
        />
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Special Lines in Triangles</h3>
        <ul className="summary-list">
          <li><RichText text="A median connects a vertex to the midpoint of the opposite side. The three medians meet at the centroid G, the balance point inside the triangle." /></li>
          <li><RichText text="An altitude is a perpendicular segment from a vertex to the line of the opposite side. The three altitudes meet at the orthocenter H." /></li>
          <li><RichText text="The perpendicular bisectors of the sides meet at the circumcenter O, which is equidistant from all three vertices and is the center of the circumcircle." /></li>
          <li><RichText text="The angle bisectors meet at the incenter I, which is equidistant from all three sides and is the center of the incircle. It is always inside the triangle." /></li>
          <li><RichText text="Keep the four definitions separate: a vertex plus a midpoint gives a median, a vertex plus a right angle gives an altitude, a midpoint plus a right angle gives a perpendicular bisector, and equal angles give an angle bisector." /></li>
        </ul>
      </div>
    </section>
  );
}
