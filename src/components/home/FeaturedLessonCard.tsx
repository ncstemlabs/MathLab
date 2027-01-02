"use client";

import Link from "next/link";
import { ParabolaPlot } from "@/components/graph/ParabolaPlot";
import { Math } from "@/components/ui/Math";
import { QUADRATICS_LESSON } from "@/lib/lessons";
import {
  countCompletedSections,
  percentComplete,
  useLessonProgress,
  type LessonProgress,
} from "@/lib/progress";

const LESSON = QUADRATICS_LESSON;

function nextPartHref(progress: LessonProgress): string {
  if (!progress.started) return `/lessons/${LESSON.slug}`;
  const next = LESSON.parts.find((part) => !progress.sections[part.id]);
  return next ? `/lessons/${LESSON.slug}#${next.id}` : `/lessons/${LESSON.slug}`;
}

export function FeaturedLessonCard({ compact = false }: { compact?: boolean }) {
  const progress = useLessonProgress(LESSON.id);
  const done = countCompletedSections(LESSON.id, progress);
  const percent = percentComplete(LESSON.id, progress);
  const ctaLabel = progress.completed
    ? "Review lesson"
    : progress.started
      ? "Continue learning"
      : "Start Learning";
  const progressLabel = progress.completed
    ? "Lesson complete"
    : progress.started
      ? `${done} of ${LESSON.parts.length} parts complete · ${percent}%`
      : "Not started yet";

  return (
    <article className={`featured-card${compact ? " is-compact" : ""}`}>
      <div className="featured-content">
        <div className="featured-eyebrow">
          <span className="pill pill-accent">Featured lesson</span>
          <span className="featured-index">{LESSON.subject} · Lesson {LESSON.number}</span>
        </div>
        <h3 className="featured-title">{LESSON.title}</h3>
        <p className="featured-description">{LESSON.description}</p>

        <dl className="featured-meta">
          <div>
            <dt>Subject</dt>
            <dd>{LESSON.subject}</dd>
          </div>
          <div>
            <dt>Estimated duration</dt>
            <dd>≈ {LESSON.duration}</dd>
          </div>
          <div>
            <dt>Difficulty</dt>
            <dd>{LESSON.difficulty}</dd>
          </div>
        </dl>

        <div className="featured-progress">
          <div className="progress-label-row">
            <span className="progress-caption">Lesson progress</span>
            <span className="progress-value">{progressLabel}</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Quadratics and Parabolas lesson progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>

        <div className="featured-actions">
          <Link href={nextPartHref(progress)} className="button button-primary">
            {ctaLabel}
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href={`/lessons/${LESSON.slug}`} className="button button-ghost">
            View lesson overview
          </Link>
        </div>
      </div>

      <div className="featured-visual">
        <div className="featured-canvas">
          <div className="featured-canvas-top">
            <Math>{"f(x) = -x^2 + 2x + 3"}</Math>
            <span className="canvas-badge">Two real roots</span>
          </div>
          <ParabolaPlot
            a={-1}
            b={2}
            c={3}
            markers="all"
            ariaLabel="Graph of f(x) = minus x squared plus 2 x plus 3, a downward-opening parabola with roots at x = minus 1 and x = 3 and vertex at (1, 4)."
          />
          <div className="canvas-legend" aria-hidden="true">
            <span><i className="legend-dot dot-vertex" />Vertex (1, 4)</span>
            <span><i className="legend-dot dot-root" />Roots −1, 3</span>
            <span><i className="legend-dot dot-yint" />y-intercept 3</span>
          </div>
        </div>
      </div>
    </article>
  );
}
