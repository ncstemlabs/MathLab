"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import type { LessonPart } from "@/lib/lessons";
import type { LessonProgress, SectionId } from "@/lib/progress";

interface LessonSummarySectionProps {
  parts: LessonPart[];
  progress: LessonProgress;
  onGoToPart: (part: SectionId) => void;
  onComplete: () => void;
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6.3 10.2l2.5 2.5 4.9-5.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LessonSummarySection({
  parts,
  progress,
  onGoToPart,
  onComplete,
}: LessonSummarySectionProps) {
  const total = parts.length;
  const completedCount = parts.filter((part) => progress.sections[part.id] === true).length;
  const pendingParts = parts.filter(
    (part) => part.id !== "summary" && progress.sections[part.id] !== true,
  );
  const completed = progress.completed;

  return (
    <section className="lesson-section summary-section" aria-labelledby="summary-title">
      <header className="part-header">
        <p className="eyebrow">08 — Lesson Summary</p>
        <h1 id="summary-title" className="part-title">Lesson Summary</h1>
        <p className="part-lead">
          You have reached the end of Exponents &amp; Logarithms. Use this recap to check the big
          ideas, and keep the formula reference sheet handy whenever you need a rule or a domain
          condition.
        </p>
      </header>

      <div className="recap-grid">
        <article className="recap-card">
          <h2 className="recap-title">What exponents represent</h2>
          <p className="rule-text">
            <RichText text="A power $a^n$ is repeated multiplication: $a$ multiplied by itself $n$ times. The base $a$ is the repeated factor, and the exponent $n$ counts the factors. The exponent is not a multiplier: $3^2 = 9$, not $6$." />
          </p>
          <div className="recap-math"><Tex>{"a^n = \\underbrace{a \\times a \\times \\cdots \\times a}_{n \\text{ factors}}"}</Tex></div>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">What logarithms represent</h2>
          <p className="rule-text">
            <RichText text="A logarithm is an exponent in disguise. $\log_b(x)$ asks: what exponent on base $b$ produces $x$? Every logarithm rule and every technique in this lesson comes back to this question." />
          </p>
          <div className="recap-math"><Tex>{"\\log_b(x) = y \\iff b^y = x"}</Tex></div>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">Converting between forms</h2>
          <p className="rule-text">
            <RichText text="The base stays the base. The exponent becomes the logarithm, and the result becomes the argument (and the reverse). For example, $2^3 = 8$ is equivalent to $\log_2(8) = 3$." />
          </p>
          <div className="recap-math"><Tex>{"\\log_b(x) = y \\iff b^y = x"}</Tex></div>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">The three major logarithm rules</h2>
          <ul className="recap-formulas">
            <li><Tex>{"\\log_b(MN) = \\log_b(M) + \\log_b(N)"}</Tex></li>
            <li><Tex>{"\\log_b\\!\\left(\\frac{M}{N}\\right) = \\log_b(M) - \\log_b(N)"}</Tex></li>
            <li><Tex>{"\\log_b(M^n) = n\\,\\log_b(M)"}</Tex></li>
          </ul>
          <p className="rule-text">
            <RichText text="All three need $b > 0$, $b \ne 1$, $M > 0$, and $N > 0$. There is no rule for a sum inside the logarithm." />
          </p>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">The inverse relationship between graphs</h2>
          <p className="rule-text">
            <RichText text="For the same valid base $b$, $f(x) = b^x$ and $g(x) = \log_b(x)$ are inverses. Their graphs reflect across the line $y = x$: a point $(a, b)$ on $f$ corresponds to $(b, a)$ on $g$. Their domains and ranges swap." />
          </p>
          <div className="recap-math"><Tex>{"g(f(x)) = x \\ (x \\in \\mathbb{R}), \\qquad f(g(x)) = x \\ (x > 0)"}</Tex></div>
        </article>

        <article className="recap-card">
          <h2 className="recap-title">Common and natural logarithms</h2>
          <p className="rule-text">
            <RichText text="Common logarithm: $\log(x) = \log_{10}(x)$. Natural logarithm: $\ln(x) = \log_e(x)$, where $e \approx 2.718281828$ is the constant that arises from continuous growth. Change of base converts any logarithm to a key on your calculator." />
          </p>
          <div className="recap-math"><Tex>{"\\log_b(x) = \\frac{\\log(x)}{\\log(b)} = \\frac{\\ln(x)}{\\ln(b)}"}</Tex></div>
        </article>
      </div>

      <div className="reference-card" id="formula-sheet">
        <div className="reference-head">
          <div>
            <span className="pill pill-accent">Revisit any time</span>
            <h2 className="reference-title">Formula reference sheet</h2>
            <p className="rule-text">
              <RichText text="Keep these formulas and domain conditions together. A formula is only valid where every expression in it is defined." />
            </p>
          </div>
        </div>

        <div className="reference-grid">
          <div className="reference-block">
            <h3 className="reference-block-title">Exponent rules</h3>
            <ul className="reference-list">
              <li><span className="reference-formula"><Tex>{"a^m \\cdot a^n = a^{m+n}"}</Tex></span><span className="reference-note">Product rule</span></li>
              <li><span className="reference-formula"><Tex>{"\\dfrac{a^m}{a^n} = a^{m-n}"}</Tex></span><span className="reference-note">Quotient rule · <Tex>{"a \\ne 0"}</Tex></span></li>
              <li><span className="reference-formula"><Tex>{"(a^m)^n = a^{mn}"}</Tex></span><span className="reference-note">Power of a power</span></li>
              <li><span className="reference-formula"><Tex>{"(ab)^n = a^n b^n"}</Tex></span><span className="reference-note">Power of a product</span></li>
              <li><span className="reference-formula"><Tex>{"a^0 = 1"}</Tex></span><span className="reference-note"><Tex>{"a \\ne 0"}</Tex> · <Tex>{"0^0"}</Tex> is undefined here</span></li>
              <li><span className="reference-formula"><Tex>{"a^{-n} = \\dfrac{1}{a^n}"}</Tex></span><span className="reference-note"><Tex>{"a \\ne 0"}</Tex></span></li>
              <li><span className="reference-formula"><Tex>{"a^{1/n} = \\sqrt[n]{a}"}</Tex></span><span className="reference-note">Even <Tex>{"n"}</Tex>: <Tex>{"a \\ge 0"}</Tex>; odd <Tex>{"n"}</Tex>: all real <Tex>{"a"}</Tex>; general real exponents: <Tex>{"a > 0"}</Tex></span></li>
            </ul>
          </div>

          <div className="reference-block">
            <h3 className="reference-block-title">Logarithms</h3>
            <ul className="reference-list">
              <li><span className="reference-formula"><Tex>{"\\log_b(x) = y \\iff b^y = x"}</Tex></span><span className="reference-note">Definition · <Tex>{"b > 0,\\ b \\ne 1,\\ x > 0"}</Tex></span></li>
              <li><span className="reference-formula"><Tex>{"\\log_b(MN) = \\log_b(M) + \\log_b(N)"}</Tex></span><span className="reference-note">Product rule</span></li>
              <li><span className="reference-formula"><Tex>{"\\log_b\\!\\left(\\dfrac{M}{N}\\right) = \\log_b(M) - \\log_b(N)"}</Tex></span><span className="reference-note">Quotient rule</span></li>
              <li><span className="reference-formula"><Tex>{"\\log_b(M^n) = n\\,\\log_b(M)"}</Tex></span><span className="reference-note">Power rule · <Tex>{"n"}</Tex> any real number</span></li>
              <li><span className="reference-formula"><Tex>{"\\log_b(x) = \\dfrac{\\log_c(x)}{\\log_c(b)}"}</Tex></span><span className="reference-note">Change of base · <Tex>{"c > 0,\\ c \\ne 1"}</Tex></span></li>
              <li><span className="reference-formula"><Tex>{"\\log(x) = \\log_{10}(x),\\quad \\ln(x) = \\log_e(x)"}</Tex></span><span className="reference-note">Common and natural logarithms · <Tex>{"e \\approx 2.71828"}</Tex></span></li>
              <li><span className="reference-formula"><Tex>{"g(f(x)) = x \\ (x \\in \\mathbb{R}),\\quad f(g(x)) = x \\ (x > 0)"}</Tex></span><span className="reference-note">Inverse functions for <Tex>{"f(x) = b^x"}</Tex>, <Tex>{"g(x) = \\log_b(x)"}</Tex></span></li>
            </ul>
          </div>
        </div>

        <div className="callout callout-warn reference-domain">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Domain conditions to remember</p>
            <p className="callout-text">
              <RichText text="For real logarithms, the base must be positive and not equal to 1, and every argument must be positive: $b > 0$, $b \ne 1$, $x > 0$, $M > 0$, $N > 0$. For general real exponential expressions, use a positive base $a > 0$. Always check candidate solutions in the original equation and reject extraneous solutions." />
            </p>
          </div>
        </div>
      </div>

      <div className={`completion-card${completed ? " is-complete" : ""}`} aria-live="polite">
        {completed ? (
          <div className="completion-main">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">Lesson complete</h2>
              <p className="completion-text">
                You finished all {total} parts of Exponents &amp; Logarithms.
                {progress.quiz
                  ? ` Your best quiz score is ${progress.quiz.best} out of ${progress.quiz.total}.`
                  : ""}
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("lab")}>
                  Revisit the Logarithm Lab
                </button>
                <button type="button" className="button button-ghost" onClick={() => onGoToPart("test")}>
                  Review the Knowledge Check
                </button>
              </div>
            </div>
          </div>
        ) : pendingParts.length === 0 ? (
          <div className="completion-main">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">One last step</h2>
              <p className="completion-text">
                You have completed {completedCount} of {total} parts. Mark the lesson complete to save
                your finished status in this browser.
              </p>
              <div className="completion-actions">
                <button type="button" className="button button-primary button-lg" onClick={onComplete}>
                  Mark lesson complete
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="completion-main is-pending">
            <span className="completion-mark"><CheckIcon /></span>
            <div>
              <h2 className="completion-title">Finish the remaining parts to complete the lesson</h2>
              <p className="completion-text">
                You have completed {completedCount} of {total} parts. The completion button unlocks when
                every section is finished. Remaining:
              </p>
              <div className="completion-pending-list">
                {pendingParts.map((part) => (
                  <button
                    key={part.id}
                    type="button"
                    className="completion-pending-link"
                    onClick={() => onGoToPart(part.id)}
                  >
                    <span className="completion-pending-num">{part.number}</span>
                    <span>{part.title}</span>
                    <ArrowRight />
                  </button>
                ))}
              </div>
              <div className="completion-actions">
                <button type="button" className="button button-primary button-lg" disabled>
                  Mark lesson complete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
