"use client";

import { useEffect, useRef, useState } from "react";
import { UnitCircleFigure, unitCircleArcPath, unitCircleSvgPoint } from "@/components/graph/UnitCircleFigure";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  LAB_MAX_DEG,
  LAB_MIN_DEG,
  QUADRANTS,
  formatUnitNumber,
  normalizeDeg,
  quadrantDetail,
  radiansTexFromDegrees,
  referenceRule,
  turnsAndRemainder,
  trigSnapshot,
  type QuadrantKey,
} from "@/lib/unitCircle";
import { sliderStyle } from "./ui";

const REF_PRESETS = [30, 120, 150, 225, 300, 330];
const REF_EXAMPLES = [
  { deg: 150, quadrant: "II" as QuadrantKey, formula: "\\theta_{\\text{ref}} = 180^\\circ - 150^\\circ = 30^\\circ", words: "Quadrant II: subtract from 180°" },
  { deg: 225, quadrant: "III" as QuadrantKey, formula: "\\theta_{\\text{ref}} = 225^\\circ - 180^\\circ = 45^\\circ", words: "Quadrant III: subtract 180°" },
  { deg: 300, quadrant: "IV" as QuadrantKey, formula: "\\theta_{\\text{ref}} = 360^\\circ - 300^\\circ = 60^\\circ", words: "Quadrant IV: subtract from 360°" },
];
const BASE_PRESETS = [30, 60, 150, 225, 300];
const K_CHOICES = [-2, -1, 0, 1, 2, 3];
const ROTATION_PRESETS = [-30, -210, 390, -450, 750];

function turnWord(count: number): string {
  return Math.abs(count) === 1 ? "turn" : "turns";
}

function turnSummary(angleDeg: number): string {
  if (Math.abs(angleDeg) < 1e-9) return "No rotation";
  const { turns, remainder } = turnsAndRemainder(angleDeg);
  const rem = Math.abs(remainder);
  const direction = angleDeg > 0 ? "counterclockwise" : "clockwise";
  if (turns === 0) return `${formatUnitNumber(Math.abs(angleDeg), 1)}° ${direction} (no full turn)`;
  const base = `${Math.abs(turns)} full ${turnWord(turns)} ${turns > 0 ? "counterclockwise" : "clockwise"}`;
  return rem > 1e-6
    ? `${base} + ${formatUnitNumber(rem, 1)}° ${remainder > 0 ? "counterclockwise" : "clockwise"}`
    : base;
}

function RotationFigure({ angleDeg }: { angleDeg: number }) {
  const cx = 210;
  const cy = 184;
  const r = 108;
  const trailR = r * 0.93;
  const { turns, remainder } = turnsAndRemainder(angleDeg);
  const norm = normalizeDeg(angleDeg);
  const point = unitCircleSvgPoint(cx, cy, r, norm);
  const trailEnd = unitCircleSvgPoint(cx, cy, trailR, norm);
  const arc = Math.abs(remainder) > 0.05 ? unitCircleArcPath(cx, cy, trailR, 0, remainder) : null;
  const summary = turnSummary(angleDeg);
  const badgeWidth = Math.min(380, Math.max(128, summary.length * 6.55 + 24));
  const ux = Math.cos((norm * Math.PI) / 180);
  const uy = -Math.sin((norm * Math.PI) / 180);
  const labelAnchor: "start" | "middle" | "end" = ux > 0.3 ? "start" : ux < -0.3 ? "end" : "middle";
  const labelX = point.x + ux * 18;
  const labelY = point.y + uy * 18 + (uy > 0.45 ? 12 : 4);

  return (
    <svg
      viewBox="0 0 420 360"
      className="uc-fig uc-rotation-fig"
      role="img"
      aria-label={`Unit circle rotation diagram for ${formatUnitNumber(angleDeg, 1)} degrees: ${summary}. The terminal point is at ${formatUnitNumber(norm, 2)} degrees on the circle.`}
    >
      <rect x={16} y={14} width={badgeWidth} height={28} rx={14} fill="rgba(11, 19, 34, 0.86)" stroke="rgba(255, 143, 171, 0.45)" />
      <text x={16 + badgeWidth / 2} y={32.5} textAnchor="middle" fontSize={11.5} fontWeight={750} fill="#ff8fab">
        {summary}
      </text>

      <line x1={26} y1={cy} x2={394} y2={cy} stroke="rgba(190, 206, 234, 0.3)" strokeWidth={1.3} />
      <line x1={cx} y1={326} x2={cx} y2={60} stroke="rgba(190, 206, 234, 0.3)" strokeWidth={1.3} />
      <text x={398} y={cy - 8} textAnchor="end" fontSize={12} fontWeight={700} fill="#b8c6e2" className="uc-fig-halo">x</text>
      <text x={cx + 12} y={70} fontSize={12} fontWeight={700} fill="#b8c6e2" className="uc-fig-halo">y</text>
      <text x={cx + 11} y={cy + 17} fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">O</text>

      <circle cx={cx} cy={cy} r={r} fill="rgba(126, 166, 255, 0.055)" stroke="#8fb4ff" strokeWidth={2} />
      <text x={cx + r + 12} y={cy + 4} fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">0°</text>
      <text x={cx + 3} y={cy - r - 9} fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">90°</text>
      <text x={cx - r - 14} y={cy + 4} textAnchor="end" fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">180°</text>
      <text x={cx + 3} y={cy + r + 18} fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">270°</text>

      {turns !== 0 && (
        <circle
          cx={cx}
          cy={cy}
          r={trailR}
          fill="none"
          stroke="#ff8fab"
          strokeWidth={5}
          opacity={0.45}
          strokeDasharray={turns < 0 ? "3 8" : undefined}
          strokeLinecap="round"
        />
      )}
      {arc && <path d={arc} fill="none" stroke="#ff8fab" strokeWidth={5} strokeLinecap="round" />}

      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="rgba(143, 180, 255, 0.55)" strokeWidth={1.8} strokeDasharray="4 4" />
      <circle cx={cx + trailR} cy={cy} r={3.5} fill="#8fb4ff" opacity={0.9} />
      <line x1={cx} y1={cy} x2={point.x} y2={point.y} stroke="#3ddc97" strokeWidth={3} strokeLinecap="round" />
      {Math.abs(remainder) > 0.05 && (
        <circle cx={trailEnd.x} cy={trailEnd.y} r={4} fill="#ff8fab" opacity={0.7} />
      )}
      <circle cx={cx} cy={cy} r={4.2} fill="#eef3ff" />
      <circle cx={point.x} cy={point.y} r={7} fill="#ff8fab" stroke="#0b1322" strokeWidth={2.2} />
      <text x={labelX} y={labelY} textAnchor={labelAnchor} fontSize={13} fontWeight={800} fill="#fff3da" className="uc-fig-halo">
        P
      </text>
    </svg>
  );
}

function CoterminalExplorer() {
  const [baseDeg, setBaseDeg] = useState(30);
  const [k, setK] = useState(1);
  const resultDeg = baseDeg + 360 * k;
  const principal = normalizeDeg(resultDeg);
  const baseRadTex = radiansTexFromDegrees(baseDeg) ?? "";
  const resultRadTex = radiansTexFromDegrees(resultDeg) ?? "";
  const degFormula = `${baseDeg}^\\circ + 360^\\circ(${k}) = ${resultDeg}^\\circ`;
  const radFormula = `${baseRadTex} + 2\\pi(${k}) = ${resultRadTex}`;

  return (
    <div className="uc-coterminal-grid">
      <figure className="uc-canvas-card">
        <div className="diagram-head">
          <div>
            <span className="canvas-eyebrow">Coterminal explorer</span>
            <p className="uc-canvas-title">{resultDeg}° and {formatUnitNumber(principal, 2)}° share a terminal side</p>
          </div>
          <span className="uc-canvas-badge">k = {k}</span>
        </div>
        <div className="dark-canvas uc-canvas-inner">
          <UnitCircleFigure
            angleDeg={resultDeg}
            showSpecialTicks
            showArc={false}
            arcLabel={null}
            pointLabel="P"
            legLabels={null}
            ariaLabel={`The unit circle with terminal point P at ${formatUnitNumber(principal, 2)} degrees, the same point reached by ${baseDeg} degrees plus ${k} full turns.`}
          />
        </div>
        <figcaption className="uc-canvas-hint">
          Every value of k lands on the same point P. A full turn of 360° (or 2π radians) returns
          the terminal side to where it started.
        </figcaption>
      </figure>

      <div className="uc-side-stack">
        <div className="lab-controls uc-controls-card">
          <div>
            <h3 className="panel-title">Choose a base angle θ</h3>
            <div className="uc-preset-row" role="group" aria-label="Base angle presets">
              {BASE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`uc-chip${baseDeg === preset ? " is-active" : ""}`}
                  aria-pressed={baseDeg === preset}
                  onClick={() => setBaseDeg(preset)}
                >
                  {preset}°
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="panel-title">Choose an integer k</h3>
            <p className="uc-small-note">k counts whole turns: positive k adds counterclockwise turns, negative k adds clockwise turns.</p>
            <div className="uc-preset-row" role="group" aria-label="Whole turn count k">
              {K_CHOICES.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className={`uc-chip${k === choice ? " is-active" : ""}`}
                  aria-pressed={k === choice}
                  onClick={() => setK(choice)}
                >
                  k = {choice}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="info-card uc-readout-card" aria-live="polite">
          <h3 className="panel-title">Coterminal angle</h3>
          <div className="uc-coterminal-formula">
            <span className="uc-formula-chip-label">Degrees: θ + 360°k</span>
            <Tex display>{degFormula}</Tex>
          </div>
          <div className="uc-coterminal-formula">
            <span className="uc-formula-chip-label">Radians: θ + 2πk</span>
            <Tex display>{radFormula}</Tex>
          </div>
          <dl className="info-list">
            <div className="info-row">
              <dt>Base angle θ</dt>
              <dd>{baseDeg}°</dd>
            </div>
            <div className="info-row">
              <dt>Whole turns k</dt>
              <dd>{k}</dd>
            </div>
            <div className="info-row">
              <dt>Coterminal angle</dt>
              <dd>{resultDeg}°</dd>
            </div>
            <div className="info-row">
              <dt>Principal angle (0° to 360°)</dt>
              <dd>{formatUnitNumber(principal, 2)}°</dd>
            </div>
          </dl>
          <p className="uc-relation-badge is-on">
            {`${resultDeg}° ≡ ${formatUnitNumber(principal, 2)}° (mod 360°)`}
          </p>
          <p className="uc-small-note">
            All of these angles share the same terminal point, so they have the same sine, cosine,
            and tangent values.
          </p>
        </div>
      </div>
    </div>
  );
}

function RotationLab() {
  const [rotAngle, setRotAngle] = useState(390);
  const [spin, setSpin] = useState<0 | 1 | -1>(0);
  const [rotationAnnouncement, setRotationAnnouncement] = useState("");
  const lastAnnouncedState = useRef<string | null>(null);

  useEffect(() => {
    if (spin === 0) return;
    let raf = 0;
    let last = performance.now();
    const speed = 200; // degrees per second
    const tick = (now: number) => {
      const dt = Math.min(0.06, Math.max(0, (now - last) / 1000));
      last = now;
      setRotAngle((prev) => {
        let next = prev + spin * speed * dt;
        if (next > LAB_MAX_DEG) next -= LAB_MAX_DEG - LAB_MIN_DEG;
        if (next < LAB_MIN_DEG) next += LAB_MAX_DEG - LAB_MIN_DEG;
        // Keep the fractional value so the 200°/s speed does not depend on the frame rate; round only for display or when paused.
        return Math.abs(next) < 1e-9 ? 0 : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [spin]);

  useEffect(() => {
    const stateKey = `${rotAngle}|${spin}`;
    const previous = lastAnnouncedState.current;
    lastAnnouncedState.current = stateKey;
    if (previous === null || previous === stateKey) return;
    if (spin !== 0) return;
    const timer = window.setTimeout(() => {
      setRotationAnnouncement(`Rotation paused at ${formatUnitNumber(rotAngle, 0)} degrees. Principal angle ${formatUnitNumber(normalizeDeg(rotAngle), 2)} degrees.`);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [rotAngle, spin]);

  const stopAndSet = (value: number) => {
    setSpin(0);
    setRotAngle(value);
  };

  const pauseSpin = () => {
    setSpin(0);
    setRotAngle((prev) => {
      const rounded = Math.round(prev);
      return rounded === 0 ? 0 : rounded;
    });
  };

  const toggleSpin = (direction: 1 | -1) => {
    if (spin === direction) {
      pauseSpin();
    } else {
      setSpin(direction);
    }
  };

  const norm = normalizeDeg(rotAngle);
  const whole = Math.abs(rotAngle) < 1e-9 ? 0 : Math.round(rotAngle);
  const isWholeAngle = Math.abs(rotAngle - whole) < 1e-6;
  const radTex = isWholeAngle && Number.isFinite(rotAngle) ? radiansTexFromDegrees(whole) : null;
  const directionText =
    Math.abs(rotAngle) < 1e-9 ? "No rotation" : rotAngle > 0 ? "Counterclockwise (positive)" : "Clockwise (negative)";
  const principalRadTex = radiansTexFromDegrees(norm) ?? null;
  const coterminalK = Math.round((rotAngle - norm) / 360);

  return (
    <div className="uc-coterminal-grid">
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{rotationAnnouncement}</p>
      <figure className="uc-canvas-card">
        <div className="diagram-head">
          <div>
            <span className="canvas-eyebrow">Animated rotation laboratory</span>
            <p className="uc-canvas-title">Negative angles and turns beyond 360°</p>
          </div>
          <span className="uc-canvas-badge">{formatUnitNumber(rotAngle, 0)}°</span>
        </div>
        <div className="dark-canvas uc-canvas-inner">
          <RotationFigure angleDeg={rotAngle} />
        </div>
        <figcaption className="uc-canvas-hint">
          <strong>Pink trail:</strong> accumulated rotation. <strong>Dashed ring:</strong> one or more
          full clockwise turns. <strong>Green radius:</strong> terminal side. Press a play button to
          watch the rotation build.
        </figcaption>
      </figure>

      <div className="uc-side-stack">
        <div className="lab-controls uc-controls-card">
          <div className="slider-row">
            <div className="slider-head">
              <span className="slider-name"><span className="slider-letter">θ</span><span className="slider-hint">rotation angle</span></span>
              <span className="slider-value">{formatUnitNumber(rotAngle, 0)}°</span>
            </div>
            <div className="slider-control">
              <span className="slider-bound">−1080°</span>
              <input
                type="range"
                className="slider-input"
                min={LAB_MIN_DEG}
                max={LAB_MAX_DEG}
                step={1}
                value={rotAngle}
                aria-label="Rotation angle in degrees from negative 1080 to 1080"
                onChange={(event) => stopAndSet(Number(event.target.value))}
                style={sliderStyle(rotAngle, LAB_MIN_DEG, LAB_MAX_DEG)}
              />
              <span className="slider-bound">1080°</span>
            </div>
          </div>

          <div>
            <span className="uc-field-label">Animate the rotation</span>
            <div className="uc-play-row" role="group" aria-label="Rotation animation controls">
              <button
                type="button"
                className={`uc-chip uc-play-btn${spin === 1 ? " is-active" : ""}`}
                aria-pressed={spin === 1}
                onClick={() => toggleSpin(1)}
              >
                ▶ Play counterclockwise
              </button>
              <button
                type="button"
                className={`uc-chip uc-play-btn${spin === -1 ? " is-active" : ""}`}
                aria-pressed={spin === -1}
                onClick={() => toggleSpin(-1)}
              >
                ◀ Play clockwise
              </button>
              <button type="button" className="uc-chip" onClick={pauseSpin} disabled={spin === 0}>
                Pause
              </button>
            </div>
          </div>

          <div>
            <span className="uc-field-label">Try these rotations</span>
            <div className="uc-preset-row" role="group" aria-label="Rotation presets">
              {ROTATION_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`uc-chip${rotAngle === preset && spin === 0 ? " is-active" : ""}`}
                  aria-pressed={rotAngle === preset && spin === 0}
                  onClick={() => stopAndSet(preset)}
                >
                  {preset}°
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="info-card uc-readout-card">
          <div className="uc-readout-head">
            <h3 className="panel-title">Rotation at θ = {formatUnitNumber(rotAngle, 0)}°</h3>
            <span className="pill pill-soft">{spin === 0 ? "Paused" : spin === 1 ? "Playing ↺" : "Playing ↻"}</span>
          </div>
          <div className="uc-rotation-angle">
            <Tex display>{`${whole}^\\circ`}</Tex>
            {radTex && <span className="uc-rotation-rad"><Tex>{"= " + radTex}</Tex></span>}
          </div>
          <dl className="info-list">
            <div className="info-row">
              <dt>Direction</dt>
              <dd>{directionText}</dd>
            </div>
            <div className="info-row">
              <dt>Accumulated rotation</dt>
              <dd>{turnSummary(rotAngle)}</dd>
            </div>
            <div className="info-row">
              <dt>Principal angle (0° to 360°)</dt>
              <dd>{formatUnitNumber(norm, 2)}°</dd>
            </div>
            <div className="info-row">
              <dt>Coterminal relationship</dt>
              <dd>{formatUnitNumber(rotAngle, 0)}° = {formatUnitNumber(norm, 2)}° + 360°({coterminalK})</dd>
            </div>
          </dl>
          <p className="uc-relation-badge is-on">
            Terminal point: same as {formatUnitNumber(norm, 2)}°
            {principalRadTex && (
              <>
                {" = "}
                <Tex>{principalRadTex}</Tex>
              </>
            )}
          </p>
          <p className="uc-small-note">
            Counterclockwise is positive. Clockwise is negative. Angles can pass 360° or fall below
            0°; every 360° brings the terminal side back to the same place.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ReferenceCoterminalSection() {
  const [refAngle, setRefAngle] = useState(150);
  const refSnap = trigSnapshot(refAngle);
  const refIsAxis = refSnap.quadrant === "axis";
  const refRule = referenceRule(refSnap.quadrant);
  const refRadTex = radiansTexFromDegrees(refSnap.refDeg) ?? null;
  const refQuadrantLabel = refIsAxis ? refSnap.quadrantLabel : quadrantDetail(refSnap.quadrant as Exclude<QuadrantKey, "axis">).name;
  const refWork = refIsAxis
    ? `The terminal side lies on an axis, so the reference angle is ${formatUnitNumber(refSnap.refDeg, 2)}°.`
    : refSnap.quadrant === "I"
      ? `The angle is already in Quadrant I, so the reference angle is θ itself: ${formatUnitNumber(refSnap.refDeg, 2)}°.`
      : refSnap.quadrant === "II"
        ? `Quadrant II: θ_ref = 180° − ${formatUnitNumber(refAngle, 2)}° = ${formatUnitNumber(refSnap.refDeg, 2)}°.`
        : refSnap.quadrant === "III"
          ? `Quadrant III: θ_ref = ${formatUnitNumber(refAngle, 2)}° − 180° = ${formatUnitNumber(refSnap.refDeg, 2)}°.`
          : `Quadrant IV: θ_ref = 360° − ${formatUnitNumber(refAngle, 2)}° = ${formatUnitNumber(refSnap.refDeg, 2)}°.`;

  return (
    <section className="lesson-section uc-section uc-reference-section" aria-labelledby="uc-reference-title">
      <header className="part-header">
        <p className="eyebrow">07 — Reference Angles and Coterminal Angles</p>
        <h1 id="uc-reference-title" className="part-title">Reference and Coterminal Angles</h1>
        <p className="part-lead">
          Two ideas make every angle manageable: reduce it to a reference angle in the first
          quadrant, and recognise angles that end on the same terminal side.
        </p>
      </header>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">Reference angles</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A **reference angle**, written $\theta_{\text{ref}}$, is the smallest positive angle between the **terminal side** of an angle and the **x-axis**. It is always between $0^\circ$ and $90^\circ$ (between $0$ and $\dfrac{\pi}{2}$ radians)." />
          </p>
          <p>
            <RichText text="Why use it? The reference triangle has the same side lengths in every quadrant. The reference angle gives the magnitude of sine, cosine, and tangent; the quadrant gives the signs." />
          </p>
        </div>

        <div className="table-scroll">
          <table className="uc-rules-table">
            <caption>Reference-angle formulas for each quadrant</caption>
            <thead>
              <tr>
                <th scope="col">Quadrant</th>
                <th scope="col">Angle range</th>
                <th scope="col">Reference angle (degrees)</th>
                <th scope="col">Reference angle (radians)</th>
              </tr>
            </thead>
            <tbody>
              {QUADRANTS.map((q) => {
                const rule = referenceRule(q.id);
                return (
                  <tr key={q.id}>
                    <th scope="row">Quadrant {q.roman}</th>
                    <td>{q.rangeDeg}</td>
                    <td><Tex>{rule.deg}</Tex></td>
                    <td><Tex>{rule.rad}</Tex></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="uc-ref-examples">
          {REF_EXAMPLES.map((example) => {
            const ref = trigSnapshot(example.deg).refDeg;
            return (
              <article key={example.deg} className="uc-ref-example-card">
                <div className="dark-canvas uc-ref-example-canvas">
                  <UnitCircleFigure
                    angleDeg={example.deg}
                    showArc={false}
                    showReference
                    referenceLabel={`${ref}°`}
                    pointLabel="P"
                    legLabels={null}
                    showSpecialTicks
                    ariaLabel={`The unit circle with the angle ${example.deg} degrees in quadrant ${example.quadrant}. The dashed wedge marks the reference angle of ${ref} degrees between the terminal side and the x-axis.`}
                  />
                </div>
                <div className="uc-ref-example-body">
                  <span className="uc-ref-example-tag">Quadrant {example.quadrant}</span>
                  <h3 className="uc-ref-example-title">θ = {example.deg}° → θ_ref = {ref}°</h3>
                  <p className="uc-small-note">{example.words}</p>
                  <div className="uc-ref-example-formula"><Tex>{example.formula}</Tex></div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="uc-explorer">
          <figure className="uc-canvas-card">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Reference-angle finder</span>
                <p className="uc-canvas-title">Smallest angle to the x-axis</p>
              </div>
              <span className="uc-canvas-badge">θ = {formatUnitNumber(refAngle, 0)}°</span>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <UnitCircleFigure
                angleDeg={refAngle}
                showReference
                referenceLabel={refSnap.refDeg > 0.001 ? `${formatUnitNumber(refSnap.refDeg, 2)}°` : null}
                arcLabel={`${formatUnitNumber(refAngle, 0)}°`}
                pointLabel="P"
                legLabels={null}
                showSpecialTicks
                ariaLabel={`The unit circle with theta at ${formatUnitNumber(refAngle, 0)} degrees. The reference angle is ${formatUnitNumber(refSnap.refDeg, 2)} degrees.`}
              />
            </div>
            <figcaption className="uc-canvas-hint">
              The violet dashed wedge is measured from the terminal side to the nearest part of the
              x-axis. It never leaves the space between 0° and 90°.
            </figcaption>
          </figure>

          <div className="uc-side-stack">
            <div className="lab-controls uc-controls-card">
              <div className="slider-row">
                <div className="slider-head">
                  <span className="slider-name"><span className="slider-letter">θ</span><span className="slider-hint">angle in standard position</span></span>
                  <span className="slider-value">{formatUnitNumber(refAngle, 0)}°</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound">0°</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={0}
                    max={360}
                    step={1}
                    value={refAngle}
                    aria-label="Angle theta in degrees for the reference-angle finder"
                    onChange={(event) => setRefAngle(Number(event.target.value))}
                    style={sliderStyle(refAngle, 0, 360)}
                  />
                  <span className="slider-bound">360°</span>
                </div>
              </div>
              <div className="uc-preset-row" role="group" aria-label="Reference-angle presets">
                {REF_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`uc-chip${refAngle === preset ? " is-active" : ""}`}
                    aria-pressed={refAngle === preset}
                    onClick={() => setRefAngle(preset)}
                  >
                    {preset}°
                  </button>
                ))}
              </div>
            </div>

            <div className="info-card uc-readout-card">
              <div className="uc-readout-head">
                <h3 className="panel-title">{refQuadrantLabel}</h3>
                <span className="pill pill-soft">{formatUnitNumber(refSnap.refDeg, 2)}°</span>
              </div>
              <div className="uc-ref-box">
                <span className="uc-ref-label">Reference angle</span>
                <strong className="uc-ref-value">
                  {formatUnitNumber(refSnap.refDeg, 2)}°
                  {refRadTex && (
                    <span className="uc-ref-rad">
                      {" = "}
                      <Tex>{refRadTex}</Tex>
                    </span>
                  )}
                </strong>
                {!refIsAxis && (
                  <span className="uc-ref-rule">
                    <Tex>{refRule.deg}</Tex>
                    <span className="uc-inline-approx"> = {formatUnitNumber(refSnap.refDeg, 2)}°</span>
                  </span>
                )}
              </div>
              <p className="uc-explain-line">{refWork}</p>
              <p className="uc-small-note">
                Once you know the reference angle, use the quadrant to choose the sign of each
                trigonometric value.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Coterminal angles</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Two angles are **coterminal** when they share the same terminal side. Start with an angle $\theta$ and add or subtract complete turns. Adding one full turn, $360^\circ$ or $2\pi$ radians, lands on exactly the same point of the circle." />
          </p>
        </div>
        <div className="uc-formula-grid uc-formula-grid-2">
          <div className="uc-formula-card uc-formula-card-accent">
            <span className="uc-formula-chip-label">Degrees</span>
            <Tex display>{"\\theta + 360^\\circ k"}</Tex>
            <p className="uc-formula-desc">k is any integer. Positive k adds turns; negative k removes turns.</p>
          </div>
          <div className="uc-formula-card uc-formula-card-accent">
            <span className="uc-formula-chip-label">Radians</span>
            <Tex display>{"\\theta + 2\\pi k"}</Tex>
            <p className="uc-formula-desc">One full turn is 2π radians, so each change of k adds or subtracts 2π.</p>
          </div>
        </div>

        <div className="uc-coterminal-examples">
          <article className="uc-example-panel">
            <h3 className="uc-example-title">Starting from 30°</h3>
            <div className="uc-example-pills">
              <span className="uc-example-pill">k = 1 → 390°</span>
              <span className="uc-example-pill">k = 2 → 750°</span>
              <span className="uc-example-pill">k = −1 → −330°</span>
            </div>
            <p className="uc-small-note">All four angles — 30°, 390°, 750°, −330° — end at the same point: (√3/2, 1/2).</p>
          </article>
          <article className="uc-example-panel">
            <h3 className="uc-example-title">Starting from π/6 radians</h3>
            <div className="uc-example-pills">
              <span className="uc-example-pill">k = 1 → 13π/6</span>
              <span className="uc-example-pill">k = −1 → −11π/6</span>
              <span className="uc-example-pill">k = 2 → 25π/6</span>
            </div>
            <p className="uc-small-note">Adding 2π or subtracting 2π keeps the terminal side fixed, just like adding or subtracting 360°.</p>
          </article>
        </div>

        <CoterminalExplorer />
      </div>

      {/* Part C */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part C</span>
          <h2 className="block-title">Negative angles and rotations beyond 360°</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Angles are rotations, not just corners of a triangle. By convention, **counterclockwise rotation is positive** and **clockwise rotation is negative**. Starting from the positive x-axis and rotating clockwise by $60^\circ$ gives $-60^\circ$, which lands on the same terminal side as $300^\circ$." />
          </p>
          <p>
            <RichText text="An angle can also make more than one full revolution. $390^\circ$ is one full counterclockwise turn ($360^\circ$) plus another $30^\circ$. $450^\circ$ is a full turn plus $90^\circ$. In general, a rotation can be any real number — positive, negative, or larger than $360^\circ$." />
          </p>
        </div>

        <RotationLab />

        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">↺</span>
          <div>
            <p className="callout-title">The circle repeats every full turn</p>
            <p className="callout-text">
              <RichText text="Because every $360^\circ$ (or $2\pi$ radians) returns to the same point, the coordinates, sine, cosine, and tangent of coterminal angles are equal. For example, $\sin(-60^\circ) = \sin 300^\circ = -\dfrac{\sqrt{3}}{2}$, and $\cos 390^\circ = \cos 30^\circ = \dfrac{\sqrt{3}}{2}$." />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
