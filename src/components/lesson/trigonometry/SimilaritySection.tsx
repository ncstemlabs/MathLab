"use client";

import { useState, type CSSProperties } from "react";
import { fitTriangleScale, RightTriangleDiagram } from "@/components/graph/RightTriangleDiagram";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { formatRatio, formatValue, rightFromHypAngle, similarPair } from "@/lib/trig";

const STATIC_PAIR = similarPair(35, 5, 1.6)!;

function PairFigure({
  angle,
  firstHyp,
  scale,
  ariaPrefix,
}: {
  angle: number;
  firstHyp: number;
  scale: number;
  ariaPrefix: string;
}) {
  const first = rightFromHypAngle(firstHyp, angle)!;
  const second = rightFromHypAngle(firstHyp * scale, angle)!;
  // Both canvases share one scale, set by the larger triangle, so Triangle 2
  // is visibly larger than Triangle 1 in proportion to the scale factor.
  const sharedScale = fitTriangleScale(second.a, second.b, 440, 280);
  return (
    <div className="trig-pair" role="group" aria-label={`${ariaPrefix}: two similar right triangles at different sizes, sharing the angle ${angle} degrees. Triangle 2 is ${formatValue(scale, 2)} times as large as Triangle 1.`}>
      <figure className="trig-pair-item">
        <figcaption className="trig-pair-caption">Triangle 1 · θ = {angle}° · size ×1</figcaption>
        <RightTriangleDiagram
          a={first.a}
          b={first.b}
          reference="A"
          highlight={{ opposite: true, adjacent: true, hypotenuse: true }}
          sideText={{ a: formatValue(first.a, 2), b: formatValue(first.b, 2), c: formatValue(first.c, 2) }}
          angleText={{ A: null, B: null }}
          vertexLabels={{ A: null, B: null, C: null }}
          width={440}
          height={280}
          fixedScale={sharedScale}
          ariaLabel={`Smaller right triangle with reference angle ${angle} degrees, opposite side ${formatValue(first.a, 2)}, adjacent side ${formatValue(first.b, 2)}, and hypotenuse ${formatValue(first.c, 2)}.`}
        />
      </figure>
      <figure className="trig-pair-item">
        <figcaption className="trig-pair-caption">Triangle 2 · θ = {angle}° · size ×{formatValue(scale, 2)}</figcaption>
        <RightTriangleDiagram
          a={second.a}
          b={second.b}
          reference="A"
          highlight={{ opposite: true, adjacent: true, hypotenuse: true }}
          sideText={{ a: formatValue(second.a, 2), b: formatValue(second.b, 2), c: formatValue(second.c, 2) }}
          angleText={{ A: null, B: null }}
          vertexLabels={{ A: null, B: null, C: null }}
          width={440}
          height={280}
          fixedScale={sharedScale}
          ariaLabel={`Larger right triangle with reference angle ${angle} degrees, opposite side ${formatValue(second.a, 2)}, adjacent side ${formatValue(second.b, 2)}, and hypotenuse ${formatValue(second.c, 2)}.`}
        />
      </figure>
    </div>
  );
}

export function SimilaritySection() {
  const [angle, setAngle] = useState(35);
  const [scale, setScale] = useState(1.6);

  const { first, second } = similarPair(angle, 5, scale)!;
  const anglePct = ((angle - 20) / 50) * 100;
  const scalePct = ((scale - 1.2) / 1) * 100;

  const rows = [
    {
      id: "sin",
      ratio: "Opposite / Hypotenuse",
      name: "sin θ",
      t1Num: first.a,
      t1Den: first.c,
      t2Num: second.a,
      t2Den: second.c,
      t1: first.a / first.c,
      t2: second.a / second.c,
    },
    {
      id: "cos",
      ratio: "Adjacent / Hypotenuse",
      name: "cos θ",
      t1Num: first.b,
      t1Den: first.c,
      t2Num: second.b,
      t2Den: second.c,
      t1: first.b / first.c,
      t2: second.b / second.c,
    },
    {
      id: "tan",
      ratio: "Opposite / Adjacent",
      name: "tan θ",
      t1Num: first.a,
      t1Den: first.b,
      t2Num: second.a,
      t2Den: second.b,
      t1: first.a / first.b,
      t2: second.a / second.b,
    },
  ];

  return (
    <section className="lesson-section trig-section" aria-labelledby="similarity-title">
      <header className="part-header">
        <p className="eyebrow">03 — Similar Triangles and Ratios</p>
        <h1 id="similarity-title" className="part-title">Similar Triangles and Ratios</h1>
        <p className="part-lead">
          Why can one number describe an angle no matter how big the triangle is? The answer is
          similarity: triangles with the same angles always have proportional sides.
        </p>
      </header>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">What makes two triangles similar?</h2>
        </div>

        <p className="prose">
          Two triangles are <strong>similar</strong> when they have the same shape but not
          necessarily the same size. One is a scaled copy of the other. For triangles, it is enough
          to check the angles:
        </p>

        <div className="trig-component-grid trig-component-grid-2">
          <div className="component-card">
            <span className="component-symbol">∠</span>
            <p className="component-name">Corresponding angles are equal</p>
            <p className="component-desc">
              Each angle in one triangle matches an angle in the other with the same measure. In
              right triangles, sharing one acute angle is enough: the right angles match, so the
              third angles must match too (both equal 90° minus the shared angle).
            </p>
          </div>
          <div className="component-card">
            <span className="component-symbol">×k</span>
            <p className="component-name">Corresponding sides are proportional</p>
            <p className="component-desc">
              Each side of one triangle is the same multiple <Tex>{"k"}</Tex> of the matching side
              in the other. The scale factor <Tex>{"k"}</Tex> is the same for all three pairs of
              corresponding sides.
            </p>
          </div>
        </div>

        <div className="info-card">
          <span className="pill pill-accent">Corresponding parts</span>
          <h3 className="panel-title">The same three ratios in both triangles</h3>
          <p className="rule-text">
            <RichText text="Both triangles below share the acute angle $\theta = 35^\circ$. Their right angles are both $90^\circ$, so their third angles are both $55^\circ$. That makes them similar (AA similarity). Sides opposite equal angles correspond: the amber opposite sides match, the blue adjacent sides match, and the green hypotenuses match." />
          </p>
          <div className="dark-canvas trig-static-pair">
            <PairFigure angle={35} firstHyp={5} scale={1.6} ariaPrefix="Static similar triangle pair" />
          </div>
          <div className="equation-strip">
            <Tex display>
              {`\\frac{a_2}{a_1} = \\frac{${formatValue(STATIC_PAIR.second.a, 2)}}{${formatValue(STATIC_PAIR.first.a, 2)}} \\approx 1.6, \\quad \\frac{b_2}{b_1} = \\frac{${formatValue(STATIC_PAIR.second.b, 2)}}{${formatValue(STATIC_PAIR.first.b, 2)}} \\approx 1.6, \\quad \\frac{c_2}{c_1} = \\frac{${formatValue(STATIC_PAIR.second.c, 2)}}{${formatValue(STATIC_PAIR.first.c, 2)}} = 1.6`}
            </Tex>
          </div>
          <p className="trig-worked-note">
            Every corresponding side grew by the same factor, 1.6. The angles did not change.
          </p>
        </div>
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Discovering ratios that stay constant</h2>
        </div>

        <p className="prose">
          Change the angle <Tex>{"\\theta"}</Tex> or the size of Triangle 2 below. Watch the side
          lengths, then watch the three ratios. The angle controls the ratios; the size does not.
        </p>

        <div className="trig-sim-grid">
          <div className="dark-canvas trig-canvas-card">
            <div className="diagram-head">
              <span className="canvas-eyebrow">Similar triangle experiment</span>
              <span className="canvas-badge">Same θ, different size</span>
            </div>
            <PairFigure angle={angle} firstHyp={5} scale={scale} ariaPrefix="Interactive similar triangle pair" />
            <p className="trig-canvas-hint">
              Both triangles keep the same acute angle θ. Only their sizes differ.
            </p>
          </div>

          <div className="trig-side-stack">
            <div className="lab-controls">
              <div className="slider-row">
                <div className="slider-head">
                  <div className="slider-name">
                    <span className="slider-letter">θ</span>
                    <span className="slider-hint">Shared acute angle</span>
                  </div>
                  <span className="slider-value" aria-hidden="true">{angle}°</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound" aria-hidden="true">20°</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={20}
                    max={70}
                    step={1}
                    value={angle}
                    aria-label="Shared acute angle theta in degrees"
                    aria-valuetext={`${angle} degrees`}
                    onChange={(event) => setAngle(Number(event.target.value))}
                    style={{ "--slider-pct": `${anglePct}%` } as CSSProperties}
                  />
                  <span className="slider-bound" aria-hidden="true">70°</span>
                </div>
              </div>

              <div className="slider-row">
                <div className="slider-head">
                  <div className="slider-name">
                    <span className="slider-letter">k</span>
                    <span className="slider-hint">Scale factor of Triangle 2</span>
                  </div>
                  <span className="slider-value" aria-hidden="true">×{formatValue(scale, 2)}</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound" aria-hidden="true">×1.2</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={1.2}
                    max={2.2}
                    step={0.1}
                    value={scale}
                    aria-label="Scale factor of the second triangle"
                    aria-valuetext={`Times ${formatValue(scale, 2)}`}
                    onChange={(event) => setScale(Number(event.target.value))}
                    style={{ "--slider-pct": `${scalePct}%` } as CSSProperties}
                  />
                  <span className="slider-bound" aria-hidden="true">×2.2</span>
                </div>
              </div>

              <div className="trig-pair-readout" aria-live="polite">
                <div>
                  <span className="trig-pair-readout-label">Triangle 1 (c₁ = 5)</span>
                  <span className="trig-pair-readout-value">
                    a₁ = {formatValue(first.a, 2)} · b₁ = {formatValue(first.b, 2)}
                  </span>
                </div>
                <div>
                  <span className="trig-pair-readout-label">Triangle 2 (c₂ = {formatValue(second.c, 2)})</span>
                  <span className="trig-pair-readout-value">
                    a₂ = {formatValue(second.a, 2)} · b₂ = {formatValue(second.b, 2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="trig-ratio-card">
              <p className="trig-calc-title">The three ratios for θ = {angle}°</p>
              <table className="trig-ratio-table">
                <thead>
                  <tr>
                    <th scope="col">Ratio</th>
                    <th scope="col">Triangle 1</th>
                    <th scope="col">Triangle 2</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <th scope="row">
                        <span className="trig-ratio-name">{row.ratio}</span>
                        <span className="trig-ratio-tag">{row.name}</span>
                      </th>
                      <td>
                        <span className="trig-ratio-frac">{formatValue(row.t1Num, 2)} / {formatValue(row.t1Den, 2)}</span>
                        <strong>{formatRatio(row.t1, 4)}</strong>
                      </td>
                      <td>
                        <span className="trig-ratio-frac">{formatValue(row.t2Num, 2)} / {formatValue(row.t2Den, 2)}</span>
                        <strong>{formatRatio(row.t2, 4)}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="trig-calc-note">
                Move the size slider <Tex>{"k"}</Tex>: every side changes, yet each ratio stays the
                same. Move the angle slider <Tex>{"\\theta"}</Tex>: every ratio changes together.
              </p>
            </div>
          </div>
        </div>

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">∴</span>
          <div>
            <p className="callout-title">The ratio depends on the angle, not on the size</p>
            <p className="callout-text">
              <RichText text="For a fixed acute angle $\theta$, every right triangle with that angle is similar to every other one. Proportional sides then force the ratios Opposite / Hypotenuse, Adjacent / Hypotenuse, and Opposite / Adjacent to be the same in all of them. Because each ratio is determined by the angle alone, we give the ratios names:" />
            </p>
            <div className="trig-formula-chips">
              <span className="geo-formula-chip"><Tex>{"\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}"}</Tex></span>
              <span className="geo-formula-chip"><Tex>{"\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}"}</Tex></span>
              <span className="geo-formula-chip"><Tex>{"\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}"}</Tex></span>
            </div>
            <p className="callout-text">
              This is the foundation of trigonometry: <strong>sine, cosine, and tangent are ratios
              determined by an angle</strong>. Double the triangle and nothing changes except the
              scale.
            </p>
          </div>
        </div>

        <div className="summary-panel">
          <h3 className="summary-title">Key ideas from Similar Triangles and Ratios</h3>
          <ul className="summary-list">
            <li><RichText text="Similar triangles have equal corresponding angles and proportional corresponding sides. One common scale factor links every pair of corresponding sides." /></li>
            <li><RichText text="All right triangles with the same acute angle $\theta$ are similar, because they also share the right angle and therefore the third angle." /></li>
            <li><RichText text="For a fixed $\theta$, the ratios opposite/hypotenuse, adjacent/hypotenuse, and opposite/adjacent stay constant at every size. Those constants are $\sin\theta$, $\cos\theta$, and $\tan\theta$." /></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
