"use client";

import { useId, useLayoutEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import {
  LAB_X_MAX,
  LAB_X_MIN,
  LAB_Y_MAX,
  LAB_Y_MIN,
  coordinateText,
  formatTextNumber,
  inversePointPair,
  selectableExponents,
} from "@/lib/logs";

export interface SelectedPoint {
  side: "exp" | "log";
  /** The exponent t where the exponential point is (t, b^t). */
  t: number;
}

interface ExpLogPlotProps {
  base: number;
  showIdentity?: boolean;
  selected?: SelectedPoint | null;
  onSelect?: (point: SelectedPoint) => void;
  ariaLabel?: string;
}

const COLORS = {
  exp: "#5fa8ff",
  log: "#3ddc97",
  identity: "#ffb547",
  point: "#ffcf7a",
  grid: "rgba(150, 174, 216, 0.11)",
  axis: "rgba(214, 226, 250, 0.55)",
  tick: "rgba(196, 210, 236, 0.78)",
  muted: "#9fb0cf",
  halo: "#0b1322",
  asymptoteExp: "rgba(95, 168, 255, 0.62)",
  asymptoteLog: "rgba(61, 220, 151, 0.62)",
};

const SPAN = LAB_X_MAX - LAB_X_MIN;

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(Math.round(el.getBoundingClientRect().width));
    update();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

function buildExpPath(base: number, toX: (x: number) => number, toY: (y: number) => number): string {
  const samples = 640;
  let d = "";
  let drawing = false;
  for (let i = 0; i <= samples; i += 1) {
    const x = LAB_X_MIN + (i / samples) * SPAN;
    const y = Math.pow(base, x);
    if (!Number.isFinite(y) || y > LAB_Y_MAX + 0.8) {
      drawing = false;
      continue;
    }
    const px = toX(x);
    const py = toY(y);
    d += `${drawing ? " L" : " M"} ${px.toFixed(2)} ${py.toFixed(2)}`;
    drawing = true;
  }
  return d.trim();
}

function buildLogPath(base: number, toX: (x: number) => number, toY: (y: number) => number): string {
  const samples = 640;
  let d = "";
  let drawing = false;
  for (let i = 0; i <= samples; i += 1) {
    const y = LAB_Y_MIN + (i / samples) * SPAN;
    const x = Math.pow(base, y);
    if (!Number.isFinite(x) || x > LAB_X_MAX + 0.8) {
      drawing = false;
      continue;
    }
    const px = toX(x);
    const py = toY(y);
    d += `${drawing ? " L" : " M"} ${px.toFixed(2)} ${py.toFixed(2)}`;
    drawing = true;
  }
  return d.trim();
}

function tickLabel(value: number): string {
  return formatTextNumber(value, 0);
}

export function ExpLogPlot({
  base,
  showIdentity = false,
  selected = null,
  onSelect,
  ariaLabel,
}: ExpLogPlotProps) {
  const [containerRef, measured] = useElementWidth<HTMLDivElement>();
  const clipId = useId().replace(/:/g, "");

  const size = Math.min(Math.max(measured || 520, 264), 620);
  const pad = 18;
  const unit = (size - pad * 2) / SPAN;
  const toX = (x: number) => pad + (x - LAB_X_MIN) * unit;
  const toY = (y: number) => pad + (LAB_Y_MAX - y) * unit;

  const expPath = useMemo(() => buildExpPath(base, toX, toY), [base, size]); // eslint-disable-line react-hooks/exhaustive-deps
  const logPath = useMemo(() => buildLogPath(base, toX, toY), [base, size]); // eslint-disable-line react-hooks/exhaustive-deps
  const selectable = useMemo(() => selectableExponents(base), [base]);

  const ticks = useMemo(() => {
    const values: number[] = [];
    for (let v = LAB_X_MIN; v <= LAB_X_MAX + 1e-9; v += 1) values.push(v);
    return values;
  }, []);

  const pair = selected ? inversePointPair(base, selected.t) : null;
  const selectionValid =
    pair !== null &&
    Number.isFinite(pair.expY) &&
    pair.expY >= LAB_Y_MIN &&
    pair.expY <= LAB_Y_MAX &&
    pair.expX >= LAB_X_MIN &&
    pair.expX <= LAB_X_MAX;

  const expSelectedPx = selectionValid && pair ? { x: toX(pair.expX), y: toY(pair.expY) } : null;
  const logSelectedPx = selectionValid && pair ? { x: toX(pair.expY), y: toY(pair.expX) } : null;

  const handleClick = (event: ReactMouseEvent<SVGSVGElement>) => {
    if (!onSelect) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const sx = ((event.clientX - rect.left) / rect.width) * size;
    const sy = ((event.clientY - rect.top) / rect.height) * size;
    let best: { side: "exp" | "log"; t: number; distance: number } | null = null;
    for (const t of selectable) {
      const p = inversePointPair(base, t);
      const candidates: { side: "exp" | "log"; x: number; y: number }[] = [
        { side: "exp", x: toX(p.expX), y: toY(p.expY) },
        { side: "log", x: toX(p.expY), y: toY(p.expX) },
      ];
      for (const candidate of candidates) {
        const distance = Math.hypot(sx - candidate.x, sy - candidate.y);
        if (!best || distance < best.distance) {
          best = { side: candidate.side, t, distance };
        }
      }
    }
    if (best && best.distance <= 52) {
      onSelect({ side: best.side, t: best.t });
    }
  };

  const labelPlacement = (px: number, py: number, text: string, preferBelow: boolean) => {
    const approxWidth = text.length * 6.6 + 6;
    let anchor: "start" | "end" = "start";
    let x = px + 10;
    if (x + approxWidth > size - 4) {
      anchor = "end";
      x = px - 10;
    }
    let y = preferBelow ? py + 22 : py - 12;
    if (y > size - 6) y = py - 12;
    if (y < 16) y = py + 22;
    return { x, y, anchor };
  };

  const expLabelText = pair ? `(${coordinateText(pair.expX)}, ${coordinateText(pair.expY)})` : "";
  const logLabelText = pair ? `(${coordinateText(pair.expY)}, ${coordinateText(pair.expX)})` : "";
  const expLabel = expSelectedPx ? labelPlacement(expSelectedPx.x, expSelectedPx.y, expLabelText, false) : null;
  const logLabel = logSelectedPx ? labelPlacement(logSelectedPx.x, logSelectedPx.y, logLabelText, true) : null;

  const autoLabel =
    ariaLabel ??
    `Interactive graph of f of x equals ${formatTextNumber(base, 3)} to the power x and g of x equals log base ${formatTextNumber(base, 3)} of x. The curves are reflections of each other across y equals x.`;

  return (
    <div className="plot-shell logplot-shell" ref={containerRef}>
      <svg
        className="plot-svg logplot-svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={autoLabel}
        onClick={handleClick}
        style={{ cursor: onSelect ? "crosshair" : "default" }}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={pad} y={pad} width={size - pad * 2} height={size - pad * 2} rx={6} />
          </clipPath>
        </defs>

        <rect x={0} y={0} width={size} height={size} fill="transparent" />

        {/* Grid lines */}
        <g aria-hidden="true">
          {ticks.map((value) => (
            <g key={`grid-${value}`}>
              {value !== 0 && (
                <>
                  <line
                    x1={toX(value)}
                    y1={pad}
                    x2={toX(value)}
                    y2={size - pad}
                    stroke={COLORS.grid}
                    strokeWidth={1}
                  />
                  <line
                    x1={pad}
                    y1={toY(value)}
                    x2={size - pad}
                    y2={toY(value)}
                    stroke={COLORS.grid}
                    strokeWidth={1}
                  />
                </>
              )}
            </g>
          ))}
        </g>

        {/* Axes */}
        <g aria-hidden="true">
          <line x1={pad} y1={toY(0)} x2={size - pad} y2={toY(0)} stroke={COLORS.axis} strokeWidth={1.5} />
          <line x1={toX(0)} y1={pad} x2={toX(0)} y2={size - pad} stroke={COLORS.axis} strokeWidth={1.5} />

          {ticks.map((value) => {
            if (Math.abs(value) % 2 !== 0) return null;
            if (value === 0) return null;
            const xPos = toX(value);
            const yPos = toY(value);
            const nearRightEdge = xPos > size - pad - 12;
            const nearLeftEdge = xPos < pad + 10;
            const xAnchor = nearRightEdge ? "end" : nearLeftEdge ? "start" : "middle";
            return (
              <g key={`tick-${value}`}>
                <line
                  x1={xPos}
                  y1={toY(0) - 3}
                  x2={xPos}
                  y2={toY(0) + 3}
                  stroke={COLORS.axis}
                  strokeWidth={1.2}
                />
                <line
                  x1={toX(0) - 3}
                  y1={yPos}
                  x2={toX(0) + 3}
                  y2={yPos}
                  stroke={COLORS.axis}
                  strokeWidth={1.2}
                />
                <text
                  x={xPos}
                  y={toY(0) + 16}
                  textAnchor={xAnchor}
                  fontSize={10.5}
                  fill={COLORS.tick}
                >
                  {tickLabel(value)}
                </text>
                <text
                  x={toX(0) - 8}
                  y={yPos + 3.5}
                  textAnchor="end"
                  fontSize={10.5}
                  fill={COLORS.tick}
                >
                  {tickLabel(value)}
                </text>
              </g>
            );
          })}

          <text x={toX(0) - 7} y={toY(0) + 15} textAnchor="end" fontSize={10.5} fill={COLORS.tick}>
            0
          </text>
          <text x={size - pad} y={toY(0) - 8} textAnchor="end" fontSize={11} fontStyle="italic" fill={COLORS.muted}>
            x
          </text>
          <text x={toX(0) + 9} y={pad + 12} textAnchor="start" fontSize={11} fontStyle="italic" fill={COLORS.muted}>
            y
          </text>
        </g>

        {/* Asymptotes */}
        <g aria-hidden="true">
          <line
            x1={pad}
            y1={toY(0)}
            x2={size - pad}
            y2={toY(0)}
            stroke={COLORS.asymptoteExp}
            strokeWidth={1.8}
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
          <line
            x1={toX(0)}
            y1={pad}
            x2={toX(0)}
            y2={size - pad}
            stroke={COLORS.asymptoteLog}
            strokeWidth={1.8}
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
        </g>

        {/* y = x */}
        {showIdentity && (
          <g aria-hidden="true">
            <line
              x1={toX(LAB_X_MIN)}
              y1={toY(LAB_Y_MIN)}
              x2={toX(LAB_X_MAX)}
              y2={toY(LAB_Y_MAX)}
              stroke={COLORS.identity}
              strokeWidth={1.7}
              strokeDasharray="7 6"
              strokeLinecap="round"
              opacity={0.9}
            />
            <line
              x1={toX(LAB_X_MIN)}
              y1={toY(LAB_Y_MIN)}
              x2={toX(LAB_X_MAX)}
              y2={toY(LAB_Y_MAX)}
              stroke="transparent"
              strokeWidth={16}
            />
          </g>
        )}

        {/* Curves */}
        <g clipPath={`url(#${clipId})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={expPath} stroke={COLORS.exp} strokeWidth={7} opacity={0.2} />
          <path d={logPath} stroke={COLORS.log} strokeWidth={7} opacity={0.2} />
          <path d={expPath} stroke={COLORS.exp} strokeWidth={2.9} />
          <path d={logPath} stroke={COLORS.log} strokeWidth={2.9} />
          {selectionValid && expSelectedPx && logSelectedPx && (
            <line
              x1={expSelectedPx.x}
              y1={expSelectedPx.y}
              x2={logSelectedPx.x}
              y2={logSelectedPx.y}
              stroke={COLORS.identity}
              strokeWidth={1.5}
              strokeDasharray="4 4"
              opacity={0.85}
            />
          )}
        </g>

        {/* Selected inverse point pair */}
        {selectionValid && expSelectedPx && logSelectedPx && (
          <g>
            <circle
              cx={expSelectedPx.x}
              cy={expSelectedPx.y}
              r={11}
              fill="none"
              stroke={COLORS.point}
              strokeWidth={1.4}
              opacity={0.45}
              className="logplot-pulse"
            />
            <circle
              cx={logSelectedPx.x}
              cy={logSelectedPx.y}
              r={11}
              fill="none"
              stroke={COLORS.point}
              strokeWidth={1.4}
              opacity={0.45}
              className="logplot-pulse"
            />
            <circle cx={expSelectedPx.x} cy={expSelectedPx.y} r={6} fill={COLORS.point} stroke={COLORS.halo} strokeWidth={2} />
            <circle cx={logSelectedPx.x} cy={logSelectedPx.y} r={6} fill={COLORS.point} stroke={COLORS.halo} strokeWidth={2} />
            <circle cx={(expSelectedPx.x + logSelectedPx.x) / 2} cy={(expSelectedPx.y + logSelectedPx.y) / 2} r={2.6} fill={COLORS.identity} />
          </g>
        )}

        {/* Asymptote labels with a dark halo so they stay readable over curves */}
        <g aria-hidden="true" fontSize={10} fontWeight={600} fill={COLORS.muted} style={{ paintOrder: "stroke" }} stroke={COLORS.halo} strokeWidth={3.2} strokeLinejoin="round">
          <text x={size - pad - 2} y={toY(0) + 31} textAnchor="end" fill="#9cc6ff">
            asymptote y = 0
          </text>
          <text x={toX(0) + 7} y={pad + 26} textAnchor="start" fill="#8fe6c4">
            asymptote x = 0
          </text>
        </g>

        {/* Coordinate labels for the selected pair */}
        {expLabel && (
          <text
            x={expLabel.x}
            y={expLabel.y}
            textAnchor={expLabel.anchor}
            fontSize={12}
            fontWeight={700}
            fill={COLORS.point}
            style={{ paintOrder: "stroke" }}
            stroke={COLORS.halo}
            strokeWidth={4}
            strokeLinejoin="round"
          >
            {expLabelText}
          </text>
        )}
        {logLabel && (
          <text
            x={logLabel.x}
            y={logLabel.y}
            textAnchor={logLabel.anchor}
            fontSize={12}
            fontWeight={700}
            fill={COLORS.point}
            style={{ paintOrder: "stroke" }}
            stroke={COLORS.halo}
            strokeWidth={4}
            strokeLinejoin="round"
          >
            {logLabelText}
          </text>
        )}
      </svg>
    </div>
  );
}
