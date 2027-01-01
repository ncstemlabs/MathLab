"use client";

import type { CSSProperties } from "react";
import { Math as Tex } from "@/components/ui/Math";

interface CoefficientSliderProps {
  name: "a" | "b" | "c";
  value: number;
  min: number;
  max: number;
  step: number;
  valueTex: string;
  valueText: string;
  minLabel: string;
  maxLabel: string;
  hint: string;
  onChange: (value: number) => void;
}

export function CoefficientSlider({
  name,
  value,
  min,
  max,
  step,
  valueTex,
  valueText,
  minLabel,
  maxLabel,
  hint,
  onChange,
}: CoefficientSliderProps) {
  const percent = max === min ? 0 : ((value - min) / (max - min)) * 100;
  return (
    <div className="slider-row">
      <div className="slider-head">
        <div className="slider-name">
          <span className="slider-letter"><Tex>{name}</Tex></span>
          <span className="slider-hint">{hint}</span>
        </div>
        <span className="slider-value" aria-hidden="true"><Tex>{`${name} = ${valueTex}`}</Tex></span>
      </div>
      <div className="slider-control">
        <span className="slider-bound" aria-hidden="true">{minLabel}</span>
        <input
          type="range"
          className="slider-input"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={`Coefficient ${name}`}
          aria-valuetext={valueText}
          onChange={(event) => onChange(Number(event.target.value))}
          style={{ "--slider-pct": `${Math.min(100, Math.max(0, percent))}%` } as CSSProperties}
        />
        <span className="slider-bound" aria-hidden="true">{maxLabel}</span>
      </div>
    </div>
  );
}
