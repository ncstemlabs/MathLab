"use client";

import type { CSSProperties } from "react";
import type { Sign } from "@/lib/unitCircle";

/** CSS custom property for the shared slider track fill. */
export function sliderStyle(value: number, min: number, max: number): CSSProperties {
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;
  return { "--slider-pct": `${Math.max(0, Math.min(100, pct))}%` } as CSSProperties;
}

const SIGN_WORDS: Record<Sign, string> = {
  "+": "positive",
  "−": "negative",
  "0": "zero",
  undefined: "undefined",
};

/** A compact label + sign chip used by the quadrant and lab readouts. */
export function SignChip({
  label,
  sign,
  tone = "neutral",
}: {
  label: string;
  sign: Sign;
  tone?: "neutral" | "x" | "y" | "angle";
}) {
  const kind =
    sign === "+" ? "plus" : sign === "−" ? "minus" : sign === "0" ? "zero" : "undefined";
  return (
    <span className={`uc-sign-chip is-${kind} uc-sign-${tone}`} aria-label={`${label} is ${SIGN_WORDS[sign]}`}>
      <span className="uc-sign-label">{label}</span>
      <span className="uc-sign-value" aria-hidden="true">{sign}</span>
    </span>
  );
}
