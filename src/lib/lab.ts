export interface Coeffs {
  a: number;
  b: number;
  c: number;
}

export const A_VALUES: number[] = [
  -3, -2.75, -2.5, -2.25, -2, -1.75, -1.5, -1.25, -1, -0.75, -0.5,
  0,
  0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3,
];

export const B_MIN = -3;
export const B_MAX = 3;
export const C_MIN = -4;
export const C_MAX = 4;
export const STEP = 0.25;

export const DEFAULT_COEFFS: Coeffs = { a: 1, b: -2, c: -3 };

export interface Preset {
  id: string;
  name: string;
  short: string;
  coeffs: Coeffs;
}

export const LAB_PRESETS: Preset[] = [
  { id: "two-roots", name: "Two real roots", short: "Crosses the x-axis twice", coeffs: { a: 1, b: -2, c: -3 } },
  { id: "repeated-root", name: "One repeated real root", short: "Touches the x-axis once", coeffs: { a: 1, b: -2, c: 1 } },
  { id: "no-real-roots", name: "No real roots", short: "Never touches the x-axis", coeffs: { a: 1, b: 0, c: 4 } },
  { id: "upward", name: "Upward-opening parabola", short: "a > 0, narrow", coeffs: { a: 2, b: 2, c: -4 } },
  { id: "downward", name: "Downward-opening parabola", short: "a < 0, maximum point", coeffs: { a: -1, b: 2, c: 3 } },
];

export function sameCoeffs(x: Coeffs, y: Coeffs): boolean {
  return Math.abs(x.a - y.a) < 1e-9 && Math.abs(x.b - y.b) < 1e-9 && Math.abs(x.c - y.c) < 1e-9;
}

export function aIndexFor(a: number): number {
  let best = 0;
  let diff = Infinity;
  A_VALUES.forEach((value, index) => {
    const d = Math.abs(value - a);
    if (d < diff) {
      diff = d;
      best = index;
    }
  });
  return best;
}

export function clampToStep(value: number, min: number, max: number, step = STEP): number {
  const clamped = Math.min(max, Math.max(min, value));
  const snapped = Math.round(clamped / step) * step;
  return Math.min(max, Math.max(min, Number(snapped.toFixed(2))));
}
