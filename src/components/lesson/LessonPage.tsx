"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { DeriveSection } from "@/components/lesson/DeriveSection";
import { ExperimentSection } from "@/components/lesson/ExperimentSection";
import { QuizSection } from "@/components/lesson/QuizSection";
import { UnderstandSection } from "@/components/lesson/UnderstandSection";
import { getLesson } from "@/lib/lessons";
import {
  countCompletedSections,
  markLessonStarted,
  markSectionComplete,
  percentComplete,
  SECTION_IDS,
  useLessonProgress,
  type SectionId,
} from "@/lib/progress";

type View = SectionId | "overview";

function isSectionId(value: string): value is SectionId {
  return (SECTION_IDS as readonly string[]).includes(value);
}

function Check() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.2 8.4l3.1 3.1 6.5-6.8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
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

export function LessonPage({ lessonId }: { lessonId: string }) {
  const lesson = getLesson(lessonId);
  if (!lesson) return null;
  return <LessonShell lesson={lesson} />;
}

function LessonShell({ lesson }: { lesson: NonNullable<ReturnType<typeof getLesson>> }) {
  const progress = useLessonProgress(lesson.id);
  const [view, setView] = useState<View>("overview");
  const shellRef = useRef<HTMLDivElement>(null);

  // Read the part from the URL hash on first load and keep it in sync with history and footer navigation.
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace("#", "");
      setView(isSectionId(hash) ? hash : "overview");
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    window.addEventListener("popstate", applyHash);
    window.addEventListener("mathlab:locationchange", applyHash);
    return () => {
      window.removeEventListener("hashchange", applyHash);
      window.removeEventListener("popstate", applyHash);
      window.removeEventListener("mathlab:locationchange", applyHash);
    };
  }, []);

  useEffect(() => {
    if (view !== "overview") markLessonStarted(lesson.id);
  }, [view, lesson.id]);

  const scrollToTop = useCallback(() => {
    const el = shellRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  }, []);

  const goTo = useCallback(
    (next: View, updateHistory = true) => {
      setView(next);
      if (updateHistory) {
        const url = next === "overview" ? window.location.pathname : `${window.location.pathname}#${next}`;
        window.history.replaceState(null, "", url);
      }
      if (next !== "overview") markLessonStarted(lesson.id);
      requestAnimationFrame(scrollToTop);
    },
    [lesson.id, scrollToTop],
  );

  const completeAndGo = (current: SectionId, next: View) => {
    markSectionComplete(lesson.id, current);
    goTo(next);
  };

  const done = countCompletedSections(progress);
  const percent = percentComplete(progress);
  const partIndex = view === "overview" ? -1 : lesson.parts.findIndex((p) => p.id === view);
  const prevPart = partIndex > 0 ? lesson.parts[partIndex - 1] : null;
  const nextPart = partIndex >= 0 && partIndex < lesson.parts.length - 1 ? lesson.parts[partIndex + 1] : null;
  const firstIncomplete = lesson.parts.find((p) => !progress.sections[p.id]) ?? lesson.parts[0];

  return (
    <div className="lesson-page" ref={shellRef}>
      {view === "overview" ? (
        <div className="container lesson-overview">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/subjects">Subjects</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{lesson.title}</span>
          </nav>

          <div className="overview-hero">
            <div className="overview-copy">
              <p className="eyebrow">{lesson.subject} · Lesson 01</p>
              <h1 className="overview-title">{lesson.title}</h1>
              <p className="overview-lead">{lesson.description}</p>
              <div className="meta-row">
                <span className="meta-chip"><span className="meta-chip-label">Subject</span>{lesson.subject}</span>
                <span className="meta-chip"><span className="meta-chip-label">Duration</span>≈ {lesson.duration}</span>
                <span className="meta-chip"><span className="meta-chip-label">Difficulty</span>{lesson.difficulty}</span>
              </div>
              <div className="overview-progress">
                <div className="progress-label-row">
                  <span className="progress-caption">Lesson progress</span>
                  <span className="progress-value">
                    {progress.completed ? "Lesson complete" : `${done} of 4 parts complete`}
                  </span>
                </div>
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label="Lesson progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                >
                  <div className="progress-fill" style={{ width: `${percent}%` }} />
                </div>
              </div>
              <div className="overview-actions">
                <button type="button" className="button button-primary button-lg" onClick={() => goTo(firstIncomplete.id)}>
                  {progress.completed ? "Review the lesson" : progress.started ? "Continue lesson" : "Begin lesson"}
                  <ArrowRight />
                </button>
                {progress.started && (
                  <Link href="/progress" className="button button-ghost button-lg">My Progress</Link>
                )}
              </div>
            </div>

            <aside className="overview-aside" aria-label="Lesson at a glance">
              <span className="overview-aside-label">The MathLab four-part method</span>
              <ol className="overview-aside-list">
                {lesson.parts.map((part) => (
                  <li key={part.id}>
                    <span className="overview-aside-num">{part.number}</span>
                    <span>
                      <strong>{part.title}</strong>
                      <span>{part.label}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="overview-aside-note">
                Work in any order you like. Your progress is saved in this browser.
              </p>
            </aside>
          </div>

          <div className="overview-grid">
            <section className="overview-block" aria-labelledby="objectives-heading">
              <h2 id="objectives-heading" className="overview-block-title">What you will learn</h2>
              <ul className="objectives-list">
                {lesson.objectives.map((objective) => (
                  <li key={objective}>
                    <span className="objective-mark" aria-hidden="true"><Check /></span>
                    {objective}
                  </li>
                ))}
              </ul>
            </section>

            <section className="overview-block" aria-labelledby="structure-heading">
              <h2 id="structure-heading" className="overview-block-title">Lesson structure</h2>
              <ol className="structure-list">
                {lesson.parts.map((part) => {
                  const complete = progress.sections[part.id];
                  return (
                    <li key={part.id} className={`structure-item${complete ? " is-complete" : ""}`}>
                      <div className="structure-item-head">
                        <span className="structure-number">{part.number}</span>
                        <div className="structure-copy">
                          <h3 className="structure-title">{part.title}</h3>
                          <p className="structure-summary">{part.summary}</p>
                        </div>
                      </div>
                      <div className="structure-item-foot">
                        <span className={`structure-state${complete ? " is-complete" : ""}`}>
                          {complete ? <><Check /> Complete</> : part.label}
                        </span>
                        <button type="button" className="button button-soft" onClick={() => goTo(part.id)}>
                          {complete ? "Review" : progress.sections[part.id] ? "Open" : "Open part"}
                          <ArrowRight />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          </div>
        </div>
      ) : (
        <div className="container lesson-workspace">
          <aside className="lesson-sidebar" aria-label="Lesson navigation">
            <div className="sidebar-inner">
              <button type="button" className="sidebar-overview" onClick={() => goTo("overview")}>
                <ArrowLeft />
                Lesson overview
              </button>
              <p className="sidebar-lesson-title">{lesson.title}</p>
              <p className="sidebar-lesson-meta">{lesson.subject} · {lesson.duration}</p>
              <nav className="sidebar-nav" aria-label="Lesson parts">
                {lesson.parts.map((part) => {
                  const active = part.id === view;
                  const complete = progress.sections[part.id];
                  return (
                    <button
                      key={part.id}
                      type="button"
                      className={`sidebar-link${active ? " is-active" : ""}${complete ? " is-complete" : ""}`}
                      aria-current={active ? "step" : undefined}
                      onClick={() => goTo(part.id)}
                    >
                      <span className="sidebar-link-num">{part.number}</span>
                      <span className="sidebar-link-text">
                        <span className="sidebar-link-title">{part.title}</span>
                        <span className="sidebar-link-label">{part.label}</span>
                      </span>
                      {complete && <span className="sidebar-link-check"><Check /></span>}
                    </button>
                  );
                })}
              </nav>
              <div className="sidebar-progress">
                <div className="progress-label-row">
                  <span className="progress-caption">Progress</span>
                  <span className="progress-value">{done} / 4</span>
                </div>
                <div className="progress-track progress-track-sm">
                  <div className="progress-fill" style={{ width: `${percent}%` }} />
                </div>
              </div>
            </div>
          </aside>

          <div className="lesson-main">
            <div className="lesson-topbar">
              <button type="button" className="topbar-back" onClick={() => goTo("overview")}>
                <ArrowLeft />
                Lesson overview
              </button>
              <span className="topbar-part">Part {partIndex + 1} of 4 · {lesson.parts[partIndex].title}</span>
            </div>

            <nav className="mobile-stepper" aria-label="Lesson parts">
              {lesson.parts.map((part) => {
                const active = part.id === view;
                const complete = progress.sections[part.id];
                return (
                  <button
                    key={part.id}
                    type="button"
                    className={`stepper-item${active ? " is-active" : ""}${complete ? " is-complete" : ""}`}
                    aria-current={active ? "step" : undefined}
                    onClick={() => goTo(part.id)}
                  >
                    <span className="stepper-num">{complete && !active ? <Check /> : part.number}</span>
                    <span>{part.title}</span>
                  </button>
                );
              })}
            </nav>

            {view === "understand" && (
              <>
                <UnderstandSection />
                <div className="lesson-part-footer">
                  <span className="footer-hint">You have reached the end of Understand.</span>
                  <button
                    type="button"
                    className="button button-primary button-lg"
                    onClick={() => completeAndGo("understand", "derive")}
                  >
                    {progress.sections.understand ? "Continue to Derive" : "Complete & continue to Derive"}
                    <ArrowRight />
                  </button>
                </div>
              </>
            )}

            {view === "derive" && (
              <DeriveSection
                completed={progress.sections.derive}
                onBack={() => goTo("understand")}
                onComplete={() => completeAndGo("derive", "experiment")}
              />
            )}

            {view === "experiment" && (
              <>
                <ExperimentSection />
                <div className="lesson-part-footer">
                  <button type="button" className="button button-ghost" onClick={() => goTo("derive")}>
                    <ArrowLeft />
                    Previous: Derive
                  </button>
                  <button
                    type="button"
                    className="button button-primary button-lg"
                    onClick={() => completeAndGo("experiment", "test")}
                  >
                    {progress.sections.experiment ? "Continue to Knowledge Check" : "Complete & continue to Knowledge Check"}
                    <ArrowRight />
                  </button>
                </div>
              </>
            )}

            {view === "test" && (
              <QuizSection
                lessonId={lesson.id}
                onGoToPart={(part) => goTo(part)}
                onOverview={() => goTo("overview")}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
