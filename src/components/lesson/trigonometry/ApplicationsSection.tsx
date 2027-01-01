"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import { arcInfo, type Pt } from "@/lib/geometry";
import type { ReactNode } from "react";

const C = {
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  halo: "#0b1322",
  text: "#eef3ff",
  blue: "#5fa8ff",
  amber: "#ffb547",
  green: "#3ddc97",
  pink: "#ff8fab",
  fill: "rgba(95, 168, 255, 0.1)",
};

function HText({
  x,
  y,
  text,
  color = C.text,
  size = 13,
  anchor = "middle",
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={700}
      fill={color}
      stroke={C.halo}
      strokeWidth={5}
      strokeLinejoin="round"
      style={{ paintOrder: "stroke" }}
    >
      {text}
    </text>
  );
}

function Arrow({ x1, y1, x2, y2, color = C.muted }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 8;
  const a1 = angle + Math.PI - 0.45;
  const a2 = angle + Math.PI + 0.45;
  return (
    <g stroke={color} strokeWidth={2} strokeLinecap="round" fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <path d={`M ${x2 + size * Math.cos(a1)} ${y2 + size * Math.sin(a1)} L ${x2} ${y2} L ${x2 + size * Math.cos(a2)} ${y2 + size * Math.sin(a2)}`} />
    </g>
  );
}

/* --------------------------------------------------------------------------
   Application diagrams
   -------------------------------------------------------------------------- */

function ElevationDiagram() {
  const O: Pt = { x: 54, y: 206 };
  const base: Pt = { x: 370, y: 206 };
  const top: Pt = { x: 370, y: 206 - 300 * Math.tan((32 * Math.PI) / 180) };
  const arc = arcInfo(O, { x: O.x + 60, y: O.y }, top, 36, 18);
  return (
    <svg
      viewBox="0 0 440 260"
      className="trig-app-svg"
      role="img"
      aria-label="Angle of elevation. An observer stands 40 meters from the base of a vertical building. The line of sight to the roof rises at 32 degrees above the horizontal ground. The building height is marked h."
    >
      <rect x={0} y={0} width={440} height={260} rx={12} fill="#0b1322" />
      {/* Ground and building */}
      <line x1={28} y1={206} x2={412} y2={206} stroke={C.muted} strokeWidth={2.4} strokeLinecap="round" />
      <rect x={top.x - 18} y={top.y} width={36} height={206 - top.y} fill={C.fill} stroke={C.edge} strokeWidth={2.4} />
      {[0, 1, 2, 3, 4].map((row) => (
        <g key={row} stroke={C.muted} strokeWidth={1} opacity={0.5}>
          <line x1={top.x - 10} y1={top.y + 28 + row * 34} x2={top.x - 2} y2={top.y + 28 + row * 34} />
          <line x1={top.x + 2} y1={top.y + 28 + row * 34} x2={top.x + 10} y2={top.y + 28 + row * 34} />
        </g>
      ))}
      <path d={`M ${base.x - 16} 206 L ${base.x - 16} 190 L ${base.x} 190`} fill="none" stroke={C.green} strokeWidth={2.2} strokeLinecap="round" />
      {/* Sight line */}
      <line x1={O.x} y1={O.y} x2={top.x} y2={top.y} stroke={C.pink} strokeWidth={3} strokeLinecap="round" />
      <path d={arc.d} fill="none" stroke={C.blue} strokeWidth={3} strokeLinecap="round" />
      <HText x={arc.label.x + 2} y={arc.label.y + 5} text="32°" color={C.blue} size={14.5} />
      {/* Observer */}
      <circle cx={O.x} cy={O.y - 26} r={7} fill={C.blue} stroke={C.halo} strokeWidth={2} />
      <line x1={O.x} y1={O.y - 19} x2={O.x} y2={O.y} stroke={C.blue} strokeWidth={3.2} strokeLinecap="round" />
      <HText x={O.x} y={O.y + 22} text="Observer" color={C.edge} size={12} />
      <HText x={O.x} y={O.y - 42} text="eye level" color={C.muted} size={11.5} />
      {/* Labels */}
      <HText x={(O.x + base.x) / 2} y={228} text="40 m" color={C.blue} size={14} />
      <HText x={base.x - 28} y={(top.y + base.y) / 2 + 4} text="h = ?" color={C.amber} size={14.5} anchor="end" />
      <HText x={base.x} y={top.y - 10} text="roof" color={C.edge} size={12} />
      <HText x={base.x} y={228} text="base" color={C.muted} size={11.5} />
    </svg>
  );
}

function DepressionDiagram() {
  const O: Pt = { x: 60, y: 62 };
  const P: Pt = { x: 60, y: 206 };
  const boat: Pt = { x: 60 + (144 * 1) / Math.tan((28 * Math.PI) / 180), y: 206 };
  const arcTop = arcInfo(O, { x: O.x + 70, y: O.y }, boat, 46, 18);
  const arcBoat = arcInfo(boat, { x: boat.x - 50, y: boat.y }, O, 34, 16);
  return (
    <svg
      viewBox="0 0 440 260"
      className="trig-app-svg"
      role="img"
      aria-label="Angle of depression. An observer at the top of a 60 meter cliff looks down at a boat. The horizontal line of sight is dashed, and the line of sight to the boat is 28 degrees below it. The angle at the boat between the sea and the line of sight is also 28 degrees. The unknown horizontal distance from the cliff base is d."
    >
      <rect x={0} y={0} width={440} height={260} rx={12} fill="#0b1322" />
      {/* Sea and cliff */}
      <line x1={16} y1={206} x2={424} y2={206} stroke={C.muted} strokeWidth={2.4} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${290 + i * 34} 214 q 7 -5 14 0 q 7 5 14 0`} fill="none" stroke={C.muted} strokeWidth={1.4} opacity={0.7} />
      ))}
      <polygon points="14,206 14,96 46,72 60,50 60,206" fill="rgba(159,176,207,0.18)" stroke={C.edge} strokeWidth={2.2} strokeLinejoin="round" />
      {/* Height and base */}
      <line x1={O.x} y1={O.y} x2={P.x} y2={P.y} stroke={C.amber} strokeWidth={3.2} strokeLinecap="round" />
      <line x1={P.x} y1={P.y} x2={boat.x} y2={boat.y} stroke={C.blue} strokeWidth={3.2} strokeLinecap="round" />
      <path d={`M ${P.x + 15} 206 L ${P.x + 15} 191 L ${P.x} 191`} fill="none" stroke={C.green} strokeWidth={2.2} strokeLinecap="round" />
      {/* Dashed horizontal and sight line */}
      <line x1={O.x} y1={O.y} x2={420} y2={O.y} stroke={C.edge} strokeWidth={1.8} strokeDasharray="6 5" />
      <line x1={O.x} y1={O.y} x2={boat.x} y2={boat.y} stroke={C.pink} strokeWidth={3} strokeLinecap="round" />
      {/* Arcs */}
      <path d={arcTop.d} fill="none" stroke={C.blue} strokeWidth={2.8} strokeLinecap="round" />
      <HText x={arcTop.label.x + 14} y={arcTop.label.y + 12} text="28°" color={C.blue} size={14} />
      <path d={arcBoat.d} fill="none" stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" />
      <HText x={arcBoat.label.x - 6} y={arcBoat.label.y - 2} text="28°" color={C.blue} size={13} />
      {/* Observer and boat */}
      <circle cx={O.x} cy={O.y} r={6.5} fill={C.pink} stroke={C.halo} strokeWidth={2} />
      <HText x={O.x + 12} y={O.y - 12} text="Observer" color={C.edge} size={12} anchor="start" />
      <path d={`M ${boat.x - 18} 202 L ${boat.x + 18} 202 L ${boat.x + 12} 214 L ${boat.x - 12} 214 Z`} fill={C.edge} opacity={0.85} />
      <line x1={boat.x} y1={202} x2={boat.x} y2={188} stroke={C.edge} strokeWidth={2} />
      <path d={`M ${boat.x} 190 L ${boat.x + 11} 196 L ${boat.x} 199 Z`} fill={C.pink} opacity={0.9} />
      <HText x={boat.x} y={232} text="Boat" color={C.edge} size={12} />
      {/* Labels */}
      <HText x={O.x - 12} y={140} text="60 m" color={C.amber} size={14} anchor="end" />
      <HText x={(P.x + boat.x) / 2} y={228} text="d = ?" color={C.blue} size={14.5} />
      <HText x={318} y={O.y - 10} text="horizontal line of sight" color={C.muted} size={11.5} />
      <HText x={O.x} y={O.y - 16} text="top" color={C.edge} size={11.5} />
    </svg>
  );
}

function NavigationDiagram() {
  // Bearing 040°: from Start, go north (leg SP) and then east (leg PB) to reach the boat B.
  const S: Pt = { x: 132, y: 206 };
  const len = 176;
  const rad = (40 * Math.PI) / 180;
  const P: Pt = { x: S.x, y: S.y - len * Math.cos(rad) };
  const B: Pt = { x: P.x + len * Math.sin(rad), y: P.y };
  const arc = arcInfo(S, { x: S.x, y: S.y - 60 }, B, 44, 22);
  return (
    <svg
      viewBox="0 0 440 260"
      className="trig-app-svg"
      role="img"
      aria-label="Navigation bearing. A boat travels 6.5 kilometers from a start point on a bearing of 40 degrees, measured clockwise from north. A right triangle shows the north component along the vertical leg from Start up to the right-angle corner, and the east component along the horizontal leg from that corner to the boat. The path is the hypotenuse."
    >
      <rect x={0} y={0} width={440} height={260} rx={12} fill="#0b1322" />
      {/* North arrow */}
      <Arrow x1={S.x} y1={S.y} x2={S.x} y2={38} color={C.muted} />
      <HText x={S.x} y={30} text="N" color={C.edge} size={14} />
      {/* Triangle: S (start), P (north-east corner with right angle), B (boat) */}
      <polygon points={`${S.x},${S.y} ${P.x},${P.y} ${B.x},${B.y}`} fill={C.fill} />
      <line x1={S.x} y1={S.y} x2={P.x} y2={P.y} stroke={C.blue} strokeWidth={3.2} strokeLinecap="round" />
      <line x1={P.x} y1={P.y} x2={B.x} y2={B.y} stroke={C.amber} strokeWidth={3.2} strokeLinecap="round" />
      <line x1={S.x} y1={S.y} x2={B.x} y2={B.y} stroke={C.pink} strokeWidth={3.2} strokeLinecap="round" />
      <path d={`M ${P.x + 15} ${P.y} L ${P.x + 15} ${P.y + 15} L ${P.x} ${P.y + 15}`} fill="none" stroke={C.green} strokeWidth={2.2} strokeLinecap="round" />
      <path d={arc.d} fill="none" stroke={C.green} strokeWidth={2.8} strokeLinecap="round" />
      <HText x={arc.label.x + 8} y={arc.label.y + 6} text="40°" color={C.green} size={14} />
      {/* Points */}
      <circle cx={S.x} cy={S.y} r={6} fill={C.edge} stroke={C.halo} strokeWidth={2} />
      <circle cx={P.x} cy={P.y} r={4.5} fill={C.green} stroke={C.halo} strokeWidth={1.6} />
      <circle cx={B.x} cy={B.y} r={6} fill={C.pink} stroke={C.halo} strokeWidth={2} />
      <HText x={S.x - 12} y={S.y + 22} text="Start" color={C.edge} size={12} anchor="end" />
      <HText x={B.x + 12} y={B.y + 4} text="boat" color={C.pink} size={12.5} anchor="start" />
      {/* Labels */}
      <HText x={S.x - 12} y={(S.y + P.y) / 2 - 6} text="north" color={C.blue} size={12.5} anchor="end" />
      <HText x={S.x - 12} y={(S.y + P.y) / 2 + 12} text="≈ 4.98 km" color={C.blue} size={12.5} anchor="end" />
      <HText x={(P.x + B.x) / 2} y={P.y - 12} text="east ≈ 4.18 km" color={C.amber} size={13} />
      <HText x={(S.x + B.x) / 2 - 14} y={(S.y + B.y) / 2 - 12} text="6.5 km" color={C.pink} size={14} />
      <HText x={S.x - 14} y={S.y - 34} text="bearing 040°" color={C.muted} size={11.5} anchor="end" />
    </svg>
  );
}

function RampDiagram() {
  const A: Pt = { x: 64, y: 202 };
  const B: Pt = { x: 364, y: 202 };
  const Cc: Pt = { x: 364, y: 162 };
  const arc = arcInfo(A, B, Cc, 44, 20);
  return (
    <svg
      viewBox="0 0 440 260"
      className="trig-app-svg"
      role="img"
      aria-label="Architecture ramp. A right triangle shows a ramp rising 1.2 meters over a horizontal run of 9 meters. The ramp surface is the hypotenuse L, and the angle between the ramp and the floor is theta."
    >
      <rect x={0} y={0} width={440} height={260} rx={12} fill="#0b1322" />
      {/* Floor and wall */}
      <line x1={22} y1={202} x2={420} y2={202} stroke={C.muted} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={364} y1={202} x2={364} y2={118} stroke={C.muted} strokeWidth={2.4} strokeLinecap="round" />
      {/* Ramp triangle */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${Cc.x},${Cc.y}`} fill={C.fill} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={C.blue} strokeWidth={3.4} strokeLinecap="round" />
      <line x1={B.x} y1={B.y} x2={Cc.x} y2={Cc.y} stroke={C.amber} strokeWidth={3.8} strokeLinecap="round" />
      <line x1={A.x} y1={A.y} x2={Cc.x} y2={Cc.y} stroke={C.pink} strokeWidth={3.8} strokeLinecap="round" />
      <path d={`M ${B.x - 15} ${B.y} L ${B.x - 15} ${B.y - 15} L ${B.x} ${B.y - 15}`} fill="none" stroke={C.green} strokeWidth={2.2} strokeLinecap="round" />
      <path d={arc.d} fill="none" stroke={C.green} strokeWidth={2.8} strokeLinecap="round" />
      <HText x={arc.label.x + 2} y={arc.label.y + 6} text="θ" color={C.green} size={15} />
      {/* Labels */}
      <HText x={(A.x + B.x) / 2} y={226} text="run = 9 m" color={C.blue} size={14} />
      <HText x={B.x + 14} y={(B.y + Cc.y) / 2 + 5} text="rise = 1.2 m" color={C.amber} size={13.5} anchor="start" />
      <HText x={(A.x + Cc.x) / 2 + 4} y={(A.y + Cc.y) / 2 - 16} text="ramp surface L ≈ 9.08 m" color={C.pink} size={13.5} />
      <circle cx={A.x} cy={A.y} r={5} fill={C.blue} stroke={C.halo} strokeWidth={1.8} />
      <circle cx={B.x} cy={B.y} r={5} fill={C.blue} stroke={C.halo} strokeWidth={1.8} />
      <circle cx={Cc.x} cy={Cc.y} r={5} fill={C.amber} stroke={C.halo} strokeWidth={1.8} />
      <HText x={48} y={222} text="floor" color={C.muted} size={11.5} anchor="end" />
      <HText x={380} y={112} text="wall" color={C.muted} size={11.5} anchor="start" />
    </svg>
  );
}

/* --------------------------------------------------------------------------
   Card shell
   -------------------------------------------------------------------------- */

interface AppCard {
  id: string;
  number: string;
  tag: string;
  title: string;
  scenario: string;
  diagram: ReactNode;
  figureNote: string;
  knowns: { label: string; value: string; tone?: "opposite" | "adjacent" | "hypotenuse" }[];
  unknown: string;
  ratioName: string;
  ratioTex: string;
  steps: { text: string; tex?: string }[];
  answerLabel: string;
  answerTex: string;
  interpretation: string;
}

const APPS: AppCard[] = [
  {
    id: "elevation",
    number: "01",
    tag: "Angle of elevation",
    title: "How tall is the building?",
    scenario:
      "An observer stands **40 m** from the base of a building on level ground. The angle of elevation from the observer's eye to the roof is **32°**. The wall is vertical, so the observer, the base of the building, and the roof form a right triangle. How tall is the building above eye level?",
    diagram: <ElevationDiagram />,
    figureNote:
      "The angle of elevation is measured upward from the horizontal line of sight to the roof. The ground distance is the side adjacent to 32°; the height is the opposite side.",
    knowns: [
      { label: "adjacent", value: "40 m", tone: "adjacent" },
      { label: "reference angle θ", value: "32°" },
    ],
    unknown: "opposite side h",
    ratioName: "Tangent (TOA)",
    ratioTex: "\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}",
    steps: [
      {
        text: "Draw the right triangle. Mark the observer's eye, the building base, and the roof. The horizontal ground distance 40 m is adjacent to the 32° angle, the building height h is opposite it, and the right angle is at the base of the building.",
      },
      {
        text: "Choose the ratio that contains the known adjacent side and the unknown opposite side. That is tangent.",
        tex: "\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}",
      },
      {
        text: "Substitute θ = 32°, opposite = h, and adjacent = 40.",
        tex: "\\tan 32^\\circ = \\dfrac{h}{40}",
      },
      {
        text: "Rearrange by multiplying both sides by 40.",
        tex: "h = 40 \\tan 32^\\circ",
      },
      {
        text: "Calculate in degree mode. tan 32° ≈ 0.624869.",
        tex: "h \\approx 40 \\times 0.624869 \\approx 24.9948",
      },
    ],
    answerLabel: "Building height h",
    answerTex: "h \\approx 25.0\\text{ m}",
    interpretation:
      "The roof is about 25.0 m above the observer's eye level. If the observer's eye is 1.6 m above the ground, add that height to get about 26.6 m above the ground. The angle of elevation is always measured upward from the horizontal; a larger angle would mean a taller building at the same distance, because tangent increases with the angle.",
  },
  {
    id: "depression",
    number: "02",
    tag: "Angle of depression",
    title: "How far is the boat from the cliff?",
    scenario:
      "A lighthouse keeper at the top of a **60 m** vertical cliff sees a boat on the water. The angle of depression from the horizontal line of sight to the boat is **28°**. How far is the boat horizontally from the base of the cliff?",
    diagram: <DepressionDiagram />,
    figureNote:
      "The angle of depression is measured downward from the horizontal dashed line. Because that horizontal is parallel to sea level, the angle at the boat is also 28° (alternate interior angles).",
    knowns: [
      { label: "opposite the 28° angle at the boat", value: "60 m", tone: "opposite" },
      { label: "reference angle", value: "28°" },
    ],
    unknown: "adjacent side d (horizontal distance)",
    ratioName: "Tangent (TOA)",
    ratioTex: "\\tan 28^\\circ = \\dfrac{\\text{opposite}}{\\text{adjacent}}",
    steps: [
      {
        text: "Draw the right triangle from the keeper (top) to the cliff base directly below, to the boat. The vertical cliff of 60 m is opposite the 28° angle at the boat; the horizontal distance d is adjacent to it.",
      },
      {
        text: "The angle of depression at the keeper equals the angle of elevation at the boat, because the horizontal line of sight and the sea are parallel. Both are 28°.",
      },
      {
        text: "Choose tangent: the known 60 m is opposite the 28° angle and the unknown d is adjacent.",
        tex: "\\tan 28^\\circ = \\dfrac{60}{d}",
      },
      {
        text: "Rearrange: multiply both sides by d, then divide by tan 28°. The unknown is in the denominator, so divide.",
        tex: "d = \\dfrac{60}{\\tan 28^\\circ}",
      },
      {
        text: "Calculate in degree mode. tan 28° ≈ 0.531709.",
        tex: "d \\approx \\dfrac{60}{0.531709} \\approx 112.8427",
      },
    ],
    answerLabel: "Horizontal distance d",
    answerTex: "d \\approx 112.8\\text{ m}",
    interpretation:
      "The boat is about 112.8 m horizontally from the base of the cliff. The straight-line distance from the keeper to the boat would be the hypotenuse, about 127.8 m, but the question asks only for the horizontal distance. As the angle of depression increases, the boat is closer to the cliff; as it decreases, the boat is farther out.",
  },
  {
    id: "navigation",
    number: "03",
    tag: "Navigation & surveying",
    title: "Breaking a bearing into north and east",
    scenario:
      "A survey boat leaves a marker and travels **6.5 km** on a bearing of **040°**. A bearing is measured clockwise from north, so the path makes a 40° angle with the north direction. How far north and how far east of the marker is the boat?",
    diagram: <NavigationDiagram />,
    figureNote:
      "The boat's path is the hypotenuse. The north-south line through the start and the east-west line through the boat meet at a right angle. Relative to 40°, north is adjacent and east is opposite.",
    knowns: [
      { label: "hypotenuse (distance travelled)", value: "6.5 km", tone: "hypotenuse" },
      { label: "angle from north", value: "40°" },
    ],
    unknown: "north component (adjacent) and east component (opposite)",
    ratioName: "Cosine for north, sine for east",
    ratioTex: "\\text{north} = 6.5\\cos 40^\\circ \\qquad \\text{east} = 6.5\\sin 40^\\circ",
    steps: [
      {
        text: "Draw the north line from the start. At the boat's position, draw a horizontal east-west line back to the north line. The right angle is where they meet.",
      },
      {
        text: "Relative to the 40° angle at the start, the north component is adjacent and the east component is opposite. The path of 6.5 km is the hypotenuse.",
      },
      {
        text: "Use cosine for the north component (adjacent and hypotenuse).",
        tex: "\\cos 40^\\circ = \\dfrac{\\text{north}}{6.5} \\;\\Rightarrow\\; \\text{north} = 6.5\\cos 40^\\circ",
      },
      {
        text: "Use sine for the east component (opposite and hypotenuse).",
        tex: "\\sin 40^\\circ = \\dfrac{\\text{east}}{6.5} \\;\\Rightarrow\\; \\text{east} = 6.5\\sin 40^\\circ",
      },
      {
        text: "Calculate in degree mode: cos 40° ≈ 0.766044 and sin 40° ≈ 0.642788.",
        tex: "\\text{north} \\approx 6.5 \\times 0.766044 \\approx 4.9793, \\qquad \\text{east} \\approx 6.5 \\times 0.642788 \\approx 4.1781",
      },
    ],
    answerLabel: "Position from the marker",
    answerTex: "\\text{north} \\approx 4.98\\text{ km}, \\quad \\text{east} \\approx 4.18\\text{ km}",
    interpretation:
      "The boat is about 4.98 km north and 4.18 km east of the marker. Surveyors use the same idea in reverse: measure a distance and an angle to a landmark, then compute its coordinates. Notice that the bearing is measured from north, not from east, so north uses cosine and east uses sine here.",
  },
  {
    id: "ramp",
    number: "04",
    tag: "Architecture & engineering",
    title: "Designing an accessible ramp",
    scenario:
      "An architect plans a ramp that rises **1.2 m** over a horizontal run of **9 m**. The ramp surface, the vertical rise, and the floor form a right triangle. Find the length of the ramp surface and the angle it makes with the floor.",
    diagram: <RampDiagram />,
    figureNote:
      "The rise is opposite the angle θ at the floor, the run is adjacent to θ, and the ramp surface is the hypotenuse L. The right angle is where the rise meets the floor line.",
    knowns: [
      { label: "opposite (rise)", value: "1.2 m", tone: "opposite" },
      { label: "adjacent (run)", value: "9 m", tone: "adjacent" },
    ],
    unknown: "hypotenuse L (ramp length) and angle θ",
    ratioName: "Tangent for the angle, Pythagorean theorem for L",
    ratioTex: "\\tan\\theta = \\dfrac{1.2}{9} \\qquad L^2 = 9^2 + 1.2^2",
    steps: [
      {
        text: "Draw the right triangle. Identify θ at the floor, opposite = 1.2 m, adjacent = 9 m, and hypotenuse = L.",
      },
      {
        text: "Use tangent to find θ: opposite and adjacent are both known.",
        tex: "\\tan\\theta = \\dfrac{1.2}{9} \\approx 0.133333 \\;\\Rightarrow\\; \\theta = \\tan^{-1}(0.133333) \\approx 7.5946^\\circ",
      },
      {
        text: "Use the Pythagorean theorem to find the ramp length L.",
        tex: "L^2 = 9^2 + 1.2^2 = 81 + 1.44 = 82.44",
      },
      {
        text: "Take the positive square root and round.",
        tex: "L = \\sqrt{82.44} \\approx 9.0797",
      },
    ],
    answerLabel: "Ramp length and angle",
    answerTex: "L \\approx 9.08\\text{ m}, \\quad \\theta \\approx 7.6^\\circ",
    interpretation:
      "The ramp surface is about 9.08 m long and rises at about 7.6° to the floor. Engineers describe such slopes as a rise-to-run ratio (here 1.2 : 9, often written 1 : 7.5) and check the angle against accessibility limits. Roof pitches, conveyor belts, and wheelchair ramps all use this same right-triangle model: steeper means a larger tangent and a larger angle.",
  },
];

export function TrigApplicationsSection() {
  return (
    <section className="lesson-section trig-section" aria-labelledby="trig-applications-title">
      <header className="part-header">
        <p className="eyebrow">08 — Real-World Applications</p>
        <h1 id="trig-applications-title" className="part-title">Real-World Applications</h1>
        <p className="part-lead">
          Heights, distances, bearings, and slopes are all right triangles in disguise. For each
          situation: picture the triangle, list what is known, pick the ratio, solve, and explain
          what the answer means.
        </p>
      </header>

      <div className="trig-app-list">
        {APPS.map((app) => (
          <article className="trig-app-card" key={app.id}>
            <header className="trig-app-head">
              <span className="trig-app-num" aria-hidden="true">{app.number}</span>
              <div>
                <span className="pill pill-soft">{app.tag}</span>
                <h2 className="block-title">{app.title}</h2>
              </div>
            </header>

            <p className="prose"><RichText text={app.scenario} /></p>

            <div className="trig-app-grid">
              <figure className="trig-app-figure">
                <div className="dark-canvas trig-app-canvas">{app.diagram}</div>
                <figcaption className="trig-canvas-hint">{app.figureNote}</figcaption>
              </figure>

              <div className="trig-app-copy">
                <div className="trig-app-knowns">
                  <span className="trig-app-mini-label">Known</span>
                  {app.knowns.map((item) => (
                    <span className={`trig-app-chip${item.tone ? ` trig-chip-${item.tone}` : ""}`} key={item.label}>
                      <b>{item.label}</b> = {item.value}
                    </span>
                  ))}
                  <span className="trig-app-chip trig-chip-unknown">
                    <b>Unknown:</b> {app.unknown}
                  </span>
                </div>

                <div className="trig-app-ratio">
                  <span className="trig-app-mini-label">Correct ratio · {app.ratioName}</span>
                  <Tex display>{app.ratioTex}</Tex>
                </div>

                <ol className="trig-app-steps">
                  {app.steps.map((step, index) => (
                    <li key={index}>
                      <p><RichText text={step.text} /></p>
                      {step.tex && <Tex display>{step.tex}</Tex>}
                    </li>
                  ))}
                </ol>

                <div className="worked-answer">
                  <span className="worked-answer-label">{app.answerLabel}</span>
                  <Tex>{app.answerTex}</Tex>
                </div>

                <p className="trig-app-interpret">
                  <strong>What the answer represents.</strong> {app.interpretation}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Real-World Applications</h3>
        <ul className="summary-list">
          <li><RichText text="**Angle of elevation** is measured upward from the horizontal; **angle of depression** is measured downward from the horizontal. When the horizontal lines are parallel, the angle of depression equals the angle of elevation from the other end." /></li>
          <li><RichText text="Choose tangent when you know or want the two legs. Choose sine or cosine when the hypotenuse is involved. Draw the triangle and mark opposite and adjacent before choosing." /></li>
          <li><RichText text="A bearing is measured clockwise from north. For a bearing of $040^\circ$, the north component uses cosine and the east component uses sine, because the angle is measured from the north direction." /></li>
          <li><RichText text="In architecture and engineering, slope is a tangent ratio: rise divided by run. The angle $\theta = \tan^{-1}(\text{rise}/\text{run})$ describes steepness, and the Pythagorean theorem gives the slanted length." /></li>
        </ul>
      </div>
    </section>
  );
}
