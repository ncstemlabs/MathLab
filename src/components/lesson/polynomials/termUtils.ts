import {
  addPoly,
  formatNumber,
  parseDecimalInput,
  parseExponentInput,
  trimPoly,
  type Poly,
} from "@/lib/polynomials";

export interface TermDraft {
  id: number;
  coefficient: string;
  exponent: string;
}

let nextDraftId = 1;

export function makeTermDraft(coefficient: string, exponent: string): TermDraft {
  const id = nextDraftId;
  nextDraftId += 1;
  return { id, coefficient, exponent };
}

export function polyToTermDrafts(poly: Poly): TermDraft[] {
  const p = trimPoly(poly);
  if (p.length === 1 && Math.abs(p[0]) < 1e-11) {
    return [makeTermDraft("0", "0")];
  }
  const drafts: TermDraft[] = [];
  for (let exponent = p.length - 1; exponent >= 0; exponent -= 1) {
    const coefficient = p[exponent];
    if (Math.abs(coefficient) < 1e-11) continue;
    drafts.push(makeTermDraft(formatNumber(coefficient), String(exponent)));
  }
  return drafts.length > 0 ? drafts : [makeTermDraft("0", "0")];
}

export interface DraftEvaluation {
  poly: Poly;
  valid: boolean;
  rowErrors: Record<number, string>;
  errors: string[];
}

export function evaluateTermDrafts(rows: TermDraft[], maxDegree: number): DraftEvaluation {
  const rowErrors: Record<number, string> = {};
  const errors: string[] = [];
  const terms: { coefficient: number; exponent: number }[] = [];

  for (const row of rows) {
    const coefficientResult = parseDecimalInput(row.coefficient);
    const exponentResult = parseExponentInput(row.exponent, maxDegree);
    if (!coefficientResult.ok) {
      rowErrors[row.id] = coefficientResult.error;
      errors.push(`Coefficient ${row.coefficient || "(blank)"}: ${coefficientResult.error}`);
    }
    if (!exponentResult.ok) {
      const message = coefficientResult.ok
        ? `Exponent ${row.exponent || "(blank)"}: ${exponentResult.error}`
        : `Exponent ${row.exponent || "(blank)"}: ${exponentResult.error}`;
      rowErrors[row.id] = rowErrors[row.id] ? `${rowErrors[row.id]} ${exponentResult.error}` : exponentResult.error;
      errors.push(message);
    }
    if (coefficientResult.ok && exponentResult.ok) {
      terms.push({ coefficient: coefficientResult.value, exponent: exponentResult.value });
    }
  }

  if (rows.length === 0) {
    return { poly: [0], valid: true, rowErrors, errors };
  }
  if (errors.length > 0) {
    return { poly: [0], valid: false, rowErrors, errors };
  }

  let result: Poly = [0];
  for (const term of terms) {
    const place = Array.from({ length: term.exponent + 1 }, () => 0) as Poly;
    place[term.exponent] = term.coefficient;
    result = addPoly(result, place);
  }
  return { poly: trimPoly(result), valid: true, rowErrors, errors };
}

export function chooseNewExponent(rows: TermDraft[], maxDegree: number): number {
  const used = new Set<number>();
  for (const row of rows) {
    const parsed = parseExponentInput(row.exponent, maxDegree);
    if (parsed.ok) used.add(parsed.value);
  }
  for (let exponent = 0; exponent <= maxDegree; exponent += 1) {
    if (!used.has(exponent)) return exponent;
  }
  return 0;
}
