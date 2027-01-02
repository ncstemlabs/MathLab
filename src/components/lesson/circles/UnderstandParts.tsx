"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { QuickCheck, SectionHeader } from "@/components/lesson/stats/ui";
import { arcPath, C, polarSvg, rightAnglePath, sectorPath, type SvgPoint } from "./visual";

type PartId =
  | "center"
  | "radius"
  | "diameter"
  | "circumference"
  | "chord"
  | "arc"
  | "secant"
  | "tangent"
  | "sector"
  | "semicircle";

interface PartDefinition {
  id: PartId;
  name: string;
  mark: string;
  definition: string;
  fact: string;
}

const PARTS: PartDefinition[] = [
  {
    id: "center",
    name: "Center",
    mark: "O",
    definition: "The fixed point in the middle of the circle. Every point on the circle is exactly the same distance from it.",
    fact: "A circle is named by its centre, such as circle O.",
  },
  {
    id: "radius",
    name: "Radius",
    mark: "r",
    definition: "A segment from the centre to any point on the circle.",
    fact: "All radii of the same circle have equal length. Radius r is half the diameter.",
  },
  {
    id: "diameter",
    name: "Diameter",
    mark: "d",
    definition: "A chord that passes through the centre and connects two points on the circle.",
    fact: "d = 2r. A diameter is the longest possible chord of a circle.",
  },
  {
    id: "circumference",
    name: "Circumference",
    mark: "C",
    definition: "The distance around the circle: the length of the complete curved boundary.",
    fact: "C = 2πr = πd. The ratio C ÷ d is the same, π, for every circle.",
  },
  {
    id: "chord",
    name: "Chord",
    mark: "AB",
    definition: "A line segment whose two endpoints lie on the circle.",
    fact: "A chord does not have to pass through the centre. A diameter is the longest chord.",
  },
  {
    id: "arc",
    name: "Arc",
    mark: "⌒",
    definition: "A connected part of the circle between two points.",
    fact: "A minor arc is less than a semicircle; a major arc is more than a semicircle. The measure of a minor arc equals its central angle.",
  },
  {
    id: "secant",
    name: "Secant",
    mark: "↔",
    definition: "A line that intersects the circle at exactly two points.",
    fact: "A secant passes through the interior of the circle and cuts off a chord between the two intersection points.",
  },
  {
    id: "tangent",
    name: "Tangent",
    mark: "⊥",
    definition: "A line that touches the circle at exactly one point, called the point of tangency.",
    fact: "A tangent is perpendicular to the radius drawn to the point of tangency.",
  },
  {
    id: "sector",
    name: "Sector",
    mark: "◔",
    definition: "The region bounded by two radii and the arc between them.",
    fact: "A sector is a fraction of the whole circle. Its area is (θ ÷ 360°) × πr² when θ is in degrees.",
  },
  {
    id: "semicircle",
    name: "Semicircle",
    mark: "◒",
    definition: "Half of a circle, cut by a diameter. It is bounded by a diameter and a 180° arc.",
    fact: "An angle inscribed in a semicircle is always 90°.",
  },
];

const W = 660;
const H = 440;
const O: SvgPoint = { x: 330, y: 212 };
const R = 136;

const P = polarSvg(O, R, 62); // radius endpoint
const DIA_A = polarSvg(O, R, 180);
const DIA_B = polarSvg(O, R, 0);
const CHORD_C = polarSvg(O, R, 122);
const CHORD_D = polarSvg(O, R, 214);
const ARC_START = polarSvg(O, R, 214);
const ARC_END = polarSvg(O, R, 122);
const SEC_E = polarSvg(O, R, 236);
const SEC_F = polarSvg(O, R, 286);
const secDir = { x: SEC_F.x - SEC_E.x, y: SEC_F.y - SEC_E.y };
const secLen = Math.hypot(secDir.x, secDir.y);
const secUnit = { x: secDir.x / secLen, y: secDir.y / secLen };
const SEC_A = { x: SEC_E.x - secUnit.x * 78, y: SEC_E.y - secUnit.y * 78 };
const SEC_B = { x: SEC_F.x + secUnit.x * 96, y: SEC_F.y + secUnit.y * 96 };
const TAN_T = polarSvg(O, R, 90);
const tanTan = { x: TAN_T.x + 112, y: TAN_T.y };
const tanTan2 = { x: TAN_T.x - 112, y: TAN_T.y };
const SECTOR_START = 300;
const SECTOR_END = 348;
const S_VERT_A = polarSvg(O, R, SECTOR_START);
const S_VERT_B = polarSvg(O, R, SECTOR_END);
const SEMI_START = polarSvg(O, R, 0);
const SEMI_END = polarSvg(O, R, 180);

function activeOpacity(selected: PartId, id: PartId): number {
  return selected === id ? 1 : 0.18;
}

function CircleBasicsDiagram({
  selected,
  onSelect,
}: {
  selected: PartId;
  onSelect: (id: PartId) => void;
}) {
  const centerHandlers = {
    role: "button" as const,
    tabIndex: 0,
    "aria-label": "Select the center of the circle",
    onClick: () => onSelect("center"),
    onKeyDown: (event: React.KeyboardEvent<SVGCircleElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onSelect("center");
      }
    },
    style: { cursor: "pointer" },
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="ci-basics-svg"
      role="img"
      aria-label={`Interactive circle diagram. The selected part is the ${PARTS.find((p) => p.id === selected)?.name}.`}
    >
      {/* Base circle */}
      <circle
        cx={O.x}
        cy={O.y}
        r={R}
        fill="rgba(95, 168, 255, 0.035)"
        stroke={selected === "circumference" ? C.amber : C.muted}
        strokeWidth={selected === "circumference" ? 5 : 2.2}
        opacity={selected === "circumference" ? 1 : 0.85}
      />

      {/* Semicircle fill */}
      <path
        d={`M ${O.x} ${O.y} L ${DIA_A.x} ${DIA_A.y} A ${R} ${R} 0 0 0 ${DIA_B.x} ${DIA_B.y} Z`}
        fill={selected === "semicircle" ? C.purpleSoft : "transparent"}
        opacity={selected === "semicircle" ? 1 : 0}
      />

      {/* Sector */}
      <path
        d={sectorPath(O, R, SECTOR_START, SECTOR_END)}
        fill={selected === "sector" ? C.blueSoft : "transparent"}
        stroke="none"
        opacity={selected === "sector" ? 1 : 0}
      />

      {/* Chord */}
      <line
        x1={CHORD_C.x}
        y1={CHORD_C.y}
        x2={CHORD_D.x}
        y2={CHORD_D.y}
        stroke={C.pink}
        strokeWidth={selected === "chord" ? 4 : 2.4}
        strokeLinecap="round"
        opacity={activeOpacity(selected, "chord")}
      />

      {/* Arc */}
      <path
        d={arcPath(O, R, 214, 122)}
        fill="none"
        stroke={C.green}
        strokeWidth={selected === "arc" ? 6 : 3}
        strokeLinecap="round"
        opacity={selected === "arc" ? 1 : 0}
      />

      {/* Diameter */}
      <line
        x1={DIA_A.x}
        y1={DIA_A.y}
        x2={DIA_B.x}
        y2={DIA_B.y}
        stroke={C.green}
        strokeWidth={selected === "diameter" ? 4.5 : 2.4}
        strokeLinecap="round"
        opacity={activeOpacity(selected, "diameter")}
      />

      {/* Radius */}
      <line
        x1={O.x}
        y1={O.y}
        x2={P.x}
        y2={P.y}
        stroke={C.blue}
        strokeWidth={selected === "radius" ? 4.5 : 2.4}
        strokeLinecap="round"
        opacity={activeOpacity(selected, "radius")}
      />

      {/* Secant */}
      <line
        x1={SEC_A.x}
        y1={SEC_A.y}
        x2={SEC_B.x}
        y2={SEC_B.y}
        stroke={C.amber}
        strokeWidth={selected === "secant" ? 4 : 2.4}
        strokeLinecap="round"
        opacity={selected === "secant" ? 1 : 0.12}
      />
      {selected === "secant" && (
        <>
          <circle cx={SEC_E.x} cy={SEC_E.y} r={5} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
          <circle cx={SEC_F.x} cy={SEC_F.y} r={5} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
          <text x={SEC_A.x - 8} y={SEC_A.y + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.amber}>
            secant
          </text>
        </>
      )}

      {/* Tangent */}
      <line
        x1={tanTan2.x}
        y1={tanTan2.y}
        x2={tanTan.x}
        y2={tanTan.y}
        stroke={C.red}
        strokeWidth={selected === "tangent" ? 4.5 : 2.4}
        strokeLinecap="round"
        opacity={activeOpacity(selected, "tangent")}
      />
      <line
        x1={O.x}
        y1={O.y}
        x2={TAN_T.x}
        y2={TAN_T.y}
        stroke={C.blue}
        strokeWidth={2}
        strokeDasharray="5 4"
        opacity={selected === "tangent" ? 0.95 : 0}
      />
      {selected === "tangent" && (
        <>
          <path d={rightAnglePath(TAN_T, O, tanTan, 12)} fill="none" stroke={C.green} strokeWidth={2.2} />
          <circle cx={TAN_T.x} cy={TAN_T.y} r={5} fill={C.red} stroke={C.halo} strokeWidth={1.5} />
          <text x={TAN_T.x + 62} y={TAN_T.y - 12} fontSize={12.5} fontWeight={700} fill={C.red}>
            tangent
          </text>
          <text x={TAN_T.x - 16} y={TAN_T.y + 24} textAnchor="end" fontSize={12} fontWeight={650} fill={C.blue}>
            radius
          </text>
        </>
      )}

      {/* Center dot */}
      <circle
        cx={O.x}
        cy={O.y}
        r={selected === "center" ? 12 : 9}
        fill="transparent"
        {...centerHandlers}
      />
      {selected === "center" && (
        <>
          <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={C.amber} strokeWidth={1.6} strokeDasharray="4 6" opacity={0.5} />
          <circle cx={O.x} cy={O.y} r={20} fill="none" stroke={C.amber} strokeWidth={2} opacity={0.7} />
          <circle cx={O.x} cy={O.y} r={28} fill="none" stroke={C.amber} strokeWidth={1.4} opacity={0.35} />
        </>
      )}
      <circle cx={O.x} cy={O.y} r={5.5} fill={selected === "center" ? C.amber : C.edge} stroke={C.halo} strokeWidth={1.8} />
      <text
        x={O.x - 15}
        y={O.y - 11}
        textAnchor="end"
        fontSize={14}
        fontWeight={750}
        fill={selected === "center" ? C.amber : C.edge}
        stroke={C.halo}
        strokeWidth={5}
        style={{ paintOrder: "stroke" }}
      >
        O
      </text>

      {/* Selected-part annotations */}
      {selected === "radius" && (
        <>
          <circle cx={P.x} cy={P.y} r={5.5} fill={C.blue} stroke={C.halo} strokeWidth={1.6} />
          <text x={(O.x + P.x) / 2 + 14} y={(O.y + P.y) / 2 - 10} fontSize={14} fontWeight={700} fill={C.blue}>
            radius r = ½d
          </text>
        </>
      )}
      {selected === "diameter" && (
        <>
          <circle cx={DIA_A.x} cy={DIA_A.y} r={5.5} fill={C.green} stroke={C.halo} strokeWidth={1.6} />
          <circle cx={DIA_B.x} cy={DIA_B.y} r={5.5} fill={C.green} stroke={C.halo} strokeWidth={1.6} />
          <text x={DIA_B.x - 20} y={DIA_B.y + 28} fontSize={14} fontWeight={700} fill={C.green} textAnchor="middle">
            diameter d = 2r
          </text>
        </>
      )}
      {selected === "chord" && (
        <>
          <circle cx={CHORD_C.x} cy={CHORD_C.y} r={5.5} fill={C.pink} stroke={C.halo} strokeWidth={1.6} />
          <circle cx={CHORD_D.x} cy={CHORD_D.y} r={5.5} fill={C.pink} stroke={C.halo} strokeWidth={1.6} />
          <text x={CHORD_C.x - 16} y={CHORD_C.y - 12} fontSize={14} fontWeight={700} fill={C.pink} textAnchor="end">
            chord AB
          </text>
        </>
      )}
      {selected === "arc" && (
        <>
          <circle cx={ARC_START.x} cy={ARC_START.y} r={5} fill={C.green} stroke={C.halo} strokeWidth={1.6} />
          <circle cx={ARC_END.x} cy={ARC_END.y} r={5} fill={C.green} stroke={C.halo} strokeWidth={1.6} />
          <text x={O.x - R - 22} y={O.y} fontSize={14} fontWeight={700} fill={C.green} textAnchor="end">
            arc
          </text>
        </>
      )}
      {selected === "sector" && (
        <>
          <line x1={O.x} y1={O.y} x2={S_VERT_A.x} y2={S_VERT_A.y} stroke={C.blue} strokeWidth={2.6} />
          <line x1={O.x} y1={O.y} x2={S_VERT_B.x} y2={S_VERT_B.y} stroke={C.blue} strokeWidth={2.6} />
          <path d={arcPath(O, R, SECTOR_START, SECTOR_END)} fill="none" stroke={C.blue} strokeWidth={4.5} />
          <text x={S_VERT_A.x + 26} y={S_VERT_A.y + 26} fontSize={14} fontWeight={700} fill={C.blue}>
            sector
          </text>
          <text x={O.x + 56} y={O.y + 34} fontSize={12.5} fontWeight={650} fill={C.edge}>
            θ
          </text>
        </>
      )}
      {selected === "semicircle" && (
        <>
          <line x1={DIA_A.x} y1={DIA_A.y} x2={DIA_B.x} y2={DIA_B.y} stroke={C.purple} strokeWidth={4} />
          <path d={arcPath(O, R, 0, 180)} fill="none" stroke={C.purple} strokeWidth={5} />
          <circle cx={DIA_A.x} cy={DIA_A.y} r={5} fill={C.purple} stroke={C.halo} strokeWidth={1.6} />
          <circle cx={DIA_B.x} cy={DIA_B.y} r={5} fill={C.purple} stroke={C.halo} strokeWidth={1.6} />
          <text x={O.x} y={O.y - R / 2 + 6} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.purple}>
            semicircle (180° arc)
          </text>
        </>
      )}
      {selected === "circumference" && (
        <text x={O.x} y={O.y + R + 34} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.amber}>
          circumference C = 2πr
        </text>
      )}
      {selected === "center" && (
        <text x={O.x + 80} y={O.y - 28} fontSize={13.5} fontWeight={700} fill={C.amber}>
          every point is distance r from O
        </text>
      )}

      {/* Point label for the radius endpoint */}
      <text x={P.x + 12} y={P.y - 8} fontSize={12.5} fontWeight={650} fill={C.blue} opacity={selected === "radius" ? 1 : 0.35}>
        P
      </text>
    </svg>
  );
}

export function CircleBasicsSection() {
  const [selected, setSelected] = useState<PartId>("radius");
  const current = PARTS.find((part) => part.id === selected) ?? PARTS[0];

  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-basics-title">
      <SectionHeader
        id="ci-basics-title"
        eyebrow="01 — Understand"
        title="What Is a Circle?"
        lead="A circle is the set of all points in a plane that are exactly the same distance from a fixed point called the centre. Its boundary, lines that cut it, and regions inside it all have precise names."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">The parts of a circle</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Pick any part of the circle below. The diagram highlights it and shows the word that names it. The distance from the centre $O$ to any point on the circle is always the same; that distance is the **radius** $r$.`} />
          </p>
        </div>

        <div className="ci-basics-layout">
          <div className="dark-canvas ci-diagram-card">
            <CircleBasicsDiagram selected={selected} onSelect={setSelected} />
            <div className="ci-diagram-caption" aria-live="polite" data-testid="ci-part-caption">
              <span className="ci-caption-term">{current.name}</span>
              <span>{current.definition}</span>
            </div>
          </div>

          <div className="ci-parts-panel">
            <div className="ci-parts-grid" role="group" aria-label="Choose a part of the circle">
              {PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  className={`ci-part-button${selected === part.id ? " is-active" : ""}`}
                  aria-pressed={selected === part.id}
                  onClick={() => setSelected(part.id)}
                  data-testid={`ci-part-${part.id}`}
                >
                  <span className="ci-part-mark" aria-hidden="true">{part.mark}</span>
                  <span>{part.name}</span>
                </button>
              ))}
            </div>
            <div className="info-card ci-part-card" aria-live="polite">
              <span className="pill pill-accent">{current.name}</span>
              <p className="ci-part-definition">{current.definition}</p>
              <p className="sd-small-note">{current.fact}</p>
            </div>
          </div>
        </div>

        <div className="ci-fact-grid">
          <article className="info-card ci-fact-card">
            <h3 className="panel-title">Radius and diameter</h3>
            <p className="sd-small-note">
              A <strong>radius</strong> connects the centre to a point on the circle. A <strong>diameter</strong> passes through the centre and connects two points on the circle. Therefore <Tex>{"d = 2r"}</Tex> and <Tex>{"r = \\dfrac{d}{2}"}</Tex>.
            </p>
          </article>
          <article className="info-card ci-fact-card">
            <h3 className="panel-title">Chords, secants, and tangents</h3>
            <p className="sd-small-note">
              A <strong>chord</strong> connects two points on the circle; a <strong>diameter</strong> is the longest possible chord. A <strong>secant</strong> cuts the circle at two points. A <strong>tangent</strong> touches it at exactly one point.
            </p>
          </article>
          <article className="info-card ci-fact-card">
            <h3 className="panel-title">Arcs and regions</h3>
            <p className="sd-small-note">
              An <strong>arc</strong> is part of the circle. A <strong>sector</strong> is bounded by two radii and an arc. A <strong>semicircle</strong> is half the circle, bounded by a diameter and a 180° arc.
            </p>
          </article>
        </div>

        <QuickCheck
          label="Quick check · Identifying a tangent"
          prompt="A line touches a circle at exactly one point. What must be true about the radius drawn to that point?"
          options={[
            {
              text: "The radius is perpendicular to the line.",
              correct: true,
              feedback: "Correct. A tangent is perpendicular to the radius at the point of tangency.",
            },
            {
              text: "The radius lies along the line.",
              feedback: "If the radius lay along the line, the line would pass through the centre and cut the circle at two points. That is a secant, not a tangent.",
            },
            {
              text: "The radius is equal to the line's length.",
              feedback: "A line goes on forever in both directions, so it has no length to compare. The useful relationship is a right angle.",
            },
            {
              text: "The radius cuts the line in half.",
              feedback: "A tangent line has no midpoint, and the radius is not a bisector. The radius is perpendicular to the tangent.",
            },
          ]}
          explanation="A tangent is always perpendicular to the radius at the point of tangency. This right angle lets us use the Pythagorean theorem in tangent problems."
        />
      </div>
    </section>
  );
}
