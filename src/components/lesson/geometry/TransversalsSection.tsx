"use client";

import { useState, type CSSProperties } from "react";
import { NumericPractice, type PracticeQuestion } from "@/components/lesson/exponents/NumericPractice";
import { MiniChoiceDeck, type MiniChoiceQuestion } from "@/components/lesson/geometry/MiniChoiceDeck";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { arcInfo, degToRad, pointAlong, type Pt } from "@/lib/geometry";

type RelationId =
  | "corresponding"
  | "alternate-interior"
  | "alternate-exterior"
  | "same-side-interior"
  | "vertical";

interface Relationship {
  id: RelationId;
  name: string;
  short: string;
  pairs: [number, number][];
  relation: "equal" | "supplementary";
  rule: string;
  where: string;
}

const RELATIONSHIPS: Relationship[] = [
  {
    id: "corresponding",
    name: "Corresponding angles",
    short: "Corresponding",
    pairs: [
      [1, 5],
      [2, 6],
      [3, 7],
      [4, 8],
    ],
    relation: "equal",
    rule: "Corresponding angles sit in the same relative position at each intersection: for example, both top-right. When the lines are parallel, corresponding angles are equal.",
    where: "Same position at each intersection",
  },
  {
    id: "alternate-interior",
    name: "Alternate interior angles",
    short: "Alternate interior",
    pairs: [
      [3, 6],
      [4, 5],
    ],
    relation: "equal",
    rule: "Interior angles lie between the two parallel lines. Alternate interior angles are on opposite sides of the transversal, and they are equal.",
    where: "Between the lines, opposite sides",
  },
  {
    id: "alternate-exterior",
    name: "Alternate exterior angles",
    short: "Alternate exterior",
    pairs: [
      [1, 8],
      [2, 7],
    ],
    relation: "equal",
    rule: "Exterior angles lie outside the two parallel lines. Alternate exterior angles are on opposite sides of the transversal, and they are equal.",
    where: "Outside the lines, opposite sides",
  },
  {
    id: "same-side-interior",
    name: "Same-side interior angles",
    short: "Same-side interior",
    pairs: [
      [3, 5],
      [4, 6],
    ],
    relation: "supplementary",
    rule: "Same-side interior angles (also called consecutive interior angles) lie between the parallel lines on the same side of the transversal. They are supplementary: their sum is 180°.",
    where: "Between the lines, same side",
  },
  {
    id: "vertical",
    name: "Vertically opposite angles",
    short: "Vertical",
    pairs: [
      [1, 4],
      [2, 3],
      [5, 8],
      [6, 7],
    ],
    relation: "equal",
    rule: "At each intersection, vertically opposite angles are equal. This is true for any two intersecting lines, whether or not any lines are parallel.",
    where: "Opposite at one intersection",
  },
];

const PAIR_COLORS = ["#5fa8ff", "#ffb547", "#3ddc97", "#ff8fab"];
const PAIR_CSS = [
  "var(--geo-pair-blue)",
  "var(--geo-pair-amber)",
  "var(--geo-pair-green)",
  "var(--geo-pair-pink)",
];
const ARC_DIM = "rgba(159, 176, 207, 0.5)";

const VIEW_W = 720;
const VIEW_H = 420;
const TOP_Y = 144;
const BOTTOM_Y = 300;
const HALF_GAP = 78;
const ARC_R = 32;

const COLORS = {
  edge: "#d7e3ff",
  grid: "rgba(150, 174, 216, 0.1)",
  muted: "#9fb0cf",
  halo: "#0b1322",
  text: "#eef3ff",
  transversal: "#eef3ff",
};

function angleValue(phi: number, index: number): number {
  return index === 2 || index === 3 || index === 6 || index === 7 ? phi : 180 - phi;
}

function arcAt(origin: Pt, target: Pt, radius: number): Pt {
  return pointAlong(origin, target, radius);
}

/** Interactive parallel-lines-and-transversal diagram. */
function TransversalLab() {
  const [phi, setPhi] = useState(60);
  const [relationId, setRelationId] = useState<RelationId>("corresponding");
  const relation = RELATIONSHIPS.find((item) => item.id === relationId) ?? RELATIONSHIPS[0];

  const rad = degToRad(phi);
  const shift = HALF_GAP / Math.tan(rad);
  const top: Pt = { x: 360 + shift, y: TOP_Y };
  const bottom: Pt = { x: 360 - shift, y: BOTTOM_Y };
  const topExt: Pt = { x: 360 + (152 / Math.tan(rad)), y: 70 };
  const bottomExt: Pt = { x: 360 - (152 / Math.tan(rad)), y: 374 };

  const makeArc = (origin: Pt, p1: Pt, p2: Pt) => arcInfo(origin, p1, p2, ARC_R, 18);

  const arcs = [
    // Top intersection: 1 top-left, 2 top-right, 3 bottom-left, 4 bottom-right
    makeArc(top, arcAt(top, { x: top.x - 10, y: top.y }, ARC_R), arcAt(top, topExt, ARC_R)),
    makeArc(top, arcAt(top, { x: top.x + 10, y: top.y }, ARC_R), arcAt(top, topExt, ARC_R)),
    makeArc(top, arcAt(top, { x: top.x - 10, y: top.y }, ARC_R), arcAt(top, bottom, ARC_R)),
    makeArc(top, arcAt(top, { x: top.x + 10, y: top.y }, ARC_R), arcAt(top, bottom, ARC_R)),
    // Bottom intersection: 5 top-left, 6 top-right, 7 bottom-left, 8 bottom-right
    makeArc(bottom, arcAt(bottom, { x: bottom.x - 10, y: bottom.y }, ARC_R), arcAt(bottom, top, ARC_R)),
    makeArc(bottom, arcAt(bottom, { x: bottom.x + 10, y: bottom.y }, ARC_R), arcAt(bottom, top, ARC_R)),
    makeArc(bottom, arcAt(bottom, { x: bottom.x - 10, y: bottom.y }, ARC_R), arcAt(bottom, bottomExt, ARC_R)),
    makeArc(bottom, arcAt(bottom, { x: bottom.x + 10, y: bottom.y }, ARC_R), arcAt(bottom, bottomExt, ARC_R)),
  ];

  const pairIndexByAngle = new Map<number, number>();
  relation.pairs.forEach((pair, pairIndex) => {
    pair.forEach((num) => pairIndexByAngle.set(num, pairIndex));
  });

  const percent = ((phi - 30) / 120) * 100;

  const arrow = (x: number, y: number) => (
    <path
      d={`M ${x - 6} ${y - 7} L ${x + 1} ${y} L ${x - 6} ${y + 7}`}
      fill="none"
      stroke={COLORS.muted}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  return (
    <div className="geo-lab-two">
      <div className="dark-canvas geo-canvas-card">
        <div className="diagram-head">
          <span className="canvas-eyebrow">Parallel lines and a transversal</span>
          <span className="canvas-badge">ℓ₁ ∥ ℓ₂</span>
        </div>
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="transversal-svg"
          role="img"
          aria-label={`Two parallel lines cut by a transversal. The eight angles update as the transversal tilts. The highlighted relationship is ${relation.name.toLowerCase()}.`}
        >
          {/* Faint grid */}
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`gx-${i}`} x1={60 + i * 60} y1={60} x2={60 + i * 60} y2={360} stroke={COLORS.grid} strokeWidth={1} />
          ))}
          {[1, 2, 3, 4].map((i) => (
            <line key={`gy-${i}`} x1={60} y1={360 - i * 60} x2={660} y2={360 - i * 60} stroke={COLORS.grid} strokeWidth={1} />
          ))}

          {/* Parallel lines */}
          <line x1={84} y1={TOP_Y} x2={636} y2={TOP_Y} stroke={COLORS.edge} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={84} y1={BOTTOM_Y} x2={636} y2={BOTTOM_Y} stroke={COLORS.edge} strokeWidth={2.8} strokeLinecap="round" />
          {arrow(126, TOP_Y)}
          {arrow(126, BOTTOM_Y)}
          {arrow(594, TOP_Y)}
          {arrow(594, BOTTOM_Y)}

          {/* Transversal */}
          <line x1={topExt.x} y1={topExt.y} x2={bottomExt.x} y2={bottomExt.y} stroke={COLORS.transversal} strokeWidth={2.8} strokeLinecap="round" />

          {/* Line labels */}
          <text className="transversal-line-label" x={74} y={TOP_Y - 12} fontSize={12} fontStyle="italic" fill={COLORS.muted}>ℓ₁</text>
          <text className="transversal-line-label" x={74} y={BOTTOM_Y - 12} fontSize={12} fontStyle="italic" fill={COLORS.muted}>ℓ₂</text>
          <text className="transversal-line-label" x={Math.min(680, Math.max(36, topExt.x - 14))} y={topExt.y - 4} fontSize={12} fontStyle="italic" fill={COLORS.muted}>t</text>

          {/* Angle arcs and numbers */}
          {arcs.map((arc, index) => {
            const num = index + 1;
            const pairIndex = pairIndexByAngle.get(num);
            const highlighted = pairIndex !== undefined;
            const color = highlighted ? PAIR_COLORS[pairIndex % PAIR_COLORS.length] : ARC_DIM;
            return (
              <g key={num}>
                <path d={arc.d} fill="none" stroke={color} strokeWidth={highlighted ? 3.2 : 1.7} strokeLinecap="round" />
                <text
                  className="transversal-angle-label"
                  x={arc.label.x}
                  y={arc.label.y + 4}
                  textAnchor="middle"
                  fontSize={13.5}
                  fontWeight={highlighted ? 700 : 550}
                  fill={highlighted ? color : COLORS.muted}
                  stroke={COLORS.halo}
                  strokeWidth={4.5}
                  strokeLinejoin="round"
                  style={{ paintOrder: "stroke" }}
                >
                  {num}
                </text>
              </g>
            );
          })}

          {/* Vertices */}
          <circle cx={top.x} cy={top.y} r={4.2} fill={COLORS.text} stroke={COLORS.halo} strokeWidth={1.6} />
          <circle cx={bottom.x} cy={bottom.y} r={4.2} fill={COLORS.text} stroke={COLORS.halo} strokeWidth={1.6} />
        </svg>
        <p className="geo-canvas-hint">
          The numbers label the eight angles. Highlighted arcs show the selected relationship.
        </p>
      </div>

      <div className="geo-side-stack">
        <div className="lab-controls">
          <div className="slider-row">
            <div className="slider-head">
              <div className="slider-name">
                <span className="slider-letter">φ</span>
                <span className="slider-hint">Tilt the transversal</span>
              </div>
              <span className="slider-value" aria-hidden="true">φ = {phi}°</span>
            </div>
            <div className="slider-control">
              <span className="slider-bound" aria-hidden="true">30°</span>
              <input
                type="range"
                className="slider-input"
                min={30}
                max={150}
                step={1}
                value={phi}
                aria-label="Tilt of the transversal in degrees"
                aria-valuetext={`${phi} degrees`}
                onChange={(event) => setPhi(Number(event.target.value))}
                style={{ "--slider-pct": `${Math.min(100, Math.max(0, percent))}%` } as CSSProperties}
              />
              <span className="slider-bound" aria-hidden="true">150°</span>
            </div>
          </div>
          <p className="lab-controls-note">
            φ is angle 2 at the top intersection. The parallel lines do not move; the transversal
            rotates, and all eight angle measures update together.
          </p>

          <div className="relation-toggles" role="group" aria-label="Angle relationship to highlight">
            {RELATIONSHIPS.map((item) => {
              const active = item.id === relationId;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`geo-toggle${active ? " is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => setRelationId(item.id)}
                >
                  {item.short}
                </button>
              );
            })}
          </div>
        </div>

        <div className="info-card relation-readout">
          <div className="relation-readout-head">
            <h3 className="panel-title">{relation.name}</h3>
            <span className={`geo-chip ${relation.relation === "equal" ? "geo-chip-right" : "geo-chip-obtuse"}`}>
              {relation.relation === "equal" ? "Equal" : "Supplementary"}
            </span>
          </div>
          <p className="rule-text">{relation.rule}</p>
          <ul className="relation-pair-list">
            {relation.pairs.map(([a, b], index) => {
              const valueA = angleValue(phi, a);
              const valueB = angleValue(phi, b);
              const color = PAIR_CSS[index % PAIR_CSS.length];
              return (
                <li key={`${a}-${b}`} className="relation-pair-row">
                  <span className="relation-dot" style={{ background: color }} aria-hidden="true" />
                  <span className="relation-pair-text">
                    <span style={{ color }}>∠{a}</span> = {valueA}°, <span style={{ color }}>∠{b}</span> = {valueB}°
                  </span>
                  <span className="relation-pair-verdict">
                    {relation.relation === "equal"
                      ? `equal`
                      : `sum = ${valueA + valueB}°`}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="angle-values-grid geo-values-8" aria-label="All eight angle measures">
            {Array.from({ length: 8 }, (_, i) => {
              const num = i + 1;
              const value = angleValue(phi, num);
              const pairIndex = pairIndexByAngle.get(num);
              const active = pairIndex !== undefined;
              const color = active ? PAIR_CSS[pairIndex % PAIR_CSS.length] : undefined;
              return (
                <span
                  key={num}
                  className={`angle-value-chip${active ? " is-active" : ""}`}
                  style={color ? { borderColor: color } : undefined}
                >
                  <span className="angle-value-name" style={color ? { color } : undefined}>∠{num}</span>
                  <span className="angle-value-num">{value}°</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const RELATION_QUESTIONS: MiniChoiceQuestion[] = [
  {
    id: "rel-equal",
    prompt: "Two parallel lines are cut by a transversal. Which pair of angles is always equal?",
    choices: [
      {
        id: "a",
        text: "Same-side interior angles",
        feedback: "Same-side interior angles are supplementary, not equal (unless both happen to be 90°).",
      },
      {
        id: "b",
        text: "Alternate interior angles",
        correct: true,
        feedback: "Correct. Alternate interior angles lie between the parallel lines on opposite sides of the transversal, and they are equal.",
      },
      {
        id: "c",
        text: "A linear pair",
        feedback: "A linear pair is supplementary: the two angles add to 180°.",
      },
      {
        id: "d",
        text: "Complementary angles",
        feedback: "Complementary angles add to 90°. They are not a parallel-line relationship.",
      },
    ],
    explanation:
      "For parallel lines, alternate interior angles are equal. Same-side interior angles are supplementary, corresponding angles are equal, alternate exterior angles are equal, and a linear pair is supplementary.",
  },
  {
    id: "rel-same-side",
    prompt: "Two parallel lines are cut by a transversal. One angle measures $73^\\circ$. What is the measure of the same-side interior angle on the same side of the transversal?",
    choices: [
      { id: "a", text: "$17^\\circ$", feedback: "Check the relationship. Same-side interior angles add to $180^\\circ$, not $90^\\circ$, and $180 - 73 = 107$." },
      { id: "b", text: "$73^\\circ$", feedback: "Angles equal to $73^\\circ$ include corresponding, alternate interior, and alternate exterior partners, not the same-side interior angle." },
      { id: "c", text: "$107^\\circ$", correct: true, feedback: "Correct. Same-side interior angles are supplementary: $180^\\circ - 73^\\circ = 107^\\circ$." },
      { id: "d", text: "$117^\\circ$", feedback: "Subtraction slip: $180 - 70 = 110$ and $110 - 3 = 107$, so the answer is $107^\\circ$." },
    ],
    explanation:
      "Same-side interior angles are supplementary when the lines are parallel: $x + 73^\\circ = 180^\\circ$, so $x = 107^\\circ$. The alternate interior angle would be $73^\\circ$, and the vertical angle would also be $73^\\circ$.",
  },
  {
    id: "rel-true",
    prompt: "Which statement is true whenever two parallel lines are cut by a transversal?",
    choices: [
      { id: "a", text: "Alternate exterior angles are supplementary.", feedback: "Alternate exterior angles are equal, not supplementary." },
      { id: "b", text: "Corresponding angles are equal.", correct: true, feedback: "Correct. Corresponding angles match at the two intersections and are equal." },
      { id: "c", text: "Same-side interior angles are equal.", feedback: "Same-side interior angles are supplementary: they add to $180^\\circ$." },
      { id: "d", text: "Vertical angles add to $180^\\circ$.", feedback: "Vertical angles are equal. They add to $180^\\circ$ only when both are $90^\\circ$." },
    ],
    explanation:
      "Corresponding angles are equal, alternate interior angles are equal, alternate exterior angles are equal, and vertical angles are equal. Same-side interior angles are supplementary, and so are the two angles in a linear pair.",
  },
];

const RELATION_NUMERIC: PracticeQuestion[] = [
  {
    id: "rel-corresponding",
    label: "Practice · Corresponding",
    prompt: "Parallel lines are cut by a transversal. One angle measures $68^\\circ$. What is the measure of its corresponding angle?",
    answer: 68,
    tolerance: 0.01,
    answerTex: "68^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "Corresponding angles are in the same relative position at each intersection. When the lines are parallel, they are equal, so the corresponding angle is $68^\\circ$.",
  },
  {
    id: "rel-numeric-same-side",
    label: "Practice · Same-side interior",
    prompt: "Two parallel lines are cut by a transversal. An interior angle measures $115^\\circ$. Find the same-side interior angle on the same side of the transversal.",
    answer: 65,
    tolerance: 0.01,
    answerTex: "65^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "Same-side interior angles are supplementary: $180^\\circ - 115^\\circ = 65^\\circ$. Check: $115^\\circ + 65^\\circ = 180^\\circ$.",
  },
  {
    id: "rel-alternate",
    label: "Practice · Alternate interior",
    prompt: "In the figure, $\\angle 3$ and $\\angle 6$ are alternate interior angles, and $\\angle 3 = 71^\\circ$. Find $\\angle 6$.",
    answer: 71,
    tolerance: 0.01,
    answerTex: "71^\\circ",
    help: "Enter the angle in degrees.",
    explanation:
      "Alternate interior angles are equal when the lines are parallel. Since $\\angle 3 = 71^\\circ$, $\\angle 6 = 71^\\circ$ as well. The same-side interior partner, $\\angle 5$, would be $180^\\circ - 71^\\circ = 109^\\circ$.",
  },
];

export function TransversalsSection() {
  return (
    <section className="lesson-section geo-section" aria-labelledby="transversals-title">
      <header className="part-header">
        <p className="eyebrow">02 — Parallel Lines and Transversals</p>
        <h1 id="transversals-title" className="part-title">Parallel Lines and Transversals</h1>
        <p className="part-lead">
          When a transversal crosses two parallel lines, the eight angles it creates are linked in
          predictable ways. Some pairs are equal; others add to 180°. Move the transversal and watch
          those relationships hold.
        </p>
      </header>

      <div className="part-block">
        <p className="prose">
          <strong>Parallel lines</strong> are lines in the same plane that never meet. They always
          stay the same distance apart. A <strong>transversal</strong> is a line that crosses two or
          more other lines at different points. In the diagram below, <Tex>{"\\ell_1 \\parallel \\ell_2"}</Tex>{" "}
          and line <Tex>{"t"}</Tex> is a transversal.
        </p>

        <TransversalLab />

        <h3 className="sub-title">The five angle relationships</h3>
        <p className="prose">
          The two intersections create eight angles. The table names each relationship, explains
          where to look, and states what is always true when the two lines are parallel.
        </p>

        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Relationship</th>
                <th scope="col">Where the angles are</th>
                <th scope="col">When ℓ₁ ∥ ℓ₂</th>
              </tr>
            </thead>
            <tbody>
              {RELATIONSHIPS.map((item) => (
                <tr key={item.id}>
                  <th scope="row">{item.name}</th>
                  <td>{item.where}</td>
                  <td>
                    {item.relation === "equal"
                      ? "Equal: the angles have the same measure."
                      : "Supplementary: the angles add to 180°."}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="callout callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">The parallel condition matters</p>
            <p className="callout-text">
              <RichText text="Corresponding angles, alternate interior angles, and alternate exterior angles are equal only when the two lines are parallel (or are the same line). If the lines are not parallel, those pairs are not equal in general. Vertical angles, on the other hand, are always equal at any intersection." />
            </p>
          </div>
        </div>

        <div className="worked-card">
          <div className="worked-head">
            <span className="pill pill-accent">Worked example</span>
            <h3 className="worked-title">Using two relationships to find all eight angles</h3>
          </div>
          <ol className="worked-steps">
            <li>
              <p>
                In the figure, <Tex>{"\\ell_1 \\parallel \\ell_2"}</Tex>. Suppose <Tex>{"\\angle 2 = 65^\\circ"}</Tex>.
                Angle 2 is at the top intersection, above <Tex>{"\\ell_1"}</Tex> and to the right of the
                transversal. Start by using a linear pair and vertical angles at that intersection.
              </p>
            </li>
            <li>
              <p className="worked-step-title">Find the other angles at the top intersection</p>
              <Tex display>{"\\angle 3 = \\angle 2 = 65^\\circ \\quad (\\text{vertical angles})"}</Tex>
              <Tex display>{"\\angle 4 = 180^\\circ - 65^\\circ = 115^\\circ \\quad (\\text{linear pair with } \\angle 2)"}</Tex>
              <Tex display>{"\\angle 1 = \\angle 4 = 115^\\circ \\quad (\\text{vertical angles})"}</Tex>
            </li>
            <li>
              <p className="worked-step-title">Use corresponding angles at the second intersection</p>
              <p>
                Each angle at the bottom intersection corresponds to the angle in the same position
                at the top intersection, so:
              </p>
              <Tex display>{"\\angle 5 = \\angle 1 = 115^\\circ, \\qquad \\angle 6 = \\angle 2 = 65^\\circ"}</Tex>
              <Tex display>{"\\angle 7 = \\angle 3 = 65^\\circ, \\qquad \\angle 8 = \\angle 4 = 115^\\circ"}</Tex>
            </li>
            <li>
              <p className="worked-step-title">Check with alternate interior and same-side interior pairs</p>
              <p>
                Alternate interior angles should match: <Tex>{"\\angle 3 = \\angle 6 = 65^\\circ"}</Tex> and{" "}
                <Tex>{"\\angle 4 = \\angle 5 = 115^\\circ"}</Tex>. Same-side interior angles should be
                supplementary: <Tex>{"\\angle 3 + \\angle 5 = 65^\\circ + 115^\\circ = 180^\\circ"}</Tex>.
                Both checks pass.
              </p>
            </li>
          </ol>
          <div className="worked-answer">
            <span className="worked-answer-label">Angles 2, 3, 6, 7</span>
            <Tex>{"65^\\circ"}</Tex>
            <span className="worked-answer-label">Angles 1, 4, 5, 8</span>
            <Tex>{"115^\\circ"}</Tex>
          </div>
        </div>

        <MiniChoiceDeck
          questions={RELATION_QUESTIONS}
          label="Practice · Angle relationships"
          title="Identify the relationship"
        />

        <NumericPractice
          questions={RELATION_NUMERIC}
          title="Find the unknown angle"
        />
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Parallel Lines and Transversals</h3>
        <ul className="summary-list">
          <li><RichText text="A transversal crosses two parallel lines and creates eight angles: four at each intersection." /></li>
          <li><RichText text="Corresponding angles, alternate interior angles, and alternate exterior angles are equal." /></li>
          <li><RichText text="Same-side interior angles are supplementary: they add to $180^\circ$. Linear pairs are also supplementary." /></li>
          <li><RichText text="Vertical angles are equal at any intersection, whether the lines are parallel or not." /></li>
        </ul>
      </div>
    </section>
  );
}
