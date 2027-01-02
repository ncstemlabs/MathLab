"use client";

import { TriangleFigure } from "@/components/graph/TriangleFigure";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { arcInfo, triangleFromAngles, type Pt } from "@/lib/geometry";

const COLORS = {
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  halo: "#0b1322",
  text: "#eef3ff",
  blue: "#5fa8ff",
  amber: "#ffb547",
  green: "#3ddc97",
  purple: "#c08bff",
  pink: "#ff8fab",
};

function HaloText({
  x,
  y,
  text,
  color,
  size = 12.5,
  anchor = "middle",
}: {
  x: number;
  y: number;
  text: string;
  color: string;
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
      stroke={COLORS.halo}
      strokeWidth={4.5}
      strokeLinejoin="round"
      style={{ paintOrder: "stroke" }}
    >
      {text}
    </text>
  );
}

/* -------------------------------------------------------------------------- */

function GableRoofDiagram() {
  const A: Pt = { x: 70, y: 190 };
  const B: Pt = { x: 370, y: 190 };
  const C: Pt = { x: 220, y: 190 - 150 / Math.tan((55 * Math.PI) / 180) };
  const arcA = arcInfo(A, B, C, 34, 14);
  const arcB = arcInfo(B, A, C, 34, 14);
  const arcC = arcInfo(C, A, B, 36, 15);

  return (
    <svg
      viewBox="0 0 440 280"
      className="geo-quiz-svg app-svg"
      role="img"
      aria-label="A house with a symmetric gable roof drawn as an isosceles triangle. The ridge angle at the top is 110 degrees and each base angle at the eaves is 35 degrees."
    >
      {/* House body */}
      <rect x={105} y={190} width={230} height={52} fill="rgba(215, 227, 255, 0.05)" stroke={COLORS.edge} strokeWidth={2} />
      <rect x={204} y={212} width={32} height={30} fill="none" stroke={COLORS.muted} strokeWidth={1.6} />
      <line x1={38} y1={242} x2={402} y2={242} stroke={COLORS.muted} strokeWidth={1.8} strokeLinecap="round" opacity={0.7} />

      {/* Roof triangle */}
      <path d={`M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} Z`} fill="rgba(95, 168, 255, 0.1)" stroke={COLORS.edge} strokeWidth={2.8} strokeLinejoin="round" />

      {/* Angles */}
      <path d={arcA.d} fill="none" stroke={COLORS.blue} strokeWidth={2.6} strokeLinecap="round" />
      <HaloText x={arcA.label.x} y={arcA.label.y + 4} text="35°" color={COLORS.blue} />
      <path d={arcB.d} fill="none" stroke={COLORS.amber} strokeWidth={2.6} strokeLinecap="round" />
      <HaloText x={arcB.label.x} y={arcB.label.y + 4} text="35°" color={COLORS.amber} />
      <path d={arcC.d} fill="none" stroke={COLORS.green} strokeWidth={2.8} strokeLinecap="round" />
      <HaloText x={arcC.label.x} y={arcC.label.y + 4} text="110°" color={COLORS.green} size={13.5} />

      {/* Vertices */}
      <circle cx={A.x} cy={A.y} r={5} fill={COLORS.blue} stroke={COLORS.halo} strokeWidth={1.7} />
      <circle cx={B.x} cy={B.y} r={5} fill={COLORS.amber} stroke={COLORS.halo} strokeWidth={1.7} />
      <circle cx={C.x} cy={C.y} r={5} fill={COLORS.green} stroke={COLORS.halo} strokeWidth={1.7} />

      {/* Ridge label */}
      <HaloText x={C.x + 12} y={C.y - 8} text="ridge" color={COLORS.green} size={11.5} anchor="start" />
    </svg>
  );
}

function TrussDiagram() {
  const s = 85;
  const bottomY = 170;
  const bottom = Array.from({ length: 5 }, (_, i) => ({ x: 40 + i * s, y: bottomY }));
  const top = Array.from({ length: 4 }, (_, i) => ({
    x: 40 + (i + 0.5) * s,
    y: bottomY - (s * Math.sqrt(3)) / 2,
  }));

  const zigzag: Pt[] = [bottom[0], top[0], bottom[1], top[1], bottom[2], top[2], bottom[3], top[3], bottom[4]];
  const zigzagPath = zigzag.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");

  // Highlight the first equilateral triangle: bottom[0], top[0], bottom[1].
  const arcP0 = arcInfo(bottom[0], top[0], bottom[1], 19, 12);
  const arcT0 = arcInfo(top[0], bottom[0], bottom[1], 19, 12);
  const arcP1 = arcInfo(bottom[1], bottom[0], top[0], 19, 12);

  return (
    <svg
      viewBox="0 0 440 260"
      className="geo-quiz-svg app-svg"
      role="img"
      aria-label="A Warren truss bridge made of repeated equilateral triangles between a top chord and a bottom chord. One equilateral triangle is highlighted with each of its three angles labelled 60 degrees."
    >
      {/* Ground */}
      <line x1={16} y1={208} x2={424} y2={208} stroke={COLORS.muted} strokeWidth={1.8} strokeLinecap="round" opacity={0.7} />
      <path d="M 30 192 L 52 192 L 41 208 Z" fill="rgba(215, 227, 255, 0.06)" stroke={COLORS.muted} strokeWidth={1.6} />
      <path d="M 388 192 L 410 192 L 399 208 Z" fill="rgba(215, 227, 255, 0.06)" stroke={COLORS.muted} strokeWidth={1.6} />

      {/* Highlighted triangle */}
      <path
        d={`M ${bottom[0].x} ${bottom[0].y} L ${top[0].x.toFixed(2)} ${top[0].y.toFixed(2)} L ${bottom[1].x} ${bottom[1].y} Z`}
        fill="rgba(95, 168, 255, 0.16)"
      />

      {/* Chords */}
      <line x1={bottom[0].x} y1={bottomY} x2={bottom[4].x} y2={bottomY} stroke={COLORS.edge} strokeWidth={2.5} strokeLinecap="round" />
      <line x1={top[0].x} y1={top[0].y} x2={top[3].x} y2={top[3].y} stroke={COLORS.edge} strokeWidth={2.5} strokeLinecap="round" />

      {/* Diagonals */}
      <path d={zigzagPath} fill="none" stroke={COLORS.edge} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />

      {/* Joints */}
      {[...bottom, ...top].map((p, index) => (
        <circle key={index} cx={p.x} cy={p.y} r={4.2} fill={index === 0 || index === 4 || index === 5 ? COLORS.blue : COLORS.edge} stroke={COLORS.halo} strokeWidth={1.5} />
      ))}

      {/* 60 degree arcs on the highlighted triangle */}
      <path d={arcP0.d} fill="none" stroke={COLORS.blue} strokeWidth={2.2} strokeLinecap="round" />
      <HaloText x={arcP0.label.x} y={arcP0.label.y + 4} text="60°" color={COLORS.blue} size={11.5} />
      <path d={arcT0.d} fill="none" stroke={COLORS.blue} strokeWidth={2.2} strokeLinecap="round" />
      <HaloText x={arcT0.label.x} y={arcT0.label.y + 4} text="60°" color={COLORS.blue} size={11.5} />
      <path d={arcP1.d} fill="none" stroke={COLORS.blue} strokeWidth={2.2} strokeLinecap="round" />
      <HaloText x={arcP1.label.x} y={arcP1.label.y + 4} text="60°" color={COLORS.blue} size={11.5} />
    </svg>
  );
}

function SurveyDiagram() {
  const tri = triangleFromAngles(65, 55);
  if (!tri) return null;
  return (
    <TriangleFigure
      points={tri}
      width={440}
      height={280}
      pad={64}
      className="geo-quiz-svg app-svg"
      showAngles
      angleText={["65°", "55°", "60°"]}
      sideText={[null, null, "120 m"]}
      ariaLabel="A survey triangle A B C. Baseline A B along the bank is 120 metres. The angle at A to the landmark C is 65 degrees, the angle at B is 55 degrees, and the angle at C is 60 degrees."
    />
  );
}

function QuadSplitDiagram() {
  return (
    <svg
      viewBox="0 0 440 280"
      className="geo-quiz-svg app-svg"
      role="img"
      aria-label="A rectangle split into two triangles by a diagonal from the top-left corner to the bottom-right corner. Each triangle is labelled 180 degrees, so the four-sided face has 360 degrees in total."
    >
      {/* Lower-left triangle */}
      <path d="M 80 60 L 80 220 L 360 220 Z" fill="rgba(95, 168, 255, 0.12)" />
      {/* Upper-right triangle */}
      <path d="M 80 60 L 360 60 L 360 220 Z" fill="rgba(192, 139, 255, 0.12)" />
      {/* Outline and diagonal */}
      <rect x={80} y={60} width={280} height={160} fill="none" stroke={COLORS.edge} strokeWidth={2.6} />
      <line x1={80} y1={60} x2={360} y2={220} stroke={COLORS.purple} strokeWidth={2.6} strokeLinecap="round" />

      {/* Right-angle markers */}
      <path d="M 94 60 L 94 74 L 80 74" fill="none" stroke={COLORS.muted} strokeWidth={1.8} />
      <path d="M 346 60 L 346 74 L 360 74" fill="none" stroke={COLORS.muted} strokeWidth={1.8} />
      <path d="M 94 220 L 94 206 L 80 206" fill="none" stroke={COLORS.muted} strokeWidth={1.8} />
      <path d="M 346 220 L 346 206 L 360 206" fill="none" stroke={COLORS.muted} strokeWidth={1.8} />

      {/* Triangle labels */}
      <HaloText x={170} y={162} text="Triangle 1" color={COLORS.blue} size={11.5} />
      <HaloText x={170} y={184} text="180°" color={COLORS.blue} size={16} />
      <HaloText x={270} y={104} text="Triangle 2" color={COLORS.purple} size={11.5} />
      <HaloText x={270} y={126} text="180°" color={COLORS.purple} size={16} />
    </svg>
  );
}

function BracketDiagram() {
  return (
    <TriangleFigure
      points={{ A: { x: 0, y: 0 }, B: { x: 80, y: 0 }, C: { x: 0, y: 60 } }}
      width={440}
      height={280}
      pad={60}
      className="geo-quiz-svg app-svg"
      showAngles
      angleText={[null, "36.9°", "53.1°"]}
      rightAt={["A"]}
      sideText={["100 mm", "60 mm", "80 mm"]}
      ariaLabel="A right triangle bracket with a 90 degree corner at A, legs of 80 millimetres and 60 millimetres, and a hypotenuse of 100 millimetres. The angle at B is 36.9 degrees and the angle at C is 53.1 degrees."
    />
  );
}

interface GeometryApp {
  tag: string;
  title: string;
  situation: string;
  concept: string;
  conceptTex?: string;
  application: string;
  diagram: React.ReactNode;
  diagramCaption: string;
  exampleLabel: string;
  exampleTex: string;
  exampleText: string;
}

const APPLICATIONS: GeometryApp[] = [
  {
    tag: "Architecture · Building design",
    title: "Roof trusses and the isosceles gable",
    situation:
      "An architect designs a house with a symmetric gable roof. The two roof slopes meet at the ridge and rest on walls of equal height, so the roof frame forms an isosceles triangle with the horizontal span as its base.",
    concept:
      "An isosceles triangle has two equal sides and two equal base angles. The triangle angle sum theorem says all three interior angles add to $180^\\circ$, so once the ridge angle is chosen, the two base angles are fixed and equal.",
    conceptTex: "A + B + C = 180^\\circ",
    application:
      "If the ridge angle is $110^\\circ$, the two base angles must share the remaining $180^\\circ - 110^\\circ = 70^\\circ$. Each base angle is $35^\\circ$. Carpenters use these angles to cut each rafter where it meets the wall plate, and the equal base angles keep the roof symmetric so the load is balanced on both walls.",
    diagram: <GableRoofDiagram />,
    diagramCaption:
      "A symmetric gable roof is an isosceles triangle: the two base angles are equal, so 35° + 110° + 35° = 180°.",
    exampleLabel: "Worked example",
    exampleTex: "\\frac{180^\\circ - 110^\\circ}{2} = 35^\\circ",
    exampleText:
      "The ridge angle is $110^\\circ$. Subtract it from $180^\\circ$ and split the remainder equally: each rafter meets the horizontal at $35^\\circ$. Check: $35^\\circ + 110^\\circ + 35^\\circ = 180^\\circ$.",
  },
  {
    tag: "Bridges · Structural engineering",
    title: "Warren trusses built from equilateral triangles",
    situation:
      "A pedestrian bridge uses a truss made of repeated triangular panels. In a Warren truss, the diagonal beams zigzag between a top chord and a bottom chord, forming a row of triangles.",
    concept:
      "When every beam has the same length, each panel is an equilateral triangle. All three angles are equal and must add to $180^\\circ$, so every angle is $60^\\circ$. A triangle is also rigid: its shape is fixed by its three side lengths, so it cannot bend at a joint without a beam changing length.",
    conceptTex: "A = B = C = \\frac{180^\\circ}{3} = 60^\\circ",
    application:
      "Engineers choose triangles instead of four-sided frames because a four-sided frame can shear sideways. The triangular panels carry the bridge deck: forces travel along the beams as tension or compression, and the repeating $60^\\circ$ geometry spreads the load evenly across the span.",
    diagram: <TrussDiagram />,
    diagramCaption:
      "A Warren truss: each panel is an equilateral triangle with three 60° angles, so 60° + 60° + 60° = 180° in every panel.",
    exampleLabel: "Panel check",
    exampleTex: "60^\\circ + 60^\\circ + 60^\\circ = 180^\\circ",
    exampleText:
      "In a regular Warren truss every beam in a panel has the same length, so every corner is $60^\\circ$. That fixed geometry makes each panel stiff and predictable under load.",
  },
  {
    tag: "Navigation · Surveying",
    title: "Measuring across a river by triangulation",
    situation:
      "A surveyor needs the distance from point A on one riverbank to a landmark C on the far side, without crossing the water. The surveyor measures a baseline of $120\\text{ m}$ along the bank from A to B, then measures the angles to C from each end of the baseline: $\\angle A = 65^\\circ$ and $\\angle B = 55^\\circ$.",
    concept:
      "The baseline AB and the two angles at A and B fix the shape of $\\triangle ABC$. The triangle angle sum theorem gives the third angle: $\\angle C = 180^\\circ - 65^\\circ - 55^\\circ = 60^\\circ$. Knowing all three angles and one side lets the surveyor calculate the other two sides.",
    conceptTex: "\\angle C = 180^\\circ - 65^\\circ - 55^\\circ = 60^\\circ",
    application:
      "Surveyors and navigators build networks of triangles called triangulation networks. Once the third angle is known, the law of sines (a trigonometry tool built on this triangle geometry) gives the distances to the landmark: $AC \\approx 113.5\\text{ m}$ and $BC \\approx 125.6\\text{ m}$. Real surveys repeat this for many triangles to map a whole region.",
    diagram: <SurveyDiagram />,
    diagramCaption:
      "A baseline AB = 120 m and two measured angles determine the triangle. The third angle is always 65° + 55° + 60° = 180°.",
    exampleLabel: "Worked example",
    exampleTex: "AC = \\frac{120\\sin 55^\\circ}{\\sin 60^\\circ} \\approx 113.5\\text{ m}",
    exampleText:
      "First find the third angle: $C = 180^\\circ - 65^\\circ - 55^\\circ = 60^\\circ$. The side from A to the landmark is opposite the $55^\\circ$ angle, so $AC = \\dfrac{AB\\sin B}{\\sin C} = \\dfrac{120\\sin 55^\\circ}{\\sin 60^\\circ} \\approx 113.5\\text{ m}$. Similarly, $BC \\approx 125.6\\text{ m}$.",
  },
  {
    tag: "Computer graphics · Rendering",
    title: "Why every graphics mesh is made of triangles",
    situation:
      "A game designer models a rectangular floor tile or wall panel. Graphics hardware does not draw a four-sided polygon directly; it splits the quad along a diagonal into two triangles and draws those.",
    concept:
      "A diagonal divides a four-sided shape into two triangles. Each triangle has an angle sum of $180^\\circ$, so the four interior angles of the quadrilateral add to $2 \\times 180^\\circ = 360^\\circ$. Three points always lie in one flat plane, so a triangle stays flat and its edges stay straight when it is moved or projected onto the screen.",
    conceptTex: "180^\\circ + 180^\\circ = 360^\\circ",
    application:
      "A $280 \\times 160$ rectangular face has four right angles. The diagonal splits each $90^\\circ$ corner into two angles; in each triangle the angles are $90^\\circ$, about $29.7^\\circ$, and about $60.3^\\circ$, which add to $180^\\circ$. Because triangles are the simplest rigid polygon, a graphics card can rotate, light, and texture millions of them every frame.",
    diagram: <QuadSplitDiagram />,
    diagramCaption:
      "One quad becomes two triangles. Each triangle has 180°, and 180° + 180° = 360° matches the four angles of the quad.",
    exampleLabel: "Angle check",
    exampleTex: "90^\\circ + 29.7^\\circ + 60.3^\\circ = 180.0^\\circ",
    exampleText:
      "For a $280 \\times 160$ rectangle, the diagonal makes an angle of $\\arctan(160/280) \\approx 29.7^\\circ$ with the long side. Each triangle therefore has angles $90^\\circ$, $29.7^\\circ$, and $60.3^\\circ$, which add to $180.0^\\circ$.",
  },
  {
    tag: "Mechanical engineering · Manufacturing",
    title: "Checking a 60-80-100 bracket before cutting metal",
    situation:
      "A machinist receives a drawing for a triangular bracket with side lengths $60\\text{ mm}$, $80\\text{ mm}$, and $100\\text{ mm}$. Before cutting metal, the machinist checks that these three lengths can actually form a triangle and identifies the angles for the bending and welding setup.",
    concept:
      "The triangle inequality theorem requires the sum of any two sides to exceed the third. Here $60 + 80 = 140 > 100$, so the triangle exists. The sides also satisfy $60^2 + 80^2 = 100^2$ ($3600 + 6400 = 10{,}000$), so the side of length $100\\text{ mm}$ is the hypotenuse and the angle opposite it is exactly $90^\\circ$. This is a 3-4-5 right triangle scaled by 20.",
    conceptTex: "60 + 80 = 140 > 100 \\quad\\text{and}\\quad 60^2 + 80^2 = 100^2",
    application:
      "The $90^\\circ$ corner gives the bracket a square reference edge, and the other two angles are about $36.9^\\circ$ and $53.1^\\circ$. The machinist can set a mitre saw or welding jig to those angles. If a redesign made the two shorter sides add to exactly $100\\text{ mm}$, the strict triangle inequality would fail: the blank would be flat and could not form a bracket.",
    diagram: <BracketDiagram />,
    diagramCaption:
      "The 60-80-100 bracket is a scaled 3-4-5 triangle: the 100 mm side is opposite the 90° angle, and 36.9° + 53.1° + 90° = 180°.",
    exampleLabel: "Geometry check",
    exampleTex: "60^2 + 80^2 = 3600 + 6400 = 10{,}000 = 100^2",
    exampleText:
      "The inequality holds ($60 + 80 > 100$), so the bracket can be cut. The squared lengths show a right angle opposite the $100\\text{ mm}$ side. The remaining two angles are $\\arctan(60/80) \\approx 36.9^\\circ$ and $\\arctan(80/60) \\approx 53.1^\\circ$; all three angles add to $180^\\circ$.",
  },
];

export function GeometryApplicationsSection() {
  return (
    <section className="lesson-section geo-section" aria-labelledby="applications-title">
      <header className="part-header">
        <p className="eyebrow">07 — Real-World Applications</p>
        <h1 id="applications-title" className="part-title">Real-World Applications</h1>
        <p className="part-lead">
          Angles and triangles are not only in textbooks. They hold up roofs, stiffen bridges, map
          rivers, draw every frame of a video game, and get checked on the workshop floor before
          metal is cut. Each example below shows the situation, the geometric idea, and how the idea
          is used.
        </p>
      </header>

      <div className="app-list">
        {APPLICATIONS.map((app, index) => (
          <article key={app.title} className="app-card">
            <header className="app-card-head">
              <span className="app-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <span className="app-tag">{app.tag}</span>
                <h2 className="app-title">{app.title}</h2>
              </div>
            </header>

            <div className="app-card-grid">
              <div className="app-story">
                <div className="app-block">
                  <h3 className="app-block-label">The situation</h3>
                  <p className="prose"><RichText text={app.situation} /></p>
                </div>
                <div className="app-block">
                  <h3 className="app-block-label">The geometric concept</h3>
                  <p className="prose"><RichText text={app.concept} /></p>
                  {app.conceptTex && (
                    <Tex display className="app-concept-formula">{app.conceptTex}</Tex>
                  )}
                </div>
                <div className="app-block">
                  <h3 className="app-block-label">How it is applied</h3>
                  <p className="prose"><RichText text={app.application} /></p>
                </div>
              </div>

              <aside className="app-model" aria-label={`Diagram and example for ${app.title}`}>
                <figure className="app-figure-wrap">
                  <div className="dark-canvas geo-canvas-card app-figure">{app.diagram}</div>
                  <figcaption className="figure-caption">{app.diagramCaption}</figcaption>
                </figure>
                <div className="app-model-box">
                  <span className="app-model-label">{app.exampleLabel}</span>
                  <Tex display className="app-model-equation">{app.exampleTex}</Tex>
                  <p className="app-example-text"><RichText text={app.exampleText} /></p>
                </div>
              </aside>
            </div>
          </article>
        ))}
      </div>

      <div className="callout callout-accent">
        <span className="callout-mark" aria-hidden="true">i</span>
        <div>
          <p className="callout-title">The same ideas keep returning</p>
          <p className="callout-text">
            <RichText text="Every example rests on a small set of facts: angles on a straight line add to $180^\circ$, the three angles inside a triangle add to $180^\circ$, two sides of a triangle add to more than the third, and a triangle's shape is fixed once its angles and one side (or all three sides) are known. Real structures are more complicated than a single triangle, but engineers and designers still check these rules first, because a model that breaks them cannot work in the physical world." />
          </p>
        </div>
      </div>
    </section>
  );
}
