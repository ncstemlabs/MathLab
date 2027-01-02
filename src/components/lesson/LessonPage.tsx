"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { DeriveSection } from "@/components/lesson/DeriveSection";
import { ExperimentSection } from "@/components/lesson/ExperimentSection";
import { QuizSection } from "@/components/lesson/QuizSection";
import { UnderstandSection } from "@/components/lesson/UnderstandSection";
import { DiscoverySection } from "@/components/lesson/exponents/DiscoverySection";
import { EquationsSection } from "@/components/lesson/exponents/EquationsSection";
import { ExponentsSection } from "@/components/lesson/exponents/ExponentsSection";
import { LessonSummarySection } from "@/components/lesson/exponents/LessonSummarySection";
import { LogApplicationsSection } from "@/components/lesson/exponents/LogApplicationsSection";
import { LogLab } from "@/components/lesson/exponents/LogLab";
import { LogQuizSection } from "@/components/lesson/exponents/LogQuizSection";
import { PropertiesSection } from "@/components/lesson/exponents/PropertiesSection";
import { AnglesSection } from "@/components/lesson/geometry/AnglesSection";
import { FormulaReferenceSection } from "@/components/lesson/geometry/FormulaReferenceSection";
import { GeometryApplicationsSection } from "@/components/lesson/geometry/GeometryApplicationsSection";
import { GeometryQuizSection } from "@/components/lesson/geometry/GeometryQuizSection";
import { SpecialLinesSection } from "@/components/lesson/geometry/SpecialLinesSection";
import { TheoremsSection } from "@/components/lesson/geometry/TheoremsSection";
import { TransversalsSection } from "@/components/lesson/geometry/TransversalsSection";
import { TriangleLab } from "@/components/lesson/geometry/TriangleLab";
import { TrianglesSection } from "@/components/lesson/geometry/TrianglesSection";
import { TrigApplicationsSection } from "@/components/lesson/trigonometry/ApplicationsSection";
import { MissingAnglesSection } from "@/components/lesson/trigonometry/MissingAnglesSection";
import { MissingSidesSection } from "@/components/lesson/trigonometry/MissingSidesSection";
import { PythagoreanSection } from "@/components/lesson/trigonometry/PythagoreanSection";
import { RatioSection } from "@/components/lesson/trigonometry/RatioSection";
import { ReferenceSection } from "@/components/lesson/trigonometry/ReferenceSection";
import { SimilaritySection } from "@/components/lesson/trigonometry/SimilaritySection";
import { TrigLab } from "@/components/lesson/trigonometry/TrigLab";
import { TrigQuizSection } from "@/components/lesson/trigonometry/TrigQuizSection";
import { UnderstandingSection } from "@/components/lesson/trigonometry/UnderstandingSection";
import { CoordinatesTrigSection } from "@/components/lesson/unitcircle/CoordinatesTrigSection";
import { DegreesRadiansSection } from "@/components/lesson/unitcircle/DegreesRadiansSection";
import { FoundationsSection } from "@/components/lesson/unitcircle/FoundationsSection";
import { QuadrantsSection } from "@/components/lesson/unitcircle/QuadrantsSection";
import { ReferenceCoterminalSection } from "@/components/lesson/unitcircle/ReferenceCoterminalSection";
import { SpecialAnglesSection } from "@/components/lesson/unitcircle/SpecialAnglesSection";
import { UnitCircleBasicsSection } from "@/components/lesson/unitcircle/UnitCircleBasicsSection";
import { UnitCircleLab } from "@/components/lesson/unitcircle/UnitCircleLab";
import { UnitCircleQuizSection } from "@/components/lesson/unitcircle/UnitCircleQuizSection";
import { UnitCircleReferenceSection } from "@/components/lesson/unitcircle/UnitCircleReferenceSection";
import { BasicsSection } from "@/components/lesson/stats/BasicsSection";
import { CenterSection } from "@/components/lesson/stats/CenterSection";
import { DataTypesSection } from "@/components/lesson/stats/DataTypesSection";
import { DeriveSection as DescribingDataDeriveSection } from "@/components/lesson/stats/DeriveSection";
import { DescribingDataQuizSection } from "@/components/lesson/stats/DescribingDataQuizSection";
import { DescribingDataReferenceSection } from "@/components/lesson/stats/DescribingDataReferenceSection";
import { ExperimentSection as DescribingDataExperimentSection } from "@/components/lesson/stats/ExperimentSection";
import { OutliersSection } from "@/components/lesson/stats/OutliersSection";
import { ShapeSection } from "@/components/lesson/stats/ShapeSection";
import { SpreadSection } from "@/components/lesson/stats/SpreadSection";
import { VarianceSection } from "@/components/lesson/stats/VarianceSection";
import { CombinationsSection } from "@/components/lesson/probability/UnderstandCounting";
import { ComplementsSection, ConditionalProbabilitySection, IndependenceSection, UnionsIntersectionsSection } from "@/components/lesson/probability/UnderstandEvents";
import { FactorialsSection, PermutationsSection } from "@/components/lesson/probability/UnderstandCounting";
import { CountingOutcomesSection, ProbabilityBasicsSection } from "@/components/lesson/probability/UnderstandBasics";
import { ProbabilityDeriveSection } from "@/components/lesson/probability/DeriveSection";
import { ProbabilityExperimentSection } from "@/components/lesson/probability/ExperimentSection";
import { ProbabilityQuizSection } from "@/components/lesson/probability/ProbabilityQuizSection";
import { ProbabilityReferenceSection } from "@/components/lesson/probability/ProbabilityReferenceSection";
import { CircleBasicsSection } from "@/components/lesson/circles/UnderstandParts";
import { AreaSection, CircumferenceSection } from "@/components/lesson/circles/UnderstandMeasure";
import { CentralAnglesSection, InscribedAnglesSection } from "@/components/lesson/circles/UnderstandAngles";
import { ChordsSection, TangentsSection } from "@/components/lesson/circles/UnderstandChordsTangents";
import { SectorsSection } from "@/components/lesson/circles/UnderstandSectors";
import { EquationsSection as CircleEquationsSection } from "@/components/lesson/circles/UnderstandEquations";
import { CirclesDeriveSection } from "@/components/lesson/circles/DeriveSection";
import { CirclesExperimentSection } from "@/components/lesson/circles/ExperimentSection";
import { CircleQuizSection } from "@/components/lesson/circles/CircleQuizSection";
import { CircleReferenceSection } from "@/components/lesson/circles/CircleReferenceSection";
import { PolynomialDeriveSection } from "@/components/lesson/polynomials/DeriveSection";
import { PolynomialExperimentSection } from "@/components/lesson/polynomials/ExperimentSection";
import { PolynomialQuizSection } from "@/components/lesson/polynomials/PolynomialQuizSection";
import { PolynomialReferenceSection } from "@/components/lesson/polynomials/PolynomialReferenceSection";
import { PolynomialsBasicsSection, TypesDegreesSection } from "@/components/lesson/polynomials/UnderstandBasics";
import { DivisionSection, FactoringSection } from "@/components/lesson/polynomials/UnderstandDivision";
import { AddSubtractSection, MultiplySection, SpecialProductsSection } from "@/components/lesson/polynomials/UnderstandOperations";
import { GraphsSection, ZerosRootsSection } from "@/components/lesson/polynomials/UnderstandRootsGraphs";
import {
  CIRCLES_LESSON,
  COUNTING_PROBABILITY_LESSON,
  DESCRIBING_DATA_LESSON,
  POLYNOMIALS_LESSON,
  EXPONENTS_LESSON,
  GEOMETRY_LESSON,
  QUADRATICS_LESSON,
  TRIG_LESSON,
  UNIT_CIRCLE_LESSON,
  getLesson,
} from "@/lib/lessons";
import {
  countCompletedSections,
  markLessonStarted,
  markSectionComplete,
  percentComplete,
  useLessonProgress,
  type SectionId,
} from "@/lib/progress";

type View = SectionId | "overview";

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
  const stepperRef = useRef<HTMLElement>(null);

  const partIds = lesson.parts.map((part) => part.id);

  // Read the part from the URL hash on first load and keep it in sync with history and footer navigation.
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace("#", "");
      setView(partIds.includes(hash) ? hash : "overview");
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
    // partIds is derived from the lesson, which stays fixed for this shell.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  useEffect(() => {
    if (view !== "overview") markLessonStarted(lesson.id);
  }, [view, lesson.id]);

  // On narrow screens the part stepper scrolls sideways; keep the active part in view.
  useEffect(() => {
    if (view === "overview") return;
    const nav = stepperRef.current;
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;
    const active = nav.querySelector<HTMLElement>(".stepper-item.is-active");
    if (!active) return;
    const navRect = nav.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const left =
      nav.scrollLeft +
      (activeRect.left - navRect.left) -
      (nav.clientWidth - activeRect.width) / 2;
    nav.scrollTo({ left: Math.max(0, left), behavior: "auto" });
  }, [view]);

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

  const done = countCompletedSections(lesson.id, progress);
  const percent = percentComplete(lesson.id, progress);
  const totalParts = lesson.parts.length;
  const partIndex = view === "overview" ? -1 : lesson.parts.findIndex((p) => p.id === view);
  const prevPart = partIndex > 0 ? lesson.parts[partIndex - 1] : null;
  const nextPart = partIndex >= 0 && partIndex < totalParts - 1 ? lesson.parts[partIndex + 1] : null;
  const firstIncomplete = lesson.parts.find((p) => !progress.sections[p.id]) ?? lesson.parts[0];
  const isQuadratics = lesson.id === QUADRATICS_LESSON.id;
  const isExponents = lesson.id === EXPONENTS_LESSON.id;
  const isGeometry = lesson.id === GEOMETRY_LESSON.id;
  const isTrig = lesson.id === TRIG_LESSON.id;
  const isUnitCircle = lesson.id === UNIT_CIRCLE_LESSON.id;
  const isDescribingData = lesson.id === DESCRIBING_DATA_LESSON.id;
  const isCountingProbability = lesson.id === COUNTING_PROBABILITY_LESSON.id;
  const isPolynomials = lesson.id === POLYNOMIALS_LESSON.id;
  const isCircles = lesson.id === CIRCLES_LESSON.id;
  const activePart = partIndex >= 0 ? lesson.parts[partIndex] : null;
  const showExponentFooter =
    isExponents &&
    activePart !== null &&
    ["exponents", "discover", "properties", "equations", "lab", "applications"].includes(activePart.id);
  const showGeometryFooter =
    isGeometry &&
    activePart !== null &&
    ["angles", "transversals", "triangles", "theorems", "centers", "lab", "applications"].includes(activePart.id);
  const showTrigFooter =
    isTrig &&
    activePart !== null &&
    [
      "right-triangles",
      "pythagorean",
      "similarity",
      "ratios",
      "missing-sides",
      "missing-angles",
      "lab",
      "applications",
    ].includes(activePart.id);
  const showUnitCircleFooter =
    isUnitCircle &&
    activePart !== null &&
    [
      "foundations",
      "unit-circle",
      "degrees-radians",
      "coordinates-trig",
      "quadrants",
      "special-angles",
      "reference-coterminal",
      "lab",
    ].includes(activePart.id);
  const showCountingProbabilityFooter =
    isCountingProbability &&
    activePart !== null &&
    [
      "probability-basics",
      "counting-outcomes",
      "factorials",
      "permutations",
      "combinations",
      "complements",
      "unions-intersections",
      "conditional",
      "independence",
      "derive",
      "experiment",
    ].includes(activePart.id);
  const showPolynomialFooter =
    isPolynomials &&
    activePart !== null &&
    [
      "polynomials-basics",
      "types-degrees",
      "add-subtract",
      "multiply",
      "special-products",
      "division",
      "factoring",
      "zeros-roots",
      "graphs",
      "derive",
      "experiment",
    ].includes(activePart.id);
  const showCircleFooter =
    isCircles &&
    activePart !== null &&
    [
      "circle-parts",
      "circumference",
      "area",
      "central-angles",
      "inscribed-angles",
      "chords",
      "sectors",
      "tangents",
      "equations",
      "derive",
      "experiment",
    ].includes(activePart.id);
  const showDescribingDataFooter =
    isDescribingData &&
    activePart !== null &&
    [
      "basics",
      "data-types",
      "center",
      "spread",
      "variance",
      "outliers",
      "shape",
      "derive",
      "experiment",
    ].includes(activePart.id);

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
              <p className="eyebrow">{lesson.subject} · Lesson {lesson.number}</p>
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
                    {progress.completed ? "Lesson complete" : `${done} of ${totalParts} parts complete`}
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
              <span className="overview-aside-label">{lesson.methodLabel}</span>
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
                          {complete ? "Review" : "Open part"}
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
            <div className={`sidebar-inner${totalParts > 5 ? " is-scroll" : ""}`}>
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
                  <span className="progress-value">{done} / {totalParts}</span>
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
              <span className="topbar-part">Part {partIndex + 1} of {totalParts} · {activePart?.title}</span>
            </div>

            <nav className="mobile-stepper" aria-label="Lesson parts" ref={stepperRef}>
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

            {isQuadratics && (
              <>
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
              </>
            )}

            {isExponents && (
              <>
                {view === "exponents" && <ExponentsSection />}
                {view === "discover" && <DiscoverySection />}
                {view === "properties" && <PropertiesSection />}
                {view === "equations" && <EquationsSection />}
                {view === "lab" && <LogLab />}
                {view === "applications" && <LogApplicationsSection />}
                {view === "test" && (
                  <LogQuizSection
                    lessonId={lesson.id}
                    onGoToPart={(part) => goTo(part)}
                    onOverview={() => goTo("overview")}
                    onContinue={() => goTo("summary")}
                  />
                )}
                {view === "summary" && (
                  <LessonSummarySection
                    parts={lesson.parts}
                    progress={progress}
                    onGoToPart={(part) => goTo(part)}
                    onComplete={() => markSectionComplete(lesson.id, "summary")}
                  />
                )}

                {showExponentFooter && activePart && nextPart && (
                  <div className="lesson-part-footer">
                    {prevPart ? (
                      <button type="button" className="button button-ghost" onClick={() => goTo(prevPart.id)}>
                        <ArrowLeft />
                        Previous: {prevPart.title}
                      </button>
                    ) : (
                      <span className="footer-hint">Section {activePart.number} of {String(totalParts).padStart(2, "0")}</span>
                    )}
                    <button
                      type="button"
                      className="button button-primary button-lg"
                      onClick={() => completeAndGo(activePart.id, nextPart.id)}
                    >
                      {progress.sections[activePart.id] ? "Continue to " : "Complete & continue to "}
                      {nextPart.title}
                      <ArrowRight />
                    </button>
                  </div>
                )}
              </>
            )}

            {isGeometry && (
              <>
                {view === "angles" && <AnglesSection />}
                {view === "transversals" && <TransversalsSection />}
                {view === "triangles" && <TrianglesSection />}
                {view === "theorems" && <TheoremsSection />}
                {view === "centers" && <SpecialLinesSection />}
                {view === "lab" && <TriangleLab />}
                {view === "applications" && <GeometryApplicationsSection />}
                {view === "test" && (
                  <GeometryQuizSection
                    lessonId={lesson.id}
                    onGoToPart={(part) => goTo(part)}
                    onOverview={() => goTo("overview")}
                    onContinue={() => goTo("reference")}
                  />
                )}
                {view === "reference" && (
                  <FormulaReferenceSection
                    parts={lesson.parts}
                    progress={progress}
                    onGoToPart={(part) => goTo(part)}
                    onComplete={() => markSectionComplete(lesson.id, "reference")}
                  />
                )}

                {showGeometryFooter && activePart && nextPart && (
                  <div className="lesson-part-footer">
                    {prevPart ? (
                      <button type="button" className="button button-ghost" onClick={() => goTo(prevPart.id)}>
                        <ArrowLeft />
                        Previous: {prevPart.title}
                      </button>
                    ) : (
                      <span className="footer-hint">Section {activePart.number} of {String(totalParts).padStart(2, "0")}</span>
                    )}
                    <button
                      type="button"
                      className="button button-primary button-lg"
                      onClick={() => completeAndGo(activePart.id, nextPart.id)}
                    >
                      {progress.sections[activePart.id] ? "Continue to " : "Complete & continue to "}
                      {nextPart.title}
                      <ArrowRight />
                    </button>
                  </div>
                )}
              </>
            )}

            {isTrig && (
              <>
                {view === "right-triangles" && <UnderstandingSection />}
                {view === "pythagorean" && <PythagoreanSection />}
                {view === "similarity" && <SimilaritySection />}
                {view === "ratios" && <RatioSection />}
                {view === "missing-sides" && <MissingSidesSection />}
                {view === "missing-angles" && <MissingAnglesSection />}
                {view === "lab" && <TrigLab />}
                {view === "applications" && <TrigApplicationsSection />}
                {view === "test" && (
                  <TrigQuizSection
                    lessonId={lesson.id}
                    onGoToPart={(part) => goTo(part)}
                    onOverview={() => goTo("overview")}
                    onContinue={() => goTo("reference")}
                  />
                )}
                {view === "reference" && (
                  <ReferenceSection
                    parts={lesson.parts}
                    progress={progress}
                    onGoToPart={(part) => goTo(part)}
                    onComplete={() => markSectionComplete(lesson.id, "reference")}
                  />
                )}

                {showTrigFooter && activePart && nextPart && (
                  <div className="lesson-part-footer">
                    {prevPart ? (
                      <button type="button" className="button button-ghost" onClick={() => goTo(prevPart.id)}>
                        <ArrowLeft />
                        Previous: {prevPart.title}
                      </button>
                    ) : (
                      <span className="footer-hint">Section {activePart.number} of {String(totalParts).padStart(2, "0")}</span>
                    )}
                    <button
                      type="button"
                      className="button button-primary button-lg"
                      onClick={() => completeAndGo(activePart.id, nextPart.id)}
                    >
                      {progress.sections[activePart.id] ? "Continue to " : "Complete & continue to "}
                      {nextPart.title}
                      <ArrowRight />
                    </button>
                  </div>
                )}
              </>
            )}

            {isUnitCircle && (
              <>
                {view === "foundations" && <FoundationsSection />}
                {view === "unit-circle" && <UnitCircleBasicsSection />}
                {view === "degrees-radians" && <DegreesRadiansSection />}
                {view === "coordinates-trig" && <CoordinatesTrigSection />}
                {view === "quadrants" && <QuadrantsSection />}
                {view === "special-angles" && <SpecialAnglesSection />}
                {view === "reference-coterminal" && <ReferenceCoterminalSection />}
                {view === "lab" && <UnitCircleLab />}
                {view === "test" && (
                  <UnitCircleQuizSection
                    lessonId={lesson.id}
                    onGoToPart={(part) => goTo(part)}
                    onOverview={() => goTo("overview")}
                    onContinue={() => goTo("reference")}
                  />
                )}
                {view === "reference" && (
                  <UnitCircleReferenceSection
                    parts={lesson.parts}
                    progress={progress}
                    onGoToPart={(part) => goTo(part)}
                    onComplete={() => markSectionComplete(lesson.id, "reference")}
                  />
                )}

                {showUnitCircleFooter && activePart && nextPart && (
                  <div className="lesson-part-footer">
                    {prevPart ? (
                      <button type="button" className="button button-ghost" onClick={() => goTo(prevPart.id)}>
                        <ArrowLeft />
                        Previous: {prevPart.title}
                      </button>
                    ) : (
                      <span className="footer-hint">Section {activePart.number} of {String(totalParts).padStart(2, "0")}</span>
                    )}
                    <button
                      type="button"
                      className="button button-primary button-lg"
                      onClick={() => completeAndGo(activePart.id, nextPart.id)}
                    >
                      {progress.sections[activePart.id] ? "Continue to " : "Complete & continue to "}
                      {nextPart.title}
                      <ArrowRight />
                    </button>
                  </div>
                )}
              </>
            )}

            {isCountingProbability && (
              <>
                {view === "probability-basics" && <ProbabilityBasicsSection />}
                {view === "counting-outcomes" && <CountingOutcomesSection />}
                {view === "factorials" && <FactorialsSection />}
                {view === "permutations" && <PermutationsSection />}
                {view === "combinations" && <CombinationsSection />}
                {view === "complements" && <ComplementsSection />}
                {view === "unions-intersections" && <UnionsIntersectionsSection />}
                {view === "conditional" && <ConditionalProbabilitySection />}
                {view === "independence" && <IndependenceSection />}
                {view === "derive" && <ProbabilityDeriveSection />}
                {view === "experiment" && <ProbabilityExperimentSection />}
                {view === "test" && (
                  <ProbabilityQuizSection
                    lessonId={lesson.id}
                    onGoToPart={(part) => goTo(part)}
                    onOverview={() => goTo("overview")}
                    onContinue={() => goTo("reference")}
                  />
                )}
                {view === "reference" && (
                  <ProbabilityReferenceSection
                    parts={lesson.parts}
                    progress={progress}
                    onGoToPart={(part) => goTo(part)}
                    onComplete={() => markSectionComplete(lesson.id, "reference")}
                  />
                )}

                {showCountingProbabilityFooter && activePart && nextPart && (
                  <div className="lesson-part-footer">
                    {prevPart ? (
                      <button type="button" className="button button-ghost" onClick={() => goTo(prevPart.id)}>
                        <ArrowLeft />
                        Previous: {prevPart.title}
                      </button>
                    ) : (
                      <span className="footer-hint">Section {activePart.number} of {String(totalParts).padStart(2, "0")}</span>
                    )}
                    <button
                      type="button"
                      className="button button-primary button-lg"
                      onClick={() => completeAndGo(activePart.id, nextPart.id)}
                    >
                      {progress.sections[activePart.id] ? "Continue to " : "Complete & continue to "}
                      {nextPart.title}
                      <ArrowRight />
                    </button>
                  </div>
                )}
              </>
            )}

            {isPolynomials && (
              <>
                {view === "polynomials-basics" && <PolynomialsBasicsSection />}
                {view === "types-degrees" && <TypesDegreesSection />}
                {view === "add-subtract" && <AddSubtractSection />}
                {view === "multiply" && <MultiplySection />}
                {view === "special-products" && <SpecialProductsSection />}
                {view === "division" && <DivisionSection />}
                {view === "factoring" && <FactoringSection />}
                {view === "zeros-roots" && <ZerosRootsSection />}
                {view === "graphs" && <GraphsSection />}
                {view === "derive" && <PolynomialDeriveSection />}
                {view === "experiment" && <PolynomialExperimentSection />}
                {view === "test" && (
                  <PolynomialQuizSection
                    lessonId={lesson.id}
                    onGoToPart={(part) => goTo(part)}
                    onOverview={() => goTo("overview")}
                    onContinue={() => goTo("reference")}
                  />
                )}
                {view === "reference" && (
                  <PolynomialReferenceSection
                    parts={lesson.parts}
                    progress={progress}
                    onGoToPart={(part) => goTo(part)}
                    onComplete={() => markSectionComplete(lesson.id, "reference")}
                  />
                )}

                {showPolynomialFooter && activePart && nextPart && (
                  <div className="lesson-part-footer">
                    {prevPart ? (
                      <button type="button" className="button button-ghost" onClick={() => goTo(prevPart.id)}>
                        <ArrowLeft />
                        Previous: {prevPart.title}
                      </button>
                    ) : (
                      <span className="footer-hint">Section {activePart.number} of {String(totalParts).padStart(2, "0")}</span>
                    )}
                    <button
                      type="button"
                      className="button button-primary button-lg"
                      onClick={() => completeAndGo(activePart.id, nextPart.id)}
                    >
                      {progress.sections[activePart.id] ? "Continue to " : "Complete & continue to "}
                      {nextPart.title}
                      <ArrowRight />
                    </button>
                  </div>
                )}
              </>
            )}

            {isCircles && (
              <>
                {view === "circle-parts" && <CircleBasicsSection />}
                {view === "circumference" && <CircumferenceSection />}
                {view === "area" && <AreaSection />}
                {view === "central-angles" && <CentralAnglesSection />}
                {view === "inscribed-angles" && <InscribedAnglesSection />}
                {view === "chords" && <ChordsSection />}
                {view === "sectors" && <SectorsSection />}
                {view === "tangents" && <TangentsSection />}
                {view === "equations" && <CircleEquationsSection />}
                {view === "derive" && <CirclesDeriveSection />}
                {view === "experiment" && <CirclesExperimentSection />}
                {view === "test" && (
                  <CircleQuizSection
                    lessonId={lesson.id}
                    onGoToPart={(part) => goTo(part)}
                    onOverview={() => goTo("overview")}
                    onContinue={() => goTo("reference")}
                  />
                )}
                {view === "reference" && (
                  <CircleReferenceSection
                    parts={lesson.parts}
                    progress={progress}
                    onGoToPart={(part) => goTo(part)}
                    onComplete={() => markSectionComplete(lesson.id, "reference")}
                  />
                )}

                {showCircleFooter && activePart && nextPart && (
                  <div className="lesson-part-footer">
                    {prevPart ? (
                      <button type="button" className="button button-ghost" onClick={() => goTo(prevPart.id)}>
                        <ArrowLeft />
                        Previous: {prevPart.title}
                      </button>
                    ) : (
                      <span className="footer-hint">Section {activePart.number} of {String(totalParts).padStart(2, "0")}</span>
                    )}
                    <button
                      type="button"
                      className="button button-primary button-lg"
                      onClick={() => completeAndGo(activePart.id, nextPart.id)}
                    >
                      {progress.sections[activePart.id] ? "Continue to " : "Complete & continue to "}
                      {nextPart.title}
                      <ArrowRight />
                    </button>
                  </div>
                )}
              </>
            )}

            {isDescribingData && (
              <>
                {view === "basics" && <BasicsSection />}
                {view === "data-types" && <DataTypesSection />}
                {view === "center" && <CenterSection />}
                {view === "spread" && <SpreadSection />}
                {view === "variance" && <VarianceSection />}
                {view === "outliers" && <OutliersSection />}
                {view === "shape" && <ShapeSection />}
                {view === "derive" && <DescribingDataDeriveSection />}
                {view === "experiment" && <DescribingDataExperimentSection />}
                {view === "test" && (
                  <DescribingDataQuizSection
                    lessonId={lesson.id}
                    onGoToPart={(part) => goTo(part)}
                    onOverview={() => goTo("overview")}
                    onContinue={() => goTo("reference")}
                  />
                )}
                {view === "reference" && (
                  <DescribingDataReferenceSection
                    parts={lesson.parts}
                    progress={progress}
                    onGoToPart={(part) => goTo(part)}
                    onComplete={() => markSectionComplete(lesson.id, "reference")}
                  />
                )}

                {showDescribingDataFooter && activePart && nextPart && (
                  <div className="lesson-part-footer">
                    {prevPart ? (
                      <button type="button" className="button button-ghost" onClick={() => goTo(prevPart.id)}>
                        <ArrowLeft />
                        Previous: {prevPart.title}
                      </button>
                    ) : (
                      <span className="footer-hint">Section {activePart.number} of {String(totalParts).padStart(2, "0")}</span>
                    )}
                    <button
                      type="button" className="button button-primary button-lg"
                      onClick={() => completeAndGo(activePart.id, nextPart.id)}
                    >
                      {progress.sections[activePart.id] ? "Continue to " : "Complete & continue to "}
                      {nextPart.title}
                      <ArrowRight />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
