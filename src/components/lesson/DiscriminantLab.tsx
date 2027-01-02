"use client";

import { useMemo, useState } from "react";
import { ParabolaPlot, type PlotWindow } from "@/components/graph/ParabolaPlot";
import { CoefficientSlider } from "@/components/lesson/CoefficientSlider";
import { Math, RichText } from "@/components/ui/Math";
import {
  A_VALUES,
  B_MAX,
  B_MIN,
  C_MAX,
  C_MIN,
  STEP,
  aIndexFor,
  clampToStep,
  type Coeffs,
} from "@/lib/lab";
import { describeDiscriminant } from "@/lib/labExplain";
import {
  analyzeQuadratic,
  coeffTex,
  discriminantTex,
  formatNumber,
} from "@/lib/quadratic";

const EXAMPLES = [
  {
    key: "positive",
    sign: "Δ > 0",
    tone: "two",
    title: "Two distinct real roots",
    equation: "x^2 - 2x - 3 = 0",
    working: "\\Delta = (-2)^2 - 4(1)(-3) = 4 + 12 = 16",
    verdict: "Δ = 16 > 0. The parabola crosses the x-axis twice, at x = −1 and x = 3.",
    coeffs: { a: 1, b: -2, c: -3 },
    window: { xMin: -4, xMax: 5, yMin: -6, yMax: 4 } as PlotWindow,
    caption: "y = x squared minus 2 x minus 3, crossing the x-axis at minus 1 and 3",
  },
  {
    key: "zero",
    sign: "Δ = 0",
    tone: "one",
    title: "One repeated real root",
    equation: "x^2 - 2x + 1 = 0",
    working: "\\Delta = (-2)^2 - 4(1)(1) = 4 - 4 = 0",
    verdict: "Δ = 0. The parabola touches the x-axis once, at the vertex (1, 0). The repeated root is x = 1.",
    coeffs: { a: 1, b: -2, c: 1 },
    window: { xMin: -2.5, xMax: 4.5, yMin: -2, yMax: 6 } as PlotWindow,
    caption: "y = x squared minus 2 x plus 1, touching the x-axis at x = 1",
  },
  {
    key: "negative",
    sign: "Δ < 0",
    tone: "none",
    title: "No real roots",
    equation: "x^2 + 4 = 0",
    working: "\\Delta = 0^2 - 4(1)(4) = -16",
    verdict: "Δ = −16 < 0. The parabola never touches the x-axis, so the equation has no real roots.",
    coeffs: { a: 1, b: 0, c: 4 },
    window: { xMin: -4, xMax: 4, yMin: -1, yMax: 9 } as PlotWindow,
    caption: "y = x squared plus 4, staying above the x-axis",
  },
];

const INITIAL: Coeffs = { a: 1, b: -2, c: 3 };

function toneFor(discriminant: number, isQuadratic: boolean): { label: string; tone: string } {
  if (!isQuadratic) return { label: "Not quadratic (a = 0)", tone: "neutral" };
  if (discriminant > 1e-9) return { label: "Δ > 0 · Two distinct real roots", tone: "two" };
  if (discriminant < -1e-9) return { label: "Δ < 0 · No real roots", tone: "none" };
  return { label: "Δ = 0 · One repeated real root", tone: "one" };
}

export function DiscriminantLab() {
  const [coeffs, setCoeffs] = useState<Coeffs>(INITIAL);
  const { a, b, c } = coeffs;
  const analysis = useMemo(() => analyzeQuadratic(a, b, c), [a, b, c]);
  const tone = toneFor(analysis.discriminant, analysis.isQuadratic);
  const explanation = describeDiscriminant(a, b, c);
  const disc = formatNumber(analysis.discriminant, 4);
  const plain = (value: number) => formatNumber(value, 2).text;

  const setSlider = (key: "a" | "b" | "c", value: number) => {
    setCoeffs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section className="disc-section" aria-labelledby="disc-heading">
      <div className="tab-intro">
        <h2 id="disc-heading" className="tab-title">The Discriminant</h2>
        <p className="tab-lead">
          In the derivation, the expression <Math>{"b^2 - 4ac"}</Math> appeared under the square root.
          We call it the <strong>discriminant</strong> and write it with the Greek letter delta:
        </p>
      </div>

      <Math display className="formula-panel">{"\\Delta = b^2 - 4ac"}</Math>

      <p className="prose">
        The discriminant is a shortcut that tells you how many real roots a quadratic equation has,
        without solving it. In the quadratic formula,{" "}
        <Math>{"x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"}</Math>, the value of{" "}
        <Math>{"\\Delta"}</Math> decides whether the square root is a real number. Geometrically, it
        tells you how the parabola meets the x-axis.
      </p>

      <div className="disc-examples">
        {EXAMPLES.map((example) => (
          <article key={example.key} className="disc-example-card">
            <div className="disc-example-graph">
              <ParabolaPlot
                a={example.coeffs.a}
                b={example.coeffs.b}
                c={example.coeffs.c}
                window={example.window}
                variant="mini"
                height={180}
                markers="all"
                pointLabels={false}
                ariaLabel={`Graph of ${example.caption}`}
              />
            </div>
            <div className="disc-example-body">
              <span className={`disc-sign sign-${example.tone}`}>{example.sign}</span>
              <h3 className="disc-example-title">{example.title}</h3>
              <Math className="disc-example-equation">{example.equation}</Math>
              <Math display className="disc-example-working">{example.working}</Math>
              <p className="disc-example-verdict">{example.verdict}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="disc-explorer">
        <div className="disc-explorer-head">
          <h3 className="panel-title">Try it yourself</h3>
          <p className="disc-explorer-lead">
            Move the sliders. The discriminant, the number of roots, and the graph all update
            together.
          </p>
        </div>

        <div className="disc-layout">
          <div className="lab-graph-card disc-canvas">
            <div className="lab-graph-head">
              <span className="canvas-eyebrow">Live graph</span>
              <div className="canvas-legend" aria-hidden="true">
                <span><i className="legend-dot dot-vertex" />Vertex</span>
                <span><i className="legend-dot dot-root" />Roots</span>
                <span><i className="legend-dot dot-yint" />y-intercept</span>
              </div>
            </div>
            <ParabolaPlot
              a={a}
              b={b}
              c={c}
              markers="all"
              ariaLabel="Live graph for the discriminant explorer"
            />
          </div>

          <div className="disc-side">
            <div className="disc-readout">
              <span className="disc-readout-label">Discriminant</span>
              <div className="disc-readout-value">
                {analysis.isQuadratic ? (
                  <Math>{`\\Delta ${disc.approx ? "\\approx" : "="} ${disc.tex}`}</Math>
                ) : (
                  <span className="disc-na">Not quadratic</span>
                )}
              </div>
              <span className={`disc-chip sign-${tone.tone}`}>{tone.label}</span>
              {analysis.isQuadratic && (
                <Math display className="disc-substitution">{discriminantTex(a, b, c)}</Math>
              )}
              <p className="disc-explain" aria-live="polite"><RichText text={explanation} /></p>
            </div>

            <div className="lab-controls disc-controls">
              <CoefficientSlider
                name="a"
                value={aIndexFor(a)}
                min={0}
                max={A_VALUES.length - 1}
                step={1}
                valueTex={coeffTex(a)}
                valueText={`a = ${plain(a)}`}
                minLabel="−3"
                maxLabel="3"
                hint="Direction and width"
                onChange={(index) => setSlider("a", A_VALUES[index])}
              />
              <CoefficientSlider
                name="b"
                value={b}
                min={B_MIN}
                max={B_MAX}
                step={STEP}
                valueTex={coeffTex(b)}
                valueText={`b = ${plain(b)}`}
                minLabel="−3"
                maxLabel="3"
                hint="Vertex position"
                onChange={(value) => setSlider("b", clampToStep(value, B_MIN, B_MAX))}
              />
              <CoefficientSlider
                name="c"
                value={c}
                min={C_MIN}
                max={C_MAX}
                step={STEP}
                valueTex={coeffTex(c)}
                valueText={`c = ${plain(c)}`}
                minLabel="−4"
                maxLabel="4"
                hint="y-intercept"
                onChange={(value) => setSlider("c", clampToStep(value, C_MIN, C_MAX))}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
