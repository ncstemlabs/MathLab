"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { QuickCheck, SectionHeader, ShortAnswerCheck } from "@/components/lesson/stats/ui";
import { circleMetrics, formatMeasure, formatNumber } from "@/lib/circles";
import { AreaRearrangeDemo } from "./AreaRearrange";
import { C, polarSvg, type SvgPoint } from "./visual";

/* --------------------------------------------------------------------------
   B — Circumference
   -------------------------------------------------------------------------- */

const CIRCLE_CENTER: SvgPoint = { x: 118, y: 128 };
const MAX_R = 5;

function CircumferenceRatioVisual({ radius }: { radius: number }) {
  const metrics = circleMetrics(radius);
  if (!metrics) return null;
  const rPx = radius * 19;
  const d = metrics.diameter;
  const c = metrics.circumference;
  const barScale = 9.4;
  const dWidth = d * barScale;
  const cWidth = c * barScale;
  const barX = 238;
  const dY = 84;
  const cY = 148;
  const radiusEnd = polarSvg(CIRCLE_CENTER, rPx, 35);
  const diameterLeft = polarSvg(CIRCLE_CENTER, rPx, 180);
  const diameterRight = polarSvg(CIRCLE_CENTER, rPx, 0);
  const ratio = c / d;

  return (
    <svg
      viewBox="0 0 660 250"
      className="ci-circ-svg"
      role="img"
      aria-label={`Circle of radius ${formatNumber(radius)} with diameter ${formatNumber(d)} and circumference ${formatNumber(c)}. The circumference is ${formatNumber(ratio, 5)} diameters long, which is pi.`}
    >
      <circle cx={CIRCLE_CENTER.x} cy={CIRCLE_CENTER.y} r={rPx} fill="rgba(95,168,255,0.08)" stroke={C.blue} strokeWidth={2.8} />
      <line x1={CIRCLE_CENTER.x} y1={CIRCLE_CENTER.y} x2={diameterLeft.x} y2={diameterLeft.y} stroke={C.green} strokeWidth={2.2} strokeDasharray="6 4" />
      <line x1={CIRCLE_CENTER.x} y1={CIRCLE_CENTER.y} x2={diameterRight.x} y2={diameterRight.y} stroke={C.green} strokeWidth={2.2} strokeDasharray="6 4" />
      <line x1={CIRCLE_CENTER.x} y1={CIRCLE_CENTER.y} x2={radiusEnd.x} y2={radiusEnd.y} stroke={C.amber} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={CIRCLE_CENTER.x} cy={CIRCLE_CENTER.y} r={4.5} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
      <text x={CIRCLE_CENTER.x - 10} y={CIRCLE_CENTER.y + 18} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.edge}>O</text>
      <text x={(CIRCLE_CENTER.x + radiusEnd.x) / 2 + 8} y={(CIRCLE_CENTER.y + radiusEnd.y) / 2 - 8} fontSize={12.5} fontWeight={700} fill={C.amber}>
        r = {formatNumber(radius)}
      </text>
      <text x={CIRCLE_CENTER.x} y={CIRCLE_CENTER.y - rPx - 16} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.green}>
        d = {formatNumber(d)}
      </text>

      <text x={barX} y={dY - 10} fontSize={12.5} fontWeight={700} fill={C.green}>
        diameter d
      </text>
      <rect x={barX} y={dY} width={dWidth} height={14} rx={5} fill="rgba(61,220,151,0.28)" stroke={C.green} strokeWidth={1.6} />
      <text x={barX + dWidth + 10} y={dY + 12} fontSize={12.5} fontWeight={700} fill={C.green}>
        {formatNumber(d)}
      </text>

      <text x={barX} y={cY - 12} fontSize={12.5} fontWeight={700} fill={C.amber}>
        circumference C, unrolled
      </text>
      <rect x={barX} y={cY} width={cWidth} height={20} rx={7} fill="rgba(255,181,71,0.26)" stroke={C.amber} strokeWidth={2} />
      {[1, 2, 3].map((k) => {
        const x = barX + k * dWidth;
        if (x > barX + cWidth) return null;
        return (
          <g key={k}>
            <line x1={x} y1={cY - 5} x2={x} y2={cY + 25} stroke={C.edge} strokeWidth={1.5} strokeDasharray="3 3" />
            <text x={x} y={cY + 40} textAnchor="middle" fontSize={11.5} fontWeight={650} fill={C.soft}>
              {k}d
            </text>
          </g>
        );
      })}
      <line x1={barX + 3 * dWidth} y1={cY + 10} x2={barX + cWidth} y2={cY + 10} stroke={C.pink} strokeWidth={3} />
      <text x={barX + cWidth + 10} y={cY + 15} fontSize={13} fontWeight={750} fill={C.amber}>
        C ≈ 3.14159 × d
      </text>
      <text x={barX} y={cY + 66} fontSize={12} fill={C.soft}>
        The extra piece after 3 diameters is about 0.14159 of a diameter.
      </text>
      <text x={barX} y={cY + 84} fontSize={12} fill={C.soft}>
        That constant ratio is π.
      </text>
    </svg>
  );
}

export function CircumferenceSection() {
  const [radius, setRadius] = useState(4);
  const examples = [
    { given: "r = 7 cm", working: "C = 2π(7) = 14π", exact: "14π cm", approx: "43.98 cm" },
    { given: "d = 20 m", working: "C = π(20) = 20π", exact: "20π m", approx: "62.83 m" },
    { given: "r = 2.5 in", working: "C = 2π(2.5) = 5π", exact: "5π in", approx: "15.71 in" },
  ];

  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-circ-title">
      <SectionHeader
        id="ci-circ-title"
        eyebrow="02 — Understand"
        title="Circumference"
        lead="The circumference is the distance all the way around a circle. For every circle in the universe, circumference divided by diameter gives the same number: π."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Distance around a circle</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Imagine wrapping a string once around a circular lid, then straightening the string. Its length is the **circumference** $C$. If you measure the diameter $d$ and divide, you always get about $3.14159$: this constant ratio is $\pi$.`} />
          </p>
        </div>

        <div className="ci-formula-pair">
          <div className="info-card ci-formula-card">
            <span className="pill pill-accent">Radius form</span>
            <div className="ci-formula-display"><Tex display>{"C = 2\\pi r"}</Tex></div>
            <p className="sd-small-note">Use this when you know the radius: the distance from the centre to the edge.</p>
          </div>
          <div className="info-card ci-formula-card">
            <span className="pill pill-accent">Diameter form</span>
            <div className="ci-formula-display"><Tex display>{"C = \\pi d"}</Tex></div>
            <p className="sd-small-note">Use this when you know the diameter: the distance across the circle through the centre.</p>
          </div>
        </div>

        <div className="info-card ci-why-card">
          <h3 className="panel-title">Why the two formulas are equivalent</h3>
          <div className="ci-why-steps">
            <div className="ci-why-step">
              <span className="ci-step-num">1</span>
              <p className="sd-small-note">A diameter is made of two radii going in opposite directions.</p>
              <Tex>{"d = 2r"}</Tex>
            </div>
            <div className="ci-why-step">
              <span className="ci-step-num">2</span>
              <p className="sd-small-note">The ratio of circumference to diameter is always π.</p>
              <Tex>{"\\dfrac{C}{d} = \\pi"}</Tex>
            </div>
            <div className="ci-why-step">
              <span className="ci-step-num">3</span>
              <p className="sd-small-note">Multiply both sides by d, then substitute d = 2r.</p>
              <Tex>{"C = \\pi d = \\pi(2r) = 2\\pi r"}</Tex>
            </div>
          </div>
          <p className="sd-small-note">
            π is an irrational number: its decimal never ends and never repeats. Keep the symbol π when an exact answer is
            requested. Use π ≈ 3.14159 only when you need a decimal approximation.
          </p>
        </div>

        <div className="ci-explore-card">
          <div className="ci-explore-head">
            <div>
              <p className="ci-eyebrow">Try it · The ratio stays the same</p>
              <h3 className="panel-title">Change the radius and watch C ÷ d</h3>
            </div>
            <div className="ci-inline-field">
              <label htmlFor="ci-circ-radius" className="sd-field-label">Radius r = {formatNumber(radius, 1)}</label>
              <input
                id="ci-circ-radius"
                type="range"
                min={1}
                max={MAX_R}
                step={0.5}
                value={radius}
                onChange={(event) => setRadius(Number(event.target.value))}
                className="ci-range"
                data-testid="circ-radius"
              />
            </div>
          </div>
          <div className="dark-canvas ci-diagram-card">
            <CircumferenceRatioVisual radius={radius} />
          </div>
          <div className="ci-ratio-readout" aria-live="polite">
            <span>C = {formatNumber(2 * radius, 2)}π ≈ {formatNumber(2 * Math.PI * radius, 3)}</span>
            <span>d = {formatNumber(2 * radius, 2)}</span>
            <span>C ÷ d ≈ {formatNumber((2 * Math.PI * radius) / (2 * radius), 5)}</span>
          </div>
        </div>

        <div className="ci-example-block">
          <h3 className="panel-title">Worked examples</h3>
          <div className="table-scroll">
            <table className="sd-table ci-table">
              <caption className="sr-only">Circumference worked examples</caption>
              <thead>
                <tr>
                  <th scope="col">Given</th>
                  <th scope="col">Substitute</th>
                  <th scope="col">Exact answer</th>
                  <th scope="col">Approximate answer</th>
                </tr>
              </thead>
              <tbody>
                {examples.map((row) => (
                  <tr key={row.given}>
                    <td className="sd-table-key">{row.given}</td>
                    <td><Tex>{row.working}</Tex></td>
                    <td><Tex>{row.exact}</Tex></td>
                    <td>{row.approx}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            For the first example: <Tex>{"C = 2\\pi(7) = 14\\pi \\approx 14(3.14159) \\approx 43.98\\text{ cm}"}</Tex>.
            For the second: using the diameter directly saves a step, because <Tex>{"C = \\pi d = 20\\pi"}</Tex>.
          </p>
        </div>

        <div className="callout callout-warn ci-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Common mistakes</p>
            <p className="callout-text">
              <RichText text={String.raw`**Using the diameter as r:** if $d = 12$, then $r = 6$, not 12. Substituting 12 for $r$ in $2\pi r$ gives $24\pi$ instead of the correct $12\pi$. **Using $r^2$ for circumference:** squaring is for area, not distance around. **Rounding π too early:** keep $\pi$ until the final decimal, or use several digits so rounding does not build up. **Units:** circumference is a length, so answers use cm, m, or in, never square units.`} />
            </p>
          </div>
        </div>

        <QuickCheck
          label="Quick check · Circumference from diameter"
          prompt="A circular track has diameter $50$ m. What is its circumference in exact form?"
          options={[
            { text: "$25\\pi$ m", feedback: "This uses the radius, 25 m, in $\\pi r$ instead of $2\\pi r$. Circumference with diameter is $C = \\pi d$." },
            { text: "$50\\pi$ m", correct: true, feedback: "Correct. $C = \\pi d = \\pi(50) = 50\\pi$ m, about 157.08 m." },
            { text: "$100\\pi$ m", feedback: "This doubles the diameter. Check: $C = \\pi d = 50\\pi$, not $100\\pi$." },
            { text: "$625\\pi$ m", feedback: "That is the area, $\\pi r^2 = \\pi(25)^2 = 625\\pi$ m². Circumference is a length." },
          ]}
          explanation="The diameter is given, so use $C = \\pi d$: $C = 50\\pi$ m. If you prefer $C = 2\\pi r$, first find $r = 25$ m, then $C = 2\\pi(25) = 50\\pi$ m."
        />

        <ShortAnswerCheck
          label="Short check · Approximate circumference"
          prompt="A circle has radius $9$ cm. Find its circumference in centimetres, rounded to two decimal places. Use $\\pi \\approx 3.14159$."
          answer={56.55}
          tolerance={0.06}
          placeholder="Enter the circumference in cm"
          explanation="C = 2πr = 2π(9) = 18π cm ≈ 18(3.14159) = 56.5486… ≈ 56.55 cm."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   C — Area of a circle
   -------------------------------------------------------------------------- */

export function AreaSection() {
  const areaExamples = [
    { given: "r = 5 cm", working: "A = π(5)² = 25π", exact: "25π cm²", approx: "78.54 cm²" },
    { given: "d = 12 m", working: "r = 6 m; A = π(6)² = 36π", exact: "36π m²", approx: "113.10 m²" },
    { given: "r = 8 in, semicircle", working: "A = ½π(8)² = 32π", exact: "32π in²", approx: "100.53 in²" },
  ];

  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-area-title">
      <SectionHeader
        id="ci-area-title"
        eyebrow="03 — Understand"
        title="Area of a Circle"
        lead="Area measures the amount of flat surface inside the circle. The formula A = πr² comes from cutting the circle into narrow sectors and rearranging them into a shape that approaches a rectangle."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">How much surface is inside a circle?</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Circumference is a one-dimensional length around the edge. **Area** is two-dimensional: it counts how many unit squares fit inside. A circle with radius $r$ has area $A = \pi r^2$. The radius is squared because area depends on a length times a length; for a square of side $r$, that operation gives $r \times r = r^2$.`} />
          </p>
        </div>

        <div className="info-card ci-formula-card ci-formula-card-wide">
          <span className="pill pill-accent">Area formula</span>
          <div className="ci-formula-display"><Tex display>{"A = \\pi r^2"}</Tex></div>
          <p className="sd-small-note">
            Square the radius first, then multiply by π. For example, if <Tex>{"r = 3"}</Tex>, then <Tex>{"A = \\pi(3)^2 = 9\\pi"}</Tex>, not <Tex>{"6\\pi"}</Tex>.
          </p>
        </div>

        <div className="ci-explore-card">
          <div className="ci-explore-head">
            <div>
              <p className="ci-eyebrow">Visual derivation · Why A = πr²</p>
              <h3 className="panel-title">Cut, alternate, and rearrange</h3>
            </div>
          </div>
          <p className="sd-small-note ci-explore-lead">
            Increase the number of sectors to make them narrower. Slide from <strong>Circle</strong> to{" "}
            <strong>Rearrange</strong>. The alternating sectors form an approximate rectangle whose height is a radius and
            whose base is half the circumference.
          </p>
          <AreaRearrangeDemo initialSectors={24} initialProgress={0} testIdPrefix="understand-area" />
          <div className="ci-area-reasoning">
            <div className="info-card ci-reason-card">
              <span className="ci-reason-step">1</span>
              <h4 className="panel-title">Divide</h4>
              <p className="sd-small-note">Cut the circle into many equal sectors. Each sector is a thin slice with two straight sides of length r.</p>
            </div>
            <div className="info-card ci-reason-card">
              <span className="ci-reason-step">2</span>
              <h4 className="panel-title">Rearrange</h4>
              <p className="sd-small-note">Place the sectors alternately pointing up and down. They interlock into a shape close to a rectangle.</p>
            </div>
            <div className="info-card ci-reason-card">
              <span className="ci-reason-step">3</span>
              <h4 className="panel-title">Height approaches r</h4>
              <p className="sd-small-note">The slanted sides are radii. As the sectors become thinner, the sides stand almost vertical, so the height is r.</p>
            </div>
            <div className="info-card ci-reason-card">
              <span className="ci-reason-step">4</span>
              <h4 className="panel-title">Width approaches πr</h4>
              <p className="sd-small-note">Half the arcs lie on top and half on the bottom. Together the top arcs are half the circumference: ½(2πr) = πr.</p>
            </div>
          </div>
          <div className="ci-area-conclusion">
            <Tex display>{"\\text{Area of rectangle} = \\text{base} \\times \\text{height} \\to (\\pi r)(r) = \\pi r^2"}</Tex>
          </div>
        </div>

        <div className="ci-example-block">
          <h3 className="panel-title">Worked examples</h3>
          <div className="table-scroll">
            <table className="sd-table ci-table">
              <caption className="sr-only">Area worked examples</caption>
              <thead>
                <tr>
                  <th scope="col">Given</th>
                  <th scope="col">Substitute</th>
                  <th scope="col">Exact answer</th>
                  <th scope="col">Approximate answer</th>
                </tr>
              </thead>
              <tbody>
                {areaExamples.map((row) => (
                  <tr key={row.given}>
                    <td className="sd-table-key">{row.given}</td>
                    <td><Tex>{row.working}</Tex></td>
                    <td><Tex>{row.exact}</Tex></td>
                    <td>{row.approx}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            For a semicircle, find the whole circle&apos;s area and halve it: <Tex>{"\\tfrac{1}{2}\\pi(8)^2 = 32\\pi"}</Tex>.
            Do not halve the radius; halve the final area.
          </p>
        </div>

        <div className="callout callout-warn ci-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Common mistakes</p>
            <p className="callout-text">
              <RichText text={String.raw`**Using diameter instead of radius:** $A = \pi r^2$ needs the radius. With $d = 10$, use $r = 5$, giving $25\pi$, not $100\pi$. **Squaring the diameter by accident:** if you must use diameter, $A = \pi\left(\frac{d}{2}\right)^2 = \frac{\pi d^2}{4}$. **Forgetting to square:** $2\pi r$ is circumference, not area. **Wrong units:** area uses square units such as cm². **Doubling instead of squaring:** when $r$ doubles, area is multiplied by $2^2 = 4$, not 2.`} />
            </p>
          </div>
        </div>

        <QuickCheck
          label="Quick check · Radius doubled"
          prompt="A circle has radius $3$ cm. A second circle has radius $6$ cm. How many times larger is the area of the second circle?"
          options={[
            { text: "2 times", feedback: "Circumference doubles when the radius doubles, but area depends on $r^2$. Check: the areas are $9\\pi$ and $36\\pi$." },
            { text: "4 times", correct: true, feedback: "Correct. Area is proportional to $r^2$, and $2^2 = 4$. Indeed $36\\pi \\div 9\\pi = 4$." },
            { text: "6 times", feedback: "The new radius is 6, but that is not the area multiplier. Compare areas: $\\pi(6)^2 = 36\\pi$ and $\\pi(3)^2 = 9\\pi$, so the ratio is 4." },
            { text: "8 times", feedback: "Area scales with the square of the radius, not the cube. $2^2 = 4$." },
          ]}
          explanation="The areas are $\\pi(3)^2 = 9\\pi$ and $\\pi(6)^2 = 36\\pi$. The ratio is $36\\pi \\div 9\\pi = 4$. Doubling a length multiplies area by $2^2 = 4$."
        />

        <ShortAnswerCheck
          label="Short check · Area from diameter"
          prompt="A circular table has diameter $10$ ft. Find its area in square feet, rounded to two decimal places. Use $\\pi \\approx 3.14159$."
          answer={78.54}
          tolerance={0.06}
          placeholder="Enter the area in ft²"
          explanation="The radius is 10 ÷ 2 = 5 ft. Then A = πr² = π(5)² = 25π ≈ 25(3.14159) = 78.5398… ≈ 78.54 ft²."
        />
      </div>
    </section>
  );
}
