"use client";

import { useSyncExternalStore } from "react";
import { getLesson } from "./lessons";

export type SectionId = string;

export interface QuizRecord {
  best: number;
  last: number;
  total: number;
  attempts: number;
}

export interface LessonProgress {
  started: boolean;
  sections: Record<string, boolean>;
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

export const EMPTY_SECTIONS: Record<string, boolean> = {};

export const EMPTY_LESSON: LessonProgress = {
  started: false,
  sections: EMPTY_SECTIONS,
  quiz: null,
  completed: false,
  updatedAt: null,
};

const EMPTY_STATE: ProgressState = { version: 1, lessons: {} };

// In-memory fallback when localStorage is unavailable.
let fallbackState: ProgressState = { version: 1, lessons: {} };
let listeners = new Set<() => void>();

function partIdsFor(lessonId: string): string[] {
  const lesson = getLesson(lessonId);
  return lesson ? lesson.parts.map((part) => part.id) : [];
}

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

function normalizeLesson(lessonId: string, value: unknown): LessonProgress {
  const v = (value ?? {}) as Partial<LessonProgress>;
  const ids = partIdsFor(lessonId);
  const source =
    v.sections && typeof v.sections === "object"
      ? (v.sections as Record<string, unknown>)
      : {};
  const sections: Record<string, boolean> = {};
  if (ids.length === 0) {
    // Keep sections for lessons that are not in the current catalogue instead of discarding data.
    for (const [key, stored] of Object.entries(source)) {
      if (stored === true) sections[key] = true;
    }
  } else {
    for (const id of ids) sections[id] = source[id] === true;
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

  const values = Object.values(sections);
  const completed =
    ids.length > 0
      ? ids.every((id) => sections[id] === true)
      : v.completed === true || (values.length > 0 && values.every(Boolean));

  return {
    started: v.started === true || values.some(Boolean),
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
        lessons[id] = normalizeLesson(id, value);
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

function emptyLessonFor(lessonId: string): LessonProgress {
  const ids = partIdsFor(lessonId);
  const sections: Record<string, boolean> = {};
  for (const id of ids) sections[id] = false;
  return { ...EMPTY_LESSON, sections };
}

function updateLesson(lessonId: string, updater: (lesson: LessonProgress) => LessonProgress | null) {
  const state = readProgress();
  const current = state.lessons[lessonId] ?? emptyLessonFor(lessonId);
  const updated = updater(current);
  if (!updated) return;

  const ids = partIdsFor(lessonId);
  let sections: Record<string, boolean>;
  if (ids.length > 0) {
    sections = {};
    for (const id of ids) sections[id] = updated.sections[id] === true;
  } else {
    sections = { ...updated.sections };
  }

  updated.sections = sections;
  updated.completed = ids.length > 0 ? ids.every((id) => sections[id]) : false;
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
  const ids = partIdsFor(lessonId);
  if (ids.length > 0 && !ids.includes(sectionId)) return;
  updateLesson(lessonId, (lesson) => {
    if (lesson.sections[sectionId]) return null;
    return { ...lesson, sections: { ...lesson.sections, [sectionId]: true } };
  });
}

export function recordQuizResult(
  lessonId: string,
  score: number,
  total: number,
  sectionId: SectionId = "test",
) {
  if (typeof window === "undefined") return;
  const safeTotal = Number.isFinite(total) && total > 0 ? total : 0;
  const safeScore = Math.max(0, Math.min(Number.isFinite(score) ? score : 0, safeTotal));
  updateLesson(lessonId, (lesson) => {
    const attempts = (lesson.quiz?.attempts ?? 0) + 1;
    const best = Math.max(lesson.quiz?.best ?? 0, safeScore);
    return {
      ...lesson,
      sections: { ...lesson.sections, [sectionId]: true },
      quiz: { best, last: safeScore, total: safeTotal, attempts },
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

export function countCompletedSections(
  lessonId: string,
  lesson: LessonProgress | undefined,
): number {
  if (!lesson) return 0;
  const ids = partIdsFor(lessonId);
  return ids.filter((id) => lesson.sections[id] === true).length;
}

export function percentComplete(lessonId: string, lesson: LessonProgress | undefined): number {
  const total = partIdsFor(lessonId).length;
  if (total === 0) return 0;
  return Math.round((countCompletedSections(lessonId, lesson) / total) * 100);
}
