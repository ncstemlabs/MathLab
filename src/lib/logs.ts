/** Shared constants and helpers for exponents and logarithms. */

/** Visible graphing window for the logarithm lab. Both axes use the same range so y = x is a true 45-degree mirror. */
export const LAB_X_MIN = -4;
export const LAB_X_MAX = 10;
export const LAB_Y_MIN = -4;
export const LAB_Y_MAX = 10;

export const SELECT_STEP = 0.25;

export interface PointPair {
  expX: number;
  expY: number;
}

/** For an exponent t, returns the pair (t, b^t) on f(x) = b^x and (b^t, t) on g(x) = log_b(x). */
export function inversePointPair(base: number, t: number): PointPair {
  return { expX: t, expY: Math.pow(base, t) };
}

/** Nice, evenly spaced exponents that keep both inverse points inside the lab window. */
export function selectableExponents(base: number): number[] {
  if (!isValidLogBase(base)) return [];
  const out: number[] = [];
  const start = Math.ceil(LAB_X_MIN / SELECT_STEP);
  const end = Math.floor(LAB_X_MAX / SELECT_STEP);
  for (let i = start; i <= end; i += 1) {
    const t = Number((i * SELECT_STEP).toFixed(4));
    if (t < LAB_X_MIN - 1e-9 || t > LAB_X_MAX + 1e-9) continue;
    const value = Math.pow(base, t);
    if (!Number.isFinite(value)) continue;
    if (value < 0.05 || value > LAB_Y_MAX - 1e-9) continue;
    out.push(t);
  }
  return out;
}

export function isValidLogBase(base: number): boolean {
  return Number.isFinite(base) && base > 0 && base !== 1;
}

export function isValidLogArgument(argument: number): boolean {
  return Number.isFinite(argument) && argument > 0;
}

/** Real logarithm computed through natural logarithms. Returns NaN for invalid inputs. */
export function logBase(base: number, argument: number): number {
  if (!isValidLogBase(base) || !isValidLogArgument(argument)) return Number.NaN;
  return Math.log(argument) / Math.log(base);
}

/** Formats a finite number with at most `maxDecimals` decimals and no trailing zeros. */
export function formatNumber(value: number, maxDecimals = 4): string {
  if (!Number.isFinite(value)) return "undefined";
  if (Math.abs(value) < 1e-12) return "0";
  const rounded = Number(value.toFixed(maxDecimals));
  if (Object.is(rounded, -0)) return "0";
  return String(rounded);
}

/** Formats a number for a plain-text coordinate, using a real minus sign. */
export function formatTextNumber(value: number, maxDecimals = 2): string {
  return formatNumber(value, maxDecimals).replace("-", "−");
}

function trimDecimalString(text: string): string {
  if (!text.includes(".")) return text;
  const [intPart, fracPart] = text.split(".");
  const frac = fracPart.replace(/0+$/, "");
  const joined = frac ? `${intPart}.${frac}` : intPart;
  return joined === "-0" ? "0" : joined;
}

/**
 * Formats a number for a mathematical expression without dropping meaningful
 * digits. With no `maxSignificant`, the shortest round-trip decimal is kept, so
 * typed values such as 3.00001 or 1.000000000001 are shown exactly as entered.
 * With `maxSignificant`, scientific notation is used for extreme magnitudes.
 */
export function formatTexOperand(value: number, maxSignificant?: number): string {
  if (!Number.isFinite(value)) return "\\text{undefined}";
  if (value === 0) return "0";
  if (maxSignificant === undefined) {
    const text = String(value);
    if (!/e/i.test(text)) return text;
    const [mantissa, exponentRaw] = text.toLowerCase().split("e");
    return `${mantissa} \\times 10^{${Number(exponentRaw)}}`;
  }
  const abs = Math.abs(value);
  if (abs >= 1e-4 && abs < 1e12) {
    const precise = value.toPrecision(maxSignificant);
    if (!precise.includes("e")) return trimDecimalString(precise);
  }
  const expText = value.toExponential(maxSignificant - 1);
  const [mantissaRaw, exponentRaw] = expText.split("e");
  const mantissa = trimDecimalString(mantissaRaw);
  const exponent = Number(exponentRaw);
  return `${mantissa} \\times 10^{${exponent}}`;
}

/** Formats an intermediate logarithm value in a worked step. */
function formatStepValue(value: number): string {
  if (!Number.isFinite(value) || value === 0) return "0";
  const abs = Math.abs(value);
  if (abs < 1e-4 || abs >= 1e9) return formatTexOperand(value, 6);
  return formatNumber(value, 6);
}

/**
 * Coordinate values for the lab readout. Large coordinates keep two decimals;
 * values below 1 keep four decimals; very small positive values keep four
 * significant digits so a real point is never displayed as zero.
 */
export function roundedCoordinate(value: number): number {
  if (!Number.isFinite(value)) return value;
  const abs = Math.abs(value);
  if (abs > 0 && abs < 0.01) return Number(value.toPrecision(4));
  return Number(value.toFixed(abs > 0 && abs < 1 ? 4 : 2));
}

export function coordinateTex(value: number): string {
  if (!Number.isFinite(value)) return "0";
  const abs = Math.abs(value);
  if (abs > 0 && abs < 0.01) return formatTexOperand(value, 4);
  return formatNumber(value, abs > 0 && abs < 1 ? 4 : 2);
}

export function coordinateText(value: number): string {
  return coordinateTex(value).replace("-", "−");
}

function parsePlainNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, ".").replace(/\s+/g, "");
  if (!cleaned) return null;
  const scientific = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)[eE][+-]?\d+$/;
  if (scientific.test(cleaned)) {
    const value = Number(cleaned);
    return Number.isFinite(value) ? value : null;
  }
  const isDecimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
  if (isDecimal.test(cleaned)) {
    const value = Number(cleaned);
    return Number.isFinite(value) ? value : null;
  }
  const fraction = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\/([+-]?(?:\d+(?:\.\d*)?|\.\d+))$/.exec(cleaned);
  if (fraction) {
    const numerator = Number(fraction[1]);
    const denominator = Number(fraction[2]);
    if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return null;
    const value = numerator / denominator;
    return Number.isFinite(value) ? value : null;
  }
  return null;
}

export interface ParsedBase {
  ok: boolean;
  value?: number;
  isE?: boolean;
  error?: string;
}

export interface ParsedArgument {
  ok: boolean;
  value?: number;
  error?: string;
}

export function parseBaseInput(raw: string): ParsedBase {
  const text = raw.trim().toLowerCase();
  if (!text) return { ok: false, error: "Enter a base, such as 2, 10, or e." };
  if (text === "e") return { ok: true, value: Math.E, isE: true };
  const value = parsePlainNumber(text);
  if (value === null) return { ok: false, error: "The base must be a number, such as 2, 10, 0.5, e, or 1e-3." };
  if (value <= 0) return { ok: false, error: "The base must be greater than 0." };
  if (value === 1) {
    return { ok: false, error: "The base cannot be 1, because 1 raised to any power is always 1." };
  }
  return { ok: true, value, isE: false };
}

export function parseArgumentInput(raw: string): ParsedArgument {
  const text = raw.trim();
  if (!text) return { ok: false, error: "Enter an argument, such as 8, 32, or 0.5." };
  const value = parsePlainNumber(text);
  if (value === null) return { ok: false, error: "The argument must be a number, such as 8, 32, 0.5, or 1e-3." };
  if (value <= 0) {
    return {
      ok: false,
      error: "The argument must be greater than 0. Logarithms of 0 and negative numbers are not real numbers.",
    };
  }
  return { ok: true, value };
}

export interface LogEvaluation {
  base: number;
  argument: number;
  value: number;
  isInteger: boolean;
  integerExponent: number | null;
  /** Four decimal places (or scientific notation for extreme values), or the integer text. */
  display: string;
  resultTex: string;
}

/**
 * Evaluates a real logarithm and identifies exact integer results (e.g. log2(32) = 5).
 * Integer detection uses a strict tolerance tied to machine precision so a nearby
 * but non-exact argument is never reported as an exact power.
 */
export function evaluateLog(base: number, argument: number): LogEvaluation | null {
  const value = logBase(base, argument);
  if (!Number.isFinite(value)) return null;
  const nearest = Math.round(value);
  const exactTolerance = 1e-12 * Math.max(1, Math.abs(argument));
  const powerAtNearest = Math.pow(base, nearest);
  const isInteger =
    Math.abs(value - nearest) <= 1e-12 &&
    Number.isFinite(powerAtNearest) &&
    Math.abs(powerAtNearest - argument) <= exactTolerance;
  if (isInteger) {
    return {
      base,
      argument,
      value,
      isInteger: true,
      integerExponent: nearest,
      display: String(nearest),
      resultTex: String(nearest),
    };
  }
  const absValue = Math.abs(value);
  const display =
    absValue > 0 && (absValue < 0.01 || absValue >= 1e9)
      ? formatTexOperand(value, 6)
      : value.toFixed(4);
  return {
    base,
    argument,
    value,
    isInteger: false,
    integerExponent: null,
    display,
    resultTex: `\\approx ${display}`,
  };
}

/** LaTeX for log_b(x), using ln(x) when the base is e. Operands keep their precision. */
export function logTex(base: number, argument: number, isEBase = false): string {
  const argumentPart = formatTexOperand(argument);
  if (isEBase) return `\\ln(${argumentPart})`;
  return `\\log_{${formatTexOperand(base)}}(${argumentPart})`;
}

export function powerTex(base: number, exponentTex: string, isEBase = false): string {
  if (isEBase) return `e^{${exponentTex}}`;
  const basePart = formatTexOperand(base);
  const wrapped = basePart.includes("\\times") ? `\\left(${basePart}\\right)` : basePart;
  return `${wrapped}^{${exponentTex}}`;
}

/** Equivalent exponential equation for a logarithm evaluation. */
export function equivalentExponentialTex(
  evaluation: LogEvaluation,
  isEBase = false,
): string {
  const { base, argument } = evaluation;
  if (evaluation.isInteger && evaluation.integerExponent !== null) {
    return `${powerTex(base, String(evaluation.integerExponent), isEBase)} = ${formatTexOperand(argument)}`;
  }
  return `${powerTex(base, evaluation.display, isEBase)} \\approx ${formatTexOperand(argument)}`;
}

/** Exact relation b^y = x written with y = log_b(x). */
export function exactRelationTex(evaluation: LogEvaluation, isEBase = false): string {
  const { base, argument } = evaluation;
  return `${powerTex(base, "y", isEBase)} = ${formatTexOperand(argument)}, \\quad y = ${logTex(base, argument, isEBase)}`;
}

/** Change-of-base working with natural logarithms, e.g. ln(3) / ln(2). */
export function changeOfBaseTex(evaluation: LogEvaluation, isEBase = false): string | null {
  if (isEBase) return null;
  const { base, argument } = evaluation;
  const lnArgument = formatStepValue(Math.log(argument));
  const lnBase = formatStepValue(Math.log(base));
  return `\\frac{\\ln(${formatTexOperand(argument)})}{\\ln(${formatTexOperand(base)})} = \\frac{${lnArgument}}{${lnBase}}`;
}
