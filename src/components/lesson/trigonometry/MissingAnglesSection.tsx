"use client";

import { useState, type CSSProperties } from "react";
import { RightTriangleDiagram } from "@/components/graph/RightTriangleDiagram";
import { NumericPractice, type PracticeQuestion } from "@/components/lesson/exponents/NumericPractice";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  acosDeg,
  asinDeg,
  atanDeg,
  formatDeg,
  formatRatio,
  rightFromLegs,
  type RightTriangleState,
} from "@/lib/trig";

type FnId = "sin" | "cos" | "tan";

const FN_INFO: Record<
  FnId,
  { name: string; inverseTex: string; fn: (x: number) => number; min: number; max: number; step: number; start: number; lead: string }
> = {
  sin: {
    name: "inverse sine",
    inverseTex: "\\sin^{-1}",
    fn: asinDeg,
    min: 0.05,
    max: 0.95,
    step: 0.01,
    start: 0.6,
    lead: "a sine ratio",
  },
  cos: {
    name: "inverse cosine",
    inverseTex: "\\cos^{-1}",
    fn: acosDeg,
    min: 0.05,
    max: 0.95,
    step: 0.01,
    start: 0.6,
    lead: "a cosine ratio",
  },
  tan: {
    name: "inverse tangent",
    inverseTex: "\\tan^{-1}",
    fn: atanDeg,
    min: 0.05,
    max: 3,
    step: 0.05,
    start: 1,
    lead: "a tangent ratio",
  },
};

const EX1: RightTriangleState = { a: 5, b: 12, c: 13, A: asinDeg(5 / 13), B: 90 - asinDeg(5 / 13) };
const EX2: RightTriangleState = { a: Math.sqrt(51), b: 7, c: 10, A: acosDeg(7 / 10), B: 90 - acosDeg(7 / 10) };
const EX3 = rightFromLegs(9, 14)!;

const EXAMPLES: {
  id: string;
  badge: string;
  title: string;
  tri: RightTriangleState;
  sideText: { a: string | null; b: string | null; c: string | null };
  highlight: { opposite?: boolean; adjacent?: boolean; hypotenuse?: boolean };
  ratioText: string;
  inverseTex: string;
  decimalLine: string;
  check: string;
  answerTex: string;
  explanation: string;
}[] = [
  {
    id: "inv-sin",
    badge: "Inverse sine",
    title: "Find θ from opposite 5 and hypotenuse 13",
    tri: EX1,
    sideText: { a: "5", b: null, c: "13" },
    highlight: { opposite: true, hypotenuse: true },
    ratioText: "\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}} = \\dfrac{5}{13}",
    inverseTex: "\\theta = \\sin^{-1}\\!\\left(\\dfrac{5}{13}\\right)",
    decimalLine: "\\theta \\approx \\sin^{-1}(0.384615) \\approx 22.6199^\\circ",
    check: "\\sin 22.6^\\circ \\approx 0.384",
    answerTex: "\\theta \\approx 22.6^\\circ",
    explanation:
      "Opposite and hypotenuse give sine. The sine of θ is 5/13 ≈ 0.3846. Ask: “the sine of what angle is 0.3846?” Inverse sine answers that question: θ ≈ 22.6°. Check: sin 22.6° ≈ 0.384, which matches 5/13.",
  },
  {
    id: "inv-cos",
    badge: "Inverse cosine",
    title: "Find θ from adjacent 7 and hypotenuse 10",
    tri: EX2,
    sideText: { a: null, b: "7", c: "10" },
    highlight: { adjacent: true, hypotenuse: true },
    ratioText: "\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}} = \\dfrac{7}{10}",
    inverseTex: "\\theta = \\cos^{-1}\\!\\left(\\dfrac{7}{10}\\right)",
    decimalLine: "\\theta \\approx \\cos^{-1}(0.7) \\approx 45.5730^\\circ",
    check: "\\cos 45.6^\\circ \\approx 0.700",
    answerTex: "\\theta \\approx 45.6^\\circ",
    explanation:
      "Adjacent and hypotenuse give cosine. cos θ = 7/10 = 0.7. Inverse cosine gives θ ≈ 45.6°. Check: cos 45.6° ≈ 0.700. The third side is √(10² − 7²) = √51 ≈ 7.14, so it was not needed.",
  },
  {
    id: "inv-tan",
    badge: "Inverse tangent",
    title: "Find θ from opposite 9 and adjacent 14",
    tri: EX3,
    sideText: { a: "9", b: "14", c: null },
    highlight: { opposite: true, adjacent: true },
    ratioText: "\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}} = \\dfrac{9}{14}",
    inverseTex: "\\theta = \\tan^{-1}\\!\\left(\\dfrac{9}{14}\\right)",
    decimalLine: "\\theta \\approx \\tan^{-1}(0.642857) \\approx 32.7352^\\circ",
    check: "\\tan 32.74^\\circ \\approx 0.643",
    answerTex: "\\theta \\approx 32.7^\\circ",
    explanation:
      "Opposite and adjacent give tangent. tan θ = 9/14 ≈ 0.6429. Inverse tangent gives θ ≈ 32.7°. Check: tan 32.74° ≈ 0.643, which matches 9/14 ≈ 0.6429. The hypotenuse is √(9² + 14²) = √277 ≈ 16.64, so it was not needed.",
  },
];

const PRACTICE: PracticeQuestion[] = [
  {
    id: "inv-practice-1",
    label: "Practice · Inverse sine",
    prompt: "An acute angle θ has sin θ = 0.72. Find θ in degrees, rounded to one decimal place.",
    answer: 46.1,
    tolerance: 0.15,
    answerTex: "46.1^\\circ",
    help: "Enter the angle in degrees, rounded to one decimal place.",
    explanation:
      "Use the inverse sine: $\\theta = \\sin^{-1}(0.72) \\approx 46.0546^\\circ$, which rounds to $46.1^\\circ$. Check: $\\sin 46.1^\\circ \\approx 0.721$, close to 0.72 after rounding.",
  },
  {
    id: "inv-practice-2",
    label: "Practice · Inverse tangent",
    prompt:
      "In a right triangle, the side opposite θ is 4 and the side adjacent to θ is 9. Find θ in degrees, rounded to one decimal place.",
    answer: 24.0,
    tolerance: 0.15,
    answerTex: "24.0^\\circ",
    help: "Enter the angle in degrees, rounded to one decimal place.",
    explanation:
      "Opposite and adjacent give tangent: $\\tan\\theta = \\dfrac{4}{9}$, so $\\theta = \\tan^{-1}\\!\\left(\\dfrac{4}{9}\\right) \\approx 23.9625^\\circ$, which rounds to $24.0^\\circ$. Check: $\\tan 24.0^\\circ \\approx 0.445$, close to $4/9 \\approx 0.444$.",
  },
];

function InverseExplorer() {
  const [fnId, setFnId] = useState<FnId>("sin");
  const [value, setValue] = useState(0.6);
  const info = FN_INFO[fnId];
  const angle = info.fn(value);
  const pct = ((value - info.min) / (info.max - info.min)) * 100;

  const choose = (next: FnId) => {
    setFnId(next);
    setValue(FN_INFO[next].start);
  };

  return (
    <div className="trig-inverse-explorer">
      <div className="trig-inverse-controls">
        <div className="trig-ratio-tabs" role="group" aria-label="Choose an inverse function">
          {(Object.keys(FN_INFO) as FnId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`geo-toggle trig-toggle${fnId === id ? " is-active" : ""}`}
              aria-pressed={fnId === id}
              onClick={() => choose(id)}
            >
              {id}⁻¹
            </button>
          ))}
        </div>

        <div className="lab-controls">
          <div className="slider-row">
            <div className="slider-head">
              <div className="slider-name">
                <span className="slider-letter trig-tone-adjacent">{fnId === "sin" ? "sin θ" : fnId === "cos" ? "cos θ" : "tan θ"}</span>
                <span className="slider-hint">{info.lead} as a decimal</span>
              </div>
              <span className="slider-value" aria-hidden="true">{formatRatio(value, 2)}</span>
            </div>
            <div className="slider-control">
              <span className="slider-bound" aria-hidden="true">{formatRatio(info.min, 2)}</span>
              <input
                type="range"
                className="slider-input"
                min={info.min}
                max={info.max}
                step={info.step}
                value={value}
                aria-label={`${fnId} ratio value`}
                aria-valuetext={formatRatio(value, 2)}
                onChange={(event) => setValue(Number(event.target.value))}
                style={{ "--slider-pct": `${pct}%` } as CSSProperties}
              />
              <span className="slider-bound" aria-hidden="true">{formatRatio(info.max, 2)}</span>
            </div>
          </div>
          <p className="lab-controls-note">
            For an acute angle, sine and cosine lie between 0 and 1. Tangent can be any positive
            number, so its slider goes up to 3.
          </p>
        </div>
      </div>

      <div className="trig-calc-card trig-inverse-readout" aria-live="polite">
        <div className="trig-inverse-head">
          <span className="pill pill-accent">Inverse {fnId}</span>
          <span className="trig-deg-badge">DEG mode · degrees</span>
        </div>
        <Tex display>{`\\theta = ${info.inverseTex}(${formatRatio(value, 2)}) \\approx ${formatDeg(angle, 2)}`}</Tex>
        <div className="trig-result-row">
          <span className="trig-result-label">Angle θ</span>
          <strong className="trig-result-value">{formatDeg(angle, 2)}</strong>
        </div>
        <p className="trig-calc-note">
          Read it as: “the angle whose {fnId === "sin" ? "sine" : fnId === "cos" ? "cosine" : "tangent"}{" "}
          is {formatRatio(value, 2)}.” Check:{" "}
          <Tex>{`${fnId} ${formatDeg(angle, 2)} \\approx ${formatRatio(value, 2)}`}</Tex>
        </p>
      </div>
    </div>
  );
}

export function MissingAnglesSection() {
  return (
    <section className="lesson-section trig-section" aria-labelledby="missing-angles-title">
      <header className="part-header">
        <p className="eyebrow">06 — Finding Missing Angles</p>
        <h1 id="missing-angles-title" className="part-title">Finding Missing Angles</h1>
        <p className="part-lead">
          Sine, cosine, and tangent turn an angle into a side ratio. Inverse sine, inverse cosine,
          and inverse tangent run the process backward: they turn a side ratio into an angle.
        </p>
      </header>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">The idea</span>
          <h2 className="block-title">Run the ratio backward</h2>
        </div>

        <p className="prose">
          Suppose you know two sides of a right triangle and want the angle between them. First
          write the ratio for that angle. For example,{" "}
          <Tex>{"\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}"}</Tex>. If the ratio
          equals <Tex>{"0.5"}</Tex>, then <Tex>{"\\theta"}</Tex> is the angle whose sine is 0.5.
          That angle is 30°. The function that answers “which angle?” is the <strong>inverse
          trigonometric function</strong>.
        </p>

        <div className="trig-component-grid">
          <div className="component-card">
            <span className="component-symbol">sin⁻¹</span>
            <p className="component-name">Inverse sine</p>
            <p className="component-desc">
              Input a sine ratio, get an angle.
            </p>
            <Tex display>{"\\theta = \\sin^{-1}\\!\\left(\\dfrac{\\text{opposite}}{\\text{hypotenuse}}\\right)"}</Tex>
          </div>
          <div className="component-card">
            <span className="component-symbol">cos⁻¹</span>
            <p className="component-name">Inverse cosine</p>
            <p className="component-desc">
              Input a cosine ratio, get an angle.
            </p>
            <Tex display>{"\\theta = \\cos^{-1}\\!\\left(\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}\\right)"}</Tex>
          </div>
          <div className="component-card">
            <span className="component-symbol">tan⁻¹</span>
            <p className="component-name">Inverse tangent</p>
            <p className="component-desc">
              Input a tangent ratio, get an angle.
            </p>
            <Tex display>{"\\theta = \\tan^{-1}\\!\\left(\\dfrac{\\text{opposite}}{\\text{adjacent}}\\right)"}</Tex>
          </div>
        </div>

        <div className="trig-exponent-warning">
          <div className="callout callout-warn">
            <span className="callout-mark" aria-hidden="true">!</span>
            <div>
              <p className="callout-title">The −1 means “inverse function”, not “reciprocal”</p>
              <p className="callout-text">
                <RichText text="The notation $\sin^{-1}(x)$ names the inverse function: the angle whose sine is $x$. It does **not** mean $\dfrac{1}{\sin x}$. For example, $\sin 30^\circ = 0.5$, so $\sin^{-1}(0.5) = 30^\circ$. The reciprocal is $\dfrac{1}{\sin 30^\circ} = \dfrac{1}{0.5} = 2$, which is a ratio, not an angle. The reciprocal $\dfrac{1}{\sin\theta}$ has its own name, cosecant ($\csc\theta$), and you will meet it later; it is not the same as $\sin^{-1}\theta$." />
              </p>
            </div>
          </div>
          <div className="callout callout-accent">
            <span className="callout-mark" aria-hidden="true">°</span>
            <div>
              <p className="callout-title">Use degree mode for this lesson</p>
              <p className="callout-text">
                <RichText text="Set your calculator to **DEGREE** mode before using $\sin^{-1}$, $\cos^{-1}$, or $\tan^{-1}$. In degree mode, $\sin^{-1}(0.5) = 30^\circ$. In radian mode the same calculation shows about 0.5236 — that is an angle measured in radians, not degrees. Every angle in this lesson is in degrees. The upcoming **Unit Circle** lesson introduces radians and explains why they are useful." />
              </p>
            </div>
          </div>
        </div>

        <div className="trig-inverse-explorer-wrap">
          <h3 className="block-title trig-subtitle">Try an inverse function live</h3>
          <p className="prose">
            Choose an inverse function and move the slider to change the side ratio. The readout
            shows the angle in degrees. Remember: the input is a ratio, the output is an angle.
          </p>
          <InverseExplorer />
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Worked examples</span>
          <h2 className="block-title">From ratio to angle in four steps</h2>
        </div>

        <div className="trig-inverse-grid">
          {EXAMPLES.map((example) => (
            <article className="worked-card trig-inverse-card" key={example.id}>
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
                  angleText={{ A: "θ", B: null }}
                  width={420}
                  height={240}
                  ariaLabel={`A right triangle with the reference angle theta at A. ${example.title}.`}
                />
              </div>
              <ol className="worked-steps">
                <li>
                  <p className="worked-step-title">1. Write the ratio for θ</p>
                  <Tex display>{example.ratioText}</Tex>
                </li>
                <li>
                  <p className="worked-step-title">2. Apply the matching inverse function</p>
                  <Tex display>{example.inverseTex}</Tex>
                </li>
                <li>
                  <p className="worked-step-title">3. Evaluate in degree mode</p>
                  <Tex display>{example.decimalLine}</Tex>
                </li>
                <li>
                  <p className="worked-step-title">4. Round to one decimal place and check</p>
                  <p>
                    <Tex>{example.check}</Tex>, which matches the original ratio after rounding.
                  </p>
                </li>
              </ol>
              <div className="worked-answer">
                <span className="worked-answer-label">Angle θ</span>
                <Tex>{example.answerTex}</Tex>
              </div>
              <p className="trig-worked-note">{example.explanation}</p>
            </article>
          ))}
        </div>

        <div className="trig-worked-summary">
          <strong>Choose the inverse by its sides.</strong> Opposite and hypotenuse →{" "}
          <Tex>{"\\sin^{-1}"}</Tex>. Adjacent and hypotenuse → <Tex>{"\\cos^{-1}"}</Tex>. Opposite
          and adjacent → <Tex>{"\\tan^{-1}"}</Tex>. The inverse must match the ratio you wrote, so
          there is no need to find the third side.
        </div>

        <NumericPractice questions={PRACTICE} title="Find the missing angle" />
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from Finding Missing Angles</h3>
        <ul className="summary-list">
          <li><RichText text="Inverse trigonometric functions turn a ratio back into an angle: $\theta = \sin^{-1}(\text{opp}/\text{hyp})$, $\theta = \cos^{-1}(\text{adj}/\text{hyp})$, and $\theta = \tan^{-1}(\text{opp}/\text{adj})$." /></li>
          <li><RichText text="The superscript $-1$ means inverse function, not reciprocal. $\sin^{-1}(0.5) = 30^\circ$, while $1/\sin 30^\circ = 2$." /></li>
          <li><RichText text="Use degree mode. Check every answer by evaluating the original sine, cosine, or tangent of the angle you found." /></li>
          <li><RichText text="Radians appear later, in the Unit Circle lesson. For now, all angles are measured in degrees." /></li>
        </ul>
      </div>
    </section>
  );
}
