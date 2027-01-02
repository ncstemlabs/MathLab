"use client";

import { useState } from "react";
import { UnitCircleFigure } from "@/components/graph/UnitCircleFigure";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { formatUnitNumber, trigSnapshot } from "@/lib/unitCircle";
import { sliderStyle } from "./ui";

const PRESETS = [0, 30, 45, 60, 120, 135, 150, 225, 300, 330];

export function UnitCircleBasicsSection() {
  const [angle, setAngle] = useState(40);
  const snap = trigSnapshot(angle);

  return (
    <section className="lesson-section uc-section uc-basics-section" aria-labelledby="uc-basics-title">
      <header className="part-header">
        <p className="eyebrow">02 — What Is the Unit Circle?</p>
        <h1 id="uc-basics-title" className="part-title">What Is the Unit Circle?</h1>
        <p className="part-lead">
          Put a circle at the origin and give it a radius of exactly 1. That simple choice turns
          every angle into a point and every point into a right triangle.
        </p>
      </header>

      <div className="part-block">
        <div className="uc-definition-card">
          <span className="pill pill-accent">Definition</span>
          <h2 className="uc-definition-title">The unit circle</h2>
          <p className="uc-definition-text">
            A <strong>unit circle</strong> is a circle centered at the origin with a radius of
            exactly 1.
          </p>
          <div className="uc-formula-hero" aria-label="Equation of the unit circle: x squared plus y squared equals 1">
            <Tex display>{"x^2 + y^2 = 1"}</Tex>
          </div>
          <p className="uc-definition-note">
            It is called the <em>unit</em> circle because its radius is one unit. Every point on it
            is exactly one unit away from the origin.
          </p>
        </div>

        <div className="prose">
          <p>
            <RichText text="Take any point $P$ on the unit circle and call its coordinates $(x, y)$. The horizontal coordinate $x$ tells you how far left or right the point is. The vertical coordinate $y$ tells you how far up or down it is. Because the circle has radius $1$, the distance from the origin to $P$ is always $1$." />
          </p>
          <p>
            <RichText text="The equation $x^2 + y^2 = 1$ comes straight from the **Pythagorean theorem**. Drop a perpendicular from $P$ to the x-axis. This creates a right triangle with horizontal leg $|x|$, vertical leg $|y|$, and hypotenuse equal to the radius $1$. The theorem gives $|x|^2 + |y|^2 = 1^2$. Since a square is never negative, $|x|^2 = x^2$ and $|y|^2 = y^2$, so:" />
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Derivation</span>
          <h2 className="block-title">Where x² + y² = 1 comes from</h2>
        </div>
        <div className="uc-proof-grid">
          <figure className="uc-canvas-card">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Geometric diagram</span>
                <p className="uc-canvas-title">A radius and a right triangle</p>
              </div>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <UnitCircleFigure
                angleDeg={50}
                showTriangle
                showQuadrants
                arcLabel="θ"
                pointLabel="P (x, y)"
                legLabels={{ x: "x", y: "y", radius: "1" }}
                ariaLabel="The unit circle centered at the origin. A radius runs from the origin to point P at 50 degrees, forming a right triangle with horizontal leg x, vertical leg y, and hypotenuse 1."
              />
            </div>
            <figcaption className="uc-canvas-hint">
              The radius from the origin to P is the hypotenuse and has length 1. The legs are the
              horizontal and vertical components, with lengths |x| and |y|.
            </figcaption>
          </figure>
          <ol className="uc-proof-steps">
            <li>
              <span className="uc-step-num">1</span>
              <div>
                <p className="uc-step-title">Choose a point on the circle</p>
                <p className="uc-step-text">Let P = (x, y) be any point on the circle. Its distance from the origin is the radius, so OP = 1.</p>
              </div>
            </li>
            <li>
              <span className="uc-step-num">2</span>
              <div>
                <p className="uc-step-title">Draw the right triangle</p>
                <p className="uc-step-text">Drop a vertical segment from P to the x-axis. The horizontal leg has length |x| and the vertical leg has length |y|.</p>
              </div>
            </li>
            <li>
              <span className="uc-step-num">3</span>
              <div>
                <p className="uc-step-title">Apply the Pythagorean theorem</p>
                <div className="uc-step-math"><Tex display>{"|x|^2 + |y|^2 = 1^2"}</Tex></div>
                <p className="uc-step-text">The square of a leg is the same with or without the absolute value.</p>
              </div>
            </li>
            <li>
              <span className="uc-step-num">4</span>
              <div>
                <p className="uc-step-title">Write the circle equation</p>
                <div className="uc-step-math"><Tex display>{"x^2 + y^2 = 1"}</Tex></div>
                <p className="uc-step-text">Every point on the unit circle satisfies this equation, and every point satisfying it lies on the circle.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Rotating radius</span>
          <h2 className="block-title">A rotating radius traces the circle</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Pin one end of a radius at the origin and let the other end rotate counterclockwise. Call the rotation angle $\theta$. The endpoint $P$ traces the unit circle, and the radius always stays length $1$. The triangle's shape changes, but its hypotenuse never does." />
          </p>
          <p>
            <RichText text="The horizontal leg matches the x-coordinate of $P$ and the vertical leg matches the y-coordinate. In the next sections, those two components will receive famous names: **cosine** and **sine**." />
          </p>
        </div>

        <div className="uc-explorer">
          <figure className="uc-canvas-card">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Rotate the radius</span>
                <p className="uc-canvas-title">Watch the right triangle change</p>
              </div>
              <span className="uc-canvas-badge">{formatUnitNumber(angle, 2)}°</span>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <UnitCircleFigure
                angleDeg={angle}
                showTriangle
                showCoordinates
                showQuadrants
                showSpecialTicks
                arcLabel={`${formatUnitNumber(angle, 2)}°`}
                pointLabel="P"
                legLabels={{ x: "x", y: "y", radius: "1" }}
                ariaLabel={`The unit circle with a rotating radius at ${formatUnitNumber(angle, 2)} degrees. The point P is at (${formatUnitNumber(snap.x, 3)}, ${formatUnitNumber(snap.y, 3)}). The horizontal leg is x, the vertical leg is y, and the hypotenuse is 1.`}
              />
            </div>
            <figcaption className="uc-canvas-hint">
              No matter where the radius stops, x² + y² = 1². Move the slider to rotate the radius
              and watch x and y trade places.
            </figcaption>
          </figure>

          <div className="uc-side-stack">
            <div className="lab-controls uc-controls-card">
              <div className="slider-row">
                <div className="slider-head">
                  <span className="slider-name"><span className="slider-letter">θ</span><span className="slider-hint">rotation angle</span></span>
                  <span className="slider-value">{formatUnitNumber(angle, 2)}°</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound">0°</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={0}
                    max={360}
                    step={1}
                    value={angle}
                    aria-label="Rotation angle in degrees"
                    onChange={(event) => setAngle(Number(event.target.value))}
                    style={sliderStyle(angle, 0, 360)}
                  />
                  <span className="slider-bound">360°</span>
                </div>
              </div>
              <div className="uc-preset-row" role="group" aria-label="Angle presets">
                {PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`uc-chip${angle === preset ? " is-active" : ""}`}
                    aria-pressed={angle === preset}
                    onClick={() => setAngle(preset)}
                  >
                    {preset}°
                  </button>
                ))}
              </div>
            </div>

            <div className="info-card uc-readout-card" aria-live="polite">
              <h3 className="panel-title">Point and components</h3>
              <dl className="info-list">
                <div className="info-row">
                  <dt>Point P</dt>
                  <dd>(x, y) = ({formatUnitNumber(snap.x, 4)}, {formatUnitNumber(snap.y, 4)})</dd>
                </div>
                <div className="info-row">
                  <dt>Horizontal component</dt>
                  <dd>x = {formatUnitNumber(snap.x, 4)}</dd>
                </div>
                <div className="info-row">
                  <dt>Vertical component</dt>
                  <dd>y = {formatUnitNumber(snap.y, 4)}</dd>
                </div>
                <div className="info-row">
                  <dt>Hypotenuse</dt>
                  <dd>radius r = 1</dd>
                </div>
                <div className="info-row">
                  <dt>Circle equation check</dt>
                  <dd>x² + y² = {formatUnitNumber(snap.x * snap.x + snap.y * snap.y, 6)}</dd>
                </div>
                <div className="info-row">
                  <dt>Distance OP</dt>
                  <dd>√(x² + y²) = {formatUnitNumber(Math.hypot(snap.x, snap.y), 6)}</dd>
                </div>
              </dl>
              <p className="uc-relation-badge is-on">Always on the circle: x² + y² = 1</p>
              <p className="uc-small-note">
                The leg lengths are |x| and |y|. The coordinates x and y keep their signs in each
                quadrant, while x² and y² are always positive.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
