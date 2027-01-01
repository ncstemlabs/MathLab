"use client";

import { useState } from "react";
import { RightTriangleDiagram } from "@/components/graph/RightTriangleDiagram";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  formatDeg,
  formatRatio,
  formatValue,
  referenceSides,
  rightFromLegs,
  type AcuteAngleName,
} from "@/lib/trig";

type RatioId = "sin" | "cos" | "tan";

const TRI = rightFromLegs(3, 4)!;

const RATIO_INFO: Record<
  RatioId,
  {
    name: string;
    mnemonic: string;
    formulaTex: string;
    meaning: string;
    exampleLead: string;
    numerator: "opposite" | "adjacent";
    denominator: "opposite" | "adjacent" | "hypotenuse";
  }
> = {
  sin: {
    name: "Sine",
    mnemonic: "SOH",
    formulaTex: "\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}",
    meaning:
      "Sine compares the side opposite θ with the hypotenuse. For a fixed angle, it is the vertical rise you get for every 1 unit of hypotenuse. It is always between 0 and 1 for an acute angle, because the opposite leg is never longer than the hypotenuse.",
    exampleLead: "the side opposite θ is 3 and the hypotenuse is 5",
    numerator: "opposite",
    denominator: "hypotenuse",
  },
  cos: {
    name: "Cosine",
    mnemonic: "CAH",
    formulaTex: "\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}",
    meaning:
      "Cosine compares the side adjacent to θ with the hypotenuse. For a fixed angle, it is the horizontal reach you get for every 1 unit of hypotenuse. It is also always between 0 and 1 for an acute angle.",
    exampleLead: "the side adjacent to θ is 4 and the hypotenuse is 5",
    numerator: "adjacent",
    denominator: "hypotenuse",
  },
  tan: {
    name: "Tangent",
    mnemonic: "TOA",
    formulaTex: "\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}",
    meaning:
      "Tangent compares the side opposite θ with the side adjacent to θ. It measures steepness: the rise per unit of horizontal run. Unlike sine and cosine, tangent can be any positive number; it grows without bound as θ approaches 90°.",
    exampleLead: "the side opposite θ is 3 and the side adjacent to θ is 4",
    numerator: "opposite",
    denominator: "adjacent",
  },
};

const RATIO_ORDER: RatioId[] = ["sin", "cos", "tan"];

export function RatioSection() {
  const [ratio, setRatio] = useState<RatioId>("sin");
  const [reference, setReference] = useState<AcuteAngleName>("A");

  const sides = referenceSides(TRI, reference);
  const info = RATIO_INFO[ratio];
  const value = ratio === "sin" ? sides.sin : ratio === "cos" ? sides.cos : sides.tan;
  const numeratorValue = info.numerator === "opposite" ? sides.opposite : sides.adjacent;
  const denominatorValue = info.denominator === "hypotenuse" ? sides.hypotenuse : info.denominator === "opposite" ? sides.opposite : sides.adjacent;
  const numeratorKey = info.numerator === "opposite" ? "opp" : "adj";
  const denominatorKey = info.denominator === "hypotenuse" ? "hyp" : info.denominator === "opposite" ? "opp" : "adj";

  const highlight =
    ratio === "sin"
      ? { opposite: true, hypotenuse: true }
      : ratio === "cos"
        ? { adjacent: true, hypotenuse: true }
        : { opposite: true, adjacent: true };

  const sideLabels = {
    a: `${sides.oppositeKey === "a" ? "opp" : "adj"} = ${formatValue(TRI.a)}`,
    b: `${sides.oppositeKey === "b" ? "opp" : "adj"} = ${formatValue(TRI.b)}`,
    c: `hyp = ${formatValue(TRI.c)}`,
  };

  const refA = referenceSides(TRI, "A");
  const refB = referenceSides(TRI, "B");

  const parts: { id: RatioId; letter: string; exampleTex: string; exampleValue: string; check: string }[] = [
    {
      id: "sin",
      letter: "Part A",
      exampleTex: `\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\frac{${formatValue(refA.opposite)}}{${formatValue(refA.hypotenuse)}} = 0.6`,
      exampleValue: "0.6",
      check: `\\sin ${formatDeg(refA.angle, 2)} \\approx 0.6`,
    },
    {
      id: "cos",
      letter: "Part B",
      exampleTex: `\\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\frac{${formatValue(refA.adjacent)}}{${formatValue(refA.hypotenuse)}} = 0.8`,
      exampleValue: "0.8",
      check: `\\cos ${formatDeg(refA.angle, 2)} \\approx 0.8`,
    },
    {
      id: "tan",
      letter: "Part C",
      exampleTex: `\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}} = \\frac{${formatValue(refA.opposite)}}{${formatValue(refA.adjacent)}} = 0.75`,
      exampleValue: "0.75",
      check: `\\tan ${formatDeg(refA.angle, 2)} \\approx 0.75`,
    },
  ];

  return (
    <section className="lesson-section trig-section" aria-labelledby="ratios-title">
      <header className="part-header">
        <p className="eyebrow">04 — The Three Trigonometric Ratios</p>
        <h1 id="ratios-title" className="part-title">The Three Trigonometric Ratios</h1>
        <p className="part-lead">
          Similar triangles showed that each side ratio depends only on the angle. Now give those
          ratios their names: sine, cosine, and tangent.
        </p>
      </header>

      {/* Shared explorer */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Explorer</span>
          <h2 className="block-title">One triangle, one angle, three ratios</h2>
        </div>
        <p className="prose">
          Select a ratio to highlight the sides it compares. Switch the reference angle and watch
          opposite and adjacent trade places while the hypotenuse stays the same. The triangle is
          the 3–4–5 right triangle from Section 01.
        </p>

        <div className="trig-explorer">
          <div className="dark-canvas trig-canvas-card">
            <div className="diagram-head">
              <span className="canvas-eyebrow">Ratio explorer</span>
              <span className="canvas-badge">{info.name} · {info.mnemonic}</span>
            </div>
            <RightTriangleDiagram
              a={TRI.a}
              b={TRI.b}
              reference={reference}
              highlight={highlight}
              dimUnhighlighted
              sideText={sideLabels}
              angleText={{
                A: reference === "A" ? "θ" : formatDeg(TRI.A),
                B: reference === "B" ? "θ" : formatDeg(TRI.B),
              }}
              width={460}
              height={300}
              ariaLabel={`A 3-4-5 right triangle with reference angle theta at ${reference}. For the ${info.name.toLowerCase()} ratio, the diagram highlights the ${info.numerator} and ${info.denominator} sides.`}
            />
            <div className="trig-legend">
              <span className="trig-legend-item"><i style={{ background: "#ffb547" }} />Opposite</span>
              <span className="trig-legend-item"><i style={{ background: "#5fa8ff" }} />Adjacent</span>
              <span className="trig-legend-item"><i style={{ background: "#3ddc97" }} />Hypotenuse</span>
            </div>
          </div>

          <div className="trig-explorer-side">
            <div className="trig-ratio-tabs" role="group" aria-label="Choose a trigonometric ratio">
              {RATIO_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`geo-toggle trig-toggle${ratio === id ? " is-active" : ""}`}
                  aria-pressed={ratio === id}
                  onClick={() => setRatio(id)}
                >
                  {RATIO_INFO[id].name} · {RATIO_INFO[id].mnemonic}
                </button>
              ))}
            </div>

            <div className="trig-toggle-row" role="group" aria-label="Choose the reference angle">
              <button
                type="button"
                className={`geo-toggle trig-toggle${reference === "A" ? " is-active" : ""}`}
                aria-pressed={reference === "A"}
                onClick={() => setReference("A")}
              >
                θ at A · {formatDeg(TRI.A)}
              </button>
              <button
                type="button"
                className={`geo-toggle trig-toggle${reference === "B" ? " is-active" : ""}`}
                aria-pressed={reference === "B"}
                onClick={() => setReference("B")}
              >
                θ at B · {formatDeg(TRI.B)}
              </button>
            </div>

            <div className="trig-calc-card" aria-live="polite">
              <p className="trig-ratio-live-name">{info.name} <span>{info.mnemonic}</span></p>
              <Tex display>{info.formulaTex}</Tex>
              <Tex display>
                {`${ratio === "sin" ? "\\sin" : ratio === "cos" ? "\\cos" : "\\tan"}\\theta = \\frac{${numeratorKey}}{${denominatorKey}} = \\frac{${formatValue(numeratorValue)}}{${formatValue(denominatorValue)}} = ${formatRatio(value, 4)}`}
              </Tex>
              <div className="trig-result-row">
                <span className="trig-result-label">
                  {info.name} of θ = {formatDeg(sides.angle, 1)}
                </span>
                <strong className="trig-result-value">{formatRatio(value, 4)}</strong>
              </div>
              <p className="trig-calc-note">{info.meaning}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Parts A, B, C */}
      {parts.map((part) => {
        const partInfo = RATIO_INFO[part.id];
        return (
          <div className="part-block" key={part.id}>
            <div className="part-label-row">
              <span className="part-letter">{part.letter}</span>
              <h2 className="block-title">{partInfo.name}</h2>
            </div>
            <div className="trig-def-card">
              <div className="trig-def-main">
                <span className="pill pill-accent">{partInfo.mnemonic}</span>
                <div className="trig-def-formula">
                  <Tex display>{partInfo.formulaTex}</Tex>
                </div>
                <p className="rule-text">
                  <RichText
                    text={
                      part.id === "sin"
                        ? "**Sine** of an acute angle is the length of the side **opposite** the angle divided by the length of the **hypotenuse**."
                        : part.id === "cos"
                          ? "**Cosine** of an acute angle is the length of the side **adjacent** to the angle divided by the length of the **hypotenuse**."
                          : "**Tangent** of an acute angle is the length of the side **opposite** the angle divided by the length of the side **adjacent** to it."
                    }
                  />
                </p>
                <p className="trig-def-meaning">
                  <strong>What it measures geometrically.</strong> {partInfo.meaning}
                </p>
              </div>
              <div className="trig-def-example">
                <span className="pill pill-soft">Worked example · 3–4–5</span>
                <p className="trig-def-example-lead">
                  With θ at A ({formatDeg(refA.angle, 1)}), {partInfo.exampleLead}.
                </p>
                <Tex display>{part.exampleTex}</Tex>
                <p className="trig-def-check">
                  Check with a calculator in degree mode: <Tex>{part.check}</Tex>
                </p>
                <button
                  type="button"
                  className="button button-ghost trig-def-btn"
                  onClick={() => {
                    setRatio(part.id);
                    setReference("A");
                  }}
                >
                  Show {partInfo.name.toLowerCase()} in the explorer
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* Part D */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part D</span>
          <h2 className="block-title">SOH-CAH-TOA and switching the reference angle</h2>
        </div>

        <p className="prose">
          <strong>SOH-CAH-TOA</strong> is a compact reminder of the three definitions. Use it as a
          quick check, but remember what each ratio compares: sine and cosine both compare a leg
          with the hypotenuse, while tangent compares the two legs.
        </p>

        <div className="trig-soh-grid" role="list" aria-label="SOH CAH TOA reference card">
          <article className="trig-soh-card trig-soh-s" role="listitem">
            <div className="trig-soh-letters" aria-hidden="true">
              <span>S</span><span className="trig-tone-opposite">O</span><span className="trig-tone-hypotenuse">H</span>
            </div>
            <h3 className="trig-soh-title">Sine</h3>
            <p className="trig-soh-expand"><b>S</b>ine = <b>O</b>pposite / <b>H</b>ypotenuse</p>
            <Tex display>{"\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}"}</Tex>
            <p className="trig-soh-note">Compares the leg across from θ with the longest side.</p>
          </article>
          <article className="trig-soh-card trig-soh-c" role="listitem">
            <div className="trig-soh-letters" aria-hidden="true">
              <span>C</span><span className="trig-tone-adjacent">A</span><span className="trig-tone-hypotenuse">H</span>
            </div>
            <h3 className="trig-soh-title">Cosine</h3>
            <p className="trig-soh-expand"><b>C</b>osine = <b>A</b>djacent / <b>H</b>ypotenuse</p>
            <Tex display>{"\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}"}</Tex>
            <p className="trig-soh-note">Compares the leg touching θ with the longest side.</p>
          </article>
          <article className="trig-soh-card trig-soh-t" role="listitem">
            <div className="trig-soh-letters" aria-hidden="true">
              <span>T</span><span className="trig-tone-opposite">O</span><span className="trig-tone-adjacent">A</span>
            </div>
            <h3 className="trig-soh-title">Tangent</h3>
            <p className="trig-soh-expand"><b>T</b>angent = <b>O</b>pposite / <b>A</b>djacent</p>
            <Tex display>{"\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}"}</Tex>
            <p className="trig-soh-note">Compares the two legs; it measures steepness.</p>
          </article>
        </div>

        <div className="trig-ref-example">
          <div className="trig-ref-copy">
            <span className="pill pill-accent">3–4–5 worked example</span>
            <h3 className="panel-title">What happens when the reference angle moves?</h3>
            <p className="rule-text">
              <RichText text="Take the 3–4–5 right triangle. With $\theta$ at A, the side of length 3 is opposite and the side of length 4 is adjacent. Move $\theta$ to B and those roles reverse: 4 becomes opposite, 3 becomes adjacent. The sine and cosine values swap, and tangent becomes the reciprocal $4/3$." />
            </p>

            <div className="trig-toggle-row" role="group" aria-label="Switch the reference angle for the 3-4-5 example">
              <button
                type="button"
                className={`geo-toggle trig-toggle${reference === "A" ? " is-active" : ""}`}
                aria-pressed={reference === "A"}
                onClick={() => setReference("A")}
              >
                θ at A (opposite 3)
              </button>
              <button
                type="button"
                className={`geo-toggle trig-toggle${reference === "B" ? " is-active" : ""}`}
                aria-pressed={reference === "B"}
                onClick={() => setReference("B")}
              >
                θ at B (opposite 4)
              </button>
            </div>

            <div className="trig-ref-active" aria-live="polite">
              <span className="trig-ref-active-label">Current reference angle</span>
              <strong>θ = ∠{reference} = {formatDeg(sides.angle, 1)}</strong>
              <span>
                opposite = {formatValue(sides.opposite)} (side {sides.oppositeKey}), adjacent ={" "}
                {formatValue(sides.adjacent)} (side {sides.adjacentKey}), hypotenuse = 5
              </span>
            </div>

            <div className="trig-ref-table-wrap">
              <table className="trig-ratio-table trig-ref-table">
                <thead>
                  <tr>
                    <th scope="col">Ratio</th>
                    <th scope="col">θ at A · 36.9°</th>
                    <th scope="col">θ at B · 53.1°</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">sin θ</th>
                    <td>3 / 5 = 0.6</td>
                    <td>4 / 5 = 0.8</td>
                  </tr>
                  <tr>
                    <th scope="row">cos θ</th>
                    <td>4 / 5 = 0.8</td>
                    <td>3 / 5 = 0.6</td>
                  </tr>
                  <tr>
                    <th scope="row">tan θ</th>
                    <td>3 / 4 = 0.75</td>
                    <td>4 / 3 ≈ 1.3333</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="trig-calc-note">
              Notice <Tex>{"\\sin A = \\cos B"}</Tex> and <Tex>{"\\cos A = \\sin B"}</Tex>: the acute
              angles are complementary, so the opposite of one is the adjacent of the other.
            </p>
          </div>

          <div className="dark-canvas trig-canvas-card trig-ref-figure">
            <div className="diagram-head">
              <span className="canvas-eyebrow">3–4–5 triangle</span>
              <span className="canvas-badge">θ at {reference}</span>
            </div>
            <RightTriangleDiagram
              a={TRI.a}
              b={TRI.b}
              reference={reference}
              highlight={{ opposite: true, adjacent: true, hypotenuse: true }}
              sideText={{
                a: `${reference === "A" ? "opp = 3" : "adj = 3"}`,
                b: `${reference === "A" ? "adj = 4" : "opp = 4"}`,
                c: "hyp = 5",
              }}
              angleText={{
                A: reference === "A" ? "θ" : formatDeg(TRI.A),
                B: reference === "B" ? "θ" : formatDeg(TRI.B),
              }}
              width={440}
              height={290}
              ariaLabel={`A 3-4-5 right triangle with the reference angle theta at ${reference}. ${reference === "A" ? "The side of length 3 is opposite and length 4 is adjacent." : "The side of length 4 is opposite and length 3 is adjacent."} The hypotenuse is 5.`}
            />
          </div>
        </div>
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from The Three Trigonometric Ratios</h3>
        <ul className="summary-list">
          <li><RichText text="For an acute angle $\theta$: $\sin\theta = \dfrac{\text{opposite}}{\text{hypotenuse}}$, $\cos\theta = \dfrac{\text{adjacent}}{\text{hypotenuse}}$, and $\tan\theta = \dfrac{\text{opposite}}{\text{adjacent}}$." /></li>
          <li><RichText text="Each ratio is a number determined only by $\theta$. Sine and cosine compare a leg with the hypotenuse; tangent compares the two legs." /></li>
          <li><RichText text="SOH-CAH-TOA is a memory aid for the definitions, not a substitute for understanding which sides each ratio compares." /></li>
          <li><RichText text="In a 3–4–5 triangle with $\theta$ opposite the side of length 3: $\sin\theta = 3/5$, $\cos\theta = 4/5$, $\tan\theta = 3/4$. Switching the reference angle swaps opposite and adjacent, so sine and cosine swap and tangent is replaced by its reciprocal." /></li>
        </ul>
      </div>
    </section>
  );
}
