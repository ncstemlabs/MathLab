"use client";

import { useMemo, useState } from "react";
import { LAB_WINDOW, ParabolaPlot } from "@/components/graph/ParabolaPlot";
import { CoefficientSlider } from "@/components/lesson/CoefficientSlider";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  A_VALUES,
  B_MAX,
  B_MIN,
  C_MAX,
  C_MIN,
  DEFAULT_COEFFS,
  LAB_PRESETS,
  STEP,
  aIndexFor,
  clampToStep,
  sameCoeffs,
  type Coeffs,
} from "@/lib/lab";
import { describeLabChange, type LabChange } from "@/lib/labExplain";
import {
  analyzeQuadratic,
  coeffTex,
  formatNumber,
  functionTex,
  vertexTex,
  type QuadraticAnalysis,
} from "@/lib/quadratic";

interface LabState {
  coeffs: Coeffs;
  change: LabChange;
}

function statusFor(an: QuadraticAnalysis): { label: string; tone: string } {
  if (an.rootKind === "linear") return { label: "Linear (a = 0)", tone: "neutral" };
  if (an.rootKind === "constant" || an.rootKind === "all") return { label: "Constant (a = 0, b = 0)", tone: "neutral" };
  if (an.rootKind === "two") return { label: "Two real roots", tone: "two" };
  if (an.rootKind === "one") return { label: "One repeated root", tone: "one" };
  return { label: "No real roots", tone: "none" };
}

function rootValuesTex(an: QuadraticAnalysis): string | null {
  const sx = (value: number) => formatNumber(value, 3);
  if (an.rootKind === "two") {
    const r1 = sx(an.roots[0]);
    const r2 = sx(an.roots[1]);
    return `x_1 ${r1.approx ? "\\approx " : "="} ${r1.tex}, \\quad x_2 ${r2.approx ? "\\approx " : "="} ${r2.tex}`;
  }
  if (an.rootKind === "one" || an.rootKind === "linear") {
    const r = sx(an.roots[0]);
    return `x ${r.approx ? "\\approx " : "="} ${r.tex}`;
  }
  return null;
}

function resetIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M13 8a5 5 0 1 1-1.6-3.7M13 2.8v2.8h-2.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function QuadraticLab() {
  const [state, setState] = useState<LabState>({ coeffs: DEFAULT_COEFFS, change: { kind: "init" } });
  const { coeffs, change } = state;
  const { a, b, c } = coeffs;
  const analysis = useMemo(() => analyzeQuadratic(a, b, c), [a, b, c]);
  const explanation = useMemo(() => describeLabChange(change, coeffs), [change, coeffs]);
  const status = statusFor(analysis);
  const activePreset = LAB_PRESETS.find((preset) => sameCoeffs(preset.coeffs, coeffs));
  const rootTex = rootValuesTex(analysis);
  const linearRootOffWindow =
    analysis.rootKind === "linear" && (analysis.roots[0] < LAB_WINDOW.xMin || analysis.roots[0] > LAB_WINDOW.xMax);

  const setSlider = (key: "a" | "b" | "c", value: number) => {
    setState((prev) => {
      const next = { ...prev.coeffs, [key]: value };
      return { coeffs: next, change: { kind: key, prev: prev.coeffs, next } };
    });
  };

  const applyPreset = (presetId: string) => {
    const preset = LAB_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    setState({
      coeffs: preset.coeffs,
      change: { kind: "preset", presetId: preset.id, name: preset.name, next: preset.coeffs },
    });
  };

  const reset = () => {
    setState({ coeffs: DEFAULT_COEFFS, change: { kind: "reset" } });
  };

  const aIndex = aIndexFor(a);
  const aValueText = `a = ${formatNumber(a, 2).text}`;
  const plain = (value: number) => formatNumber(value, 2).text;

  return (
    <section className="lab" aria-labelledby="lab-heading">
      <div className="tab-intro">
        <h2 id="lab-heading" className="tab-title">Quadratic Lab</h2>
        <p className="tab-lead">
          Change the coefficients in <Tex>{"f(x) = ax^2 + bx + c"}</Tex> and watch the parabola
          respond. Every point, root, and number on this page is calculated live from the sliders.
        </p>
      </div>

      <div className="lab-topbar">
        <div className="lab-equation">
          <span className="lab-equation-label">Current function</span>
          <Tex display className="lab-equation-math">{functionTex(a, b, c)}</Tex>
        </div>
        <span className={`lab-status status-${status.tone}`}>{status.label}</span>
      </div>

      <div className="lab-presets" role="group" aria-label="Preset examples">
        {LAB_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`preset-button${activePreset?.id === preset.id ? " is-active" : ""}`}
            aria-pressed={activePreset?.id === preset.id}
            onClick={() => applyPreset(preset.id)}
          >
            <span className="preset-name">{preset.name}</span>
            <span className="preset-short">{preset.short}</span>
          </button>
        ))}
        <button type="button" className="preset-reset" onClick={reset}>
          {resetIcon()}
          Reset
        </button>
      </div>

      <div className="lab-grid">
        <div className="lab-left">
          <div className="lab-graph-card">
            <div className="lab-graph-head">
              <span className="canvas-eyebrow">Coordinate plane</span>
              <div className="canvas-legend" aria-hidden="true">
                <span><i className="legend-dot dot-curve" />f(x)</span>
                <span><i className="legend-dot dot-vertex" />Vertex</span>
                <span><i className="legend-dot dot-root" />Roots</span>
                <span><i className="legend-dot dot-yint" />y-intercept</span>
              </div>
            </div>
            <ParabolaPlot
              a={a}
              b={b}
              c={c}
              window={LAB_WINDOW}
              markers="all"
              ariaLabel={`Graph of ${functionTex(a, b, c)}. ${status.label}.`}
            />
          </div>

          <div className="lab-controls">
            <h3 className="panel-title">Adjust the coefficients</h3>
            <CoefficientSlider
              name="a"
              value={aIndex}
              min={0}
              max={A_VALUES.length - 1}
              step={1}
              valueTex={coeffTex(a)}
              valueText={aValueText}
              minLabel="−3"
              maxLabel="3"
              hint="Direction and width"
              onChange={(index) => setSlider("a", A_VALUES[index])}
            />
            <CoefficientSlider
              name="b"
              value={b}
              min={B_MIN}
              max={B_MAX}
              step={STEP}
              valueTex={coeffTex(b)}
              valueText={`b = ${plain(b)}`}
              minLabel="−3"
              maxLabel="3"
              hint="Vertex position"
              onChange={(value) => setSlider("b", clampToStep(value, B_MIN, B_MAX))}
            />
            <CoefficientSlider
              name="c"
              value={c}
              min={C_MIN}
              max={C_MAX}
              step={STEP}
              valueTex={coeffTex(c)}
              valueText={`c = ${plain(c)}`}
              minLabel="−4"
              maxLabel="4"
              hint="y-intercept"
              onChange={(value) => setSlider("c", clampToStep(value, C_MIN, C_MAX))}
            />
            <p className="lab-controls-note">
              Sliders move in steps of 0.25. Set <Tex>{"a = 0"}</Tex> to see why a quadratic needs{" "}
              <Tex>{"a \\ne 0"}</Tex>.
            </p>
          </div>
        </div>

        <div className="lab-right">
          <div className="info-card">
            <h3 className="panel-title">Graph information</h3>
            <dl className="info-list">
              <div className="info-row">
                <dt>Current equation</dt>
                <dd><Tex>{functionTex(a, b, c)}</Tex></dd>
              </div>
              <div className="info-row">
                <dt><i className="legend-dot dot-vertex" aria-hidden="true" />Vertex</dt>
                <dd>
                  {analysis.vertex
                    ? <Tex>{vertexTex(analysis.vertex)}</Tex>
                    : <span className="info-muted">Not defined when a = 0</span>}
                </dd>
              </div>
              <div className="info-row">
                <dt>Axis of symmetry</dt>
                <dd>
                  {analysis.axis !== null
                    ? (() => {
                        const fx = formatNumber(analysis.axis, 3);
                        return <Tex>{`x ${fx.approx ? "\\approx" : "="} ${fx.tex}`}</Tex>;
                      })()
                    : <span className="info-muted">None when a = 0</span>}
                </dd>
              </div>
              <div className="info-row">
                <dt>Discriminant</dt>
                <dd>
                  {analysis.isQuadratic
                    ? <Tex>{`\\Delta = ${formatNumber(analysis.discriminant, 4).tex}`}</Tex>
                    : <span className="info-muted">Not applicable (a = 0)</span>}
                </dd>
              </div>
              <div className="info-row">
                <dt>Real roots</dt>
                <dd>
                  {analysis.rootKind === "two" && "2 distinct real roots"}
                  {analysis.rootKind === "one" && "1 repeated real root"}
                  {analysis.rootKind === "none" && "No real roots"}
                  {analysis.rootKind === "linear" && "1 real root (linear equation)"}
                  {analysis.rootKind === "constant" && "No real roots (constant)"}
                  {analysis.rootKind === "all" && "Every real number"}
                </dd>
              </div>
              <div className="info-row">
                <dt><i className="legend-dot dot-root" aria-hidden="true" />Root values</dt>
                <dd>
                  {rootTex ? <Tex>{rootTex}</Tex> : null}
                  {linearRootOffWindow && <span className="info-muted"> Outside the graph window</span>}
                  {!rootTex && analysis.rootKind === "all" && "All real numbers"}
                  {!rootTex && analysis.rootKind === "constant" && <span className="info-muted">None</span>}
                  {!rootTex && analysis.rootKind === "none" && <span className="info-muted">None (no real solutions)</span>}
                </dd>
              </div>
              <div className="info-row">
                <dt>Direction of opening</dt>
                <dd>
                  {analysis.opens === "up" && "Opens upward (minimum at vertex)"}
                  {analysis.opens === "down" && "Opens downward (maximum at vertex)"}
                  {analysis.opens === null && "Not a parabola"}
                </dd>
              </div>
              <div className="info-row">
                <dt><i className="legend-dot dot-yint" aria-hidden="true" />y-intercept</dt>
                <dd><Tex>{`(0,\\ ${formatNumber(c, 2).tex})`}</Tex></dd>
              </div>
            </dl>
          </div>

          <div className="explain-card" aria-live="polite">
            <span className="explain-label">
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 2.2v5.4M8 10.8v.3M2.4 8a5.6 5.6 0 1 0 11.2 0A5.6 5.6 0 0 0 2.4 8Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              What changed
            </span>
            <p className="explain-text"><RichText text={explanation} /></p>
          </div>
        </div>
      </div>
    </section>
  );
}
