/**
 * Unit circle helpers for Lesson 05: The Unit Circle.
 *
 * All helpers are pure. Degrees are the main working unit; radian helpers
 * convert at the boundary. Floating-point results are cleaned so that exact
 * axes and zero values never display as "-0.0000001".
 */

export type AngleUnit = "deg" | "rad";
export type QuadrantId = "I" | "II" | "III" | "IV";
export type AxisId = "pos-x" | "pos-y" | "neg-x" | "neg-y";
export type Sign = "+" | "−" | "0" | "undefined";
export type QuadrantKey = QuadrantId | "axis";

export const DEG_TO_RAD = Math.PI / 180;
export const RAD_TO_DEG = 180 / Math.PI;
export const TWO_PI = Math.PI * 2;
export const SPECIAL_TOLERANCE = 1e-6;
export const ZERO_TOLERANCE = 1e-9;
export const LAB_MIN_DEG = -1080;
export const LAB_MAX_DEG = 1080;

export function toRadians(deg: number): number {
  return deg * DEG_TO_RAD;
}

export function toDegrees(rad: number): number {
  return rad * RAD_TO_DEG;
}

/** Removes the sign of tiny values and maps -0 to 0. */
export function cleanZero(value: number, eps = ZERO_TOLERANCE): number {
  if (!Number.isFinite(value)) return 0;
  if (Math.abs(value) < eps) return 0;
  return Object.is(value, -0) ? 0 : value;
}

/** Normalises an angle in degrees to the interval [0, 360). */
export function normalizeDeg(deg: number): number {
  if (!Number.isFinite(deg)) return 0;
  const wrapped = ((deg % 360) + 360) % 360;
  return cleanZero(wrapped, 1e-9);
}

/** Normalises an angle in radians to the interval [0, 2π). */
export function normalizeRad(rad: number): number {
  if (!Number.isFinite(rad)) return 0;
  const wrapped = ((rad % TWO_PI) + TWO_PI) % TWO_PI;
  return cleanZero(wrapped, 1e-12);
}

export function sinDeg(deg: number): number {
  return cleanZero(Math.sin(toRadians(deg)), 1e-10);
}

export function cosDeg(deg: number): number {
  return cleanZero(Math.cos(toRadians(deg)), 1e-10);
}

/** Tangent in degrees, or null when cos(deg) is zero. */
export function tanDeg(deg: number): number | null {
  const s = sinDeg(deg);
  const c = Math.cos(toRadians(deg));
  if (Math.abs(c) < 1e-9) return null;
  return cleanZero(s / c, 1e-10);
}

/* --------------------------------------------------------------------------
   Formatting
   -------------------------------------------------------------------------- */

/** Formats a number with up to `digits` decimals, dropping trailing zeros and -0. */
export function formatUnitNumber(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return "—";
  const cleaned = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  let text = cleaned.toFixed(digits);
  if (text.includes(".")) text = text.replace(/0+$/, "").replace(/\.$/, "");
  if (text === "-0") text = "0";
  return text;
}

export function formatDegLabel(deg: number, digits = 2): string {
  const value = Math.abs(deg) < 0.5 * 10 ** -digits ? 0 : deg;
  return `${formatUnitNumber(value, digits)}°`;
}

export function formatRadLabel(rad: number, digits = 4): string {
  return `${formatUnitNumber(rad, digits)} rad`;
}

/** Formats an angle for display in the chosen unit. */
export function formatAngleInUnit(deg: number, unit: AngleUnit, digits = 4): string {
  if (unit === "deg") return formatDegLabel(deg, digits);
  return formatRadLabel(toRadians(deg), digits);
}

/* --------------------------------------------------------------------------
   Special angles
   -------------------------------------------------------------------------- */

export interface UnitCircleSpecialAngle {
  /** Unique string id, e.g. "30" or "360". */
  id: string;
  /** Canonical degree measure in [0, 360]. 360 is kept as its own row. */
  deg: number;
  /** Canonical measure used for coordinates (360 → 0). */
  canonicalDeg: number;
  degLabel: string;
  radTex: string;
  rad: number;
  cosTex: string;
  sinTex: string;
  tanTex: string;
  cosSpoken: string;
  sinSpoken: string;
  tanSpoken: string;
  cos: number;
  sin: number;
  /** Null means undefined. */
  tan: number | null;
  quadrant: QuadrantId | "axis";
  refDeg: number;
}

interface SpecialRow {
  deg: number;
  radTex: string;
  cosTex: string;
  sinTex: string;
  tanTex: string;
  cosSpoken: string;
  sinSpoken: string;
  tanSpoken: string;
}

const SPECIAL_ROWS: SpecialRow[] = [
  { deg: 0, radTex: "0", cosTex: "1", sinTex: "0", tanTex: "0", cosSpoken: "1", sinSpoken: "0", tanSpoken: "0" },
  {
    deg: 30,
    radTex: "\\dfrac{\\pi}{6}",
    cosTex: "\\dfrac{\\sqrt{3}}{2}",
    sinTex: "\\dfrac{1}{2}",
    tanTex: "\\dfrac{\\sqrt{3}}{3}",
    cosSpoken: "square root of 3 over 2",
    sinSpoken: "1 over 2",
    tanSpoken: "square root of 3 over 3",
  },
  {
    deg: 45,
    radTex: "\\dfrac{\\pi}{4}",
    cosTex: "\\dfrac{\\sqrt{2}}{2}",
    sinTex: "\\dfrac{\\sqrt{2}}{2}",
    tanTex: "1",
    cosSpoken: "square root of 2 over 2",
    sinSpoken: "square root of 2 over 2",
    tanSpoken: "1",
  },
  {
    deg: 60,
    radTex: "\\dfrac{\\pi}{3}",
    cosTex: "\\dfrac{1}{2}",
    sinTex: "\\dfrac{\\sqrt{3}}{2}",
    tanTex: "\\sqrt{3}",
    cosSpoken: "1 over 2",
    sinSpoken: "square root of 3 over 2",
    tanSpoken: "square root of 3",
  },
  {
    deg: 90,
    radTex: "\\dfrac{\\pi}{2}",
    cosTex: "0",
    sinTex: "1",
    tanTex: "\\text{undefined}",
    cosSpoken: "0",
    sinSpoken: "1",
    tanSpoken: "undefined",
  },
  {
    deg: 120,
    radTex: "\\dfrac{2\\pi}{3}",
    cosTex: "-\\dfrac{1}{2}",
    sinTex: "\\dfrac{\\sqrt{3}}{2}",
    tanTex: "-\\sqrt{3}",
    cosSpoken: "negative 1 over 2",
    sinSpoken: "square root of 3 over 2",
    tanSpoken: "negative square root of 3",
  },
  {
    deg: 135,
    radTex: "\\dfrac{3\\pi}{4}",
    cosTex: "-\\dfrac{\\sqrt{2}}{2}",
    sinTex: "\\dfrac{\\sqrt{2}}{2}",
    tanTex: "-1",
    cosSpoken: "negative square root of 2 over 2",
    sinSpoken: "square root of 2 over 2",
    tanSpoken: "negative 1",
  },
  {
    deg: 150,
    radTex: "\\dfrac{5\\pi}{6}",
    cosTex: "-\\dfrac{\\sqrt{3}}{2}",
    sinTex: "\\dfrac{1}{2}",
    tanTex: "-\\dfrac{\\sqrt{3}}{3}",
    cosSpoken: "negative square root of 3 over 2",
    sinSpoken: "1 over 2",
    tanSpoken: "negative square root of 3 over 3",
  },
  { deg: 180, radTex: "\\pi", cosTex: "-1", sinTex: "0", tanTex: "0", cosSpoken: "negative 1", sinSpoken: "0", tanSpoken: "0" },
  {
    deg: 210,
    radTex: "\\dfrac{7\\pi}{6}",
    cosTex: "-\\dfrac{\\sqrt{3}}{2}",
    sinTex: "-\\dfrac{1}{2}",
    tanTex: "\\dfrac{\\sqrt{3}}{3}",
    cosSpoken: "negative square root of 3 over 2",
    sinSpoken: "negative 1 over 2",
    tanSpoken: "square root of 3 over 3",
  },
  {
    deg: 225,
    radTex: "\\dfrac{5\\pi}{4}",
    cosTex: "-\\dfrac{\\sqrt{2}}{2}",
    sinTex: "-\\dfrac{\\sqrt{2}}{2}",
    tanTex: "1",
    cosSpoken: "negative square root of 2 over 2",
    sinSpoken: "negative square root of 2 over 2",
    tanSpoken: "1",
  },
  {
    deg: 240,
    radTex: "\\dfrac{4\\pi}{3}",
    cosTex: "-\\dfrac{1}{2}",
    sinTex: "-\\dfrac{\\sqrt{3}}{2}",
    tanTex: "\\sqrt{3}",
    cosSpoken: "negative 1 over 2",
    sinSpoken: "negative square root of 3 over 2",
    tanSpoken: "square root of 3",
  },
  {
    deg: 270,
    radTex: "\\dfrac{3\\pi}{2}",
    cosTex: "0",
    sinTex: "-1",
    tanTex: "\\text{undefined}",
    cosSpoken: "0",
    sinSpoken: "negative 1",
    tanSpoken: "undefined",
  },
  {
    deg: 300,
    radTex: "\\dfrac{5\\pi}{3}",
    cosTex: "\\dfrac{1}{2}",
    sinTex: "-\\dfrac{\\sqrt{3}}{2}",
    tanTex: "-\\sqrt{3}",
    cosSpoken: "1 over 2",
    sinSpoken: "negative square root of 3 over 2",
    tanSpoken: "negative square root of 3",
  },
  {
    deg: 315,
    radTex: "\\dfrac{7\\pi}{4}",
    cosTex: "\\dfrac{\\sqrt{2}}{2}",
    sinTex: "-\\dfrac{\\sqrt{2}}{2}",
    tanTex: "-1",
    cosSpoken: "square root of 2 over 2",
    sinSpoken: "negative square root of 2 over 2",
    tanSpoken: "negative 1",
  },
  {
    deg: 330,
    radTex: "\\dfrac{11\\pi}{6}",
    cosTex: "\\dfrac{\\sqrt{3}}{2}",
    sinTex: "-\\dfrac{1}{2}",
    tanTex: "-\\dfrac{\\sqrt{3}}{3}",
    cosSpoken: "square root of 3 over 2",
    sinSpoken: "negative 1 over 2",
    tanSpoken: "negative square root of 3 over 3",
  },
  { deg: 360, radTex: "2\\pi", cosTex: "1", sinTex: "0", tanTex: "0", cosSpoken: "1", sinSpoken: "0", tanSpoken: "0" },
];

function quadrantForCanonicalDeg(deg: number): QuadrantId | "axis" {
  if (deg % 90 === 0) return "axis";
  if (deg < 90) return "I";
  if (deg < 180) return "II";
  if (deg < 270) return "III";
  return "IV";
}

function referenceForCanonicalDeg(deg: number): number {
  if (deg <= 90) return deg;
  if (deg <= 180) return 180 - deg;
  if (deg <= 270) return deg - 180;
  return 360 - deg;
}

export const SPECIAL_ANGLES: UnitCircleSpecialAngle[] = SPECIAL_ROWS.map((row) => {
  const canonicalDeg = row.deg === 360 ? 0 : row.deg;
  return {
    id: String(row.deg),
    deg: row.deg,
    canonicalDeg,
    degLabel: `${row.deg}°`,
    radTex: row.radTex,
    rad: toRadians(row.deg),
    cosTex: row.cosTex,
    sinTex: row.sinTex,
    tanTex: row.tanTex,
    cosSpoken: row.cosSpoken,
    sinSpoken: row.sinSpoken,
    tanSpoken: row.tanSpoken,
    cos: cosDeg(canonicalDeg),
    sin: sinDeg(canonicalDeg),
    tan: tanDeg(canonicalDeg),
    quadrant: quadrantForCanonicalDeg(canonicalDeg),
    refDeg: referenceForCanonicalDeg(canonicalDeg),
  };
});

/** Finds a special angle by exact canonical measure (within tolerance). */
export function findSpecialAngle(deg: number, tolerance = SPECIAL_TOLERANCE): UnitCircleSpecialAngle | null {
  if (!Number.isFinite(deg)) return null;
  const norm = normalizeDeg(deg);
  let best: UnitCircleSpecialAngle | null = null;
  let bestDiff = Infinity;
  for (const item of SPECIAL_ANGLES) {
    if (item.deg === 360) continue;
    const direct = Math.abs(norm - item.deg);
    const across = Math.abs(direct - 360);
    const diff = Math.min(direct, across);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = item;
    }
  }
  return best && bestDiff <= tolerance ? best : null;
}

/** Finds a special row by its exact degree label (0 through 360, including 360). */
export function getSpecialRow(deg: number): UnitCircleSpecialAngle | undefined {
  return SPECIAL_ANGLES.find((item) => Math.abs(item.deg - deg) <= SPECIAL_TOLERANCE);
}

export function negateTex(tex: string): string {
  if (tex === "0") return "0";
  return tex.startsWith("-") ? tex.slice(1) : `-${tex}`;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/** Exact radian form for an integer number of degrees, e.g. 150 → 5π/6. */
export function radiansTexFromDegrees(deg: number): string | null {
  if (!Number.isFinite(deg)) return null;
  const rounded = Math.round(deg);
  if (Math.abs(deg - rounded) > 1e-9) return null;
  if (Math.abs(rounded) > 100000) return null;
  if (rounded === 0) return "0";
  const sign = rounded < 0 ? "-" : "";
  const n = Math.abs(rounded);
  const g = gcd(n, 180);
  const num = n / g;
  const den = 180 / g;
  if (den === 1) {
    if (num === 1) return `${sign}\\pi`;
    return `${sign}${num}\\pi`;
  }
  const numerator = num === 1 ? "\\pi" : `${num}\\pi`;
  return `${sign}\\dfrac{${numerator}}{${den}}`;
}

/** Exact radian form when the angle is a simple special value, including negatives and 360°. */
export function exactRadiansTex(deg: number): string | null {
  if (!Number.isFinite(deg)) return null;
  if (Math.abs(deg) > 360 + SPECIAL_TOLERANCE) return null;
  return radiansTexFromDegrees(deg);
}

/* --------------------------------------------------------------------------
   Quadrants, axes, reference angles, signs
   -------------------------------------------------------------------------- */

export interface QuadrantDetail {
  id: QuadrantId;
  name: string;
  roman: string;
  rangeDeg: string;
  rangeRadTex: string;
  xSign: Sign;
  ySign: Sign;
  sinSign: Sign;
  cosSign: Sign;
  tanSign: Sign;
  mnemonic: string;
  mnemonicMeaning: string;
  sampleDeg: number;
}

export const QUADRANTS: QuadrantDetail[] = [
  {
    id: "I",
    name: "Quadrant I",
    roman: "I",
    rangeDeg: "0° < θ < 90°",
    rangeRadTex: "0 < \\theta < \\dfrac{\\pi}{2}",
    xSign: "+",
    ySign: "+",
    sinSign: "+",
    cosSign: "+",
    tanSign: "+",
    mnemonic: "All",
    mnemonicMeaning: "All six trigonometric functions are positive.",
    sampleDeg: 60,
  },
  {
    id: "II",
    name: "Quadrant II",
    roman: "II",
    rangeDeg: "90° < θ < 180°",
    rangeRadTex: "\\dfrac{\\pi}{2} < \\theta < \\pi",
    xSign: "−",
    ySign: "+",
    sinSign: "+",
    cosSign: "−",
    tanSign: "−",
    mnemonic: "Sine",
    mnemonicMeaning: "Only sine (and its reciprocal, cosecant) is positive.",
    sampleDeg: 120,
  },
  {
    id: "III",
    name: "Quadrant III",
    roman: "III",
    rangeDeg: "180° < θ < 270°",
    rangeRadTex: "\\pi < \\theta < \\dfrac{3\\pi}{2}",
    xSign: "−",
    ySign: "−",
    sinSign: "−",
    cosSign: "−",
    tanSign: "+",
    mnemonic: "Tangent",
    mnemonicMeaning: "Only tangent (and its reciprocal, cotangent) is positive.",
    sampleDeg: 225,
  },
  {
    id: "IV",
    name: "Quadrant IV",
    roman: "IV",
    rangeDeg: "270° < θ < 360°",
    rangeRadTex: "\\dfrac{3\\pi}{2} < \\theta < 2\\pi",
    xSign: "+",
    ySign: "−",
    sinSign: "−",
    cosSign: "+",
    tanSign: "−",
    mnemonic: "Cosine",
    mnemonicMeaning: "Only cosine (and its reciprocal, secant) is positive.",
    sampleDeg: 315,
  },
];

export function quadrantDetail(id: QuadrantId): QuadrantDetail {
  return QUADRANTS.find((item) => item.id === id) ?? QUADRANTS[0];
}

export function axisOfDeg(deg: number): AxisId | null {
  const norm = normalizeDeg(deg);
  const eps = 1e-7;
  if (norm < eps || 360 - norm < eps) return "pos-x";
  if (Math.abs(norm - 90) < eps) return "pos-y";
  if (Math.abs(norm - 180) < eps) return "neg-x";
  if (Math.abs(norm - 270) < eps) return "neg-y";
  return null;
}

/** Quadrant id, or "axis" when the terminal side lies on an axis. */
export function quadrantOfDeg(deg: number): QuadrantKey {
  const norm = normalizeDeg(deg);
  const axis = axisOfDeg(norm);
  if (axis) return "axis";
  if (norm < 90) return "I";
  if (norm < 180) return "II";
  if (norm < 270) return "III";
  return "IV";
}

export function quadrantLabelForDeg(deg: number): string {
  const axis = axisOfDeg(deg);
  if (axis === "pos-x") return "On the positive x-axis";
  if (axis === "pos-y") return "On the positive y-axis";
  if (axis === "neg-x") return "On the negative x-axis";
  if (axis === "neg-y") return "On the negative y-axis";
  const q = quadrantOfDeg(deg);
  return q === "axis" ? "On an axis" : `Quadrant ${q}`;
}

/** Reference angle in degrees: the smallest positive angle to the x-axis. Axis values give 0° or 90°. */
export function referenceAngleDeg(deg: number): number {
  const norm = normalizeDeg(deg);
  const snapped = Math.abs(norm - Math.round(norm)) < 1e-9 ? Math.round(norm) : norm;
  if (snapped === 0 || snapped === 360) return 0;
  if (snapped <= 90) return snapped;
  if (snapped <= 180) return 180 - snapped;
  if (snapped <= 270) return snapped - 180;
  return 360 - snapped;
}

export function referenceAngleRad(deg: number): number {
  return toRadians(referenceAngleDeg(deg));
}

export function referenceRule(quadrant: QuadrantKey): { deg: string; rad: string; description: string } {
  if (quadrant === "I") {
    return { deg: "\\theta_{\\text{ref}} = \\theta", rad: "\\theta_{\\text{ref}} = \\theta", description: "Quadrant I: the angle itself." };
  }
  if (quadrant === "II") {
    return { deg: "\\theta_{\\text{ref}} = 180^\\circ - \\theta", rad: "\\theta_{\\text{ref}} = \\pi - \\theta", description: "Quadrant II: subtract from 180° (π)." };
  }
  if (quadrant === "III") {
    return { deg: "\\theta_{\\text{ref}} = \\theta - 180^\\circ", rad: "\\theta_{\\text{ref}} = \\theta - \\pi", description: "Quadrant III: subtract 180° (π)." };
  }
  if (quadrant === "IV") {
    return { deg: "\\theta_{\\text{ref}} = 360^\\circ - \\theta", rad: "\\theta_{\\text{ref}} = 2\\pi - \\theta", description: "Quadrant IV: subtract from 360° (2π)." };
  }
  return { deg: "0^\\circ \\text{ or } 90^\\circ", rad: "0 \\text{ or } \\dfrac{\\pi}{2}", description: "On an axis: the reference angle is 0° or 90°." };
}

export function signOf(value: number): Sign {
  const cleaned = cleanZero(value);
  if (cleaned === 0) return "0";
  return cleaned > 0 ? "+" : "−";
}

/* --------------------------------------------------------------------------
   Live trig snapshot
   -------------------------------------------------------------------------- */

export interface TrigExact {
  angleRadTex: string | null;
  cosTex: string;
  sinTex: string;
  tanTex: string;
  cosSpoken: string;
  sinSpoken: string;
  tanSpoken: string;
}

export interface TrigSnapshot {
  /** Input angle in degrees. */
  deg: number;
  /** Input angle reduced to [0, 360). */
  normalizedDeg: number;
  special: UnitCircleSpecialAngle | null;
  /** Cleaned coordinate values (identical to cos and sin). */
  x: number;
  y: number;
  cos: number;
  sin: number;
  /** Null when undefined. */
  tan: number | null;
  quadrant: QuadrantKey;
  axis: AxisId | null;
  quadrantLabel: string;
  refDeg: number;
  refRad: number;
  xSign: Sign;
  ySign: Sign;
  sinSign: Sign;
  cosSign: Sign;
  tanSign: Sign;
  exact: TrigExact | null;
}

export function trigSnapshot(deg: number): TrigSnapshot {
  const safe = Number.isFinite(deg) ? deg : 0;
  const normalizedDeg = normalizeDeg(safe);
  const axis = axisOfDeg(safe);
  const quadrant = quadrantOfDeg(safe);
  const special = findSpecialAngle(safe);
  const rawCos = Math.cos(toRadians(safe));
  const rawSin = Math.sin(toRadians(safe));
  const x = Math.abs(rawCos) < 1e-9 ? 0 : cleanZero(rawCos, 1e-9);
  const y = Math.abs(rawSin) < 1e-9 ? 0 : cleanZero(rawSin, 1e-9);
  const tan = Math.abs(rawCos) < 1e-9 ? null : cleanZero(y / x, 1e-10);
  const refDeg = referenceAngleDeg(safe);
  const sinSign: Sign = y === 0 ? "0" : y > 0 ? "+" : "−";
  const cosSign: Sign = x === 0 ? "0" : x > 0 ? "+" : "−";
  // x and cosine always share a sign; y and sine always share a sign (0 on an axis).
  const xSign: Sign = cosSign;
  const ySign: Sign = sinSign;
  const tanSign: Sign = tan === null ? "undefined" : signOf(tan);
  const quadrantLabel = quadrantLabelForDeg(safe);
  const angleRadTex = exactRadiansTex(safe);
  const exact: TrigExact | null = special
    ? {
        angleRadTex,
        cosTex: special.cosTex,
        sinTex: special.sinTex,
        tanTex: special.tan === null ? "\\text{undefined}" : special.tanTex,
        cosSpoken: special.cosSpoken,
        sinSpoken: special.sinSpoken,
        tanSpoken: special.tanSpoken,
      }
    : null;
  return {
    deg: safe,
    normalizedDeg,
    special,
    x,
    y,
    cos: x,
    sin: y,
    tan,
    quadrant,
    axis,
    quadrantLabel,
    refDeg,
    refRad: toRadians(refDeg),
    xSign,
    ySign,
    sinSign,
    cosSign,
    tanSign,
    exact,
  };
}

/* --------------------------------------------------------------------------
   Rotations, coterminal angles, arc length
   -------------------------------------------------------------------------- */

/** Splits an angle into whole turns and a signed remainder in (-360, 360). */
export function turnsAndRemainder(deg: number): { turns: number; remainder: number } {
  if (!Number.isFinite(deg)) return { turns: 0, remainder: 0 };
  const turns = Math.trunc(deg / 360) || 0;
  const remainder = cleanZero(deg - turns * 360, 1e-9);
  return { turns, remainder };
}

export function coterminalDegrees(deg: number, k: number): number {
  return deg + 360 * k;
}

export function coterminalRadians(rad: number, k: number): number {
  return rad + TWO_PI * k;
}

export function arcLength(radius: number, thetaRad: number): number {
  return radius * thetaRad;
}

/** Keeps a dragged angle continuous: picks the coterminal angle closest to `reference`. */
export function nearestCoterminalDeg(
  rawNormDeg: number,
  reference: number,
  min = LAB_MIN_DEG,
  max = LAB_MAX_DEG,
): number {
  const raw = normalizeDeg(rawNormDeg);
  const k = Math.round((reference - raw) / 360);
  const candidate = raw + 360 * k;
  return cleanZero(Math.min(max, Math.max(min, candidate)), 1e-9);
}

/* --------------------------------------------------------------------------
   Input parsing
   -------------------------------------------------------------------------- */

export interface ParsedAngle {
  ok: true;
  /** Value in the unit the student typed. */
  value: number;
  /** Equivalent value in degrees. */
  deg: number;
  usedPi: boolean;
}

export interface ParsedAngleError {
  ok: false;
  error: string;
}

/** Parses degrees or radians input. Radians accept numeric values and multiples of pi. */
export function parseAngleInput(raw: string, unit: AngleUnit): ParsedAngle | ParsedAngleError {
  if (!raw || !raw.trim()) {
    return {
      ok: false,
      error: unit === "deg" ? "Enter an angle in degrees, like 30 or -45.5." : "Enter radians, like 1.047 or pi/6.",
    };
  }
  let text = raw
    .trim()
    .toLowerCase()
    .replace(/[−–—]/g, "-")
    .replace(/π/g, "pi")
    .replace(/\\pi/g, "pi")
    .replace(/\s+/g, "");

  if (unit === "deg") {
    text = text.replace(/(degrees?|deg|°)$/, "");
    if (text.includes("pi")) {
      return { ok: false, error: "Enter degrees as a number, or switch the unit to radians to use pi." };
    }
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(text)) {
      return { ok: false, error: "Enter an angle in degrees, like 30 or -45.5." };
    }
    const value = Number(text);
    if (!Number.isFinite(value)) return { ok: false, error: "Enter a finite angle in degrees." };
    return { ok: true, value, deg: value, usedPi: false };
  }

  text = text.replace(/(radians?|rad)$/, "");
  const clean = text.replace(/\*/g, "").replace(/[()]/g, "");
  if (!clean.includes("pi")) {
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(clean)) {
      return { ok: false, error: "Enter radians as a number or a multiple of pi, like pi/6 or 5pi/6." };
    }
    const value = Number(clean);
    if (!Number.isFinite(value)) return { ok: false, error: "Enter a finite angle in radians." };
    const deg = value * RAD_TO_DEG;
    return { ok: true, value, deg: cleanZero(deg, 1e-12), usedPi: false };
  }

  // Forms: pi, -pi, pi/6, 5pi/6, -7pi/6, 0.5pi, 3pi/2, 2pi
  const match = /^([+-]?)(\d*\.?\d*)(?:pi)(?:\/(\d*\.?\d+))?$/.exec(clean);
  if (!match) {
    return {
      ok: false,
      error: "Use a form like pi/6, 5pi/6, -2pi/3, or type a decimal number of radians.",
    };
  }
  const sign = match[1] === "-" ? -1 : 1;
  const coefficientText = match[2];
  const coefficient = coefficientText === "" || coefficientText === "." ? 1 : Number(coefficientText);
  const denominator = match[3] === undefined ? 1 : Number(match[3]);
  if (!Number.isFinite(coefficient) || !Number.isFinite(denominator) || denominator === 0) {
    return { ok: false, error: "Check the coefficient and denominator of the pi expression." };
  }
  const value = (sign * coefficient * Math.PI) / denominator;
  const deg = cleanZero(value * RAD_TO_DEG, 1e-10);
  return { ok: true, value, deg, usedPi: true };
}

/** Converts any user-supplied angle string into degrees for the converter and lab. */
export function parseToDegrees(raw: string, unit: AngleUnit): number | null {
  const parsed = parseAngleInput(raw, unit);
  return parsed.ok ? parsed.deg : null;
}

/** Parses a radian expression and returns a canonical decimal (used in tests and calculators). */
export function parseRadians(raw: string): number | null {
  const parsed = parseAngleInput(raw, "rad");
  return parsed.ok ? parsed.value : null;
}

/* --------------------------------------------------------------------------
   Display helpers for exact conversions
   -------------------------------------------------------------------------- */

export function exactDegreesTextForRadians(rad: number): { degLabel: string; degValue: number } | null {
  if (!Number.isFinite(rad)) return null;
  const deg = cleanZero(rad * RAD_TO_DEG, 1e-9);
  const rounded = Math.round(deg);
  if (Math.abs(deg - rounded) > 1e-9) return null;
  if (Math.abs(rounded) > 3600) return null;
  return { degLabel: `${rounded}°`, degValue: rounded };
}

/* --------------------------------------------------------------------------
   Symmetry explanations for the special-angle table
   -------------------------------------------------------------------------- */

export function symmetryNote(deg: number): string {
  const snap = trigSnapshot(deg);
  const norm = snap.normalizedDeg;
  const ref = snap.refDeg;
  const refLabel = `${formatUnitNumber(ref, 2)}°`;
  if (snap.axis) {
    if (snap.axis === "pos-x") return "The terminal side lies on the positive x-axis, so the point is (1, 0).";
    if (snap.axis === "pos-y") return "The terminal side lies on the positive y-axis, so the point is (0, 1).";
    if (snap.axis === "neg-x") return "The terminal side lies on the negative x-axis, so the point is (-1, 0).";
    return "The terminal side lies on the negative y-axis, so the point is (0, -1).";
  }
  const base = `The reference angle is ${refLabel}. `;
  if (snap.quadrant === "I") {
    return `${base}Both coordinates are positive, so sine and cosine keep the positive values of ${refLabel}: (cos, sin) = (cos ${refLabel}, sin ${refLabel}).`;
  }
  if (snap.quadrant === "II") {
    return `${base}${formatUnitNumber(norm, 2)}° reflects ${refLabel} across the y-axis. The x-coordinate changes sign and the y-coordinate keeps its sign: cos ${formatUnitNumber(norm, 2)}° = -cos ${refLabel}, while sin ${formatUnitNumber(norm, 2)}° = sin ${refLabel}.`;
  }
  if (snap.quadrant === "III") {
    return `${base}${formatUnitNumber(norm, 2)}° reflects ${refLabel} through the origin. Both coordinates change sign: cos ${formatUnitNumber(norm, 2)}° = -cos ${refLabel} and sin ${formatUnitNumber(norm, 2)}° = -sin ${refLabel}. Tangent stays positive because both signs change.`;
  }
  return `${base}${formatUnitNumber(norm, 2)}° reflects ${refLabel} across the x-axis. The x-coordinate keeps its sign and the y-coordinate changes sign: cos ${formatUnitNumber(norm, 2)}° = cos ${refLabel}, while sin ${formatUnitNumber(norm, 2)}° = -sin ${refLabel}.`;
}

/* --------------------------------------------------------------------------
   Explore mode challenges
   -------------------------------------------------------------------------- */

export interface ExploreChallenge {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  success: string;
  retry: string;
  check: (angleDeg: number) => boolean;
}

const near = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol;

export const EXPLORE_CHALLENGES: ExploreChallenge[] = [
  {
    id: "q2-signs",
    title: "Challenge 1",
    prompt: "Move to an angle where sine is positive and cosine is negative.",
    hint: "Sine is the y-coordinate and cosine is the x-coordinate. You need y > 0 and x < 0, which happens in Quadrant II (between 90° and 180°).",
    success: "Yes. In Quadrant II the point is above the x-axis (sine positive) and left of the y-axis (cosine negative).",
    retry: "Not yet. Check the signs of both coordinates: you need y positive and x negative, so point into Quadrant II.",
    check: (deg) => sinDeg(deg) > 0 && cosDeg(deg) < 0,
  },
  {
    id: "q2-equal",
    title: "Challenge 2",
    prompt: "Find an angle where sine and cosine have equal values.",
    hint: "Equal sine and cosine means y = x. On the unit circle that happens on the diagonal line y = x, at 45° and 225° (plus full turns).",
    success: "Correct. When y = x, sin θ = cos θ. The angles 45° and 225° both work.",
    retry: "Not quite. Equal values mean the x-coordinate and y-coordinate match: look on the diagonal y = x.",
    check: (deg) => near(sinDeg(deg), cosDeg(deg)),
  },
  {
    id: "q2-cos-zero",
    title: "Challenge 3",
    prompt: "Find an angle where cosine equals zero.",
    hint: "Cosine is the x-coordinate. x = 0 on the y-axis, at the top (90°) and the bottom (270°).",
    success: "Correct. At 90° and 270° the point lies on the y-axis, so x = cos θ = 0.",
    retry: "Not yet. Cosine is the x-coordinate. Move the point to a place where x = 0 (on the y-axis).",
    check: (deg) => near(cosDeg(deg), 0),
  },
  {
    id: "q2-q3-tan",
    title: "Challenge 4",
    prompt: "Find an angle where sine is negative and tangent is positive.",
    hint: "In Quadrant III both x and y are negative. Sine is negative, and tangent = y / x is a negative divided by a negative, so it is positive.",
    success: "Exactly. In Quadrant III, sine is negative, cosine is negative, and tangent is positive.",
    retry: "Try again. Tangent is positive when sine and cosine have the same sign. With sine negative, you need cosine negative too: Quadrant III.",
    check: (deg) => sinDeg(deg) < 0 && (tanDeg(deg) ?? -1) > 0,
  },
  {
    id: "q2-neg-x",
    title: "Challenge 5",
    prompt: "Move the point to (-1, 0), on the negative x-axis.",
    hint: "The point (-1, 0) is a half turn from (1, 0): 180°, or any angle coterminal with 180°.",
    success: "Correct. At 180° (or -180°, or 540°) the point is (-1, 0).",
    retry: "Not yet. You need x = -1 and y = 0: the left end of the horizontal axis.",
    check: (deg) => near(cosDeg(deg), -1) && near(sinDeg(deg), 0),
  },
  {
    id: "q2-negative",
    title: "Challenge 6",
    prompt: "Find a negative angle between -360° and 0° whose terminal point is (√3/2, -1/2).",
    hint: "The point is in Quadrant IV with reference angle 30°, so the positive angle is 330°. Rotate clockwise instead to get the negative angle.",
    success: "Excellent. Rotating 30° clockwise gives -30° (coterminal with 330°), and its coordinates are (√3/2, -1/2).",
    retry: "Not yet. Look for a negative angle in Quadrant IV with x = √3/2 and y = -1/2. Try -30° (or rotate clockwise from 0°).",
    check: (deg) =>
      deg < 0 &&
      deg > -360 &&
      near(cosDeg(deg), Math.sqrt(3) / 2) &&
      near(sinDeg(deg), -0.5),
  },
];
