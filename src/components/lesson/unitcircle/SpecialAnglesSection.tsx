"use client";

import { useState } from "react";
import { UnitCircleFigure } from "@/components/graph/UnitCircleFigure";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  SPECIAL_ANGLES,
  formatUnitNumber,
  symmetryNote,
  trigSnapshot,
} from "@/lib/unitCircle";

function TriangleRow({
  label,
  tex,
  color,
}: {
  label: string;
  tex: string;
  color: string;
}) {
  return (
    <div className="uc-tri-row">
      <span className="uc-tri-row-dot" style={{ background: color }} aria-hidden="true" />
      <span className="uc-tri-row-label">{label}</span>
      <span className="uc-tri-row-tex"><Tex>{tex}</Tex></span>
    </div>
  );
}

function ThirtySixtyFigure() {
  return (
    <svg
      viewBox="0 0 320 285"
      className="uc-fig uc-triangle-fig"
      role="img"
      aria-label="An equilateral triangle of side 2 split in half by an altitude. The highlighted half is a 30-60-90 right triangle with hypotenuse 2, short leg 1, and long leg square root of 3. The angle at the bottom left is 60 degrees and the top half-angle is 30 degrees."
    >
      <polygon points="45,235 275,235 160,36" fill="rgba(126, 166, 255, 0.06)" stroke="#8fb4ff" strokeWidth={2} strokeLinejoin="round" />
      <polygon points="45,235 160,235 160,36" fill="rgba(95, 168, 255, 0.18)" stroke="#5fa8ff" strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={160} y1={36} x2={160} y2={235} stroke="#ffb547" strokeWidth={2.4} strokeDasharray="6 5" />
      <path d="M 148 235 L 148 223 L 160 223" fill="none" stroke="#b8c6e2" strokeWidth={1.4} />
      <path d="M 64 235 A 20 20 0 0 1 55 217" fill="none" stroke="#c9a6ff" strokeWidth={1.8} />
      <path d="M 160 56 A 20 20 0 0 0 150 40" fill="none" stroke="#c9a6ff" strokeWidth={1.8} />
      <text x={84} y={222} fontSize={12} fontWeight={750} fill="#c9a6ff" className="uc-fig-halo">60°</text>
      <text x={171} y={65} fontSize={12} fontWeight={750} fill="#c9a6ff" className="uc-fig-halo">30°</text>
      <text x={93} y={130} textAnchor="end" fontSize={13} fontWeight={750} fill="#8fb4ff" className="uc-fig-halo">2</text>
      <text x={102} y={253} textAnchor="middle" fontSize={12.5} fontWeight={750} fill="#5fa8ff" className="uc-fig-halo">1</text>
      <text x={218} y={253} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#93a6c8" className="uc-fig-halo">1</text>
      <text x={171} y={147} fontSize={13} fontWeight={750} fill="#ffb547" className="uc-fig-halo">√3</text>
      <text x={34} y={254} fontSize={12} fontWeight={750} fill="#eef3ff" className="uc-fig-halo">A</text>
      <text x={282} y={254} fontSize={12} fontWeight={750} fill="#eef3ff" className="uc-fig-halo">B</text>
      <text x={160} y={25} textAnchor="middle" fontSize={12} fontWeight={750} fill="#eef3ff" className="uc-fig-halo">C</text>
      <text x={160} y={273} textAnchor="middle" fontSize={11} fontWeight={700} fill="#93a6c8" className="uc-fig-halo">D</text>
    </svg>
  );
}

function FortyFiveFigure() {
  return (
    <svg
      viewBox="0 0 320 275"
      className="uc-fig uc-triangle-fig"
      role="img"
      aria-label="A unit square of side 1 split by its diagonal. The highlighted half is a 45-45-90 right triangle with legs 1 and 1 and hypotenuse square root of 2. Both acute angles are 45 degrees."
    >
      <rect x={55} y={55} width={165} height={165} fill="rgba(126, 166, 255, 0.04)" stroke="rgba(143, 180, 255, 0.45)" strokeWidth={1.6} strokeDasharray="5 5" />
      <polygon points="55,220 220,220 220,55" fill="rgba(255, 181, 71, 0.16)" stroke="#5fa8ff" strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={55} y1={220} x2={220} y2={55} stroke="#ffb547" strokeWidth={2.4} strokeDasharray="6 5" />
      <path d="M 207 220 L 207 207 L 220 207" fill="none" stroke="#b8c6e2" strokeWidth={1.4} />
      <path d="M 77 220 A 22 22 0 0 0 70.5 204.5" fill="none" stroke="#c9a6ff" strokeWidth={1.8} />
      <path d="M 220 75 A 20 20 0 0 0 205 82" fill="none" stroke="#c9a6ff" strokeWidth={1.8} />
      <text x={84} y={207} fontSize={12} fontWeight={750} fill="#c9a6ff" className="uc-fig-halo">45°</text>
      <text x={184} y={76} fontSize={12} fontWeight={750} fill="#c9a6ff" className="uc-fig-halo">45°</text>
      <text x={137} y={242} textAnchor="middle" fontSize={13} fontWeight={750} fill="#8fb4ff" className="uc-fig-halo">1</text>
      <text x={233} y={143} fontSize={13} fontWeight={750} fill="#8fb4ff" className="uc-fig-halo">1</text>
      <text x={119} y={127} textAnchor="end" fontSize={13} fontWeight={750} fill="#ffb547" className="uc-fig-halo">√2</text>
      <text x={42} y={238} fontSize={12} fontWeight={750} fill="#eef3ff" className="uc-fig-halo">A</text>
      <text x={228} y={238} fontSize={12} fontWeight={750} fill="#eef3ff" className="uc-fig-halo">B</text>
      <text x={228} y={50} fontSize={12} fontWeight={750} fill="#eef3ff" className="uc-fig-halo">C</text>
      <text x={42} y={50} fontSize={12} fontWeight={750} fill="#eef3ff" className="uc-fig-halo">D</text>
    </svg>
  );
}

export function SpecialAnglesSection() {
  const [selectedDeg, setSelectedDeg] = useState(30);
  const row = SPECIAL_ANGLES.find((item) => item.deg === selectedDeg) ?? SPECIAL_ANGLES[0];
  const snap = trigSnapshot(selectedDeg);
  const refLabel = snap.refDeg > 0.001 ? `${formatUnitNumber(snap.refDeg, 2)}°` : null;
  const exactPairTex = `\\left(${row.cosTex},\\; ${row.sinTex}\\right)`;

  return (
    <section className="lesson-section uc-section uc-special-section" aria-labelledby="uc-special-title">
      <header className="part-header">
        <p className="eyebrow">06 — Special Angles and Exact Values</p>
        <h1 id="uc-special-title" className="part-title">Special Angles and Exact Values</h1>
        <p className="part-lead">
          You do not need to memorize seventeen rows. Three right triangles generate every exact
          value on the unit circle; symmetry fills in the rest.
        </p>
      </header>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">Deriving 30° and 60°</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Start with an **equilateral triangle** whose side length is 2. All three angles are $60^\circ$. Cut it in half with an altitude from the top vertex to the midpoint of the base. The altitude is perpendicular to the base, so it creates two congruent **30-60-90 right triangles**." />
          </p>
          <p>
            <RichText text="In each half, the hypotenuse is the original side $2$, and the short leg is half of the base, $1$. The Pythagorean theorem gives the altitude: $1^2 + h^2 = 2^2$, so $h^2 = 3$ and $h = \sqrt{3}$." />
          </p>
        </div>
        <div className="uc-derive-layout">
          <figure className="uc-canvas-card">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Equilateral triangle, split in half</span>
                <p className="uc-canvas-title">Sides 1, √3, 2</p>
              </div>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <ThirtySixtyFigure />
            </div>
            <figcaption className="uc-canvas-hint">
              The highlighted half has angles 30°, 60°, and 90°. The side opposite 30° is 1; the
              side opposite 60° is √3; the hypotenuse is 2.
            </figcaption>
          </figure>
          <div className="uc-derive-copy">
            <h3 className="uc-derive-title">From side lengths to coordinates</h3>
            <p className="uc-derive-text">
              Take the ratios with hypotenuse 2, then scale the triangle so the hypotenuse becomes
              the unit circle radius 1. Dividing every side by 2 gives the coordinates directly.
            </p>
            <TriangleRow label="30°: opposite / hypotenuse" tex="\sin 30^\circ = \dfrac{1}{2}" color="#ffb547" />
            <TriangleRow label="30°: adjacent / hypotenuse" tex="\cos 30^\circ = \dfrac{\sqrt{3}}{2}" color="#5fa8ff" />
            <TriangleRow label="60°: opposite / hypotenuse" tex="\sin 60^\circ = \dfrac{\sqrt{3}}{2}" color="#ffb547" />
            <TriangleRow label="60°: adjacent / hypotenuse" tex="\cos 60^\circ = \dfrac{1}{2}" color="#5fa8ff" />
            <div className="uc-coord-callout">
              <span className="uc-coord-callout-label">On the unit circle</span>
              <div className="uc-coord-callout-row">
                <span>30°:</span>
                <Tex>{"\\left(\\dfrac{\\sqrt{3}}{2},\\; \\dfrac{1}{2}\\right)"}</Tex>
              </div>
              <div className="uc-coord-callout-row">
                <span>60°:</span>
                <Tex>{"\\left(\\dfrac{1}{2},\\; \\dfrac{\\sqrt{3}}{2}\\right)"}</Tex>
              </div>
            </div>
            <p className="uc-small-note">
              On the unit circle, cos θ is the x-coordinate and sin θ is the y-coordinate, so the
              coordinates are (cos θ, sin θ). Notice that 30° and 60° swap their coordinates.
            </p>
          </div>
        </div>
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Deriving 45°</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Now cut a **unit square** — a square with side length 1 — along its diagonal. The diagonal splits the square into two congruent **45-45-90 right triangles**. Each acute angle is half of $90^\circ$, so each is $45^\circ$." />
          </p>
          <p>
            <RichText text="The legs are both $1$. By the Pythagorean theorem, the diagonal is $\sqrt{1^2 + 1^2} = \sqrt{2}$. For the $45^\circ$ angle, opposite and adjacent are both $1$ and the hypotenuse is $\sqrt{2}$:" />
          </p>
        </div>
        <div className="uc-derive-layout">
          <figure className="uc-canvas-card">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Half of a unit square</span>
                <p className="uc-canvas-title">Legs 1 and 1, hypotenuse √2</p>
              </div>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <FortyFiveFigure />
            </div>
            <figcaption className="uc-canvas-hint">
              Both legs are 1 and both acute angles are 45°. The diagonal, which is the hypotenuse,
              has length √2.
            </figcaption>
          </figure>
          <div className="uc-derive-copy">
            <h3 className="uc-derive-title">Why the coordinates involve √2/2</h3>
            <div className="uc-frac-line">
              <Tex display>{"\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}"}</Tex>
            </div>
            <p className="uc-derive-text">
              To put this triangle on the unit circle, divide every side by the hypotenuse √2. That
              makes the hypotenuse 1 and both legs <Tex>{"\\dfrac{1}{\\sqrt{2}}"}</Tex>.
            </p>
            <div className="uc-rationalize">
              <span className="uc-rationalize-label">Rationalise the denominator</span>
              <Tex display>{"\\dfrac{1}{\\sqrt{2}} \\times \\dfrac{\\sqrt{2}}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}"}</Tex>
              <p className="uc-small-note">
                Multiplying by √2/√2 does not change the value. It writes the answer without a
                square root in the denominator, and it is the standard exact form.
              </p>
            </div>
            <div className="uc-coord-callout">
              <span className="uc-coord-callout-label">On the unit circle</span>
              <div className="uc-coord-callout-row">
                <span>45°:</span>
                <Tex>{"\\left(\\dfrac{\\sqrt{2}}{2},\\; \\dfrac{\\sqrt{2}}{2}\\right)"}</Tex>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part C */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part C</span>
          <h2 className="block-title">The exact-value table</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Every special angle on the unit circle comes from one of those two triangles, placed in the correct quadrant. The **reference angle** fixes the size of the coordinates; the **quadrant** fixes their signs. Select any angle to see its point, its exact coordinates, and the symmetry that produces them." />
          </p>
        </div>

        <div className="uc-special-layout">
          <div className="uc-special-sticky">
            <figure className="uc-canvas-card">
              <div className="diagram-head">
                <div>
                  <span className="canvas-eyebrow">Selected special angle</span>
                  <p className="uc-canvas-title">{row.deg}° = <Tex>{row.radTex}</Tex></p>
                </div>
                <span className="uc-canvas-badge">{snap.axis ? "On an axis" : snap.quadrantLabel.replace("Quadrant ", "Q")}</span>
              </div>
              <div className="dark-canvas uc-canvas-inner">
                <UnitCircleFigure
                  angleDeg={selectedDeg}
                  showTriangle
                  showSpecialTicks
                  showReference
                  referenceLabel={refLabel}
                  arcLabel={row.deg === 360 ? null : `${row.deg}°`}
                  pointLabel="P"
                  legLabels={snap.axis ? null : { x: "x", y: "y", radius: "1" }}
                  ariaLabel={`The unit circle with the special angle ${row.deg} degrees highlighted. Point P is at (${formatUnitNumber(row.cos, 4)}, ${formatUnitNumber(row.sin, 4)}), and the reference angle is ${formatUnitNumber(snap.refDeg, 2)} degrees.`}
                />
              </div>
              <figcaption className="uc-canvas-hint">
                Small dots mark the special angles. The violet dashed wedge is the reference angle.
              </figcaption>
            </figure>

            <div className="uc-selected-card" aria-live="polite">
              <div className="uc-selected-head">
                <span className="uc-selected-label">Selected: {row.deg}°</span>
                <span className="uc-selected-rad"><Tex>{row.radTex}</Tex></span>
              </div>
              <div className="uc-selected-exact">
                <span className="uc-selected-exact-label">Exact coordinates</span>
                <div aria-label={`cosine equals ${row.cosSpoken}, sine equals ${row.sinSpoken}`}>
                  <Tex display>{exactPairTex}</Tex>
                </div>
                <span className="uc-selected-decimal">
                  ≈ ({formatUnitNumber(row.cos, 4)}, {formatUnitNumber(row.sin, 4)})
                </span>
              </div>
              <dl className="uc-selected-facts">
                <div><dt>Quadrant</dt><dd>{snap.quadrantLabel}</dd></div>
                <div><dt>Reference angle</dt><dd>{formatUnitNumber(snap.refDeg, 2)}°</dd></div>
                <div><dt>cos θ</dt><dd>{row.cosSpoken}</dd></div>
                <div><dt>sin θ</dt><dd>{row.sinSpoken}</dd></div>
                <div><dt>tan θ</dt><dd>{row.tanSpoken}</dd></div>
              </dl>
              <p className="uc-symmetry-note">{symmetryNote(selectedDeg)}</p>
            </div>
          </div>

          <div className="uc-special-table-card">
            <div className="uc-special-table-head">
              <h3 className="panel-title">Special angles from 0° to 360°</h3>
              <p className="uc-small-note">
                Click a row or an angle button to highlight its point on the unit circle.
              </p>
            </div>
            <div className="table-scroll">
              <table className="uc-special-table">
                <caption className="sr-only">
                  Exact values of cosine, sine, and tangent for special angles from 0 degrees to 360 degrees.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Angle</th>
                    <th scope="col">Radians</th>
                    <th scope="col"><Tex>{"\\cos\\theta"}</Tex></th>
                    <th scope="col"><Tex>{"\\sin\\theta"}</Tex></th>
                    <th scope="col"><Tex>{"\\tan\\theta"}</Tex></th>
                  </tr>
                </thead>
                <tbody>
                  {SPECIAL_ANGLES.map((item) => {
                    const selected = item.deg === selectedDeg;
                    return (
                      <tr
                        key={item.id}
                        className={selected ? "is-selected" : undefined}
                        onClick={() => setSelectedDeg(item.deg)}
                      >
                        <th scope="row">
                          <button
                            type="button"
                            className="uc-angle-row-btn"
                            aria-pressed={selected}
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedDeg(item.deg);
                            }}
                          >
                            {item.deg}°
                          </button>
                        </th>
                        <td><Tex>{item.radTex}</Tex></td>
                        <td>
                          <span className="sr-only">cosine of {item.deg} degrees is {item.cosSpoken}</span>
                          <span aria-hidden="true"><Tex>{item.cosTex}</Tex></span>
                        </td>
                        <td>
                          <span className="sr-only">sine of {item.deg} degrees is {item.sinSpoken}</span>
                          <span aria-hidden="true"><Tex>{item.sinTex}</Tex></span>
                        </td>
                        <td>
                          <span className="sr-only">tangent of {item.deg} degrees is {item.tanSpoken}</span>
                          <span aria-hidden="true"><Tex>{item.tanTex}</Tex></span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="uc-symmetry-legend">
              <div className="uc-symmetry-item"><span className="uc-sym-x" aria-hidden="true">← →</span><p><strong>Quadrant II:</strong> reflect across the y-axis. x changes sign; y keeps its sign.</p></div>
              <div className="uc-symmetry-item"><span className="uc-sym-o" aria-hidden="true">↔</span><p><strong>Quadrant III:</strong> reflect through the origin. Both x and y change sign.</p></div>
              <div className="uc-symmetry-item"><span className="uc-sym-y" aria-hidden="true">↑ ↓</span><p><strong>Quadrant IV:</strong> reflect across the x-axis. x keeps its sign; y changes sign.</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
