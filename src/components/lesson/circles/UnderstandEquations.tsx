"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { QuickCheck, SectionHeader, ShortAnswerCheck } from "@/components/lesson/stats/ui";
import {
  circleEquation,
  formatNumber,
  formatPoint,
  parseDecimal,
  pointCircleRelation,
  type Point,
} from "@/lib/circles";
import { C, rightAnglePath, type SvgPoint } from "./visual";

const GRID = { xMin: -4, xMax: 8, yMin: -9, yMax: 3 };
const GW = 620;
const GH = 390;

function EquationDistanceDiagram() {
  const center = { x: 2, y: -3 };
  const radius = 5;
  const point = { x: 5, y: 1 };
  const left = 26;
  const right = GW - 26;
  const top = 18;
  const bottom = GH - 30;
  const scale = Math.min((right - left) / (GRID.xMax - GRID.xMin), (bottom - top) / (GRID.yMax - GRID.yMin));
  const plotW = (GRID.xMax - GRID.xMin) * scale;
  const plotH = (GRID.yMax - GRID.yMin) * scale;
  const ox = left + (right - left - plotW) / 2;
  const oy = top + (bottom - top - plotH) / 2;
  const toSvg = (x: number, y: number): SvgPoint => ({
    x: ox + (x - GRID.xMin) * scale,
    y: oy + (GRID.yMax - y) * scale,
  });
  const O = toSvg(center.x, center.y);
  const P = toSvg(point.x, point.y);
  const F = toSvg(point.x, center.y);
  const origin = toSvg(0, 0);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let x = GRID.xMin; x <= GRID.xMax; x += 1) xs.push(x);
  for (let y = GRID.yMin; y <= GRID.yMax; y += 1) ys.push(y);

  return (
    <svg
      viewBox={`0 0 ${GW} ${GH}`}
      className="ci-static-svg"
      role="img"
      aria-label="Coordinate plane with a circle centred at (2, negative 3) and radius 5. Point P at (5, 1) lies on the circle. A right triangle joins the centre to P, with horizontal leg 3, vertical leg 4, and hypotenuse radius 5."
    >
      <defs>
        <clipPath id="ci-equation-basics-clip">
          <rect x={left} y={top} width={right - left} height={bottom - top} rx={12} />
        </clipPath>
      </defs>
      <rect x={left} y={top} width={right - left} height={bottom - top} rx={12} fill="rgba(255,255,255,0.025)" />
      <g clipPath="url(#ci-equation-basics-clip)">
        {xs.map((x) => {
          const p0 = toSvg(x, GRID.yMin);
          const p1 = toSvg(x, GRID.yMax);
          return <line key={`x-${x}`} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={x === 0 ? C.axis : C.grid} strokeWidth={x === 0 ? 1.7 : 1} />;
        })}
        {ys.map((y) => {
          const p0 = toSvg(GRID.xMin, y);
          const p1 = toSvg(GRID.xMax, y);
          return <line key={`y-${y}`} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={y === 0 ? C.axis : C.grid} strokeWidth={y === 0 ? 1.7 : 1} />;
        })}
        <circle cx={O.x} cy={O.y} r={radius * scale} fill="rgba(255,181,71,0.08)" stroke={C.amber} strokeWidth={2.8} />
        <line x1={O.x} y1={O.y} x2={F.x} y2={F.y} stroke={C.blue} strokeWidth={2.8} strokeLinecap="round" />
        <line x1={F.x} y1={F.y} x2={P.x} y2={P.y} stroke={C.pink} strokeWidth={2.8} strokeLinecap="round" />
        <line x1={O.x} y1={O.y} x2={P.x} y2={P.y} stroke={C.purple} strokeWidth={3} strokeLinecap="round" />
        <path d={rightAnglePath(F, O, P, 13)} fill="none" stroke={C.green} strokeWidth={2.2} />
      </g>
      <text x={right - 10} y={Math.min(bottom - 8, Math.max(top + 14, origin.y - 8))} textAnchor="end" fontSize={12} fill={C.muted}>x</text>
      <text x={Math.min(right - 12, origin.x + 10)} y={top + 16} fontSize={12} fill={C.muted}>y</text>
      {xs.map((x) => (
        <text key={`xl-${x}`} x={toSvg(x, 0).x} y={Math.min(bottom - 5, origin.y + 16)} textAnchor="middle" fontSize={10} fill={C.muted}>
          {x}
        </text>
      ))}
      {ys.map((y) => (
        <text key={`yl-${y}`} x={Math.max(left + 10, origin.x - 9)} y={toSvg(0, y).y + 4} textAnchor="end" fontSize={10} fill={C.muted}>
          {y}
        </text>
      ))}
      <circle cx={O.x} cy={O.y} r={5} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={P.x} cy={P.y} r={5} fill={C.purple} stroke={C.halo} strokeWidth={1.5} />
      <text x={O.x - 10} y={O.y + 20} textAnchor="end" fontSize={12.5} fontWeight={750} fill={C.amber} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
        (2, −3)
      </text>
      <text x={P.x + 12} y={P.y - 8} fontSize={12.5} fontWeight={750} fill={C.purple} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
        P(5, 1)
      </text>
      <text x={(O.x + F.x) / 2} y={(O.y + F.y) / 2 + 22} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.blue} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
        5 − 2 = 3
      </text>
      <text x={(F.x + P.x) / 2 + 14} y={(F.y + P.y) / 2 + 4} fontSize={13} fontWeight={800} fill={C.pink} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
        1 − (−3) = 4
      </text>
      <text x={(O.x + P.x) / 2 - 12} y={(O.y + P.y) / 2 - 8} fontSize={13.5} fontWeight={800} fill={C.purple} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
        r = 5
      </text>
      <text x={GW / 2} y={GH - 10} textAnchor="middle" fontSize={12.5} fontWeight={650} fill={C.soft}>
        Right triangle: 3² + 4² = 5², so (5 − 2)² + (1 − (−3))² = 5².
      </text>
    </svg>
  );
}

const FIXED_CENTER: Point = { x: 2, y: -3 };
const FIXED_RADIUS = 5;

function PointTester() {
  const [xText, setXText] = useState("5");
  const [yText, setYText] = useState("1");
  const parsedX = parseDecimal(xText);
  const parsedY = parseDecimal(yText);
  const valid = parsedX.ok && parsedY.ok;
  const x = parsedX.value ?? 0;
  const y = parsedY.value ?? 0;
  const result = valid ? pointCircleRelation(FIXED_CENTER, FIXED_RADIUS, { x, y }) : null;
  const dx = x - FIXED_CENTER.x;
  const dy = y - FIXED_CENTER.y;
  const lhs = dx * dx + dy * dy;
  const relationLabel =
    result?.relation === "on" ? "On the circle" : result?.relation === "inside" ? "Inside the circle" : "Outside the circle";
  const message = !parsedX.ok
    ? parsedX.error
    : !parsedY.ok
      ? parsedY.error
      : result?.relation === "on"
        ? `Because (x − 2)² + (y + 3)² = ${formatNumber(lhs, 2)} = 25, the point lies on the circle.`
        : result?.relation === "inside"
          ? "The squared distance is less than 25, so the point is closer to the centre than the radius: it lies inside."
          : "The squared distance is greater than 25, so the point is farther from the centre than the radius: it lies outside.";

  return (
    <div className="ci-point-tester" data-testid="point-tester">
      <div className="ci-point-form">
        <div>
          <p className="ci-eyebrow">Try it · Point tester</p>
          <h3 className="panel-title">Does the point lie on the circle?</h3>
          <p className="sd-small-note">
            Test a point against the circle <Tex>{"(x - 2)^2 + (y + 3)^2 = 25"}</Tex>, which has centre <Tex>{"(2, -3)"}</Tex> and radius{" "}
            <Tex>{"5"}</Tex>.
          </p>
        </div>
        <div className="ci-point-fields">
          <label className="ci-field">
            <span className="sd-field-label">x-coordinate</span>
            <input
              className="sd-input"
              type="text"
              inputMode="decimal"
              value={xText}
              onChange={(event) => setXText(event.target.value)}
              aria-invalid={!parsedX.ok}
              data-testid="point-x"
            />
          </label>
          <label className="ci-field">
            <span className="sd-field-label">y-coordinate</span>
            <input
              className="sd-input"
              type="text"
              inputMode="decimal"
              value={yText}
              onChange={(event) => setYText(event.target.value)}
              aria-invalid={!parsedY.ok}
              data-testid="point-y"
            />
          </label>
          <div className="ci-preset-row ci-point-presets">
            {[
              { label: "On: (5, 1)", x: "5", y: "1", id: "on" },
              { label: "Inside: (0, 0)", x: "0", y: "0", id: "inside" },
              { label: "Outside: (6, 1)", x: "6", y: "1", id: "outside" },
            ].map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="sd-chip"
                onClick={() => {
                  setXText(preset.x);
                  setYText(preset.y);
                }}
                data-testid={`point-preset-${preset.id}`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={`ci-point-result${valid ? ` is-${result?.relation}` : " is-error"}`} aria-live="polite" data-testid="point-result">
        {!valid ? (
          <>
            <strong>Enter two valid numbers</strong>
            <p className="sd-small-note">{parsedX.ok ? parsedY.error : parsedX.error}</p>
          </>
        ) : (
          <>
            <div className="ci-point-result-head">
              <strong>{relationLabel}</strong>
              <span className="ci-point-coord">{formatPoint({ x, y })}</span>
            </div>
            <div className="ci-point-calc">
              <Tex>
                {`(${formatNumber(x)} - 2)^2 + (${formatNumber(y)} + 3)^2 = (${formatNumber(dx)})^2 + (${formatNumber(dy)})^2 = ${formatNumber(lhs)}`}
              </Tex>
              <span>
                compare with <Tex>{"r^2 = 25"}</Tex>: {formatNumber(lhs)} {lhs < 25 ? "<" : lhs > 25 ? ">" : "="} 25
              </span>
            </div>
            <p className="sd-small-note">{message}</p>
          </>
        )}
      </div>
    </div>
  );
}

export function EquationsSection() {
  const workedCircle = circleEquation({ x: 2, y: -3 }, 5);
  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-equations-title">
      <SectionHeader
        id="ci-equations-title"
        eyebrow="09 — Understand"
        title="The Equation of a Circle"
        lead="On a coordinate plane, a circle is the set of points at a fixed distance r from a centre (h, k). The distance formula turns that definition directly into an equation."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">I</span>
          <h2 className="block-title">Circles on the coordinate plane</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Start with a circle centred at the origin $(0, 0)$ with radius $r$. Pick any point $(x, y)$ on the circle. Its horizontal distance from the origin is $|x|$, its vertical distance is $|y|$, and the radius $r$ is the hypotenuse of a right triangle. The Pythagorean theorem gives $x^2 + y^2 = r^2$.`} />
          </p>
          <p>
            <RichText text={String.raw`Now move the centre to $(h, k)$. The horizontal leg becomes $|x - h|$ and the vertical leg becomes $|y - k|$. The hypotenuse is still $r$, so **the standard form** is $(x - h)^2 + (y - k)^2 = r^2$.`} />
          </p>
        </div>

        <div className="ci-formula-pair">
          <div className="info-card ci-formula-card">
            <span className="pill pill-accent">Centre at the origin</span>
            <div className="ci-formula-display"><Tex display>{"x^2 + y^2 = r^2"}</Tex></div>
            <p className="sd-small-note">Centre (0, 0), radius r. Example: x² + y² = 16 has radius 4.</p>
          </div>
          <div className="info-card ci-formula-card">
            <span className="pill pill-accent">Centre at (h, k)</span>
            <div className="ci-formula-display"><Tex display>{"(x - h)^2 + (y - k)^2 = r^2"}</Tex></div>
            <p className="sd-small-note">Centre (h, k), radius r &gt; 0. The right side is r², so take a square root to find r.</p>
          </div>
        </div>

        <div className="ci-two-col ci-two-col-wide">
          <div className="dark-canvas ci-diagram-card">
            <EquationDistanceDiagram />
          </div>
          <div className="info-card ci-why-card">
            <h3 className="panel-title">Reading the equation</h3>
            <ul className="ci-list">
              <li>
                <strong>Centre (h, k):</strong> the numbers subtracted inside the brackets. The sign is the opposite of what
                you see: <Tex>{"(x + 4)^2"}</Tex> means <Tex>{"h = -4"}</Tex>, and <Tex>{"(y - 6)^2"}</Tex> means <Tex>{"k = 6"}</Tex>.
              </li>
              <li>
                <strong>Radius r:</strong> take the positive square root of the right side. For{" "}
                <Tex>{"(x - 2)^2 + (y + 3)^2 = 25"}</Tex>, <Tex>{"r = \\sqrt{25} = 5"}</Tex>.
              </li>
              <li>
                <strong>Why squares?</strong> The distance formula squares both coordinate differences. For the example:
                point <Tex>{"P(5, 1)"}</Tex> is 3 units right and 4 units up from <Tex>{"(2, -3)"}</Tex>, so{" "}
                <Tex>{"3^2 + 4^2 = 25 = 5^2"}</Tex>.
              </li>
            </ul>
            <div className="ci-mini-equation">
              <Tex display>{workedCircle ? workedCircle.latex : "(x - 2)^2 + (y + 3)^2 = 25"}</Tex>
              <span className="sd-small-note">Centre (2, −3), radius 5.</span>
            </div>
          </div>
        </div>

        <div className="ci-example-block">
          <h3 className="panel-title">Worked examples</h3>
          <div className="table-scroll">
            <table className="sd-table ci-table">
              <caption className="sr-only">Equation of a circle worked examples</caption>
              <thead>
                <tr>
                  <th scope="col">Information</th>
                  <th scope="col">Working</th>
                  <th scope="col">Equation or conclusion</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sd-table-key">Centre (0, 0), radius 4</td>
                  <td><Tex>{"h = 0,\\ k = 0,\\ r^2 = 16"}</Tex></td>
                  <td><Tex>{"x^2 + y^2 = 16"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key">Centre (3, −2), radius 5</td>
                  <td><Tex>{"(x - 3)^2 + (y - (-2))^2 = 5^2"}</Tex></td>
                  <td><Tex>{"(x - 3)^2 + (y + 2)^2 = 25"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key">Equation <Tex>{"(x + 4)^2 + (y - 1)^2 = 49"}</Tex></td>
                  <td><Tex>{"x + 4 = x - (-4);\\ r = \\sqrt{49}"}</Tex></td>
                  <td>Centre <Tex>{"(-4, 1)"}</Tex>, radius <Tex>{"7"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key">Is <Tex>{"(5, 1)"}</Tex> on <Tex>{"(x - 2)^2 + (y + 3)^2 = 25"}</Tex>?</td>
                  <td><Tex>{"(5 - 2)^2 + (1 + 3)^2 = 3^2 + 4^2"}</Tex></td>
                  <td><Tex>{"9 + 16 = 25"}</Tex> ✓ — the point is on the circle.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Is <Tex>{"(0, 0)"}</Tex> on that same circle?</td>
                  <td><Tex>{"(0 - 2)^2 + (0 + 3)^2 = 4 + 9 = 13"}</Tex></td>
                  <td><Tex>{"13 \\ne 25"}</Tex> — it is inside, because <Tex>{"13 < 25"}</Tex>.</td>
                </tr>
                <tr>
                  <td className="sd-table-key">Is <Tex>{"(6, 1)"}</Tex> on that same circle?</td>
                  <td><Tex>{"(6 - 2)^2 + (1 + 3)^2 = 16 + 16 = 32"}</Tex></td>
                  <td><Tex>{"32 > 25"}</Tex> — it is outside the circle.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            A point is on the circle exactly when its squared distance from the centre equals <Tex>{"r^2"}</Tex>. If the left side is
            smaller, the point is inside; if larger, outside.
          </p>
        </div>

        <PointTester />

        <div className="callout callout-warn ci-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Common mistakes</p>
            <p className="callout-text">
              <RichText text={String.raw`**Using the right sign for the centre:** in $(x - h)^2$, $h$ is the number subtracted. So $(x + 5)^2$ gives $h = -5$, not 5. **Forgetting to square the radius:** a radius of 6 gives $r^2 = 36$, so the right side is 36, not 6. **Taking a negative radius:** radius is a distance and must be positive, so $r = \sqrt{\text{right side}}$ uses the positive root. **Testing a point with distance instead of squared distance:** both work, but compare with $r$ if you use distance, or with $r^2$ if you use the squared equation. **The equation is not $x^2 + y^2 = r^2$ when the centre moves:** shifting the centre changes the brackets.`} />
            </p>
          </div>
        </div>

        <QuickCheck
          label="Quick check · Centre and radius from an equation"
          prompt="What are the centre and radius of the circle $(x + 2)^2 + (y - 7)^2 = 36$?"
          options={[
            { text: "Centre $(2, -7)$, radius 6", feedback: "The signs of the centre coordinates are opposite to the signs inside the brackets. $(x + 2)^2$ means $h = -2$, and $(y - 7)^2$ means $k = 7$." },
            { text: "Centre $(-2, 7)$, radius 6", correct: true, feedback: "Correct. $(x - (-2))^2$ gives $h = -2$, $(y - 7)^2$ gives $k = 7$, and $r = \\sqrt{36} = 6$." },
            { text: "Centre $(-2, 7)$, radius 36", feedback: "The right side is $r^2 = 36$, so the radius is $\\sqrt{36} = 6$, not 36." },
            { text: "Centre $(-2, -7)$, radius 6", feedback: "The y-coordinate is 7, because $(y - 7)^2 = (y - k)^2$ gives $k = 7$." },
          ]}
          explanation="Compare with $(x - h)^2 + (y - k)^2 = r^2$: $x + 2 = x - (-2)$ so $h = -2$; $y - 7$ gives $k = 7$; and $r^2 = 36$ gives $r = 6$. The centre is $(-2, 7)$ and the radius is 6."
        />

        <ShortAnswerCheck
          label="Short check · Radius from an equation"
          prompt="Find the radius of the circle $(x - 4)^2 + (y + 1)^2 = 81$."
          answer={9}
          tolerance={0.01}
          placeholder="Enter the radius"
          explanation="The right side is r² = 81, so r = √81 = 9. (The centre is (4, −1), but the radius is 9.)"
        />
      </div>
    </section>
  );
}
