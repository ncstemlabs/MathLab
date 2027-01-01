"use client";

import { useState, type CSSProperties } from "react";
import { RightTriangleDiagram } from "@/components/graph/RightTriangleDiagram";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { complement, formatDeg, formatValue, rightFromHypAngle, rightFromLegs, type AcuteAngleName } from "@/lib/trig";

const BASE = rightFromLegs(3, 4)!;

function RefToggle({
  reference,
  onChange,
  triA,
  triB,
}: {
  reference: AcuteAngleName;
  onChange: (next: AcuteAngleName) => void;
  triA: number;
  triB: number;
}) {
  return (
    <div className="trig-toggle-row" role="group" aria-label="Choose the reference angle">
      <button
        type="button"
        className={`geo-toggle trig-toggle${reference === "A" ? " is-active" : ""}`}
        aria-pressed={reference === "A"}
        onClick={() => onChange("A")}
      >
        θ at A · {formatDeg(triA)}
      </button>
      <button
        type="button"
        className={`geo-toggle trig-toggle${reference === "B" ? " is-active" : ""}`}
        aria-pressed={reference === "B"}
        onClick={() => onChange("B")}
      >
        θ at B · {formatDeg(triB)}
      </button>
    </div>
  );
}

export function UnderstandingSection() {
  const [reference, setReference] = useState<AcuteAngleName>("A");
  const [angleA, setAngleA] = useState(37);

  const ref = reference === "A"
    ? { opposite: "a (BC)", adjacent: "b (AC)", angle: BASE.A, other: BASE.B, oppLen: BASE.a, adjLen: BASE.b }
    : { opposite: "b (AC)", adjacent: "a (BC)", angle: BASE.B, other: BASE.A, oppLen: BASE.b, adjLen: BASE.a };

  const angleB = complement(angleA);
  const changing = rightFromHypAngle(5, angleA)!;
  const anglePct = ((angleA - 5) / 80) * 100;

  return (
    <section className="lesson-section trig-section" aria-labelledby="right-triangles-title">
      <header className="part-header">
        <p className="eyebrow">01 — Understanding Right Triangles</p>
        <h1 id="right-triangles-title" className="part-title">Understanding Right Triangles</h1>
        <p className="part-lead">
          A right triangle turns one 90° corner into a powerful tool. Learn its three sides, then see
          how the two acute angles always share the work of making 90°.
        </p>
      </header>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">What makes a triangle a right triangle?</h2>
        </div>

        <p className="prose">
          A <strong>right triangle</strong> is a triangle containing <strong>exactly one 90° interior
          angle</strong>. The other two angles must be less than 90°, so they are acute. The side
          opposite the right angle is the <strong>hypotenuse</strong>. The two sides that form the
          right angle are the <strong>legs</strong>.
        </p>

        <div className="trig-component-grid">
          <div className="component-card">
            <span className="component-symbol">∟</span>
            <p className="component-name">Right angle</p>
            <p className="component-desc">
              Exactly 90°, a quarter turn. It sits between the two legs and is marked with a small
              square.
            </p>
          </div>
          <div className="component-card">
            <span className="component-symbol">a, b</span>
            <p className="component-name">The two legs</p>
            <p className="component-desc">
              They meet at the right angle. In the standard diagram, a is vertical and b is
              horizontal.
            </p>
          </div>
          <div className="component-card">
            <span className="component-symbol">c</span>
            <p className="component-name">The hypotenuse</p>
            <p className="component-desc">
              The side across from the right angle. It is always the longest side of a right
              triangle.
            </p>
          </div>
        </div>

        <div className="trig-explorer">
          <div className="dark-canvas trig-canvas-card">
            <div className="diagram-head">
              <span className="canvas-eyebrow">Reference angle explorer</span>
              <span className="canvas-badge">3–4–5 triangle</span>
            </div>
            <RightTriangleDiagram
              a={BASE.a}
              b={BASE.b}
              reference={reference}
              highlight={{ opposite: true, adjacent: true, hypotenuse: true }}
              sideText={{ a: "a = 3", b: "b = 4", c: "c = 5" }}
              angleText={{
                A: reference === "A" ? "θ" : formatDeg(BASE.A),
                B: reference === "B" ? "θ" : formatDeg(BASE.B),
              }}
              width={460}
              height={300}
              ariaLabel={`A right triangle ABC with the right angle at C. Legs have lengths 3 and 4 and the hypotenuse has length 5. The reference angle theta is at angle ${reference}.`}
            />
            <div className="trig-legend">
              <span className="trig-legend-item"><i style={{ background: "#ffb547" }} />Opposite <b>{reference === "A" ? "a" : "b"}</b></span>
              <span className="trig-legend-item"><i style={{ background: "#5fa8ff" }} />Adjacent <b>{reference === "A" ? "b" : "a"}</b></span>
              <span className="trig-legend-item"><i style={{ background: "#3ddc97" }} />Hypotenuse <b>c</b></span>
              <span className="trig-legend-item"><i style={{ background: "#ff8fab" }} />θ reference angle</span>
            </div>
          </div>

          <div className="trig-explorer-side">
            <div className="info-card">
              <span className="pill pill-accent">Pick a reference angle</span>
              <h3 className="panel-title">The labels move with θ</h3>
              <RefToggle reference={reference} onChange={setReference} triA={BASE.A} triB={BASE.B} />
              <ul className="trig-side-list">
                <li>
                  <span className="trig-side-dot" style={{ background: "var(--trig-opposite)" }} />
                  <div>
                    <span className="trig-side-name">Opposite</span>
                    <span className="trig-side-desc">Across from θ: side {ref.opposite}, length {formatValue(ref.oppLen)}</span>
                  </div>
                </li>
                <li>
                  <span className="trig-side-dot" style={{ background: "var(--trig-adjacent)" }} />
                  <div>
                    <span className="trig-side-name">Adjacent</span>
                    <span className="trig-side-desc">Next to θ (not the hypotenuse): side {ref.adjacent}, length {formatValue(ref.adjLen)}</span>
                  </div>
                </li>
                <li>
                  <span className="trig-side-dot" style={{ background: "var(--trig-hypotenuse)" }} />
                  <div>
                    <span className="trig-side-name">Hypotenuse</span>
                    <span className="trig-side-desc">Across from the 90° angle: side c (AB), length 5. It never changes.</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="trig-note-card">
              <p>
                <strong>Why is the hypotenuse always opposite the right angle?</strong> Each side of
                a triangle lies across from exactly one vertex. The side across from the 90° corner
                is, by definition, the hypotenuse.
              </p>
              <p>
                <strong>Why is it the longest side?</strong> The hypotenuse faces the largest angle.
                In any triangle, a larger angle is opposite a longer side. Since 90° is larger than
                either acute angle, the hypotenuse is longer than each leg.
              </p>
            </div>
          </div>
        </div>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">↔</span>
          <div>
            <p className="callout-title">Opposite and adjacent switch. The hypotenuse does not.</p>
            <p className="callout-text">
              <RichText text="Opposite and adjacent are described **relative to the reference angle**. Move θ from A to B and the two legs trade jobs: the old opposite becomes adjacent, and the old adjacent becomes opposite. The hypotenuse is always across from the right angle, so it keeps its name for either acute angle." />
            </p>
          </div>
        </div>
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">The two acute angles add to 90°</h2>
        </div>

        <p className="prose">
          The interior angles of every triangle add to 180°. A right triangle already uses 90° for
          its right angle, so the two acute angles must share the remaining 90°. Angles that add to
          90° are called <strong>complementary</strong>.
        </p>

        <div className="equation-strip">
          <Tex display>{"A + B + 90^\\circ = 180^\\circ \\;\\Rightarrow\\; A + B = 90^\\circ"}</Tex>
        </div>

        <div className="trig-explorer">
          <div className="dark-canvas trig-canvas-card">
            <div className="diagram-head">
              <span className="canvas-eyebrow">Changing one acute angle</span>
              <span className="canvas-badge">Hypotenuse fixed at 5</span>
            </div>
            <RightTriangleDiagram
              a={changing.a}
              b={changing.b}
              reference="A"
              sideText={{ a: null, b: null, c: "c = 5" }}
              angleText={{ A: `A = ${angleA}°`, B: `B = ${angleB}°` }}
              width={460}
              height={300}
              ariaLabel={`A right triangle with hypotenuse 5, acute angle A equal to ${angleA} degrees, and acute angle B equal to ${angleB} degrees.`}
            />
            <p className="trig-canvas-hint">
              The triangle changes shape, but angle A and angle B always add to 90°.
            </p>
          </div>

          <div className="trig-explorer-side">
            <div className="lab-controls">
              <div className="slider-row">
                <div className="slider-head">
                  <div className="slider-name">
                    <span className="slider-letter">A</span>
                    <span className="slider-hint">Acute angle at A</span>
                  </div>
                  <span className="slider-value" aria-hidden="true">{angleA}°</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound" aria-hidden="true">5°</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={5}
                    max={85}
                    step={1}
                    value={angleA}
                    aria-label="Acute angle A in degrees"
                    aria-valuetext={`${angleA} degrees`}
                    onChange={(event) => setAngleA(Number(event.target.value))}
                    style={{ "--slider-pct": `${anglePct}%` } as CSSProperties}
                  />
                  <span className="slider-bound" aria-hidden="true">85°</span>
                </div>
              </div>

              <div className="trig-angle-presets" role="group" aria-label="Angle presets">
                {[30, 45, 60].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`geo-toggle trig-toggle${angleA === value ? " is-active" : ""}`}
                    aria-pressed={angleA === value}
                    onClick={() => setAngleA(value)}
                  >
                    A = {value}°
                  </button>
                ))}
              </div>

              <div className="trig-sum-display" aria-live="polite">
                <div className="trig-sum-cell trig-tone-adjacent">
                  <span className="trig-sum-label">Angle A</span>
                  <strong>{angleA}°</strong>
                </div>
                <span className="trig-sum-op" aria-hidden="true">+</span>
                <div className="trig-sum-cell trig-tone-opposite">
                  <span className="trig-sum-label">Angle B</span>
                  <strong>{angleB}°</strong>
                </div>
                <span className="trig-sum-op" aria-hidden="true">=</span>
                <div className="trig-sum-cell trig-tone-hypotenuse">
                  <span className="trig-sum-label">Sum</span>
                  <strong>{angleA + angleB}°</strong>
                </div>
              </div>
            </div>

            <div className="trig-note-card">
              <p>
                <strong>B = 90° − A.</strong> When A grows, B shrinks by the same amount. If A is
                30°, then B is 60°. If A is 45°, then B is 45°, and the triangle is isosceles.
              </p>
              <p>
                Notice the legs: as A grows, the side opposite A gets longer and the side adjacent
                to A gets shorter. Section 04 turns those changing side lengths into ratios.
              </p>
            </div>
          </div>
        </div>

        <div className="summary-panel">
          <h3 className="summary-title">Key ideas from Understanding Right Triangles</h3>
          <ul className="summary-list">
            <li><RichText text="A right triangle has **exactly one** $90^\\circ$ angle. The two sides that form it are the legs, and the side opposite it is the hypotenuse." /></li>
            <li><RichText text="The hypotenuse is always the longest side because it lies opposite the largest angle." /></li>
            <li><RichText text="Opposite and adjacent depend on the reference angle and swap when you change it. The hypotenuse is always across from the right angle." /></li>
            <li><RichText text="The acute angles are complementary: $A + B = 90^\\circ$." /></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
