"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import { QuickCheck, SectionHeader, ShortAnswerCheck } from "@/components/lesson/stats/ui";
import { formatNumber, piForm } from "@/lib/circles";
import { arcPath, C, cornerArcPath, polarSvg, sectorPath, type SvgPoint } from "./visual";

const O: SvgPoint = { x: 280, y: 166 };
const R = 112;
const START = 18;
const END = 132;

function SectorDiagram() {
  const A = polarSvg(O, R, START);
  const B = polarSvg(O, R, END);
  const center = cornerArcPath(O, A, B, 34);
  const arcLabel = polarSvg(O, R + 24, (START + END) / 2);
  const sectorLabel = polarSvg(O, R * 0.6, (START + END) / 2);
  const radiusLabel = polarSvg(O, R * 0.52, END - 14);
  return (
    <svg
      viewBox="0 0 560 340"
      className="ci-static-svg"
      role="img"
      aria-label="A circle with centre O. Two radii bound a shaded sector. The central angle theta is marked at O, the arc between the radii is highlighted, and the region is labelled sector area A."
    >
      <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={C.muted} strokeWidth={2.2} />
      <path d={sectorPath(O, R, START, END)} fill="rgba(95,168,255,0.22)" />
      <path d={arcPath(O, R, START, END)} fill="none" stroke={C.amber} strokeWidth={5.5} strokeLinecap="round" />
      <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke={C.blue} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={O.x} y1={O.y} x2={B.x} y2={B.y} stroke={C.blue} strokeWidth={2.8} strokeLinecap="round" />
      <path d={center.d} fill="none" stroke={C.green} strokeWidth={2.8} />
      <circle cx={O.x} cy={O.y} r={4.8} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={A.x} cy={A.y} r={4.8} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={B.x} cy={B.y} r={4.8} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      <text x={O.x - 13} y={O.y + 19} textAnchor="end" fontSize={13} fontWeight={750} fill={C.edge}>O</text>
      <text x={A.x + 13} y={A.y + 5} fontSize={13} fontWeight={700} fill={C.amber}>A</text>
      <text x={B.x - 14} y={B.y - 2} textAnchor="end" fontSize={13} fontWeight={700} fill={C.amber}>B</text>
      <text x={center.mid.x + 8} y={center.mid.y + 8} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.green}>θ</text>
      <text x={radiusLabel.x + 8} y={radiusLabel.y + 4} fontSize={13.5} fontWeight={750} fill={C.blue}>r</text>
      <text x={arcLabel.x} y={arcLabel.y + 4} textAnchor="middle" fontSize={13} fontWeight={750} fill={C.amber}>arc length s</text>
      <text x={sectorLabel.x} y={sectorLabel.y - 2} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.edge}>sector</text>
      <text x={sectorLabel.x} y={sectorLabel.y + 16} textAnchor="middle" fontSize={12.5} fontWeight={650} fill={C.soft}>area A</text>
      <text x={280} y={326} textAnchor="middle" fontSize={12.5} fill={C.muted}>
        The sector is the same fraction of the circle as θ is of 360°.
      </text>
    </svg>
  );
}

export function SectorsSection() {
  const example = piForm(4 * Math.PI);
  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-sectors-title">
      <SectionHeader
        id="ci-sectors-title"
        eyebrow="07 — Understand"
        title="Sectors and Arc Length"
        lead="A sector is a slice of a circle bounded by two radii and an arc. Arc length and sector area are each the same fraction of the whole circle as the central angle is of a full turn."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">G</span>
          <h2 className="block-title">A slice of the circle</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Think of a pizza cut into equal slices from the centre. Each slice is a **sector**. Its two straight edges are radii, and its curved edge is an **arc**. A $90^\circ$ central angle gives a quarter of the circle; a $60^\circ$ angle gives one sixth; a $180^\circ$ angle gives one half.`} />
          </p>
          <p>
            <RichText text={String.raw`That fraction, $\dfrac{\theta}{360^\circ}$, multiplies both the full circumference and the full area to give the arc length and the sector area.`} />
          </p>
        </div>

        <div className="ci-two-col ci-two-col-wide">
          <div className="dark-canvas ci-diagram-card">
            <SectorDiagram />
          </div>
          <div className="ci-side-stack">
            <div className="info-card ci-formula-card">
              <span className="pill pill-accent">Using degrees</span>
              <div className="ci-formula-display"><Tex display>{"s = \\dfrac{\\theta}{360^\\circ} \\cdot 2\\pi r"}</Tex></div>
              <div className="ci-formula-display"><Tex display>{"A = \\dfrac{\\theta}{360^\\circ} \\cdot \\pi r^2"}</Tex></div>
              <p className="sd-small-note">
                Here θ is in degrees. The fraction θ/360° tells what part of the whole circle you have.
              </p>
            </div>
            <div className="info-card ci-formula-card">
              <span className="pill pill-accent">Using radians</span>
              <div className="ci-formula-display"><Tex display>{"s = r\\theta"}</Tex></div>
              <div className="ci-formula-display"><Tex display>{"A = \\tfrac{1}{2}r^2\\theta"}</Tex></div>
              <p className="sd-small-note">
                <strong>θ must be in radians</strong> for these two formulas. A full turn is 2π radians, so the same fraction is
                θ/(2π). Multiplying by the full circumference 2πr gives s = rθ; multiplying by the full area πr² gives A = ½r²θ.
              </p>
            </div>
          </div>
        </div>

        <div className="table-scroll">
          <table className="sd-table ci-table">
            <caption className="sr-only">Degree and radian circle formulas</caption>
            <thead>
              <tr>
                <th scope="col">Quantity</th>
                <th scope="col">Degrees formula</th>
                <th scope="col">Radians formula</th>
                <th scope="col">Condition</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="sd-table-key">Full circle</td>
                <td><Tex>{"360^\\circ \\leftrightarrow 2\\pi\\text{ rad}"}</Tex></td>
                <td><Tex>{"2\\pi\\text{ rad}"}</Tex></td>
                <td>Same angle, different unit</td>
              </tr>
              <tr>
                <td className="sd-table-key">Arc length</td>
                <td><Tex>{"s = \\dfrac{\\theta}{360^\\circ}(2\\pi r)"}</Tex></td>
                <td><Tex>{"s = r\\theta"}</Tex></td>
                <td>θ in degrees on the left, radians on the right</td>
              </tr>
              <tr>
                <td className="sd-table-key">Sector area</td>
                <td><Tex>{"A = \\dfrac{\\theta}{360^\\circ}(\\pi r^2)"}</Tex></td>
                <td><Tex>{"A = \\tfrac{1}{2}r^2\\theta"}</Tex></td>
                <td>θ in degrees on the left, radians on the right</td>
              </tr>
              <tr>
                <td className="sd-table-key">Fraction of circle</td>
                <td><Tex>{"\\dfrac{\\theta}{360^\\circ}"}</Tex></td>
                <td><Tex>{"\\dfrac{\\theta}{2\\pi}"}</Tex></td>
                <td>Always between 0 and 1 for 0° ≤ θ ≤ 360°</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="callout callout-warn ci-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Degrees or radians? Match the formula</p>
            <p className="callout-text">
              <RichText text={String.raw`Never put a degree value into $s = r\theta$ or $A = \frac{1}{2}r^2\theta$. For example, with $r = 10$ and $\theta = 60$: $s = 10(60) = 600$ is wrong. Convert first: $60^\circ = \frac{\pi}{3}$ radians, so $s = 10\left(\frac{\pi}{3}\right) = \frac{10\pi}{3} \approx 10.47$. The same check works through the degree formula: $\frac{60}{360}(2\pi \cdot 10) = \frac{10\pi}{3}$.`} />
            </p>
          </div>
        </div>

        <div className="ci-example-block">
          <h3 className="panel-title">Worked examples</h3>
          <div className="table-scroll">
            <table className="sd-table ci-table">
              <caption className="sr-only">Arc length and sector area worked examples</caption>
              <thead>
                <tr>
                  <th scope="col">Given</th>
                  <th scope="col">Fraction</th>
                  <th scope="col">Arc length s</th>
                  <th scope="col">Sector area A</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sd-table-key"><Tex>{"r = 12\\text{ cm},\\ \\theta = 60^\\circ"}</Tex></td>
                  <td><Tex>{"\\dfrac{60^\\circ}{360^\\circ} = \\dfrac{1}{6}"}</Tex></td>
                  <td><Tex>{"\\tfrac{1}{6}(24\\pi) = 4\\pi \\approx 12.57\\text{ cm}"}</Tex></td>
                  <td><Tex>{"\\tfrac{1}{6}(144\\pi) = 24\\pi \\approx 75.40\\text{ cm}^2"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key"><Tex>{"r = 10\\text{ m},\\ \\theta = \\dfrac{2\\pi}{3}\\text{ rad} = 120^\\circ"}</Tex></td>
                  <td><Tex>{"\\dfrac{120^\\circ}{360^\\circ} = \\dfrac{1}{3}"}</Tex></td>
                  <td><Tex>{"s = r\\theta = 10\\left(\\tfrac{2\\pi}{3}\\right) = \\tfrac{20\\pi}{3} \\approx 20.94\\text{ m}"}</Tex></td>
                  <td><Tex>{"A = \\tfrac{1}{2}(10)^2\\left(\\tfrac{2\\pi}{3}\\right) = \\tfrac{100\\pi}{3} \\approx 104.72\\text{ m}^2"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key"><Tex>{"r = 6,\\ \\theta = \\dfrac{\\pi}{2}\\text{ rad} = 90^\\circ"}</Tex></td>
                  <td><Tex>{"\\dfrac{90^\\circ}{360^\\circ} = \\dfrac{1}{4}"}</Tex></td>
                  <td><Tex>{"s = 6\\left(\\tfrac{\\pi}{2}\\right) = 3\\pi \\approx 9.42"}</Tex></td>
                  <td><Tex>{"A = \\tfrac{1}{2}(36)\\left(\\tfrac{\\pi}{2}\\right) = 9\\pi \\approx 28.27"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key"><Tex>{"r = 9,\\ s = 6\\pi"}</Tex></td>
                  <td><Tex>{"\\theta = \\dfrac{s}{r} = \\dfrac{6\\pi}{9} = \\dfrac{2\\pi}{3}"}</Tex></td>
                  <td colSpan={2}><Tex>{"\\theta = 120^\\circ"}</Tex> — divide arc length by radius to get the angle in radians, then convert if needed.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            For the first example: half the circumference is <Tex>{"\\pi r = 12\\pi"}</Tex>, and one sixth of <Tex>{"24\\pi"}</Tex> is{" "}
            <Tex>{"4\\pi"}</Tex> ({example.approx} cm). The area is one sixth of <Tex>{"144\\pi"}</Tex>, which is <Tex>{"24\\pi"}</Tex>.
          </p>
        </div>

        <div className="ci-fact-grid">
          <article className="info-card ci-fact-card">
            <h3 className="panel-title">Arc length is a length</h3>
            <p className="sd-small-note">Units are cm, m, or inches. It is a fraction of the circumference 2πr, so it grows linearly with r and with θ.</p>
          </article>
          <article className="info-card ci-fact-card">
            <h3 className="panel-title">Sector area is an area</h3>
            <p className="sd-small-note">Units are cm², m², or in². It is a fraction of πr², so it grows with r² and with θ.</p>
          </article>
          <article className="info-card ci-fact-card">
            <h3 className="panel-title">A semicircle is half</h3>
            <p className="sd-small-note">At θ = 180° = π rad, the fraction is ½. Arc length is πr and sector area is ½πr², exactly half the circle.</p>
          </article>
        </div>

        <QuickCheck
          label="Quick check · Radian formula"
          prompt="A sector has radius $4$ and central angle $\pi/3$ radians. What is its area?"
          options={[
            { text: "$\\dfrac{2\\pi}{3}$", feedback: "This is too small. Use $A = \\frac{1}{2}r^2\\theta = \\frac{1}{2}(16)(\\pi/3) = \\frac{8\\pi}{3}$. The arc length is $r\\theta = 4\\pi/3$." },
            { text: "$\\dfrac{4\\pi}{3}$", feedback: "This is the arc length $s = r\\theta = 4(\\pi/3) = 4\\pi/3$, not the sector area. Use $A = \\frac{1}{2}r^2\\theta$." },
            { text: "$\\dfrac{8\\pi}{3}$", correct: true, feedback: "Correct. $A = \\frac{1}{2}(4)^2(\\pi/3) = \\frac{1}{2}(16)(\\pi/3) = \\frac{8\\pi}{3}$." },
            { text: "$\\dfrac{16\\pi}{3}$", feedback: "This is $r^2\\theta = 16(\\pi/3)$. The sector area formula has a factor of $\\frac{1}{2}$." },
          ]}
          explanation="Use the radians formula $A = \\frac{1}{2}r^2\\theta$ with θ = π/3: $A = \\frac{1}{2}(16)(\\pi/3) = 8\\pi/3 \\approx 8.38$. Check with degrees: $\\pi/3 = 60^\\circ$, so the sector is one sixth of the circle: $\\frac{1}{6}\\pi(4)^2 = 16\\pi/6 = 8\\pi/3$."
        />

        <ShortAnswerCheck
          label="Short check · Arc length with degrees"
          prompt="A sector has radius $15$ cm and central angle $48^\\circ$. Find the arc length in centimetres, rounded to two decimal places. Use $\\pi \\approx 3.14159$."
          answer={12.57}
          tolerance={0.03}
          placeholder="Enter the arc length in cm"
          explanation="The fraction is 48/360 = 2/15. The full circumference is 2π(15) = 30π. Arc length = (2/15)(30π) = 4π ≈ 4(3.14159) = 12.56636… ≈ 12.57 cm."
        />
      </div>
    </section>
  );
}
