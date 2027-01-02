"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { QuickCheck, SectionHeader, ShortAnswerCheck } from "@/components/lesson/stats/ui";
import { tangentConstruction } from "@/lib/circles";
import { arcPath, C, cornerArcPath, polarSvg, rightAnglePath, type SvgPoint } from "./visual";

/* --------------------------------------------------------------------------
   F — Chords
   -------------------------------------------------------------------------- */

type ChordTheorem = "equal-angles" | "equal-distance" | "perp-bisects" | "bisector-center";

const CHORD_THEOREMS: { id: ChordTheorem; title: string; statement: string; note: string }[] = [
  {
    id: "equal-angles",
    title: "Equal chords → equal central angles",
    statement: "In the same circle (or congruent circles), equal chords subtend equal central angles.",
    note: "Chords AB and CD have the same length, so the angles they make at the centre are equal. The matching arcs are equal too.",
  },
  {
    id: "equal-distance",
    title: "Equal chords → equal distances",
    statement: "In the same circle (or congruent circles), equal chords are equidistant from the centre.",
    note: "The distance from a centre to a chord is the perpendicular distance. Equal chords sit the same distance from O.",
  },
  {
    id: "perp-bisects",
    title: "Perpendicular from centre bisects chord",
    statement: "A perpendicular drawn from the centre of a circle to a chord bisects that chord.",
    note: "Because OA and OB are both radii, triangle OAB is isosceles. The perpendicular from O to AB is its axis of symmetry, so AM = MB.",
  },
  {
    id: "bisector-center",
    title: "Perpendicular bisector passes through centre",
    statement: "The perpendicular bisector of a chord passes through the centre of the circle.",
    note: "Every point on the perpendicular bisector of AB is equidistant from A and B. The centre O is equidistant from A and B because both are on the circle, so O lies on that line.",
  },
];

const CH_W = 640;
const CH_H = 340;
const CHO: SvgPoint = { x: 320, y: 170 };
const CHR = 110;

function TickMark({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  return (
    <line x1={mx - nx * 6} y1={my - ny * 6} x2={mx + nx * 6} y2={my + ny * 6} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
  );
}

function ChordTheoremVisual({ mode }: { mode: ChordTheorem }) {
  const A = polarSvg(CHO, CHR, 50);
  const B = polarSvg(CHO, CHR, 130);
  const Cp = polarSvg(CHO, CHR, 230);
  const D = polarSvg(CHO, CHR, 310);
  const MTop: SvgPoint = { x: CHO.x, y: A.y };
  const MBottom: SvgPoint = { x: CHO.x, y: Cp.y };

  if (mode === "equal-angles" || mode === "equal-distance") {
    const isAngles = mode === "equal-angles";
    const topMid = polarSvg(CHO, CHR + 22, 90);
    const bottomMid = polarSvg(CHO, CHR + 22, 270);
    return (
      <svg
        viewBox={`0 0 ${CH_W} ${CH_H}`}
        className="ci-static-svg"
        role="img"
        aria-label={
          isAngles
            ? "Two equal chords AB and CD in the same circle. Radii join the centre O to their endpoints, and the central angles AOB and COD are marked equal."
            : "Two equal chords AB and CD in the same circle. Perpendicular segments from centre O meet each chord, and the two distances are marked equal."
        }
      >
        <circle cx={CHO.x} cy={CHO.y} r={CHR} fill="none" stroke={C.muted} strokeWidth={2.2} />
        <path d={arcPath(CHO, CHR, 50, 130)} fill="none" stroke={C.amber} strokeWidth={5} strokeLinecap="round" />
        <path d={arcPath(CHO, CHR, 230, 310)} fill="none" stroke={C.purple} strokeWidth={5} strokeLinecap="round" />
        {isAngles ? (
          <>
            {[A, B].map((p, i) => (
              <line key={`top-r-${i}`} x1={CHO.x} y1={CHO.y} x2={p.x} y2={p.y} stroke={C.blue} strokeWidth={2} />
            ))}
            {[Cp, D].map((p, i) => (
              <line key={`bot-r-${i}`} x1={CHO.x} y1={CHO.y} x2={p.x} y2={p.y} stroke={C.purple} strokeWidth={2} />
            ))}
            <path d={cornerArcPath(CHO, A, B, 34).d} fill="none" stroke={C.green} strokeWidth={2.8} />
            <path d={cornerArcPath(CHO, Cp, D, 34).d} fill="none" stroke={C.green} strokeWidth={2.8} />
            <text x={CHO.x} y={CHO.y - 46} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.green}>θ</text>
            <text x={CHO.x} y={CHO.y + 58} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.green}>θ</text>
          </>
        ) : (
          <>
            <line x1={CHO.x} y1={CHO.y} x2={MTop.x} y2={MTop.y} stroke={C.green} strokeWidth={2.4} strokeDasharray="5 4" />
            <line x1={CHO.x} y1={CHO.y} x2={MBottom.x} y2={MBottom.y} stroke={C.green} strokeWidth={2.4} strokeDasharray="5 4" />
            <path d={rightAnglePath(MTop, CHO, A, 11)} fill="none" stroke={C.green} strokeWidth={2} />
            <path d={rightAnglePath(MBottom, CHO, Cp, 11)} fill="none" stroke={C.green} strokeWidth={2} />
            <text x={CHO.x + 12} y={(CHO.y + MTop.y) / 2 + 4} fontSize={13.5} fontWeight={800} fill={C.green}>d</text>
            <text x={CHO.x + 12} y={(CHO.y + MBottom.y) / 2 + 4} fontSize={13.5} fontWeight={800} fill={C.green}>d</text>
            <circle cx={MTop.x} cy={MTop.y} r={4} fill={C.green} stroke={C.halo} strokeWidth={1.5} />
            <circle cx={MBottom.x} cy={MBottom.y} r={4} fill={C.green} stroke={C.halo} strokeWidth={1.5} />
          </>
        )}
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={C.amber} strokeWidth={3.4} strokeLinecap="round" />
        <line x1={Cp.x} y1={Cp.y} x2={D.x} y2={D.y} stroke={C.purple} strokeWidth={3.4} strokeLinecap="round" />
        <TickMark x1={A.x} y1={A.y} x2={B.x} y2={B.y} color={C.amber} />
        <TickMark x1={Cp.x} y1={Cp.y} x2={D.x} y2={D.y} color={C.purple} />
        <circle cx={CHO.x} cy={CHO.y} r={4.8} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
        <text x={CHO.x - 13} y={CHO.y + 18} textAnchor="end" fontSize={13} fontWeight={750} fill={C.edge}>O</text>
        {[A, B, Cp, D].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={4.5} fill={i < 2 ? C.amber : C.purple} stroke={C.halo} strokeWidth={1.5} />
        ))}
        <text x={A.x - 14} y={A.y + 2} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.amber}>A</text>
        <text x={B.x + 14} y={B.y + 2} textAnchor="start" fontSize={12.5} fontWeight={700} fill={C.amber}>B</text>
        <text x={Cp.x - 14} y={Cp.y + 8} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.purple}>C</text>
        <text x={D.x + 14} y={D.y + 8} textAnchor="start" fontSize={12.5} fontWeight={700} fill={C.purple}>D</text>
        <text x={topMid.x} y={topMid.y + 2} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.amber}>arc AB</text>
        <text x={bottomMid.x} y={bottomMid.y + 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.purple}>arc CD</text>
        <text x={CH_W / 2} y={CH_H - 12} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.soft}>
          {isAngles ? "AB = CD  ⇒  ∠AOB = ∠COD" : "AB = CD  ⇒  distance(O, AB) = distance(O, CD)"}
        </text>
      </svg>
    );
  }

  const A2 = polarSvg(CHO, CHR, 215);
  const B2 = polarSvg(CHO, CHR, 325);
  const M: SvgPoint = { x: CHO.x, y: A2.y };
  const isPerp = mode === "perp-bisects";
  return (
    <svg
      viewBox={`0 0 ${CH_W} ${CH_H}`}
      className="ci-static-svg"
      role="img"
      aria-label={
        isPerp
          ? "A chord AB with midpoint M. Segment OM is perpendicular to AB, and AM and MB are marked equal."
          : "A chord AB with its perpendicular bisector drawn through midpoint M. The bisector passes through the centre O of the circle."
      }
    >
      <circle cx={CHO.x} cy={CHO.y} r={CHR} fill="none" stroke={C.muted} strokeWidth={2.2} />
      <line x1={A2.x} y1={A2.y} x2={B2.x} y2={B2.y} stroke={C.amber} strokeWidth={3.8} strokeLinecap="round" />
      {isPerp ? (
        <>
          <line x1={CHO.x} y1={CHO.y} x2={M.x} y2={M.y} stroke={C.green} strokeWidth={2.6} />
          <line x1={CHO.x} y1={CHO.y} x2={B2.x} y2={B2.y} stroke={C.blue} strokeWidth={2.2} />
          <text x={(CHO.x + B2.x) / 2 + 12} y={(CHO.y + B2.y) / 2 - 6} fontSize={13} fontWeight={750} fill={C.blue}>r</text>
        </>
      ) : (
        <>
          <line x1={CHO.x} y1={42} x2={CHO.x} y2={CH_H - 24} stroke={C.green} strokeWidth={2.6} strokeDasharray="8 5" />
          <text x={CHO.x + 14} y={50} fontSize={12} fontWeight={700} fill={C.green}>perpendicular bisector of AB</text>
        </>
      )}
      <path d={rightAnglePath(M, CHO, B2, 12)} fill="none" stroke={C.green} strokeWidth={2.2} />
      <TickMark x1={A2.x} y1={A2.y} x2={M.x} y2={M.y} color={C.amber} />
      <TickMark x1={M.x} y1={M.y} x2={B2.x} y2={B2.y} color={C.amber} />
      <circle cx={CHO.x} cy={CHO.y} r={4.8} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={M.x} cy={M.y} r={4.3} fill={C.green} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={A2.x} cy={A2.y} r={4.8} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={B2.x} cy={B2.y} r={4.8} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      <text x={CHO.x - 13} y={CHO.y - 8} textAnchor="end" fontSize={13} fontWeight={750} fill={C.edge}>O</text>
      <text x={M.x + 12} y={M.y - 10} textAnchor="start" fontSize={12.5} fontWeight={700} fill={C.green}>M</text>
      <text x={A2.x - 8} y={A2.y + 22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.amber}>A</text>
      <text x={B2.x + 8} y={B2.y + 22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.amber}>B</text>
      <text x={CH_W / 2} y={CH_H - 12} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.soft}>
        {isPerp ? "OM ⟂ AB  ⇒  AM = MB" : "The perpendicular bisector of AB passes through O"}
      </text>
    </svg>
  );
}

export function ChordsSection() {
  const [theorem, setTheorem] = useState<ChordTheorem>("perp-bisects");
  const current = CHORD_THEOREMS.find((item) => item.id === theorem) ?? CHORD_THEOREMS[0];

  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-chords-title">
      <SectionHeader
        id="ci-chords-title"
        eyebrow="06 — Understand"
        title="Chords"
        lead="A chord joins two points on a circle. Because every endpoint is the same distance from the centre, chords and radii form isosceles triangles, and that symmetry gives four reliable theorems."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">F</span>
          <h2 className="block-title">Four chord properties</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Draw radii from the centre $O$ to the endpoints $A$ and $B$ of a chord. Both radii have length $r$, so $\triangle OAB$ is isosceles. This one observation explains why the perpendicular from the centre cuts the chord into two equal halves.`} />
          </p>
        </div>

        <div className="ci-explore-card">
          <div className="ci-explore-head">
            <div>
              <p className="ci-eyebrow">Explore · Choose a chord theorem</p>
              <h3 className="panel-title">{current.title}</h3>
            </div>
          </div>
          <div className="ci-preset-row ci-chord-tabs" role="group" aria-label="Chord theorems">
            {CHORD_THEOREMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`sd-chip${theorem === item.id ? " is-active" : ""}`}
                aria-pressed={theorem === item.id}
                onClick={() => setTheorem(item.id)}
                data-testid={`chord-theorem-${item.id}`}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="dark-canvas ci-diagram-card">
            <ChordTheoremVisual mode={theorem} />
          </div>
          <div className="ci-equation-banner" aria-live="polite">
            <strong>{current.statement}</strong>
            <span className="sd-small-note">{current.note}</span>
          </div>
        </div>

        <div className="ci-fact-grid">
          <article className="info-card ci-fact-card">
            <h3 className="panel-title">Why the perpendicular bisects</h3>
            <p className="sd-small-note">
              In isosceles triangle <Tex>{"OAB"}</Tex>, <Tex>{"OA = OB = r"}</Tex>. The perpendicular from <Tex>{"O"}</Tex> to{" "}
              <Tex>{"AB"}</Tex> meets it at <Tex>{"M"}</Tex>. Right triangles <Tex>{"OMA"}</Tex> and <Tex>{"OMB"}</Tex> share side{" "}
              <Tex>{"OM"}</Tex> and have equal hypotenuses, so they are congruent. Therefore <Tex>{"AM = MB"}</Tex>.
            </p>
          </article>
          <article className="info-card ci-fact-card">
            <h3 className="panel-title">The Pythagorean link</h3>
            <p className="sd-small-note">
              The perpendicular distance <Tex>{"d"}</Tex> from the centre, half the chord <Tex>{"c/2"}</Tex>, and the radius{" "}
              <Tex>{"r"}</Tex> make a right triangle: <Tex>{"d^2 + (c/2)^2 = r^2"}</Tex>. This lets you find any one of the three
              when you know the other two.
            </p>
          </article>
          <article className="info-card ci-fact-card">
            <h3 className="panel-title">Equal chords</h3>
            <p className="sd-small-note">
              Equal chords cut off equal arcs and subtend equal central angles. They are also the same perpendicular distance
              from the centre. The converse is true too: chords at the same distance from the centre in one circle are equal.
            </p>
          </article>
        </div>

        <div className="ci-progression">
          <h3 className="panel-title">Progressive examples</h3>
          <article className="info-card ci-example-card">
            <div className="ci-example-head">
              <span className="pill pill-soft">Level 1 · Find the distance</span>
              <h4>Radius 10, chord 16</h4>
            </div>
            <p className="sd-small-note">
              The perpendicular from <Tex>{"O"}</Tex> bisects the chord, so half the chord is <Tex>{"16 \\div 2 = 8"}</Tex>. The
              radius 10 is the hypotenuse. Then <Tex>{"d^2 + 8^2 = 10^2"}</Tex>, so <Tex>{"d^2 = 100 - 64 = 36"}</Tex> and{" "}
              <Tex>{"d = 6"}</Tex>.
            </p>
          </article>
          <article className="info-card ci-example-card">
            <div className="ci-example-head">
              <span className="pill pill-soft">Level 2 · Find the chord</span>
              <h4>Radius 13, distance 5</h4>
            </div>
            <p className="sd-small-note">
              Half the chord, the distance 5, and the radius 13 form a right triangle: <Tex>{"(c/2)^2 + 5^2 = 13^2"}</Tex>, so{" "}
              <Tex>{"(c/2)^2 = 169 - 25 = 144"}</Tex> and <Tex>{"c/2 = 12"}</Tex>. The full chord is <Tex>{"2 \\times 12 = 24"}</Tex>.
            </p>
          </article>
          <article className="info-card ci-example-card">
            <div className="ci-example-head">
              <span className="pill pill-soft">Level 3 · Two parallel chords</span>
              <h4>Radius 25; chords 14 and 48 on opposite sides of the centre</h4>
            </div>
            <p className="sd-small-note">
              For the chord of length 14, half is 7, so its distance from the centre is{" "}
              <Tex>{"\\sqrt{25^2 - 7^2} = \\sqrt{625 - 49} = \\sqrt{576} = 24"}</Tex>. For the chord of length 48, half is 24, so its
              distance is <Tex>{"\\sqrt{25^2 - 24^2} = \\sqrt{625 - 576} = \\sqrt{49} = 7"}</Tex>. Because the chords are on opposite
              sides of the centre, the distance between them is <Tex>{"24 + 7 = 31"}</Tex>. (If they were on the same side, it would
              be <Tex>{"24 - 7 = 17"}</Tex>.)
            </p>
          </article>
        </div>

        <div className="callout callout-warn ci-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Common mistakes</p>
            <p className="callout-text">
              <RichText text={String.raw`**Using the full chord in the right triangle:** the perpendicular reaches the midpoint, so use half the chord, $c/2$. **Dropping the perpendicular from the wrong point:** the bisecting property is for a perpendicular from the **centre**. A random perpendicular from another point does not bisect the chord. **Adding distances without checking sides:** for parallel chords, subtract their distances from the centre when they lie on the same side, and add them when they lie on opposite sides. **Equal chords need the same circle (or congruent circles):** a long chord in a large circle is not equal to a short chord in a small one.`} />
            </p>
          </div>
        </div>

        <QuickCheck
          label="Quick check · Perpendicular from the centre"
          prompt="A chord of length $30$ lies in a circle of radius $17$. How far is the chord from the centre?"
          options={[
            { text: "$8$", correct: true, feedback: "Correct. Half the chord is 15, so $d^2 = 17^2 - 15^2 = 289 - 225 = 64$, giving $d = 8$." },
            { text: "$15$", feedback: "15 is half the chord, not the perpendicular distance. Use the right triangle with hypotenuse 17 and one leg 15." },
            { text: "$2$", feedback: "Check the squares: $17^2 = 289$ and $15^2 = 225$. The difference is 64, and $\\sqrt{64} = 8$." },
            { text: "$\\sqrt{514}$", feedback: "This adds $17^2 + 15^2$ instead of subtracting. The radius is the hypotenuse, so subtract the half-chord squared." },
          ]}
          explanation="The perpendicular from the centre bisects the chord: half of 30 is 15. In the right triangle, $d^2 + 15^2 = 17^2$, so $d^2 = 289 - 225 = 64$ and $d = 8$."
        />

        <ShortAnswerCheck
          label="Short check · Find the chord length"
          prompt="A chord is $9$ units from the centre of a circle with radius $15$. Find the length of the chord."
          answer={24}
          tolerance={0.01}
          placeholder="Enter the chord length"
          explanation="Half the chord is the other leg of a right triangle with hypotenuse 15 and leg 9: (c/2)² = 15² − 9² = 225 − 81 = 144, so c/2 = 12. The full chord is 2 × 12 = 24."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   H — Tangents
   -------------------------------------------------------------------------- */

function TangentPerpDiagram() {
  const O: SvgPoint = { x: 240, y: 156 };
  const R = 94;
  const T: SvgPoint = { x: 240, y: O.y - R };
  return (
    <svg
      viewBox="0 0 480 300"
      className="ci-static-svg"
      role="img"
      aria-label="A circle with centre O. A tangent line touches the circle at T. Radius OT is perpendicular to the tangent, with a right angle marked at T."
    >
      <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={C.muted} strokeWidth={2.2} />
      <line x1={64} y1={T.y} x2={416} y2={T.y} stroke={C.red} strokeWidth={3.2} strokeLinecap="round" />
      <line x1={O.x} y1={O.y} x2={T.x} y2={T.y} stroke={C.blue} strokeWidth={2.8} strokeLinecap="round" />
      <path d={rightAnglePath(T, O, { x: 330, y: T.y }, 13)} fill="none" stroke={C.green} strokeWidth={2.4} />
      <circle cx={O.x} cy={O.y} r={4.6} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={T.x} cy={T.y} r={5} fill={C.red} stroke={C.halo} strokeWidth={1.5} />
      <text x={O.x - 14} y={O.y + 6} textAnchor="end" fontSize={13} fontWeight={700} fill={C.edge}>O</text>
      <text x={T.x - 12} y={T.y - 12} textAnchor="end" fontSize={13} fontWeight={700} fill={C.red}>T</text>
      <text x={O.x + 12} y={(O.y + T.y) / 2 + 4} fontSize={13} fontWeight={700} fill={C.blue}>r</text>
      <text x={332} y={T.y - 12} fontSize={12.5} fontWeight={700} fill={C.red}>tangent</text>
      <text x={T.x + 28} y={T.y + 24} fontSize={12.5} fontWeight={750} fill={C.green}>90°</text>
      <text x={240} y={286} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.soft}>radius to point of tangency ⟂ tangent</text>
    </svg>
  );
}

function TangentEqualDiagram() {
  const O: SvgPoint = { x: 166, y: 154 };
  const R = 74;
  const P: SvgPoint = { x: 402, y: 196 };
  const mathPoint = { x: P.x - O.x, y: O.y - P.y };
  const construction = tangentConstruction({ x: 0, y: 0 }, R, mathPoint);
  const points = (construction?.tangentPoints ?? []).map((p) => ({ x: O.x + p.x, y: O.y - p.y }));
  const A = points[0] ?? { x: O.x, y: O.y - R };
  const B = points[1] ?? { x: O.x, y: O.y - R };
  const mid = (a: SvgPoint, b: SvgPoint) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  return (
    <svg
      viewBox="0 0 480 300"
      className="ci-static-svg"
      role="img"
      aria-label="External point P with two tangent segments PA and PB to a circle centre O. Radii OA and OB meet the tangents at right angles. Tangent segments PA and PB are marked equal."
    >
      <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={C.muted} strokeWidth={2.2} />
      <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke={C.blue} strokeWidth={2.4} />
      <line x1={O.x} y1={O.y} x2={B.x} y2={B.y} stroke={C.blue} strokeWidth={2.4} />
      <line x1={P.x} y1={P.y} x2={A.x} y2={A.y} stroke={C.amber} strokeWidth={3} strokeLinecap="round" />
      <line x1={P.x} y1={P.y} x2={B.x} y2={B.y} stroke={C.amber} strokeWidth={3} strokeLinecap="round" />
      <path d={rightAnglePath(A, O, P, 11)} fill="none" stroke={C.green} strokeWidth={2.1} />
      <path d={rightAnglePath(B, O, P, 11)} fill="none" stroke={C.green} strokeWidth={2.1} />
      <TickMark x1={P.x} y1={P.y} x2={A.x} y2={A.y} color={C.amber} />
      <TickMark x1={P.x} y1={P.y} x2={B.x} y2={B.y} color={C.amber} />
      <circle cx={O.x} cy={O.y} r={4.5} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={A.x} cy={A.y} r={4.7} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={B.x} cy={B.y} r={4.7} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={P.x} cy={P.y} r={5} fill={C.purple} stroke={C.halo} strokeWidth={1.5} />
      <text x={O.x - 14} y={O.y + 6} textAnchor="end" fontSize={13} fontWeight={700} fill={C.edge}>O</text>
      <text x={A.x - 8} y={A.y - 14} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.amber}>A</text>
      <text x={B.x + 8} y={B.y + 20} textAnchor="start" fontSize={12.5} fontWeight={700} fill={C.amber}>B</text>
      <text x={Math.min(P.x + 18, 470)} y={P.y + 8} textAnchor="end" fontSize={13} fontWeight={700} fill={C.purple}>P</text>
      <text x={mid({ x: O.x, y: O.y }, A).x - 14} y={mid({ x: O.x, y: O.y }, A).y} fontSize={12} fontWeight={700} fill={C.blue}>r</text>
      <text x={mid({ x: O.x, y: O.y }, B).x - 4} y={mid({ x: O.x, y: O.y }, B).y + 18} fontSize={12} fontWeight={700} fill={C.blue}>r</text>
      <text x={mid(P, A).x - 12} y={mid(P, A).y - 8} fontSize={12.5} fontWeight={750} fill={C.amber}>PA</text>
      <text x={mid(P, B).x + 4} y={mid(P, B).y + 20} fontSize={12.5} fontWeight={750} fill={C.amber}>PB</text>
      <text x={240} y={286} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.soft}>two tangents from the same external point are equal: PA = PB</text>
    </svg>
  );
}

export function TangentsSection() {
  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-tangents-title">
      <SectionHeader
        id="ci-tangents-title"
        eyebrow="08 — Understand"
        title="Tangents"
        lead="A tangent is a line that touches a circle at exactly one point, called the point of tangency. Two right-angle properties connect tangents to radii and to each other."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">H</span>
          <h2 className="block-title">Touching at exactly one point</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`A line that cuts a circle at two points is a secant. Pull it away from the centre until the two intersection points merge into one. The line is now a **tangent**, and the single point where it touches is the **point of tangency**.`} />
          </p>
        </div>

        <div className="ci-two-col">
          <article className="info-card ci-diagram-card-light">
            <span className="pill pill-accent">Tangent property 1</span>
            <h3 className="panel-title">A tangent is perpendicular to the radius at the point of tangency</h3>
            <div className="dark-canvas ci-small-canvas">
              <TangentPerpDiagram />
            </div>
            <p className="sd-small-note">
              If <Tex>{"PT"}</Tex> is tangent at <Tex>{"T"}</Tex>, then <Tex>{"OT \\perp PT"}</Tex> and <Tex>{"\\angle OTP = 90^\\circ"}</Tex>.
              This right angle is why tangent problems often use the Pythagorean theorem.
            </p>
          </article>
          <article className="info-card ci-diagram-card-light">
            <span className="pill pill-accent">Tangent property 2</span>
            <h3 className="panel-title">Two tangent segments from the same external point are equal</h3>
            <div className="dark-canvas ci-small-canvas">
              <TangentEqualDiagram />
            </div>
            <p className="sd-small-note">
              From point <Tex>{"P"}</Tex> outside the circle, tangents touch at <Tex>{"A"}</Tex> and <Tex>{"B"}</Tex>. Then{" "}
              <Tex>{"PA = PB"}</Tex>. Triangles <Tex>{"OAP"}</Tex> and <Tex>{"OBP"}</Tex> are congruent: both have a right angle,
              share hypotenuse <Tex>{"OP"}</Tex>, and have equal radii <Tex>{"OA = OB"}</Tex>.
            </p>
          </article>
        </div>

        <div className="info-card ci-why-card">
          <h3 className="panel-title">Why the tangent is perpendicular to the radius</h3>
          <p className="sd-small-note">
            Suppose the tangent met the radius at an angle other than 90°. Then one side of the line would make an acute angle
            with the radius pointing into the circle. Points a little way along that direction would lie inside the circle, so
            the line would cross the circle a second time. That contradicts “touches at exactly one point”. Therefore the only
            possible angle is a right angle.
          </p>
        </div>

        <div className="ci-example-block">
          <h3 className="panel-title">Worked examples</h3>
          <div className="table-scroll">
            <table className="sd-table ci-table">
              <caption className="sr-only">Tangent worked examples</caption>
              <thead>
                <tr>
                  <th scope="col">Problem</th>
                  <th scope="col">Reasoning</th>
                  <th scope="col">Answer</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sd-table-key">Find the tangent length: <Tex>{"OA = 6"}</Tex>, <Tex>{"OP = 10"}</Tex></td>
                  <td><Tex>{"PA^2 = OP^2 - OA^2 = 10^2 - 6^2"}</Tex></td>
                  <td><Tex>{"PA = \\sqrt{64} = 8"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key">Two tangents: <Tex>{"PA = 7x - 4"}</Tex>, <Tex>{"PB = 3x + 12"}</Tex></td>
                  <td><Tex>{"PA = PB \\Rightarrow 7x - 4 = 3x + 12"}</Tex></td>
                  <td><Tex>{"x = 4"}</Tex>, so each tangent is <Tex>{"24"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key">In right triangle <Tex>{"OTP"}</Tex>, <Tex>{"\\angle TPO = 32^\\circ"}</Tex>. Find <Tex>{"\\angle TOP"}</Tex></td>
                  <td><Tex>{"\\angle OTP = 90^\\circ"}</Tex>, so the acute angles add to 90°</td>
                  <td><Tex>{"\\angle TOP = 90^\\circ - 32^\\circ = 58^\\circ"}</Tex></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            For the second example: <Tex>{"7(4) - 4 = 24"}</Tex> and <Tex>{"3(4) + 12 = 24"}</Tex>, so both tangent segments have
            length 24. Equal tangent lengths let you solve equations, not just find numbers.
          </p>
        </div>

        <div className="callout callout-warn ci-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Common mistakes</p>
            <p className="callout-text">
              <RichText text={String.raw`**Putting the right angle at the centre:** the right angle is at the point of tangency, between the tangent and the radius. **Using the tangent as a radius:** a tangent line does not pass through the centre. **Treating OP as a leg:** in right triangle OAP, the radius OA is a leg, the tangent PA is the other leg, and OP is the hypotenuse. **Assuming equal tangents from an inside point:** the point must be outside the circle; from a point inside, no tangent can be drawn.`} />
            </p>
          </div>
        </div>

        <QuickCheck
          label="Quick check · Which side is the hypotenuse?"
          prompt="From an external point $P$, a tangent touches a circle at $T$. The radius is $9$ and $OP = 41$. What is $PT$?"
          options={[
            { text: "$40$", correct: true, feedback: "Correct. $PT^2 = 41^2 - 9^2 = 1681 - 81 = 1600$, so $PT = 40$." },
            { text: "$\\sqrt{1762}$", feedback: "This adds the squares. Because $OT \\perp PT$, $OP$ is the hypotenuse, so subtract: $41^2 - 9^2$." },
            { text: "$32$", feedback: "This subtracts the lengths: $41 - 9 = 32$. The tangent is not the difference of the other two sides; use the Pythagorean theorem." },
            { text: "$49$", feedback: "This is close to $41 + 9 = 50$, which adds the hypotenuse and the radius. A tangent length is not a sum of sides; use $PT^2 = OP^2 - OT^2$." },
          ]}
          explanation="The radius to the point of tangency is perpendicular to the tangent, so triangle OTP is right-angled at T. OP is the hypotenuse: $PT^2 + 9^2 = 41^2$, so $PT^2 = 1681 - 81 = 1600$ and $PT = 40$."
        />

        <ShortAnswerCheck
          label="Short check · Two tangents"
          prompt="From an external point $P$, two tangents have lengths $PA = 5x - 2$ and $PB = 2x + 10$. Find the length of each tangent."
          answer={18}
          tolerance={0.01}
          placeholder="Enter the tangent length"
          explanation="Tangents from the same external point are equal: 5x − 2 = 2x + 10, so 3x = 12 and x = 4. Then PA = 5(4) − 2 = 18 and PB = 2(4) + 10 = 18."
        />
      </div>
    </section>
  );
}
