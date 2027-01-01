"use client";

import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { analyzeQuadratic, compactNumber, evaluate } from "@/lib/quadratic";

export interface PlotWindow {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export const LAB_WINDOW: PlotWindow = { xMin: -10, xMax: 10, yMin: -10, yMax: 10 };
export const MINI_WINDOW: PlotWindow = { xMin: -6, xMax: 6, yMin: -5, yMax: 7 };

interface ParabolaPlotProps {
  a: number;
  b: number;
  c: number;
  window?: PlotWindow;
  variant?: "lab" | "mini";
  height?: number;
  markers?: "none" | "roots" | "all";
  pointLabels?: boolean;
  axisLine?: boolean;
  ariaLabel?: string;
  className?: string;
}

const COLORS = {
  curve: "#5fa8ff",
  vertex: "#ffb547",
  root: "#3ddc97",
  yint: "#c08bff",
  grid: "rgba(150, 174, 216, 0.11)",
  gridMajor: "rgba(150, 174, 216, 0.2)",
  axis: "rgba(214, 226, 250, 0.58)",
  tick: "rgba(196, 210, 236, 0.78)",
  symmetry: "rgba(214, 228, 255, 0.42)",
  chipBg: "rgba(8, 15, 29, 0.82)",
  chipBorder: "rgba(255, 255, 255, 0.12)",
  chipText: "#eaf1ff",
};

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

function niceStep(span: number, target: number): number {
  const raw = span / target;
  const magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / magnitude;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return nice * magnitude;
}

function gridTicks(min: number, max: number, step: number): { value: number; index: number }[] {
  const out: { value: number; index: number }[] = [];
  const start = Math.ceil((min - 1e-9) / step);
  const end = Math.floor((max + 1e-9) / step);
  for (let i = start; i <= end; i++) {
    const value = i * step;
    if (value < min - 1e-9 || value > max + 1e-9) continue;
    out.push({ value: Math.abs(value) < 1e-9 ? 0 : value, index: i });
  }
  return out;
}

function tickText(value: number, step: number): string {
  const decimals = step < 0.1 ? 2 : step < 1 ? 1 : 0;
  return compactNumber(value, decimals);
}

interface Chip {
  cx: number;
  cy: number;
  text: string;
  color: string;
  anchor: "middle" | "start" | "end";
}

export function ParabolaPlot({
  a,
  b,
  c,
  window: win = LAB_WINDOW,
  variant = "lab",
  height,
  markers = "all",
  pointLabels,
  axisLine,
  ariaLabel,
  className,
}: ParabolaPlotProps) {
  const [containerRef, measured] = useElementWidth<HTMLDivElement>();
  const clipId = useId().replace(/:/g, "");
  const width = measured || (variant === "mini" ? 320 : 640);
  const compact = width < 480;
  const isMini = variant === "mini";
  const svgHeight =
    height ??
    (isMini ? (compact ? 190 : 220) : compact ? 300 : width < 760 ? 380 : 470);
  const pad = isMini ? 8 : 10;
  // Clamp so a transient zero-width measurement (for example during a full-page capture) never produces a negative SVG width.
  const plotW = Math.max(0, width - pad * 2);
  const plotH = Math.max(0, svgHeight - pad * 2);

  const layout = useMemo(() => {
    const { xMin, xMax, yMin, yMax } = win;
    const xSpan = xMax - xMin;
    const ySpan = yMax - yMin;
    const toX = (x: number) => pad + ((x - xMin) / xSpan) * plotW;
    const toY = (y: number) => pad + ((yMax - y) / ySpan) * plotH;
    const targetLines = isMini ? 12 : compact ? 12 : 20;
    const stepX = niceStep(xSpan, targetLines);
    const stepY = niceStep(ySpan, targetLines);

    const samples = Math.max(160, Math.round(plotW / 2));
    let d = "";
    for (let i = 0; i <= samples; i++) {
      const x = xMin + (xSpan * i) / samples;
      const y = evaluate(a, b, c, x);
      const px = toX(x);
      const py = Math.max(-svgHeight * 4, Math.min(svgHeight * 5, toY(y)));
      d += `${i === 0 ? "M" : "L"}${px.toFixed(2)} ${py.toFixed(2)} `;
    }

    const analysis = analyzeQuadratic(a, b, c);
    const showMarkers = markers !== "none";
    const showLabels = pointLabels ?? (!isMini && !compact && markers === "all");
    const showAxis = axisLine ?? (markers === "all");
    const inX = (x: number) => x >= xMin - 1e-9 && x <= xMax + 1e-9;
    const inY = (y: number) => y >= yMin - 1e-9 && y <= yMax + 1e-9;

    const vertex = analysis.vertex && inX(analysis.vertex.x) && inY(analysis.vertex.y) ? analysis.vertex : null;
    const roots = showMarkers ? analysis.roots.filter((r) => inX(r) && inY(0)) : [];
    const yIntVisible = showMarkers && inX(0) && inY(c);
    const rootAtOrigin = roots.some((r) => Math.abs(r) < 1e-9);
    const vertexIsRoot = analysis.rootCount === 1 && vertex !== null;
    const vertexIsYInt = vertex !== null && Math.abs(vertex.x) < 1e-9 && Math.abs(vertex.y - c) < 1e-9;

    const chips: Chip[] = [];
    if (showLabels) {
      if (vertex) {
        const extras = [vertexIsRoot ? "root" : null, vertexIsYInt ? "y-intercept" : null].filter(Boolean);
        const name = extras.length ? `Vertex & ${extras.join(" & ")}` : "Vertex";
        const text = `${name} (${compactNumber(vertex.x, 2)}, ${compactNumber(vertex.y, 2)})`;
        chips.push({ cx: toX(vertex.x), cy: toY(vertex.y) + 28, text, color: COLORS.vertex, anchor: "middle" });
      }

      const labelledRoots = roots.filter((r) => !(vertexIsRoot && vertex && Math.abs(vertex.x - r) < 1e-9));
      const rootChips: Chip[] = labelledRoots.map((r) => {
        const atOrigin = Math.abs(r) < 1e-9 && yIntVisible;
        const text = atOrigin ? "Root & y-intercept (0, 0)" : `x = ${compactNumber(r, 2)}`;
        return { cx: toX(r), cy: toY(0) - 22, text, color: COLORS.root, anchor: "middle" as const };
      });
      if (rootChips.length === 2) {
        const w1 = rootChips[0].text.length * 6.3 + 18;
        const w2 = rootChips[1].text.length * 6.3 + 18;
        if (rootChips[1].cx - rootChips[0].cx < (w1 + w2) / 2 + 8) {
          rootChips[0].cx = toX(labelledRoots[0]) - 6;
          rootChips[0].anchor = "end";
          rootChips[1].cx = toX(labelledRoots[1]) + 6;
          rootChips[1].anchor = "start";
        }
      }
      chips.push(...rootChips);

      if (yIntVisible && !vertexIsYInt && !rootAtOrigin) {
        const text = `y-intercept (0, ${compactNumber(c, 2)})`;
        const nearAxis = Math.abs(c) < 0.75;
        chips.push({
          cx: toX(0) + 10,
          cy: toY(c) + (nearAxis ? 16 : 0),
          text,
          color: COLORS.yint,
          anchor: "start",
        });
      }
    }

    const showAxisLabel = showLabels && analysis.axis !== null && inX(analysis.axis);
    const axisChip = showAxisLabel
      ? { cx: toX(analysis.axis as number), cy: pad + 14, text: `x = ${compactNumber(analysis.axis as number, 2)}` }
      : null;

    return {
      toX, toY, stepX, stepY, d, analysis, vertex, roots, yIntVisible, rootAtOrigin,
      vertexIsRoot, chips, axisChip, showAxis, showMarkers,
      xTicks: gridTicks(win.xMin, win.xMax, stepX),
      yTicks: gridTicks(win.yMin, win.yMax, stepY),
      xSpan, ySpan,
    };
  }, [a, b, c, win, pad, plotW, plotH, svgHeight, compact, isMini, markers, pointLabels, axisLine]);

  const { toX, toY, stepX, stepY, d, analysis, vertex, roots, yIntVisible, rootAtOrigin, vertexIsRoot, chips, axisChip, showAxis, showMarkers } = layout;
  const xAxisY = toY(0);
  const yAxisX = toX(0);
  const xAxisVisible = win.yMin <= 0 && win.yMax >= 0;
  const yAxisVisible = win.xMin <= 0 && win.xMax >= 0;
  const fontSize = isMini ? 10.5 : 11.5;

  return (
    <div ref={containerRef} className={`plot-shell ${className ?? ""}`}>
      <svg
        className="plot-svg"
        width="100%"
        height={svgHeight}
        viewBox={`0 0 ${width} ${svgHeight}`}
        role="img"
        aria-label={ariaLabel ?? "Graph of a quadratic function on a coordinate plane"}
      >
        <defs>
          <clipPath id={`clip-${clipId}`}>
            <rect x={pad} y={pad} width={plotW} height={plotH} rx={6} />
          </clipPath>
        </defs>

        <rect x={pad} y={pad} width={plotW} height={plotH} rx={8} fill="transparent" />

        <g clipPath={`url(#clip-${clipId})`} aria-hidden="true">
          {/* Vertical grid */}
          {layout.xTicks.map(({ value, index }) => {
            const px = Math.round(toX(value)) + 0.5;
            const major = index % 5 === 0;
            return (
              <line key={`gx-${index}`} x1={px} x2={px} y1={pad} y2={pad + plotH}
                stroke={major ? COLORS.gridMajor : COLORS.grid} strokeWidth={1} />
            );
          })}
          {/* Horizontal grid */}
          {layout.yTicks.map(({ value, index }) => {
            const py = Math.round(toY(value)) + 0.5;
            const major = index % 5 === 0;
            return (
              <line key={`gy-${index}`} x1={pad} x2={pad + plotW} y1={py} y2={py}
                stroke={major ? COLORS.gridMajor : COLORS.grid} strokeWidth={1} />
            );
          })}
          {/* Axes */}
          {xAxisVisible && (
            <line x1={pad} x2={pad + plotW} y1={Math.round(xAxisY) + 0.5} y2={Math.round(xAxisY) + 0.5}
              stroke={COLORS.axis} strokeWidth={1.4} />
          )}
          {yAxisVisible && (
            <line x1={Math.round(yAxisX) + 0.5} x2={Math.round(yAxisX) + 0.5} y1={pad} y2={pad + plotH}
              stroke={COLORS.axis} strokeWidth={1.4} />
          )}

          {/* Axis of symmetry */}
          {showAxis && analysis.axis !== null && (
            <line
              x1={toX(analysis.axis)} x2={toX(analysis.axis)} y1={pad} y2={pad + plotH}
              stroke={COLORS.symmetry} strokeWidth={1.3} strokeDasharray="4 6"
            />
          )}

          {/* The parabola */}
          <path d={d} fill="none" stroke={COLORS.curve} strokeWidth={isMini ? 2.4 : 3}
            strokeLinecap="round" strokeLinejoin="round" />

          {/* Y-intercept */}
          {showMarkers && yIntVisible && !rootAtOrigin && (
            <circle cx={toX(0)} cy={toY(c)} r={isMini ? 4.5 : 5.5} fill={COLORS.yint}
              stroke="#0b1322" strokeWidth={2} />
          )}
          {showMarkers && yIntVisible && rootAtOrigin && (
            <circle cx={toX(0)} cy={toY(0)} r={isMini ? 3.5 : 4.5} fill={COLORS.yint}
              stroke="#0b1322" strokeWidth={1.5} />
          )}

          {/* Roots */}
          {roots.map((r, i) => {
            const atVertex = vertexIsRoot && vertex && Math.abs(vertex.x - r) < 1e-9;
            return (
              <circle key={`root-${i}`} cx={toX(r)} cy={toY(0)} r={atVertex ? 8.5 : isMini ? 5 : 6}
                fill={atVertex ? COLORS.vertex : COLORS.root} stroke="#0b1322" strokeWidth={2} />
            );
          })}

          {/* Vertex */}
          {vertex && (
            <circle cx={toX(vertex.x)} cy={toY(vertex.y)} r={isMini ? 5.5 : 6.5} fill={COLORS.vertex}
              stroke="#0b1322" strokeWidth={2} />
          )}
        </g>

        {/* Tick labels */}
        <g aria-hidden="true" fontSize={fontSize} fill={COLORS.tick}>
          {xAxisVisible &&
            layout.xTicks
              .filter(({ index }) => index % 2 === 0)
              .map(({ value, index }) => {
                if (Math.abs(value) < 1e-9) return null;
                const px = toX(value);
                if (px < 18 || px > width - 18) return null;
                let ly = xAxisY + 16;
                if (ly > svgHeight - pad - 2) ly = xAxisY - 7;
                return (
                  <text key={`tx-${index}`} x={px} y={ly} textAnchor="middle">{tickText(value, stepX)}</text>
                );
              })}
          {yAxisVisible &&
            layout.yTicks
              .filter(({ index }) => index % 2 === 0)
              .map(({ value, index }) => {
                if (Math.abs(value) < 1e-9) return null;
                const py = toY(value) + 3.5;
                if (py < pad + 9 || py > svgHeight - pad - 2) return null;
                const rightSide = yAxisX < width - 36;
                const lx = rightSide ? yAxisX + 7 : yAxisX - 7;
                return (
                  <text key={`ty-${index}`} x={lx} y={py} textAnchor={rightSide ? "start" : "end"}>{tickText(value, stepY)}</text>
                );
              })}
          {xAxisVisible && yAxisVisible && (() => {
            const ox = yAxisX - 6;
            const oy = xAxisY + 16;
            if (oy > svgHeight - pad - 2 || ox < 8) return null;
            return <text x={ox} y={oy} textAnchor="end">0</text>;
          })()}
        </g>

        {/* Axis label and point labels */}
        {showAxis && axisChip && !isMini && (
          <g aria-hidden="true">
            <rect x={Math.max(pad + 2, axisChip.cx - 26)} y={axisChip.cy - 10} width={52} height={19} rx={6}
              fill={COLORS.chipBg} stroke={COLORS.chipBorder} strokeWidth={1} />
            <text x={axisChip.cx} y={axisChip.cy + 3} textAnchor="middle" fontSize={10.5}
              fill={COLORS.chipText}>{axisChip.text}</text>
          </g>
        )}
        {chips.map((chip, i) => {
          const w = chip.text.length * 6.15 + 18;
          const h = 21;
          let left = chip.anchor === "middle" ? chip.cx - w / 2 : chip.anchor === "end" ? chip.cx - w : chip.cx;
          left = Math.max(pad + 3, Math.min(width - pad - 3 - w, left));
          let top = chip.cy - h / 2;
          top = Math.max(pad + 2, Math.min(svgHeight - pad - 2 - h, top));
          return (
            <g key={`chip-${i}`} aria-hidden="true">
              <rect x={left} y={top} width={w} height={h} rx={6} fill={COLORS.chipBg}
                stroke={COLORS.chipBorder} strokeWidth={1} />
              <text x={left + 9} y={top + 14.2} fontSize={11} fontWeight={560} fill={COLORS.chipText}>
                {chip.text}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
