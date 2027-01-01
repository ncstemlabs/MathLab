"use client";

import { useSyncExternalStore } from "react";

export const SECTION_IDS = ["understand", "derive", "experiment", "test"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export interface QuizRecord {
  best: number;
  last: number;
  total: number;
  attempts: number;
}

export interface LessonProgress {
  started: boolean;
  sections: Record<SectionId, boolean>;
  quiz: QuizRecord | null;
  completed: boolean;
  updatedAt: string | null;
}

export interface ProgressState {
  version: 1;
  lessons: Record<string, LessonProgress>;
}

const STORAGE_KEY = "mathlab.progress.v1";
const EVENT_NAME = "mathlab:progress";

export const EMPTY_SECTIONS: Record<SectionId, boolean> = {
  understand: false,
  derive: false,
  experiment: false,
  test: false,
};

export const EMPTY_LESSON: LessonProgress = {
  started: false,
  sections: { ...EMPTY_SECTIONS },
  quiz: null,
  completed: false,
  updatedAt: null,
};

const EMPTY_STATE: ProgressState = { version: 1, lessons: {} };

// In-memory fallback when localStorage is unavailable.
let fallbackState: ProgressState = { version: 1, lessons: {} };
let listeners = new Set<() => void>();

function cloneState(state: ProgressState): ProgressState {
  const lessons: Record<string, LessonProgress> = {};
  for (const [id, p] of Object.entries(state.lessons)) {
    lessons[id] = { ...p, sections: { ...p.sections }, quiz: p.quiz ? { ...p.quiz } : null };
  }
  return { version: 1, lessons };
}

function emit() {
  listeners.forEach((l) => l());
}

function normalizeLesson(value: unknown): LessonProgress {
  const v = (value ?? {}) as Partial<LessonProgress>;
  const sections = { ...EMPTY_SECTIONS };
  if (v.sections && typeof v.sections === "object") {
    for (const id of SECTION_IDS) {
      if ((v.sections as Record<string, unknown>)[id] === true) sections[id] = true;
    }
  }
  const rawQuiz = v.quiz as Partial<QuizRecord> | null | undefined;
  const quiz =
    rawQuiz && typeof rawQuiz === "object" && typeof rawQuiz.best === "number"
      ? {
          best: Number(rawQuiz.best) || 0,
          last: Number(rawQuiz.last) || 0,
          total: Number(rawQuiz.total) || 0,
          attempts: Number(rawQuiz.attempts) || 1,
        }
      : null;
  const completed = SECTION_IDS.every((id) => sections[id]);
  return {
    started: v.started === true || SECTION_IDS.some((id) => sections[id]),
    sections,
    quiz,
    completed,
    updatedAt: typeof v.updatedAt === "string" ? v.updatedAt : null,
  };
}

function parseState(raw: string): ProgressState {
  try {
    const data = JSON.parse(raw) as Partial<ProgressState>;
    const lessons: Record<string, LessonProgress> = {};
    if (data && data.lessons && typeof data.lessons === "object") {
      for (const [id, value] of Object.entries(data.lessons)) {
        lessons[id] = normalizeLesson(value);
      }
    }
    return { version: 1, lessons };
  } catch {
    return cloneState(EMPTY_STATE);
  }
}

let cachedRaw: string | null = null;
let cachedState: ProgressState = EMPTY_STATE;
let usingFallback = false;

/** Reads progress from localStorage (cached so repeated snapshots are stable). */
export function readProgress(): ProgressState {
  if (typeof window === "undefined") return EMPTY_STATE;
  if (usingFallback) return fallbackState;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    usingFallback = true;
    return fallbackState;
  }
  if (raw === cachedRaw) return cachedState;
  cachedRaw = raw;
  cachedState = raw ? parseState(raw) : EMPTY_STATE;
  return cachedState;
}

function writeProgress(next: ProgressState) {
  if (typeof window === "undefined") return;
  const snapshot = cloneState(next);
  if (usingFallback) {
    fallbackState = snapshot;
  } else {
    try {
      const raw = JSON.stringify(snapshot);
      window.localStorage.setItem(STORAGE_KEY, raw);
      cachedRaw = raw;
      cachedState = snapshot;
    } catch {
      usingFallback = true;
      fallbackState = snapshot;
    }
  }
  emit();
}

function updateLesson(lessonId: string, updater: (lesson: LessonProgress) => LessonProgress | null) {
  const state = readProgress();
  const current = state.lessons[lessonId] ?? EMPTY_LESSON;
  const updated = updater(current);
  if (!updated) return;
  updated.completed = SECTION_IDS.every((id) => updated.sections[id]);
  updated.started = true;
  updated.updatedAt = new Date().toISOString();
  writeProgress({
    version: 1,
    lessons: { ...state.lessons, [lessonId]: updated },
  });
}

export function markLessonStarted(lessonId: string) {
  if (typeof window === "undefined") return;
  if (readProgress().lessons[lessonId]?.started) return;
  updateLesson(lessonId, (lesson) => ({ ...lesson, sections: { ...lesson.sections } }));
}

export function markSectionComplete(lessonId: string, sectionId: SectionId) {
  if (typeof window === "undefined") return;
  updateLesson(lessonId, (lesson) => {
    if (lesson.sections[sectionId]) return null;
    return { ...lesson, sections: { ...lesson.sections, [sectionId]: true } };
  });
}

export function recordQuizResult(lessonId: string, score: number, total: number) {
  if (typeof window === "undefined") return;
  updateLesson(lessonId, (lesson) => {
    const attempts = (lesson.quiz?.attempts ?? 0) + 1;
    const best = Math.max(lesson.quiz?.best ?? 0, score);
    return {
      ...lesson,
      sections: { ...lesson.sections, test: true },
      quiz: { best, last: score, total, attempts },
    };
  });
}

export function resetAllProgress() {
  if (typeof window === "undefined") return;
  if (usingFallback) {
    fallbackState = { version: 1, lessons: {} };
    emit();
    return;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    cachedRaw = null;
    cachedState = EMPTY_STATE;
  } catch {
    fallbackState = { version: 1, lessons: {} };
    usingFallback = true;
  }
  emit();
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedRaw = null;
      callback();
    }
  };
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

function getServerSnapshot(): ProgressState {
  return EMPTY_STATE;
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, readProgress, getServerSnapshot);
}

export function useLessonProgress(lessonId: string): LessonProgress {
  const state = useProgress();
  return state.lessons[lessonId] ?? EMPTY_LESSON;
}

export function countCompletedSections(lesson: LessonProgress | undefined): number {
  if (!lesson) return 0;
  return SECTION_IDS.filter((id) => lesson.sections[id]).length;
}

export function percentComplete(lesson: LessonProgress | undefined): number {
  return Math.round((countCompletedSections(lesson) / SECTION_IDS.length) * 100);
}
