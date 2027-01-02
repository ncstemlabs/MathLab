"use client";

import { formatTextNumber } from "@/lib/logs";

interface LogPreviewPlotProps {
  base: number;
  ariaLabel?: string;
}

const W = 460;
const H = 270;
const PAD = { left: 34, right: 14, top: 14, bottom: 28 };
const X_MIN = -1;
const X_MAX = 9;
const Y_MIN = -3;
const Y_MAX = 6;

/** Small static graph of y = log_b(x) for the knowledge check. */
export function LogPreviewPlot({ base, ariaLabel }: LogPreviewPlotProps) {
  const toX = (x: number) => PAD.left + ((x - X_MIN) / (X_MAX - X_MIN)) * (W - PAD.left - PAD.right);
  const toY = (y: number) => H - PAD.bottom - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * (H - PAD.top - PAD.bottom);

  const samples = 300;
  let d = "";
  let drawing = false;
  for (let i = 0; i <= samples; i += 1) {
    const y = Y_MIN + (i / samples) * (Y_MAX - Y_MIN);
    const x = Math.pow(base, y);
    if (!Number.isFinite(x) || x > X_MAX + 0.4) {
      drawing = false;
      continue;
    }
    const px = toX(x);
    const py = toY(y);
    d += `${drawing ? " L" : " M"} ${px.toFixed(2)} ${py.toFixed(2)}`;
    drawing = true;
  }

  const xTicks = [0, 2, 4, 6, 8];
  const yTicks = [-2, 0, 2, 4, 6];
  const curveColor = "#5fa8ff";
  const axisColor = "rgba(214, 226, 250, 0.55)";
  const tickColor = "rgba(196, 210, 236, 0.78)";
  const gridColor = "rgba(150, 174, 216, 0.11)";
  const halo = "#0b1322";

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="log-preview-svg"
      role="img"
      aria-label={
        ariaLabel ??
        `Graph of y equals log base ${formatTextNumber(base, 3)} of x. The y-axis is a vertical asymptote at x = 0. The curve passes through (1, 0) and rises to the right.`
      }
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="transparent" />
      <g aria-hidden="true">
        {xTicks.map((x) => (
          <line key={`gx-${x}`} x1={toX(x)} y1={PAD.top} x2={toX(x)} y2={H - PAD.bottom} stroke={gridColor} strokeWidth={1} />
        ))}
        {yTicks.map((y) => (
          <line key={`gy-${y}`} x1={PAD.left} y1={toY(y)} x2={W - PAD.right} y2={toY(y)} stroke={gridColor} strokeWidth={1} />
        ))}
        <line x1={PAD.left} y1={toY(0)} x2={W - PAD.right} y2={toY(0)} stroke={axisColor} strokeWidth={1.4} />
        <line x1={toX(0)} y1={PAD.top} x2={toX(0)} y2={H - PAD.bottom} stroke={axisColor} strokeWidth={1.4} />
        {xTicks.map((x) => (
          <text key={`tx-${x}`} x={toX(x)} y={toY(0) + 17} textAnchor="middle" fontSize={11} fill={tickColor}>
            {x}
          </text>
        ))}
        {yTicks.filter((y) => y !== 0).map((y) => (
          <text key={`ty-${y}`} x={toX(0) - 8} y={toY(y) + 4} textAnchor="end" fontSize={11} fill={tickColor}>
            {formatTextNumber(y, 0)}
          </text>
        ))}
        <text x={toX(0) - 7} y={toY(0) + 17} textAnchor="end" fontSize={11} fill={tickColor}>
          0
        </text>
        <text x={W - PAD.right} y={toY(0) - 7} textAnchor="end" fontSize={11} fontStyle="italic" fill="#9fb0cf">x</text>
        <text x={toX(0) + 9} y={PAD.top + 12} textAnchor="start" fontSize={11} fontStyle="italic" fill="#9fb0cf">y</text>
      </g>

      {/* Vertical asymptote x = 0 */}
      <g aria-hidden="true">
        <line
          x1={toX(0)}
          y1={PAD.top}
          x2={toX(0)}
          y2={H - PAD.bottom}
          stroke="rgba(61, 220, 151, 0.62)"
          strokeWidth={1.5}
          strokeDasharray="3 5"
          strokeLinecap="round"
        />
        <line x1={toX(0)} y1={PAD.top} x2={toX(0)} y2={H - PAD.bottom} stroke="transparent" strokeWidth={14} />
      </g>

      <path d={d.trim()} fill="none" stroke={curveColor} strokeWidth={7} opacity={0.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d.trim()} fill="none" stroke={curveColor} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />

      {/* Key point (1, 0) */}
      <circle cx={toX(1)} cy={toY(0)} r={5} fill="#ffcf7a" stroke={halo} strokeWidth={2} />
      <text
        x={toX(1) + 10}
        y={toY(0) - 9}
        fontSize={12}
        fontWeight={650}
        fill="#eaf1ff"
        style={{ paintOrder: "stroke" }}
        stroke={halo}
        strokeWidth={4}
        strokeLinejoin="round"
      >
        (1, 0)
      </text>

      <text
        x={toX(0) + 8}
        y={H - PAD.bottom - 8}
        fontSize={10.5}
        fontWeight={600}
        fill="#8fe6c4"
        style={{ paintOrder: "stroke" }}
        stroke={halo}
        strokeWidth={3.2}
        strokeLinejoin="round"
      >
        asymptote x = 0
      </text>
      <text
        x={W - PAD.right - 4}
        y={PAD.top + 16}
        textAnchor="end"
        fontSize={12}
        fontWeight={650}
        fill="#9cc6ff"
        style={{ paintOrder: "stroke" }}
        stroke={halo}
        strokeWidth={3.4}
        strokeLinejoin="round"
      >
        y = log₂(x)
      </text>
    </svg>
  );
}
