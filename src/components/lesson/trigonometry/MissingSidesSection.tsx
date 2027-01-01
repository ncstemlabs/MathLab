"use client";

import { RightTriangleDiagram, type TrigHighlight } from "@/components/graph/RightTriangleDiagram";
import { NumericPractice, type PracticeQuestion } from "@/components/lesson/exponents/NumericPractice";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  formatValue,
  rightFromSideAngle,
  type RightTriangleState,
} from "@/lib/trig";

const CHOOSE_CASES = [
  {
    id: "sin-opp",
    tag: "SOH",
    need: "unknown opposite",
    know: "known hypotenuse",
    ratio: "Sine",
    formulaTex: "\\text{opposite} = \\text{hypotenuse} \\times \\sin\\theta",
  },
  {
    id: "cos-adj",
    tag: "CAH",
    need: "unknown adjacent",
    know: "known hypotenuse",
    ratio: "Cosine",
    formulaTex: "\\text{adjacent} = \\text{hypotenuse} \\times \\cos\\theta",
  },
  {
    id: "tan-opp",
    tag: "TOA",
    need: "unknown opposite",
    know: "known adjacent",
    ratio: "Tangent",
    formulaTex: "\\text{opposite} = \\text{adjacent} \\times \\tan\\theta",
  },
  {
    id: "tan-adj",
    tag: "TOA",
    need: "unknown adjacent",
    know: "known opposite",
    ratio: "Tangent",
    formulaTex: "\\text{adjacent} = \\dfrac{\\text{opposite}}{\\tan\\theta}",
  },
  {
    id: "sin-hyp",
    tag: "SOH",
    need: "unknown hypotenuse",
    know: "known opposite",
    ratio: "Sine",
    formulaTex: "\\text{hypotenuse} = \\dfrac{\\text{opposite}}{\\sin\\theta}",
  },
  {
    id: "cos-hyp",
    tag: "CAH",
    need: "unknown hypotenuse",
    know: "known adjacent",
    ratio: "Cosine",
    formulaTex: "\\text{hypotenuse} = \\dfrac{\\text{adjacent}}{\\cos\\theta}",
  },
];

interface SideExample {
  id: string;
  badge: string;
  title: string;
  ratioName: string;
  highlight: TrigHighlight;
  tri: RightTriangleState;
  sideText: { a: string | null; b: string | null; c: string | null };
  angleText: { A: string; B: string | null };
  steps: { title: string; body?: string; tex?: string[] }[];
  answerLabel: string;
  answerTex: string;
  figureNote: string;
}

const EX1 = rightFromSideAngle("hypotenuse", 12, 35)!;
const EX2 = rightFromSideAngle("adjacent", 11, 27)!;
const EX3 = rightFromSideAngle("adjacent", 9, 62)!;
const EX4 = rightFromSideAngle("opposite", 7, 40)!;

const EXAMPLES: SideExample[] = [
  {
    id: "sine-opposite",
    badge: "Worked example 1 · Sine",
    title: "Find the side opposite a 35° angle",
    ratioName: "Sine",
    highlight: { opposite: true, hypotenuse: true },
    tri: EX1,
    sideText: { a: "x", b: null, c: "12" },
    angleText: { A: "35°", B: null },
    figureNote: "A right triangle with hypotenuse 12, reference angle 35°, and the opposite side marked x.",
    steps: [
      {
        title: "Draw and label the triangle",
        body: "Mark the right angle, the 35° reference angle at A, the hypotenuse of length 12, and the unknown opposite side x.",
      },
      {
        title: "Identify the reference angle",
        body: "θ = 35°, at vertex A.",
      },
      {
        title: "Identify the known and unknown sides",
        body: "Relative to θ: the opposite side is unknown (x) and the hypotenuse is known (12). The adjacent side is not needed.",
      },
      {
        title: "Select the appropriate ratio",
        body: "Sine links the opposite side and the hypotenuse, so use sine (SOH).",
        tex: ["\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}"],
      },
      {
        title: "Substitute the values",
        tex: ["\\sin 35^\\circ = \\dfrac{x}{12}"],
      },
      {
        title: "Rearrange the equation",
        body: "Multiply both sides by 12 to isolate x.",
        tex: ["x = 12 \\cdot \\sin 35^\\circ"],
      },
      {
        title: "Calculate the answer",
        body: "Use degree mode. sin 35° ≈ 0.573576.",
        tex: ["x \\approx 12 \\times 0.573576 \\approx 6.8829"],
      },
      {
        title: "Include units and round sensibly",
        body: "x ≈ 6.88 (in the same units as the hypotenuse). The opposite leg is shorter than the hypotenuse, which makes sense.",
      },
    ],
    answerLabel: "Opposite side x",
    answerTex: "x = 12\\sin 35^\\circ \\approx 6.88",
  },
  {
    id: "cosine-hypotenuse",
    badge: "Worked example 2 · Cosine",
    title: "Find the hypotenuse next to a 27° angle",
    ratioName: "Cosine",
    highlight: { adjacent: true, hypotenuse: true },
    tri: EX2,
    sideText: { a: null, b: "11", c: "x" },
    angleText: { A: "27°", B: null },
    figureNote: "A right triangle with reference angle 27°, adjacent side 11, and hypotenuse marked x.",
    steps: [
      {
        title: "Draw and label the triangle",
        body: "Mark the right angle, the 27° reference angle at A, the adjacent side of length 11, and the unknown hypotenuse x.",
      },
      {
        title: "Identify the reference angle",
        body: "θ = 27°, at vertex A.",
      },
      {
        title: "Identify the known and unknown sides",
        body: "Relative to θ: the adjacent side is known (11) and the hypotenuse is unknown (x).",
      },
      {
        title: "Select the appropriate ratio",
        body: "Cosine links the adjacent side and the hypotenuse, so use cosine (CAH).",
        tex: ["\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}"],
      },
      {
        title: "Substitute the values",
        tex: ["\\cos 27^\\circ = \\dfrac{11}{x}"],
      },
      {
        title: "Rearrange the equation",
        body: "Multiply both sides by x, then divide both sides by cos 27°. The unknown is in the denominator, so divide rather than multiply.",
        tex: ["x\\cos 27^\\circ = 11 \\;\\Rightarrow\\; x = \\dfrac{11}{\\cos 27^\\circ}"],
      },
      {
        title: "Calculate the answer",
        body: "In degree mode, cos 27° ≈ 0.891007.",
        tex: ["x \\approx \\dfrac{11}{0.891007} \\approx 12.3455"],
      },
      {
        title: "Include units and round sensibly",
        body: "x ≈ 12.35 (in the same units as the adjacent side). The hypotenuse is longer than the adjacent leg, as it must be.",
      },
    ],
    answerLabel: "Hypotenuse x",
    answerTex: "x = \\dfrac{11}{\\cos 27^\\circ} \\approx 12.35",
  },
  {
    id: "tangent-opposite",
    badge: "Worked example 3 · Tangent",
    title: "Find the opposite side from an adjacent side of 9",
    ratioName: "Tangent",
    highlight: { opposite: true, adjacent: true },
    tri: EX3,
    sideText: { a: "x", b: "9", c: null },
    angleText: { A: "62°", B: null },
    figureNote: "A right triangle with reference angle 62°, adjacent side 9, and opposite side marked x.",
    steps: [
      {
        title: "Draw and label the triangle",
        body: "Mark the right angle, the 62° reference angle at A, the adjacent side of length 9, and the unknown opposite side x.",
      },
      {
        title: "Identify the reference angle",
        body: "θ = 62°, at vertex A.",
      },
      {
        title: "Identify the known and unknown sides",
        body: "Relative to θ: the opposite side is unknown (x) and the adjacent side is known (9). The hypotenuse is not needed.",
      },
      {
        title: "Select the appropriate ratio",
        body: "Tangent links the opposite side and the adjacent side, so use tangent (TOA).",
        tex: ["\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}"],
      },
      {
        title: "Substitute the values",
        tex: ["\\tan 62^\\circ = \\dfrac{x}{9}"],
      },
      {
        title: "Rearrange the equation",
        body: "Multiply both sides by 9.",
        tex: ["x = 9 \\cdot \\tan 62^\\circ"],
      },
      {
        title: "Calculate the answer",
        body: "In degree mode, tan 62° ≈ 1.880726.",
        tex: ["x \\approx 9 \\times 1.880726 \\approx 16.9265"],
      },
      {
        title: "Include units and round sensibly",
        body: "x ≈ 16.93 (in the same units as the adjacent side). Because 62° is larger than 45°, the opposite side is longer than the adjacent side.",
      },
    ],
    answerLabel: "Opposite side x",
    answerTex: "x = 9\\tan 62^\\circ \\approx 16.93",
  },
  {
    id: "tangent-adjacent",
    badge: "Worked example 4 · Tangent rearranged",
    title: "Find the adjacent side from an opposite side of 7",
    ratioName: "Tangent",
    highlight: { opposite: true, adjacent: true },
    tri: EX4,
    sideText: { a: "7", b: "x", c: null },
    angleText: { A: "40°", B: null },
    figureNote: "A right triangle with reference angle 40°, opposite side 7, and adjacent side marked x.",
    steps: [
      {
        title: "Draw and label the triangle",
        body: "Mark the right angle, the 40° reference angle at A, the opposite side of length 7, and the unknown adjacent side x.",
      },
      {
        title: "Identify the reference angle",
        body: "θ = 40°, at vertex A.",
      },
      {
        title: "Identify the known and unknown sides",
        body: "Relative to θ: the opposite side is known (7) and the adjacent side is unknown (x).",
      },
      {
        title: "Select the appropriate ratio",
        body: "Tangent is the only ratio that uses both legs, so use tangent (TOA).",
        tex: ["\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}"],
      },
      {
        title: "Substitute the values",
        tex: ["\\tan 40^\\circ = \\dfrac{7}{x}"],
      },
      {
        title: "Rearrange the equation",
        body: "Multiply both sides by x, then divide both sides by tan 40°.",
        tex: ["x\\tan 40^\\circ = 7 \\;\\Rightarrow\\; x = \\dfrac{7}{\\tan 40^\\circ}"],
      },
      {
        title: "Calculate the answer",
        body: "In degree mode, tan 40° ≈ 0.839100.",
        tex: ["x \\approx \\dfrac{7}{0.839100} \\approx 8.3427"],
      },
      {
        title: "Include units and round sensibly",
        body: "x ≈ 8.34 (in the same units as the opposite side). Because 40° is less than 45°, the opposite side is shorter than the adjacent side.",
      },
    ],
    answerLabel: "Adjacent side x",
    answerTex: "x = \\dfrac{7}{\\tan 40^\\circ} \\approx 8.34",
  },
];

const PRACTICE: PracticeQuestion[] = [
  {
    id: "missing-side-1",
    label: "Practice · Sine",
    prompt:
      "A right triangle has a hypotenuse of 20 and an acute angle of 40°. Find the length of the side opposite the 40° angle. Round to one decimal place.",
    answer: 12.9,
    tolerance: 0.1,
    answerTex: "12.9",
    help: "Enter the side length rounded to one decimal place.",
    explanation:
      "The opposite side and the hypotenuse belong to sine: $\\sin 40^\\circ = \\dfrac{x}{20}$, so $x = 20\\sin 40^\\circ \\approx 20 \\times 0.642788 \\approx 12.86$, which rounds to $12.9$.",
  },
  {
    id: "missing-side-2",
    label: "Practice · Cosine",
    prompt:
      "A right triangle has an angle of 31° and the side adjacent to that angle is 14. Find the length of the hypotenuse. Round to one decimal place.",
    answer: 16.3,
    tolerance: 0.1,
    answerTex: "16.3",
    help: "Enter the hypotenuse rounded to one decimal place.",
    explanation:
      "The adjacent side and the hypotenuse belong to cosine: $\\cos 31^\\circ = \\dfrac{14}{x}$. Multiply by $x$ and divide by $\\cos 31^\\circ$: $x = \\dfrac{14}{\\cos 31^\\circ} \\approx \\dfrac{14}{0.857167} \\approx 16.33$, which rounds to $16.3$.",
  },
];

export function MissingSidesSection() {
  return (
    <section className="lesson-section trig-section" aria-labelledby="missing-sides-title">
      <header className="part-header">
        <p className="eyebrow">05 — Finding Missing Sides</p>
        <h1 id="missing-sides-title" className="part-title">Finding Missing Sides</h1>
        <p className="part-lead">
          Pick the right ratio, substitute, rearrange, and calculate. Every missing side follows the
          same eight-step routine.
        </p>
      </header>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Method</span>
          <h2 className="block-title">How to choose the correct ratio</h2>
        </div>
        <p className="prose">
          You only need two sides for a ratio: one you know and one you want. Draw the triangle,
          mark the reference angle, and label each relevant side as <strong>opposite</strong>,{" "}
          <strong>adjacent</strong>, or <strong>hypotenuse</strong>. Then choose the ratio whose
          formula contains exactly that pair. The remaining side is not needed.
        </p>

        <div className="trig-choose-grid">
          {CHOOSE_CASES.map((item) => (
            <div className="trig-choose-card" key={item.id}>
              <span className="pill pill-soft">{item.tag} · {item.ratio}</span>
              <p className="trig-choose-pair">
                <span>{item.need}</span>
                <i aria-hidden="true">+</i>
                <span>{item.know}</span>
              </p>
              <Tex display>{item.formulaTex}</Tex>
            </div>
          ))}
        </div>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">8</span>
          <div>
            <p className="callout-title">The eight-step method</p>
            <p className="callout-text">
              <RichText text="1. Draw and label the triangle. 2. Identify the reference angle. 3. Identify the known and unknown sides as opposite, adjacent, or hypotenuse. 4. Select the ratio that contains both. 5. Substitute the values. 6. Rearrange to isolate the unknown. 7. Calculate in degree mode. 8. Include units and round sensibly. If the unknown is on the bottom of the fraction, rearrange by multiplying and then dividing; if it is on top, multiply." />
            </p>
          </div>
        </div>

        <div className="trig-missing-grid">
          {EXAMPLES.map((example) => (
            <article className="worked-card trig-missing-card" key={example.id}>
              <div className="worked-head">
                <span className="pill pill-accent">{example.badge}</span>
                <h3 className="worked-title">{example.title}</h3>
              </div>

              <div className="dark-canvas trig-worked-figure">
                <RightTriangleDiagram
                  a={example.tri.a}
                  b={example.tri.b}
                  reference="A"
                  highlight={example.highlight}
                  dimUnhighlighted
                  sideText={example.sideText}
                  angleText={example.angleText}
                  width={420}
                  height={240}
                  ariaLabel={example.figureNote}
                />
              </div>

              <ol className="worked-steps trig-eight-steps">
                {example.steps.map((step, index) => (
                  <li key={index}>
                    <p className="worked-step-title">{index + 1}. {step.title}</p>
                    {step.body && <p>{step.body}</p>}
                    {step.tex?.map((line) => (
                      <Tex display key={line}>{line}</Tex>
                    ))}
                  </li>
                ))}
              </ol>

              <div className="worked-answer">
                <span className="worked-answer-label">{example.answerLabel}</span>
                <Tex>{example.answerTex}</Tex>
              </div>
            </article>
          ))}
        </div>

        <div className="trig-worked-summary">
          <p>
            <strong>Check the size.</strong> The hypotenuse is always the longest side, and a longer
            side faces a larger angle. In example 1, x ≈ {formatValue(EX1.a, 2)} is shorter than
            the hypotenuse 12, and 35° is the smaller acute angle. In example 3, x ≈{" "}
            {formatValue(EX3.a, 2)} is longer than the adjacent side 9 because 62° &gt; 45°.
          </p>
        </div>

        <NumericPractice questions={PRACTICE} title="Find the missing side" />
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Finding Missing Sides</h3>
        <ul className="summary-list">
          <li><RichText text="Label the sides relative to the reference angle first. Then choose the ratio whose formula uses the known side and the unknown side." /></li>
          <li><RichText text="If the unknown is in the numerator (opposite = hypotenuse × sin θ), multiply. If the unknown is in the denominator (x = adjacent ÷ cos θ), multiply by x and then divide." /></li>
          <li><RichText text="Use degree mode, round at the end, and check that the hypotenuse is the longest side and that larger angles face longer sides." /></li>
        </ul>
      </div>
    </section>
  );
}
