/* Pure statistics engine for Lesson 07: Describing Data. */

export const MAX_DATASET_VALUES = 200;

export const QUARTILE_CONVENTION =
  "Q1 is the median of the lower half and Q3 is the median of the upper half. When the number of observations is odd, leave the overall median out of both halves. When there is one observation, Q1 = Q3 = that value.";

export const MODE_CONVENTION =
  "A value is a mode only when it occurs more than once. If every value occurs once, the dataset has no mode. If two or more values tie for the highest frequency, all of them are modes.";

export interface SampleDataset {
  id: string;
  name: string;
  description: string;
  values: number[];
}

export const SAMPLE_DATASETS: SampleDataset[] = [
  {
    id: "exam-scores",
    name: "Exam scores",
    description: "Scores out of 100 for 12 students.",
    values: [72, 85, 91, 68, 79, 85, 94, 88, 76, 85, 63, 90],
  },
  {
    id: "daily-temperatures",
    name: "Daily temperatures",
    description: "Daily high temperatures in °C over 10 days.",
    values: [18, 21, 19, 24, 22, 19, 25, 20, 23, 19],
  },
  {
    id: "sports-performance",
    name: "Sports performance",
    description: "100 m sprint times in seconds for 9 athletes.",
    values: [12.4, 12.8, 12.1, 13.0, 12.6, 12.4, 12.9, 12.3, 12.7],
  },
  {
    id: "symmetric",
    name: "Symmetric dataset",
    description: "A small, roughly bell-shaped distribution centred on 4.",
    values: [2, 3, 3, 4, 4, 4, 5, 5, 6],
  },
  {
    id: "skewed",
    name: "Skewed dataset",
    description: "Most values are small, with a long tail of larger values to the right.",
    values: [1, 2, 2, 3, 3, 4, 5, 7, 12, 18],
  },
  {
    id: "potential-outlier",
    name: "Potential outlier",
    description: "A steady set of values with one unusually large observation, 95.",
    values: [12, 14, 15, 16, 18, 19, 20, 22, 95],
  },
];

/* --------------------------------------------------------------------------
   Parsing and formatting
   -------------------------------------------------------------------------- */

export type DatasetParseResult =
  | { ok: true; values: number[] }
  | { ok: false; error: string };

// Plain decimals and scientific notation (for example 1e-7) are accepted so formatted
// values always round-trip through the parser, even for very small or large magnitudes.
const NUMBER_TOKEN = /^[+-]?(?:(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)$/;

function cleanZero(value: number): number {
  return value === 0 ? 0 : value;
}

/** Parses one number token. Returns null for empty text, non-numbers, or non-finite values. */
export function parseSingleValue(raw: string): number | null {
  const token = raw.trim();
  if (!NUMBER_TOKEN.test(token)) return null;
  const value = Number(token);
  if (!Number.isFinite(value)) return null;
  return cleanZero(value);
}

/** Parses a comma- or space-separated dataset. Rejects the whole input if any token is invalid. */
export function parseDataset(raw: string): DatasetParseResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: "Enter at least one number. Separate values with commas or spaces." };
  }
  const tokens = trimmed.split(/[\s,]+/).filter(Boolean);
  if (tokens.length === 0) {
    return { ok: false, error: "Enter at least one number. Separate values with commas or spaces." };
  }
  if (tokens.length > MAX_DATASET_VALUES) {
    return {
      ok: false,
      error: `Use ${MAX_DATASET_VALUES} or fewer observations so every chart stays readable.`,
    };
  }
  const values: number[] = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const value = parseSingleValue(tokens[i]);
    if (value === null) {
      return {
        ok: false,
        error: `"${tokens[i]}" is not a valid number. Use digits, a decimal point, an optional minus sign, and optional scientific notation like 1e-7. Separate values with commas or spaces.`,
      };
    }
    values.push(value);
  }
  return { ok: true, values };
}

/** Formats a statistic for display. Rounds to the requested decimal places and removes trailing zeros. */
export function formatStat(value: number | null | undefined, digits = 4): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  const factor = 10 ** digits;
  const rounded = Math.round((value + Math.sign(value) * Number.EPSILON) * factor) / factor;
  if (Math.abs(rounded) < 0.5 / factor || Object.is(rounded, -0)) return "0";
  const fixed = rounded.toFixed(digits);
  return fixed.includes(".") ? fixed.replace(/0+$/, "").replace(/\.$/, "") : fixed;
}

/** Formats a signed change, such as +1.5, -0.5, or 0. */
export function formatSigned(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return "—";
  const factor = 10 ** digits;
  const rounded = Math.round(value * factor) / factor;
  if (rounded === 0) return "0";
  return `${rounded > 0 ? "+" : "-"}${formatStat(Math.abs(rounded), digits)}`;
}

const SUPERSCRIPT_DIGITS: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};

function formatScientific(value: number): string {
  const [mantissaRaw, exponentRaw] = Math.abs(value).toExponential(4).split("e");
  const mantissa = mantissaRaw.replace(/\.?0+$/, "");
  const exponent = String(Number(exponentRaw)).split("").map((char) => SUPERSCRIPT_DIGITS[char] ?? char).join("");
  return `${value < 0 ? "−" : ""}${mantissa} × 10${exponent}`;
}

/**
 * Formats a numeric label with enough precision for its scale. Axis ticks and histogram
 * boundaries pass their step so small decimal steps never collapse to the same label;
 * very small or very large magnitudes use scientific notation.
 */
export function formatAdaptive(value: number, options: { step?: number } = {}): string {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-6 || abs >= 1e9)) return formatScientific(value);
  const step = options.step && Number.isFinite(options.step) && options.step > 0 ? options.step : undefined;
  const reference = step ?? (abs === 0 ? 0 : abs);
  const digits = reference === 0 ? 0 : Math.max(0, Math.min(10, Math.ceil(-Math.log10(reference)) + 2));
  return formatStat(value, digits);
}

/** Formats a number for a plain text input. */
export function formatInputValue(value: number): string {
  return String(cleanZero(value));
}

/** Formats a mode list for a natural-language sentence. */
export function formatNumberList(values: number[], digits = 4): string {
  const labels = values.map((value) => formatStat(value, digits));
  if (labels.length === 0) return "";
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")}, and ${labels[labels.length - 1]}`;
}

/* --------------------------------------------------------------------------
   Core statistics
   -------------------------------------------------------------------------- */

function medianOfSorted(sorted: number[]): number {
  const n = sorted.length;
  const mid = Math.floor(n / 2);
  return n % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export interface Quartiles {
  q1: number;
  q2: number;
  q3: number;
  iqr: number;
}

/**
 * Quartiles using the median-of-halves convention documented in QUARTILE_CONVENTION.
 * For odd n the overall median is excluded from both halves.
 */
export function computeQuartiles(sorted: number[]): Quartiles {
  const n = sorted.length;
  if (n === 0) return { q1: Number.NaN, q2: Number.NaN, q3: Number.NaN, iqr: Number.NaN };
  if (n === 1) {
    const only = sorted[0];
    return { q1: only, q2: only, q3: only, iqr: 0 };
  }
  if (n === 2) {
    return { q1: sorted[0], q2: (sorted[0] + sorted[1]) / 2, q3: sorted[1], iqr: sorted[1] - sorted[0] };
  }
  const mid = Math.floor(n / 2);
  const lower = sorted.slice(0, mid);
  const upper = n % 2 === 0 ? sorted.slice(mid) : sorted.slice(mid + 1);
  const q1 = medianOfSorted(lower);
  const q2 = medianOfSorted(sorted);
  const q3 = medianOfSorted(upper);
  return { q1, q2, q3, iqr: q3 - q1 };
}

export interface OutlierDetail {
  value: number;
  side: "low" | "high";
}

export interface DatasetStats {
  values: number[];
  sorted: number[];
  n: number;
  sum: number;
  mean: number;
  median: number;
  /** All modes, sorted ascending. Empty when no value repeats. */
  modes: number[];
  hasMode: boolean;
  maxFrequency: number;
  min: number;
  max: number;
  range: number;
  q1: number;
  q2: number;
  q3: number;
  iqr: number;
  fiveNumber: { min: number; q1: number; median: number; q3: number; max: number };
  lowerFence: number;
  upperFence: number;
  outliers: number[];
  outlierDetails: OutlierDetail[];
  /** Most extreme observations inside the fences; box plot whiskers use these exact values. */
  whiskerLow: number;
  whiskerHigh: number;
  sumSquaredDeviations: number;
  populationVariance: number;
  populationSD: number;
  /** Null when n < 2: sample spread needs at least two observations. */
  sampleVariance: number | null;
  sampleSD: number | null;
}

/**
 * Computes every statistic for a non-empty list of finite numbers.
 * Returns null for an empty or invalid list so callers never show invented numbers.
 */
export function computeStats(values: number[]): DatasetStats | null {
  if (!values.length || values.some((value) => !Number.isFinite(value))) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((total, value) => total + value, 0);
  const mean = cleanZero(sum / n);
  const median = cleanZero(medianOfSorted(sorted));

  const frequencies = new Map<number, number>();
  for (const value of sorted) frequencies.set(value, (frequencies.get(value) ?? 0) + 1);
  const maxFrequency = Math.max(...frequencies.values());
  const modes = maxFrequency > 1
    ? [...frequencies.entries()].filter(([, count]) => count === maxFrequency).map(([value]) => value).sort((a, b) => a - b)
    : [];

  const min = sorted[0];
  const max = sorted[n - 1];
  const range = max - min;
  const { q1, q2, q3, iqr } = computeQuartiles(sorted);
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  const tolerance = 1e-9 * Math.max(1, Math.abs(lowerFence), Math.abs(upperFence), Math.abs(iqr));
  const outlierDetails: OutlierDetail[] = [];
  const insideFences: number[] = [];
  for (const value of sorted) {
    if (value < lowerFence - tolerance) outlierDetails.push({ value, side: "low" });
    else if (value > upperFence + tolerance) outlierDetails.push({ value, side: "high" });
    else insideFences.push(value);
  }
  // Whiskers and outlier dots share this single decision, so every observation is drawn once.
  const whiskerLow = insideFences.length ? insideFences[0] : q1;
  const whiskerHigh = insideFences.length ? insideFences[insideFences.length - 1] : q3;

  const sumSquaredDeviations = sorted.reduce((total, value) => {
    const deviation = value - mean;
    return total + deviation * deviation;
  }, 0);
  const populationVariance = cleanZero(sumSquaredDeviations / n);
  const populationSD = cleanZero(Math.sqrt(populationVariance));
  const sampleVariance = n >= 2 ? cleanZero(sumSquaredDeviations / (n - 1)) : null;
  const sampleSD = sampleVariance === null ? null : cleanZero(Math.sqrt(sampleVariance));

  return {
    values: [...values],
    sorted,
    n,
    sum,
    mean,
    median,
    modes,
    hasMode: modes.length > 0,
    maxFrequency,
    min,
    max,
    range,
    q1,
    q2,
    q3,
    iqr,
    fiveNumber: { min, q1, median, q3, max },
    lowerFence,
    upperFence,
    outliers: outlierDetails.map((item) => item.value),
    outlierDetails,
    whiskerLow,
    whiskerHigh,
    sumSquaredDeviations: cleanZero(sumSquaredDeviations),
    populationVariance,
    populationSD,
    sampleVariance,
    sampleSD,
  };
}

/** Mode label for a dataset. */
export function formatModes(stats: DatasetStats): string {
  if (!stats.hasMode) return "No mode";
  return stats.modes.map((value) => formatStat(value)).join(", ");
}

/* --------------------------------------------------------------------------
   Histogram
   -------------------------------------------------------------------------- */

export interface HistogramBin {
  index: number;
  lower: number;
  upper: number;
  /** Upper edge is included only in the final bin. */
  count: number;
  values: number[];
}

export interface HistogramResult {
  bins: HistogramBin[];
  binCount: number;
  width: number;
  min: number;
  max: number;
  n: number;
  singleValue: boolean;
}

/** Bin count rule: ceil(sqrt(n)), clamped to 1..12. Documented in the Data Explorer. */
export function histogramBinCount(n: number): number {
  if (n <= 0) return 1;
  return Math.min(12, Math.max(1, Math.ceil(Math.sqrt(n))));
}

/**
 * Equal-width histogram over [min, max]. Bins are left-closed, right-open,
 * except the final bin, which includes the maximum. When all values are equal,
 * one bin holds every observation.
 */
export function buildHistogram(values: number[], binCountOverride?: number): HistogramResult {
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  const min = n ? sorted[0] : 0;
  const max = n ? sorted[n - 1] : 0;
  if (n === 0) {
    return { bins: [], binCount: 0, width: 0, min: 0, max: 0, n: 0, singleValue: true };
  }
  if (min === max) {
    return {
      bins: [{ index: 0, lower: min, upper: max, count: n, values: sorted }],
      binCount: 1,
      width: 0,
      min,
      max,
      n,
      singleValue: true,
    };
  }
  const requested = binCountOverride && Number.isFinite(binCountOverride) ? Math.floor(binCountOverride) : histogramBinCount(n);
  const binCount = Math.min(20, Math.max(1, requested));
  const width = (max - min) / binCount;
  const bins: HistogramBin[] = Array.from({ length: binCount }, (_, index) => ({
    index,
    lower: min + index * width,
    upper: index === binCount - 1 ? max : min + (index + 1) * width,
    count: 0,
    values: [],
  }));
  for (const value of sorted) {
    let index = value === max ? binCount - 1 : Math.floor((value - min) / width + 1e-9);
    if (index < 0) index = 0;
    if (index >= binCount) index = binCount - 1;
    bins[index].count += 1;
    bins[index].values.push(value);
  }
  return { bins, binCount, width, min, max, n, singleValue: false };
}

export function histogramBinLabel(bin: HistogramBin, singleValue: boolean, width?: number): string {
  if (singleValue) return formatAdaptive(bin.lower);
  const step = width && width > 0 ? width : Math.abs(bin.upper - bin.lower);
  return `${formatAdaptive(bin.lower, { step })} to ${formatAdaptive(bin.upper, { step })}`;
}

/** Reproducible description of the binning rule for a given number of observations. */
export function histogramRuleText(n: number, override?: number): string {
  if (n <= 0) return "Add at least one observation to build a histogram.";
  if (n === 1) return "With one observation, the histogram has one bin that contains it.";
  if (override && Number.isFinite(override)) {
    return `Bin count = ${Math.floor(override)}. Bins have equal width from the minimum to the maximum. Each bin includes its left edge; only the last bin includes the maximum.`;
  }
  const uncapped = Math.ceil(Math.sqrt(n));
  const capped = histogramBinCount(n);
  const rule = capped < uncapped
    ? `Bin count = ⌈√${n}⌉ = ${uncapped}, capped at 12, so ${capped} bins are used.`
    : `Bin count = ⌈√${n}⌉ = ${capped}.`;
  return `${rule} Bins have equal width from the minimum to the maximum. Each bin includes its left edge; only the last bin includes the maximum.`;
}

/* --------------------------------------------------------------------------
   Stem-and-leaf plot
   -------------------------------------------------------------------------- */

export interface StemLeafRow {
  sign: "+" | "-";
  stem: number;
  leaves: number[];
}

export interface StemLeafResult {
  rows: StemLeafRow[];
  decimals: number;
  leafUnit: number;
  hasNegative: boolean;
  keyExample: string;
  /** True when more than MAX_STEM_DECIMALS decimal places are needed for an exact display. */
  unsupported: boolean;
}

export const MAX_STEM_DECIMALS = 15;

interface DecimalParts {
  sign: "+" | "-";
  intPart: string;
  fracPart: string;
}

/** Splits a finite number into its shortest exact decimal digits, including scientific input. */
function decimalParts(value: number): DecimalParts {
  const text = Math.abs(value).toString().toLowerCase();
  const [mantissa, exponentText] = text.split("e");
  const exponent = exponentText ? Number(exponentText) : 0;
  const [mantissaInt, mantissaFrac = ""] = mantissa.split(".");
  const digits = mantissaInt + mantissaFrac;
  const point = mantissaInt.length + exponent;
  let intPart: string;
  let fracPart: string;
  if (point <= 0) {
    intPart = "0";
    fracPart = `${"0".repeat(-point)}${digits}`;
  } else if (point >= digits.length) {
    intPart = `${digits}${"0".repeat(point - digits.length)}`;
    fracPart = "";
  } else {
    intPart = digits.slice(0, point);
    fracPart = digits.slice(point);
  }
  intPart = intPart.replace(/^0+(?=\d)/, "") || "0";
  fracPart = fracPart.replace(/0+$/, "");
  return { sign: value < 0 ? "-" : "+", intPart, fracPart };
}

/** Number of decimal places needed to write a finite number exactly. */
export function decimalPlaces(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return decimalParts(value).fracPart.length;
}

/** Writes a scaled integer string with the decimal point inserted `decimals` places from the right. */
function formatScaledDecimal(sign: "+" | "-", scaledDigits: string, decimals: number): string {
  const padded = scaledDigits.padStart(decimals + 1, "0");
  const cut = padded.length - decimals;
  const intPart = decimals > 0 ? padded.slice(0, cut) : padded;
  const fracPart = decimals > 0 ? padded.slice(cut).replace(/0+$/, "") : "";
  return `${sign === "-" ? "−" : ""}${intPart}${fracPart ? `.${fracPart}` : ""}`;
}

/**
 * Builds a stem-and-leaf display that represents every observation exactly using decimal
 * digits (no floating-point multiplication). The leaf unit adapts to the largest number
 * of decimal places in the data. Negative values use a sign column: sign −, stem 12,
 * leaf 4 with leaf unit 0.1 means −12.4.
 */
export function buildStemLeaf(values: number[]): StemLeafResult {
  if (values.length === 0) {
    return { rows: [], decimals: 0, leafUnit: 1, hasNegative: false, keyExample: "", unsupported: false };
  }
  const parsed = values.map((value) => decimalParts(value));
  const decimals = parsed.reduce((max, part) => Math.max(max, part.fracPart.length), 0);
  const hasNegative = parsed.some((part) => part.sign === "-");
  if (decimals > MAX_STEM_DECIMALS) {
    return {
      rows: [],
      decimals,
      leafUnit: 10 ** -MAX_STEM_DECIMALS,
      hasNegative,
      keyExample: "",
      unsupported: true,
    };
  }
  const leafUnit = 10 ** -decimals;
  const groups = new Map<string, { sign: "+" | "-"; stem: number; leaves: number[] }>();
  for (const part of parsed) {
    const scaledRaw = `${part.intPart}${part.fracPart.padEnd(decimals, "0")}`;
    const trimmed = scaledRaw.replace(/^0+(?=\d)/, "");
    const scaledDigits = trimmed.length === 1 ? `0${trimmed}` : trimmed;
    const stem = Number(scaledDigits.slice(0, -1));
    const leaf = Number(scaledDigits.slice(-1));
    const key = `${part.sign}|${scaledDigits.slice(0, -1)}`;
    const group = groups.get(key);
    if (group) group.leaves.push(leaf);
    else groups.set(key, { sign: part.sign, stem, leaves: [leaf] });
  }
  const rows = [...groups.values()].map((row) => ({
    ...row,
    // Negative values are ordered by ascending value, which means descending magnitude within a stem.
    leaves: [...row.leaves].sort(row.sign === "-" ? (a, b) => b - a : (a, b) => a - b),
  }));
  rows.sort((a, b) => {
    if (a.sign !== b.sign) return a.sign === "-" ? -1 : 1;
    return a.sign === "-" ? b.stem - a.stem : a.stem - b.stem;
  });
  const keyRow = rows.find((row) => row.sign === "+") ?? rows[0];
  const keyLeaf = keyRow.leaves[0];
  const keyScaled = `${keyRow.stem === 0 ? "" : String(keyRow.stem)}${keyLeaf}`;
  const signText = keyRow.sign === "-" ? "−" : "";
  return {
    rows,
    decimals,
    leafUnit,
    hasNegative,
    keyExample: `${signText}${keyRow.stem} | ${keyLeaf} means ${formatScaledDecimal(keyRow.sign, keyScaled, decimals)}`,
    unsupported: false,
  };
}

export function leafUnitLabel(decimals: number): string {
  if (decimals === 0) return "1";
  return `0.${"0".repeat(decimals - 1)}1`;
}

/* --------------------------------------------------------------------------
   Axes, scales and charts helpers
   -------------------------------------------------------------------------- */

export interface AxisScale {
  min: number;
  max: number;
  ticks: number[];
  step: number;
}

/** Picks a 1, 2, 2.5, or 5 times a power of ten step, then builds readable tick values. */
export function niceStep(span: number, target = 7): number {
  if (!Number.isFinite(span) || span <= 0) return 1;
  const raw = span / Math.max(1, target);
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const normalized = raw / magnitude;
  const nice = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 2.5 ? 2.5 : normalized <= 5 ? 5 : 10;
  return nice * magnitude;
}

/** Builds a padded domain and tick marks. When includeZero is true, zero is always inside the domain. */
export function buildAxisScale(
  minValue: number,
  maxValue: number,
  options: { includeZero?: boolean; padRatio?: number; target?: number; integerTicks?: boolean } = {},
): AxisScale {
  const { includeZero = false, padRatio = 0.06, target = 7, integerTicks = false } = options;
  let lo = Number.isFinite(minValue) ? minValue : 0;
  let hi = Number.isFinite(maxValue) ? maxValue : 1;
  if (includeZero) {
    lo = Math.min(lo, 0);
    hi = Math.max(hi, 0);
  }
  if (lo === hi) {
    const pad = Math.max(1, Math.abs(lo) * 0.05);
    return buildAxisScale(lo - pad, hi + pad, { padRatio, target, integerTicks });
  }
  const span = hi - lo;
  const pad = span * padRatio;
  lo -= pad;
  hi += pad;
  let step = niceStep(hi - lo, target);
  if (integerTicks) {
    step = Math.max(1, Math.ceil(step));
    const startInt = Math.floor(lo / step) * step;
    const endInt = Math.ceil(hi / step) * step;
    lo = startInt;
    hi = endInt;
    const ticks: number[] = [];
    for (let value = lo; value <= hi + step * 1e-9; value += step) ticks.push(Math.round(value * 1e6) / 1e6);
    return { min: lo, max: hi, ticks, step };
  }
  const start = Math.floor(lo / step) * step;
  const end = Math.ceil(hi / step) * step;
  const ticks: number[] = [];
  const count = Math.round((end - start) / step);
  for (let i = 0; i <= count; i += 1) {
    const value = start + i * step;
    // Round floating-point noise without flattening very small steps to zero.
    ticks.push(Math.abs(value) < step * 1e-9 ? 0 : Number(value.toPrecision(12)));
  }
  return { min: start, max: end, ticks, step };
}

/** Domain for a box plot that includes the outliers and, optionally, both fences. */
export function boxPlotDomain(stats: DatasetStats, includeFences = false): [number, number] {
  const candidates = [stats.min, stats.max, stats.mean];
  if (includeFences) candidates.push(stats.lowerFence, stats.upperFence);
  return [Math.min(...candidates), Math.max(...candidates)];
}

/* --------------------------------------------------------------------------
   Figures used by the knowledge check
   -------------------------------------------------------------------------- */

export type DataFigure =
  | { kind: "dotplot"; values: number[]; ariaLabel?: string }
  | { kind: "histogram"; values: number[]; ariaLabel?: string }
  | { kind: "boxplot"; values: number[]; ariaLabel?: string };

/* --------------------------------------------------------------------------
   Outlier experiment base datasets
   -------------------------------------------------------------------------- */

export interface OutlierBaseDataset {
  id: string;
  name: string;
  description: string;
  values: number[];
}

export const OUTLIER_BASE_DATASETS: OutlierBaseDataset[] = [
  {
    id: "temperatures",
    name: "Daily temperatures",
    description: "Seven daily high temperatures in °C.",
    values: [18, 19, 21, 21, 21, 22, 23],
  },
  {
    id: "sprint-times",
    name: "Sprint times",
    description: "Seven 100 m times in seconds.",
    values: [11.8, 12.0, 12.2, 12.2, 12.2, 12.4, 12.5],
  },
  {
    id: "home-prices",
    name: "Home prices",
    description: "Seven home prices in thousands of dollars.",
    values: [180, 190, 210, 210, 210, 230, 240],
  },
];

export interface ComparisonPreset {
  id: string;
  name: string;
  description: string;
  a: number[];
  b: number[];
}

export const COMPARISON_PRESETS: ComparisonPreset[] = [
  {
    id: "same-mean",
    name: "Same mean, different spread",
    description: "Both datasets have mean 6, but B is spread out and clustered at the two ends.",
    a: [4, 5, 6, 7, 8],
    b: [1, 1, 6, 11, 11],
  },
  {
    id: "same-spread",
    name: "Same spread, different centers",
    description: "Both datasets have the same spread and shape, but their centers differ by 10.",
    a: [2, 4, 6, 8, 10],
    b: [12, 14, 16, 18, 20],
  },
];
