"use client";

import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { Math as Tex } from "@/components/ui/Math";
import { clamp, formatNumber } from "@/lib/circles";
import { arcPath, C, cornerArcPath, polarSvg, type SvgPoint } from "./visual";

const W = 640;
const H = 430;
const O: SvgPoint = { x: 320, y: 212 };
const R = 154;
const A_DEG = 212;
const B_DEG = 328;
const ARC_DEG = B_DEG - A_DEG;
const C_MIN = 15;
const C_MAX = 175;

export function InscribedAngleLab() {
  const [cDeg, setCDeg] = useState(90);
  const [showCentral, setShowCentral] = useState(true);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef(false);

  const A = polarSvg(O, R, A_DEG);
  const B = polarSvg(O, R, B_DEG);
  const Cc = polarSvg(O, R, cDeg);
  const inscribed = cornerArcPath(Cc, A, B, 34);
  const central = cornerArcPath(O, A, B, 38);
  const arcLabel = polarSvg(O, R + 24, 270);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const sx = ((clientX - rect.left) / rect.width) * W;
    const sy = ((clientY - rect.top) / rect.height) * H;
    const dx = sx - O.x;
    const dy = O.y - sy;
    if (Math.hypot(dx, dy) < 14) return;
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (deg < 0) deg += 360;
    const next = Math.round(clamp(deg, C_MIN, C_MAX));
    setCDeg(next);
  };

  const onHandlePointerDown = (event: ReactPointerEvent<SVGGElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const svg = svgRef.current;
    if (!svg) return;
    try {
      svg.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture can fail in older browsers; dragging still works while the pointer stays over the SVG.
    }
    draggingRef.current = true;
    setDragging(true);
    updateFromPointer(event.clientX, event.clientY);
  };

  const onSvgPointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!draggingRef.current) return;
    updateFromPointer(event.clientX, event.clientY);
  };

  const endDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore capture release failures.
    }
  };

  const onHandleKeyDown = (event: ReactKeyboardEvent<SVGGElement>) => {
    const delta = event.key === "ArrowLeft" || event.key === "ArrowDown" ? -2 : event.key === "ArrowRight" || event.key === "ArrowUp" ? 2 : 0;
    if (delta === 0) return;
    event.preventDefault();
    setCDeg((value) => clamp(value + delta, C_MIN, C_MAX));
  };

  const inscribedDeg = inscribed.angleDeg;
  const centralDeg = central.angleDeg;

  return (
    <div className="ci-lab-card" data-testid="inscribed-angle-lab">
      <p className="prose ci-lab-lead">
        Points A and B are fixed on the circle, so the intercepted arc AB never changes. Drag point C anywhere along the
        major arc. The inscribed angle at C changes its shape and direction, but its measure stays exactly half of the
        intercepted arc. You can also move C with the slider, the preset buttons, or the arrow keys.
      </p>

      <div className="ci-lab-layout">
        <div className="dark-canvas ci-lab-canvas">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className={`ci-inscribed-lab-svg${dragging ? " is-dragging" : ""}`}
            role="group"
            aria-label={`Interactive circle with fixed endpoints A and B. Intercepted arc AB is ${formatNumber(ARC_DEG, 0)} degrees. Point C is on the major arc and can be dragged. Inscribed angle ACB is ${formatNumber(inscribedDeg, 1)} degrees. Central angle AOB is ${formatNumber(centralDeg, 1)} degrees.`}
            onPointerMove={onSvgPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={() => {
              draggingRef.current = false;
              setDragging(false);
            }}
          >
            <circle cx={O.x} cy={O.y} r={R} fill="rgba(95,168,255,0.035)" stroke={C.muted} strokeWidth={2.4} />
            <path d={arcPath(O, R, A_DEG, B_DEG)} fill="none" stroke={C.amber} strokeWidth={7} strokeLinecap="round" />
            {showCentral && (
              <>
                <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke={C.purple} strokeWidth={2} strokeDasharray="5 4" />
                <line x1={O.x} y1={O.y} x2={B.x} y2={B.y} stroke={C.purple} strokeWidth={2} strokeDasharray="5 4" />
                <path d={central.d} fill="none" stroke={C.green} strokeWidth={3} strokeLinecap="round" />
              </>
            )}
            <line x1={Cc.x} y1={Cc.y} x2={A.x} y2={A.y} stroke={C.blue} strokeWidth={3} strokeLinecap="round" />
            <line x1={Cc.x} y1={Cc.y} x2={B.x} y2={B.y} stroke={C.blue} strokeWidth={3} strokeLinecap="round" />
            <path d={inscribed.d} fill="none" stroke={C.blue} strokeWidth={3.2} strokeLinecap="round" />

            <circle cx={O.x} cy={O.y} r={4.6} fill={C.edge} stroke={C.halo} strokeWidth={1.6} />
            <circle cx={A.x} cy={A.y} r={5.2} fill={C.amber} stroke={C.halo} strokeWidth={1.6} />
            <circle cx={B.x} cy={B.y} r={5.2} fill={C.amber} stroke={C.halo} strokeWidth={1.6} />

            <text x={O.x - 12} y={O.y + 19} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.edge}>O</text>
            <text x={A.x - 13} y={A.y + 5} textAnchor="end" fontSize={13} fontWeight={750} fill={C.amber}>A</text>
            <text x={B.x + 13} y={B.y + 5} textAnchor="start" fontSize={13} fontWeight={750} fill={C.amber}>B</text>
            <text x={arcLabel.x} y={arcLabel.y + 4} textAnchor="middle" fontSize={13} fontWeight={750} fill={C.amber}>
              arc AB = {formatNumber(ARC_DEG, 0)}°
            </text>
            <text
              x={inscribed.mid.x}
              y={inscribed.mid.y + 4}
              textAnchor="middle"
              fontSize={15}
              fontWeight={800}
              fill={C.blue}
              stroke={C.halo}
              strokeWidth={4}
              style={{ paintOrder: "stroke" }}
            >
              {formatNumber(inscribedDeg, 1)}°
            </text>
            {showCentral && (
              <text x={central.mid.x} y={central.mid.y + 4} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.green}>
                {formatNumber(centralDeg, 1)}°
              </text>
            )}

            {/* Draggable point C */}
            <g
              role="slider"
              tabIndex={0}
              aria-label="Position of point C on the major arc"
              aria-valuemin={C_MIN}
              aria-valuemax={C_MAX}
              aria-valuenow={cDeg}
              aria-valuetext={`${cDeg} degrees around the circle`}
              onPointerDown={onHandlePointerDown}
              onKeyDown={onHandleKeyDown}
              className="ci-drag-handle"
              data-testid="inscribed-handle"
            >
              <circle cx={Cc.x} cy={Cc.y} r={26} fill="transparent" />
              <circle cx={Cc.x} cy={Cc.y} r={dragging ? 12 : 10} fill={C.purple} stroke="#ffffff" strokeWidth={2.2} />
              <circle cx={Cc.x} cy={Cc.y} r={3.4} fill="#ffffff" />
              <text
                x={Cc.x + 15}
                y={Cc.y - 12}
                fontSize={13.5}
                fontWeight={800}
                fill={C.purple}
                stroke={C.halo}
                strokeWidth={4}
                style={{ paintOrder: "stroke" }}
              >
                C
              </text>
            </g>
            <text x={W - 16} y={H - 16} textAnchor="end" fontSize={11} fill={C.muted}>
              Drag C
            </text>
          </svg>
        </div>

        <div className="ci-lab-panel">
          <div className="info-card ci-control-card">
            <h3 className="panel-title">Move point C</h3>
            <label className="ci-field" htmlFor="ci-inscribed-c-slider">
              <span className="sd-field-label">Position of C = {cDeg}° around the circle</span>
              <input
                id="ci-inscribed-c-slider"
                type="range"
                min={C_MIN}
                max={C_MAX}
                step={1}
                value={cDeg}
                onChange={(event) => setCDeg(Number(event.target.value))}
                className="ci-range"
                data-testid="inscribed-c-slider"
              />
            </label>
            <div className="ci-preset-row" role="group" aria-label="Point C presets">
              {[30, 60, 90, 120, 150].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`sd-chip${cDeg === preset ? " is-active" : ""}`}
                  onClick={() => setCDeg(preset)}
                  data-testid={`inscribed-preset-${preset}`}
                >
                  {preset}°
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`ci-toggle${showCentral ? " is-on" : ""}`}
              aria-pressed={showCentral}
              onClick={() => setShowCentral((value) => !value)}
              data-testid="inscribed-toggle-central"
            >
              <span className="ci-toggle-dot" aria-hidden="true" />
              Central angle {showCentral ? "shown" : "hidden"}
            </button>
          </div>

          <div className="info-card ci-measure-card" aria-live="polite">
            <h3 className="panel-title">Live measurements</h3>
            <div className="ci-measure-row">
              <span>Intercepted arc AB</span>
              <strong data-testid="inscribed-arc-value">{formatNumber(ARC_DEG, 0)}°</strong>
            </div>
            <div className="ci-measure-row">
              <span>Inscribed ∠ACB</span>
              <strong data-testid="inscribed-angle-value">{formatNumber(inscribedDeg, 1)}°</strong>
            </div>
            <div className="ci-measure-row">
              <span>Central ∠AOB</span>
              <strong data-testid="inscribed-central-value">{formatNumber(centralDeg, 1)}°</strong>
            </div>
            <div className="ci-relation" data-testid="inscribed-relation">
              <Tex>{`\\angle ACB = \\tfrac{1}{2}\\,\\widehat{AB} = \\tfrac{1}{2}(${formatNumber(ARC_DEG, 0)}^\\circ) = ${formatNumber(inscribedDeg, 1)}^\\circ`}</Tex>
            </div>
            <p className="sd-small-note">
              Every position of C on the major arc intercepts the same arc AB, so every inscribed angle equals{" "}
              {formatNumber(inscribedDeg, 1)}°. This is why inscribed angles on the same arc are equal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
