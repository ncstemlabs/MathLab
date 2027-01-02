"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { LESSONS } from "@/lib/lessons";
import {
  countCompletedSections,
  percentComplete,
  resetAllProgress,
  useProgress,
  type LessonProgress,
} from "@/lib/progress";

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.2 8.4l3.1 3.1 6.5-6.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function nextHref(
  lesson: { slug: string; parts: { id: string }[] },
  progress: LessonProgress | null,
): string {
  if (!progress || !progress.started) return `/lessons/${lesson.slug}`;
  const next = lesson.parts.find((part) => !progress.sections[part.id]);
  return next ? `/lessons/${lesson.slug}#${next.id}` : `/lessons/${lesson.slug}`;
}

export function ProgressView() {
  const state = useProgress();
  const [confirming, setConfirming] = useState(false);
  const resetButtonRef = useRef<HTMLButtonElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  const closeConfirm = useCallback(() => {
    setConfirming(false);
    requestAnimationFrame(() => resetButtonRef.current?.focus());
  }, []);

  // Move focus into the confirmation, close it with Escape, and restore focus afterwards.
  useEffect(() => {
    if (!confirming) return;
    cancelButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeConfirm();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [confirming, closeConfirm]);

  const entries = LESSONS.map((lesson) => ({
    lesson,
    progress: state.lessons[lesson.id] ?? null,
  }));
  const startedCount = entries.filter((entry) => entry.progress?.started).length;
  const completedCount = entries.filter((entry) => entry.progress?.completed).length;
  const totalParts = LESSONS.reduce((sum, lesson) => sum + lesson.parts.length, 0);
  const doneParts = entries.reduce(
    (sum, entry) => sum + countCompletedSections(entry.lesson.id, entry.progress ?? undefined),
    0,
  );
  let bestQuiz: { best: number; total: number } | null = null;
  for (const entry of entries) {
    const quiz = entry.progress?.quiz;
    if (!quiz) continue;
    if (!bestQuiz || quiz.best / (quiz.total || 1) > bestQuiz.best / (bestQuiz.total || 1)) {
      bestQuiz = quiz;
    }
  }
  const hasAnyProgress = entries.some((entry) => {
    const p = entry.progress;
    return Boolean(p && (p.started || p.quiz || countCompletedSections(entry.lesson.id, p) > 0));
  });

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">My Progress</p>
          <h1 className="page-title">Your learning, at a glance</h1>
          <p className="page-lead">
            MathLab saves your progress in this browser using local storage. It stays here after a
            refresh, and it is never sent to a server.
          </p>
        </div>
      </section>

      <section className="container page-section">
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Lessons started</span>
            <span className="stat-value">{startedCount}<span className="stat-sub"> / {LESSONS.length}</span></span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Sections completed</span>
            <span className="stat-value">{doneParts}<span className="stat-sub"> / {totalParts}</span></span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Best quiz score</span>
            <span className="stat-value">
              {bestQuiz ? <>{bestQuiz.best}<span className="stat-sub"> / {bestQuiz.total}</span></> : "—"}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Lessons completed</span>
            <span className="stat-value">{completedCount}<span className="stat-sub"> / {LESSONS.length}</span></span>
          </div>
        </div>

        {!hasAnyProgress && (
          <div className="empty-panel">
            <span className="empty-mark" aria-hidden="true">∿</span>
            <h2 className="empty-title">No progress yet</h2>
            <p className="empty-text">
              Start a lesson. As you finish each part, your progress and quiz scores will appear here.
            </p>
            <div className="empty-actions">
              <Link href="/lessons/quadratics" className="button button-primary">
                Start Quadratics &amp; Parabolas
              </Link>
              <Link href="/lessons/exponents-logarithms" className="button button-ghost">
                Start Exponents &amp; Logarithms
              </Link>
              <Link href="/lessons/angles-triangles" className="button button-ghost">
                Start Angles &amp; Triangles
              </Link>
              <Link href="/lessons/circles" className="button button-ghost">
                Start Circles
              </Link>
              <Link href="/lessons/right-triangles" className="button button-ghost">
                Start Right Triangles &amp; Trig
              </Link>
              <Link href="/lessons/unit-circle" className="button button-ghost">
                Start The Unit Circle
              </Link>
              <Link href="/lessons/describing-data" className="button button-ghost">
                Start Describing Data
              </Link>
              <Link href="/lessons/counting-probability" className="button button-ghost">
                Start Counting &amp; Probability
              </Link>
              <Link href="/lessons/polynomials" className="button button-ghost">
                Start Polynomials
              </Link>
            </div>
          </div>
        )}

        <div className="progress-lessons">
          {entries.map(({ lesson, progress }) => {
            const done = countCompletedSections(lesson.id, progress ?? undefined);
            const percent = percentComplete(lesson.id, progress ?? undefined);
            return (
              <article key={lesson.id} className="progress-card">
                <div className="progress-card-head">
                  <div>
                    <span className="pill pill-soft">{lesson.subject}</span>
                    <h2 className="progress-card-title">{lesson.title}</h2>
                    <p className="progress-card-desc">{lesson.description}</p>
                  </div>
                  <div className="progress-card-status">
                    <span className={`status-chip${progress?.completed ? " is-complete" : progress?.started ? " is-progress" : ""}`}>
                      {progress?.completed ? "Completed" : progress?.started ? "In progress" : "Not started"}
                    </span>
                  </div>
                </div>

                <div className="progress-block">
                  <div className="progress-label-row">
                    <span className="progress-caption">Lesson progress</span>
                    <span className="progress-value">{done} of {lesson.parts.length} parts · {percent}%</span>
                  </div>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-label={`${lesson.title} progress`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percent}
                  >
                    <div className="progress-fill" style={{ width: `${percent}%` }} />
                  </div>
                </div>

                <ol className="part-checklist">
                  {lesson.parts.map((part) => {
                    const complete = progress?.sections[part.id] ?? false;
                    return (
                      <li key={part.id} className={`part-check${complete ? " is-done" : ""}`}>
                        <span className="part-check-icon" aria-hidden="true">{complete ? <CheckIcon /> : null}</span>
                        <span className="part-check-number">{part.number}</span>
                        <span className="part-check-body">
                          <span className="part-check-title">{part.title}</span>
                          <span className="part-check-summary">{part.summary}</span>
                        </span>
                        <span className="part-check-state">{complete ? "Complete" : "To do"}</span>
                      </li>
                    );
                  })}
                </ol>

                <div className="quiz-summary">
                  <span className="quiz-summary-label">Knowledge check</span>
                  {progress?.quiz ? (
                    <span className="quiz-summary-value">
                      Best {progress.quiz.best}/{progress.quiz.total} · Last {progress.quiz.last}/{progress.quiz.total} ·{" "}
                      {progress.quiz.attempts} {progress.quiz.attempts === 1 ? "attempt" : "attempts"}
                    </span>
                  ) : (
                    <span className="quiz-summary-value">No attempt yet</span>
                  )}
                </div>

                <div className="progress-card-actions">
                  <Link href={nextHref(lesson, progress)} className="button button-primary">
                    {progress?.completed ? "Review lesson" : progress?.started ? "Continue learning" : "Start lesson"}
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                  <Link href={`/lessons/${lesson.slug}`} className="button button-ghost">
                    Lesson overview
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {hasAnyProgress && (
          <div className="reset-zone">
            {!confirming ? (
              <button type="button" className="button button-quiet" ref={resetButtonRef} onClick={() => setConfirming(true)}>
                Reset saved progress
              </button>
            ) : (
              <div className="reset-confirm" role="alertdialog" aria-label="Confirm reset">
                <p>Reset all saved progress? This removes your sections and quiz scores from this browser.</p>
                <div className="reset-actions">
                  <button type="button" className="button button-danger" onClick={() => { resetAllProgress(); setConfirming(false); }}>
                    Reset everything
                  </button>
                  <button type="button" className="button button-ghost" ref={cancelButtonRef} onClick={closeConfirm}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
