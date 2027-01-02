/* Pure probability and counting engine for Lesson 08: Counting & Probability. */

/** Largest n accepted by the Counting Explorer UI; exact counters allow larger n. */
export const COUNTING_EXPLORER_MAX_N = 52;

/* --------------------------------------------------------------------------
   Number formatting and exact fractions
   -------------------------------------------------------------------------- */

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x || 1;
}

export function reduceFraction(numerator: number, denominator: number): { num: number; den: number } | null {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return null;
  const sign = denominator < 0 ? -1 : 1;
  const n = Math.round(numerator);
  const d = Math.round(denominator);
  if (Math.abs(n - numerator) > 1e-9 || Math.abs(d - denominator) > 1e-9) return null;
  const g = gcd(n * sign, d * sign);
  return { num: (n * sign) / g, den: (d * sign) / g };
}

export function fractionText(numerator: number, denominator: number): string {
  const reduced = reduceFraction(numerator, denominator);
  if (!reduced) return "undefined";
  return reduced.den === 1 ? String(reduced.num) : `${reduced.num}/${reduced.den}`;
}

export function formatDecimal(value: number | null | undefined, digits = 4): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  const factor = 10 ** digits;
  const rounded = Math.round((value + Math.sign(value) * Number.EPSILON) * factor) / factor;
  if (Math.abs(rounded) < 0.5 / factor || Object.is(rounded, -0)) return "0";
  const fixed = rounded.toFixed(digits);
  return fixed.includes(".") ? fixed.replace(/0+$/, "").replace(/\.$/, "") : fixed;
}

export function formatPercent(value: number | null | undefined, digits = 2): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return `${formatDecimal(value * 100, digits)}%`;
}

export function formatBigInt(value: bigint): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/* --------------------------------------------------------------------------
   Basic probability
   -------------------------------------------------------------------------- */

export type ProbabilityResult =
  | { ok: true; probability: number; fraction: string; decimal: string; percent: string }
  | { ok: false; error: string };

export function probabilityFromCounts(favorable: number, total: number): ProbabilityResult {
  if (!Number.isInteger(favorable) || !Number.isInteger(total)) {
    return { ok: false, error: "Favorable and total outcomes must be whole numbers." };
  }
  if (total <= 0) return { ok: false, error: "The total number of equally likely outcomes must be greater than zero." };
  if (favorable < 0) return { ok: false, error: "The number of favorable outcomes cannot be negative." };
  if (favorable > total) return { ok: false, error: "Favorable outcomes cannot exceed the total number of outcomes." };
  const p = favorable / total;
  return {
    ok: true,
    probability: p,
    fraction: fractionText(favorable, total),
    decimal: formatDecimal(p, 4),
    percent: formatPercent(p, 2),
  };
}

/** Parses a probability input. Accepts decimals in [0, 1] and simple fractions like 3/4. */
export function parseProbabilityInput(raw: string): { ok: true; value: number } | { ok: false; error: string } {
  const token = raw.trim();
  if (!token) return { ok: false, error: "Enter a probability from 0 to 1." };
  const fractionMatch = token.match(/^([+-]?\d+)\s*\/\s*(\d+)$/);
  let value: number;
  if (fractionMatch) {
    const numerator = Number(fractionMatch[1]);
    const denominator = Number(fractionMatch[2]);
    if (denominator === 0) return { ok: false, error: "A fraction cannot have denominator 0." };
    value = numerator / denominator;
  } else {
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(token)) {
      return { ok: false, error: "Enter a decimal from 0 to 1, or a fraction like 3/4." };
    }
    value = Number(token);
  }
  if (!Number.isFinite(value)) return { ok: false, error: "Enter a valid probability." };
  if (value < 0 || value > 1) return { ok: false, error: "A probability must be between 0 and 1." };
  return { ok: true, value };
}

/* --------------------------------------------------------------------------
   Counting: Fundamental Counting Principle, factorials, permutations, combinations
   -------------------------------------------------------------------------- */

export type CountResult = { ok: true; value: bigint } | { ok: false; error: string };

export function fundamentalCounting(factors: number[]): CountResult {
  if (factors.length === 0) return { ok: false, error: "Add at least one independent choice." };
  let product = 1n;
  for (const factor of factors) {
    if (!Number.isInteger(factor) || factor < 0) {
      return { ok: false, error: "Each choice must have a non-negative whole number of options." };
    }
    if (factor > 1_000_000) return { ok: false, error: "Use smaller choice counts (at most 1,000,000 each)." };
    product *= BigInt(factor);
  }
  return { ok: true, value: product };
}

export function factorialBig(n: number): CountResult {
  if (!Number.isInteger(n)) return { ok: false, error: "Factorials are defined only for whole numbers." };
  if (n < 0) return { ok: false, error: "Factorials are defined only for non-negative whole numbers." };
  if (n > 500) return { ok: false, error: "Use a whole number of 500 or less." };
  let value = 1n;
  for (let i = 2; i <= n; i += 1) value *= BigInt(i);
  return { ok: true, value };
}

export function validateSelection(n: number, r: number, maxN = 1000): string | null {
  if (!Number.isInteger(n) || !Number.isInteger(r)) return "Both n and r must be whole numbers.";
  if (n < 0) return "n cannot be negative.";
  if (r < 0) return "r cannot be negative.";
  if (n > maxN) return `Use n from 0 to ${maxN}.`;
  if (r > n) return "r cannot be greater than n. You cannot select more objects than are available.";
  return null;
}

/** P(n, r) = n! / (n - r)!, computed exactly with BigInt. */
export function permutationBig(n: number, r: number, maxN = 1000): CountResult {
  const error = validateSelection(n, r, maxN);
  if (error) return { ok: false, error };
  let value = 1n;
  for (let i = 0; i < r; i += 1) value *= BigInt(n - i);
  return { ok: true, value };
}

/** C(n, r) = n! / [r! (n - r)!], computed exactly with BigInt. */
export function combinationBig(n: number, r: number, maxN = 1000): CountResult {
  const error = validateSelection(n, r, maxN);
  if (error) return { ok: false, error };
  const k = Math.min(r, n - r);
  let value = 1n;
  for (let i = 1; i <= k; i += 1) {
    // Multiply before dividing so every intermediate value is an exact integer.
    value = (value * BigInt(n - k + i)) / BigInt(i);
  }
  return { ok: true, value };
}

export function factorialProductText(n: number): string {
  if (n === 0) return "0! = 1";
  if (n === 1) return "1! = 1";
  if (n <= 10) {
    const factors: string[] = [];
    for (let i = n; i >= 1; i -= 1) factors.push(String(i));
    return `${n}! = ${factors.join(" × ")}`;
  }
  return `${n}! = ${n} × ${n - 1} × ⋯ × 2 × 1`;
}

/* --------------------------------------------------------------------------
   Dice and coins
   -------------------------------------------------------------------------- */

export const DICE_FACES = [1, 2, 3, 4, 5, 6] as const;
export const DICE_SUMS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
/** Number of ordered pairs of fair dice that produce each sum from 2 to 12. */
export const TWO_DICE_WAYS = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1] as const;
export const TWO_DICE_TOTAL = 36;

export function twoDiceProbability(sum: number): number {
  if (!Number.isInteger(sum) || sum < 2 || sum > 12) return 0;
  return TWO_DICE_WAYS[sum - 2] / TWO_DICE_TOTAL;
}

export function rollDie(random: () => number = Math.random): number {
  return Math.min(6, Math.max(1, Math.floor(random() * 6) + 1));
}

export function simulateCoins(count: number, random: () => number = Math.random): { heads: number; tails: number } {
  let heads = 0;
  for (let i = 0; i < count; i += 1) {
    if (random() < 0.5) heads += 1;
  }
  return { heads, tails: count - heads };
}

/* --------------------------------------------------------------------------
   Conditional probability and Venn counts
   -------------------------------------------------------------------------- */

export type VennEvent = "M" | "Mc" | "S" | "Sc";

export interface VennCounts {
  both: number;
  onlyM: number;
  onlyS: number;
  neither: number;
}

export interface VennPreset {
  id: string;
  name: string;
  description: string;
  counts: VennCounts;
}

export const VENN_PRESETS: VennPreset[] = [
  {
    id: "survey",
    name: "Class survey",
    description: "60 students answered two yes/no questions about music and sport.",
    counts: { both: 12, onlyM: 18, onlyS: 8, neither: 22 },
  },
  {
    id: "zero-sport",
    name: "No sport group",
    description: "60 students, but nobody in this group plays a sport. Use this preset to test a zero-probability condition.",
    counts: { both: 0, onlyM: 20, onlyS: 0, neither: 40 },
  },
];

export const VENN_EVENT_NAMES: Record<VennEvent, string> = {
  M: "Studies music",
  S: "Plays a sport",
  Mc: "Does not study music",
  Sc: "Does not play a sport",
};

export const VENN_EVENT_SYMBOLS: Record<VennEvent, string> = {
  M: "M",
  S: "S",
  Mc: "Mᶜ",
  Sc: "Sᶜ",
};

export function vennTotal(counts: VennCounts): number {
  return counts.both + counts.onlyM + counts.onlyS + counts.neither;
}

function eventHolds(event: VennEvent, inM: boolean, inS: boolean): boolean {
  if (event === "M") return inM;
  if (event === "S") return inS;
  if (event === "Mc") return !inM;
  return !inS;
}

export function vennEventCount(counts: VennCounts, event: VennEvent): number {
  return vennIntersection(counts, event, event);
}

/** Count of observations that satisfy both event A and event B. */
export function vennIntersection(counts: VennCounts, a: VennEvent, b: VennEvent): number {
  const cells: [boolean, boolean, number][] = [
    [true, true, counts.both],
    [true, false, counts.onlyM],
    [false, true, counts.onlyS],
    [false, false, counts.neither],
  ];
  return cells.reduce(
    (total, [inM, inS, count]) => total + (eventHolds(a, inM, inS) && eventHolds(b, inM, inS) ? count : 0),
    0,
  );
}

export interface ConditionalResult {
  valid: boolean;
  total: number;
  nAandB: number;
  nB: number;
  nA: number;
  pAandB: number;
  pB: number;
  pA: number;
  conditional: number | null;
  error?: string;
}

export function conditionalFromVenn(counts: VennCounts, a: VennEvent, b: VennEvent): ConditionalResult {
  const total = vennTotal(counts);
  const nAandB = vennIntersection(counts, a, b);
  const nB = vennEventCount(counts, b);
  const nA = vennEventCount(counts, a);
  const pAandB = total > 0 ? nAandB / total : 0;
  const pB = total > 0 ? nB / total : 0;
  const pA = total > 0 ? nA / total : 0;
  if (total <= 0) {
    return { valid: false, total, nAandB, nB, nA, pAandB, pB, pA, conditional: null, error: "The dataset is empty." };
  }
  if (nB === 0) {
    return {
      valid: false,
      total,
      nAandB,
      nB,
      nA,
      pAandB,
      pB,
      pA,
      conditional: null,
      error: "P(B) = 0, so the condition never occurs. P(A | B) is undefined because we cannot divide by zero.",
    };
  }
  return { valid: true, total, nAandB, nB, nA, pAandB, pB, pA, conditional: nAandB / nB };
}

/* --------------------------------------------------------------------------
   Tree validation and path probabilities
   -------------------------------------------------------------------------- */

export type TreeStages = 2 | 3;
export type TreeNodeInputs = Record<string, { p0: string; p1: string }>;

export interface TreePathResult {
  key: string;
  branches: (0 | 1)[];
  labels: string[];
  nodeKeys: string[];
  probabilities: (number | null)[];
  probability: number | null;
}

export interface TreeNodeValidation {
  key: string;
  depth: number;
  error: string | null;
  p0: number | null;
  p1: number | null;
  sum: number | null;
}

export interface TreeValidationResult {
  valid: boolean;
  nodes: Record<string, TreeNodeValidation>;
  errors: string[];
  paths: TreePathResult[];
}

export const TREE_STAGE_NAMES = ["A", "B", "C"] as const;

export function defaultTreeInputs(): TreeNodeInputs {
  return {
    "": { p0: "0.6", p1: "0.4" },
    "0": { p0: "0.5", p1: "0.5" },
    "1": { p0: "0.3", p1: "0.7" },
    "00": { p0: "0.8", p1: "0.2" },
    "01": { p0: "0.4", p1: "0.6" },
    "10": { p0: "0.25", p1: "0.75" },
    "11": { p0: "0.5", p1: "0.5" },
  };
}

export function treeNodeIds(stages: TreeStages): string[] {
  const ids: string[] = [""];
  for (let depth = 1; depth < stages; depth += 1) {
    for (let i = 0; i < 2 ** depth; i += 1) ids.push(i.toString(2).padStart(depth, "0"));
  }
  return ids;
}

export function treeNodeContextLabel(key: string): string {
  if (!key) return "Start of experiment";
  const names = TREE_STAGE_NAMES;
  const parts = key.split("").map((bit, index) => `${names[index] ?? `Stage ${index + 1}`}${bit === "1" ? "ᶜ" : ""}`);
  return `After ${parts.join(" ∩ ")}`;
}

export function treeBranchLabels(key: string): [string, string] {
  const depth = key.length;
  const event = TREE_STAGE_NAMES[depth] ?? "Event";
  return [event, `${event}ᶜ`];
}

export function validateTree(inputs: TreeNodeInputs, stages: TreeStages): TreeValidationResult {
  const nodes: Record<string, TreeNodeValidation> = {};
  const errors: string[] = [];
  const ids = treeNodeIds(stages);
  for (const key of ids) {
    const raw = inputs[key] ?? { p0: "", p1: "" };
    const parsed0 = parseProbabilityInput(raw.p0);
    const parsed1 = parseProbabilityInput(raw.p1);
    const p0 = parsed0.ok ? parsed0.value : null;
    const p1 = parsed1.ok ? parsed1.value : null;
    let error: string | null = null;
    if (!parsed0.ok) error = `First branch: ${parsed0.error}`;
    else if (!parsed1.ok) error = `Second branch: ${parsed1.error}`;
    else {
      const sum = p0! + p1!;
      if (Math.abs(sum - 1) > 1e-9) {
        error = `Branch probabilities sum to ${formatDecimal(sum, 4)}, but they must sum to 1.`;
      }
    }
    const sum = p0 !== null && p1 !== null ? p0 + p1 : null;
    nodes[key] = { key, depth: key.length, error, p0, p1, sum };
    if (error) errors.push(`${treeNodeContextLabel(key)}: ${error}`);
  }

  const paths: TreePathResult[] = [];
  const allValid = errors.length === 0;
  const build = (depth: number, bits: (0 | 1)[], labels: string[], nodeKeys: string[], probs: (number | null)[]) => {
    if (depth === stages) {
      const key = bits.join("");
      const probability = allValid ? (probs as number[]).reduce((product, value) => product * value, 1) : null;
      paths.push({ key, branches: bits, labels: [...labels], nodeKeys: [...nodeKeys], probabilities: [...probs], probability });
      return;
    }
    const nodeKey = bits.join("");
    const [label0, label1] = treeBranchLabels(nodeKey);
    const node = nodes[nodeKey];
    build(depth + 1, [...bits, 0], [...labels, label0], [...nodeKeys, `${nodeKey}:0`], [...probs, node?.p0 ?? null]);
    build(depth + 1, [...bits, 1], [...labels, label1], [...nodeKeys, `${nodeKey}:1`], [...probs, node?.p1 ?? null]);
  };
  build(0, [], [], [], []);
  return { valid: allValid, nodes, errors, paths };
}

export function selectedPathsProbability(paths: TreePathResult[], selected: Set<string>): number | null {
  if (selected.size === 0) return null;
  let sum = 0;
  for (const path of paths) {
    if (!selected.has(path.key)) continue;
    if (path.probability === null) return null;
    sum += path.probability;
  }
  return sum;
}

