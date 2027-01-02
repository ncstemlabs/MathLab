"use client";

import { useId, useMemo, useState } from "react";
import { formatNumber } from "@/lib/circles";
import { C } from "./visual";

const W = 680;
const H = 360;
const CX = 340;
const CY = 184;
const RV = 112;

interface AreaRearrangeVisualProps {
  sectors: number;
  progress: number;
}

/** Pure SVG picture: sectors around a circle morph into an approximate rectangle. */
export function AreaRearrangeVisual({ sectors, progress }: AreaRearrangeVisualProps) {
  const n = Math.max(8, Math.min(64, Math.round(sectors / 4) * 4));
  const t = Math.max(0, Math.min(1, progress));
  const alpha = (Math.PI * 2) / n;
  const half = alpha / 2;
  const m = n / 2;
  const w = 2 * RV * Math.sin(half);
  const x0 = CX - ((m + 0.5) * w) / 2;
  const yTop = CY - RV / 2;
  const yBottom = CY + RV / 2;

  const wedges = useMemo(() => {
    const segments = Math.min(14, Math.max(3, Math.ceil((alpha * 180) / Math.PI / 8)));
    const result: { d: string; fill: string; stroke: string; index: number }[] = [];
    for (let i = 0; i < n; i += 1) {
      const isEven = i % 2 === 0;
      const j = isEven ? i / 2 : (i - 1) / 2;
      const apex0 = { x: CX, y: CY };
      const apex1 = isEven
        ? { x: x0 + (j + 0.5) * w, y: yBottom }
        : { x: x0 + (j + 1) * w, y: yTop };
      const beta0 = -Math.PI / 2 - i * alpha;
      const beta1 = isEven ? -Math.PI / 2 : Math.PI / 2;
      const apex = {
        x: apex0.x + (apex1.x - apex0.x) * t,
        y: apex0.y + (apex1.y - apex0.y) * t,
      };
      let d = `M ${apex.x.toFixed(2)} ${apex.y.toFixed(2)}`;
      for (let k = 0; k <= segments; k += 1) {
        const u = k / segments;
        const a0 = beta0 - half + u * alpha;
        const a1 = beta1 - half + u * alpha;
        const px0 = apex0.x + RV * Math.cos(a0);
        const py0 = apex0.y + RV * Math.sin(a0);
        const px1 = apex1.x + RV * Math.cos(a1);
        const py1 = apex1.y + RV * Math.sin(a1);
        const x = px0 + (px1 - px0) * t;
        const y = py0 + (py1 - py0) * t;
        d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
      }
      d += " Z";
      result.push({
        d,
        fill: isEven ? "rgba(95, 168, 255, 0.32)" : "rgba(255, 181, 71, 0.3)",
        stroke: isEven ? C.blue : C.amber,
        index: i,
      });
    }
    return result;
  }, [alpha, half, n, t, w, x0, yBottom, yTop]);

  const showMeasure = t > 0.72;
  const topWidth = m * w;
  const dimX = x0 + (m + 0.5) * w + 24;
  const dimY = yTop - 26;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="ci-area-svg"
      role="img"
      aria-label={`A circle cut into ${n} equal sectors. Rearrangement progress is ${Math.round(t * 100)} percent. At 100 percent the alternating sectors form an approximate rectangle with height r and base approximately pi r.`}
    >
      <line
        x1={x0}
        y1={CY}
        x2={x0 + (m + 0.5) * w}
        y2={CY}
        stroke="rgba(255,255,255,0.12)"
        strokeWidth={1}
        strokeDasharray="4 6"
      />
      {wedges.map((wedge) => (
        <path key={wedge.index} d={wedge.d} fill={wedge.fill} stroke={wedge.stroke} strokeWidth={1.5} strokeLinejoin="round" />
      ))}

      {t < 0.08 && (
        <>
          <line x1={CX} y1={CY} x2={CX + RV} y2={CY} stroke={C.edge} strokeWidth={2} strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={4.5} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
          <text x={CX + RV / 2} y={CY - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.edge}>
            r
          </text>
          <text x={CX} y={CY + RV + 34} textAnchor="middle" fontSize={13.5} fontWeight={650} fill={C.soft}>
            {n} equal sectors, each with arc {formatNumber(360 / n, 1)}°
          </text>
        </>
      )}

      {showMeasure && (
        <>
          <line x1={x0} y1={dimY} x2={x0 + topWidth} y2={dimY} stroke={C.green} strokeWidth={1.8} />
          <line x1={x0} y1={dimY - 6} x2={x0} y2={dimY + 6} stroke={C.green} strokeWidth={1.8} />
          <line x1={x0 + topWidth} y1={dimY - 6} x2={x0 + topWidth} y2={dimY + 6} stroke={C.green} strokeWidth={1.8} />
          <text x={x0 + topWidth / 2} y={dimY - 10} textAnchor="middle" fontSize={14} fontWeight={750} fill={C.green}>
            base ≈ half the circumference = πr
          </text>

          <line x1={dimX} y1={yTop} x2={dimX} y2={yBottom} stroke={C.pink} strokeWidth={1.8} />
          <line x1={dimX - 6} y1={yTop} x2={dimX + 6} y2={yTop} stroke={C.pink} strokeWidth={1.8} />
          <line x1={dimX - 6} y1={yBottom} x2={dimX + 6} y2={yBottom} stroke={C.pink} strokeWidth={1.8} />
          <text
            x={Math.min(dimX + 12, W - 52)}
            y={CY + 5}
            fontSize={13.5}
            fontWeight={750}
            fill={C.pink}
            textAnchor="start"
          >
            height ≈ r
          </text>
        </>
      )}
    </svg>
  );
}

interface AreaRearrangeDemoProps {
  initialSectors?: number;
  initialProgress?: number;
  testIdPrefix?: string;
  title?: string;
}

/** Interactive controls around the area rearrangement: vary the sector count and slide from circle to rectangle. */
export function AreaRearrangeDemo({
  initialSectors = 24,
  initialProgress = 0,
  testIdPrefix = "area",
  title = "From circle to rectangle",
}: AreaRearrangeDemoProps) {
  const [sectors, setSectors] = useState(initialSectors);
  const [progress, setProgress] = useState(initialProgress);
  const sectorId = useId();
  const morphId = useId();
  const pct = Math.round(progress * 100);
  const baseFactor = sectors * Math.sin(Math.PI / sectors);

  return (
    <div className="ci-area-demo" data-testid={`${testIdPrefix}-demo`}>
      <div className="ci-area-head">
        <div>
          <p className="ci-eyebrow">Interactive visual</p>
          <h3 className="panel-title">{title}</h3>
        </div>
        <div className="ci-area-controls">
          <div className="ci-slider-field">
            <label htmlFor={sectorId} className="sd-field-label">Sectors: {sectors}</label>
            <input
              id={sectorId}
              type="range"
              min={8}
              max={48}
              step={4}
              value={sectors}
              onChange={(event) => setSectors(Number(event.target.value))}
              className="ci-range"
              data-testid={`${testIdPrefix}-sectors`}
            />
          </div>
          <div className="ci-segmented" role="group" aria-label="Rearrange the sectors">
            <button
              type="button"
              className={`ci-segment${progress === 0 ? " is-active" : ""}`}
              onClick={() => setProgress(0)}
              data-testid={`${testIdPrefix}-circle-btn`}
            >
              Circle
            </button>
            <button
              type="button"
              className={`ci-segment${progress === 1 ? " is-active" : ""}`}
              onClick={() => setProgress(1)}
              data-testid={`${testIdPrefix}-rearrange-btn`}
            >
              Rearrange
            </button>
          </div>
        </div>
      </div>

      <div className="dark-canvas ci-area-canvas">
        <AreaRearrangeVisual sectors={sectors} progress={progress} />
      </div>

      <div className="ci-morph-row">
        <label htmlFor={morphId} className="sd-field-label">
          Unroll: {pct}%
        </label>
        <input
          id={morphId}
          type="range"
          min={0}
          max={100}
          step={1}
          value={pct}
          onChange={(event) => setProgress(Number(event.target.value) / 100)}
          className="ci-range"
          data-testid={`${testIdPrefix}-morph`}
        />
      </div>

      <div className="ci-area-readout" aria-live="polite">
        <div className="ci-readout-cell">
          <span className="ci-readout-label">Sectors</span>
          <strong>{sectors}</strong>
          <span className="sd-small-note">Each arc is {formatNumber(360 / sectors, 2)}°.</span>
        </div>
        <div className="ci-readout-cell">
          <span className="ci-readout-label">Base (top arcs)</span>
          <strong>{formatNumber(baseFactor, 4)} r</strong>
          <span className="sd-small-note">This approaches πr ≈ 3.1416 r as sectors increase.</span>
        </div>
        <div className="ci-readout-cell">
          <span className="ci-readout-label">Height</span>
          <strong>r</strong>
          <span className="sd-small-note">The straight sides of each sector are radii.</span>
        </div>
        <div className="ci-readout-cell">
          <span className="ci-readout-label">Approximate area</span>
          <strong>{formatNumber(baseFactor, 4)} r²</strong>
          <span className="sd-small-note">Base × height approaches πr × r = πr².</span>
        </div>
      </div>
    </div>
  );
}
