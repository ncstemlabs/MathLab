"use client";

import { QuizEngine } from "@/components/lesson/QuizEngine";
import { CIRCLES_LESSON } from "@/lib/lessons";
import { CIRCLES_QUIZ_QUESTIONS } from "@/lib/circlesQuiz";
import type { SectionId } from "@/lib/progress";

interface CircleQuizSectionProps {
  lessonId: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
  onContinue: () => void;
}

/** Lesson 10 knowledge check: 14 varied questions on circles. */
export function CircleQuizSection({
  lessonId,
  onGoToPart,
  onOverview,
  onContinue,
}: CircleQuizSectionProps) {
  return (
    <QuizEngine
      lessonId={lessonId}
      questions={CIRCLES_QUIZ_QUESTIONS}
      parts={CIRCLES_LESSON.parts}
      lessonTitle={CIRCLES_LESSON.title}
      eyebrow="12 — Knowledge Check"
      title="Knowledge Check"
      lead="Fourteen questions test circle vocabulary, circumference and area, central and inscribed angles, chords, tangents, arc length and sector area in degrees and radians, and the equation of a circle. Several questions include diagrams, and several ask you to combine multiple properties in steps. Every answer gets immediate feedback and an explanation. Your best score is saved in this browser."
      startBadge="14 questions"
      startTitle="Ready to check your understanding?"
      startText="The quiz mixes multiple-choice and numerical-response questions. Some ask you to calculate, others ask you to interpret a diagram or explain why a property holds. You can retry an incorrect question immediately, or retake the whole quiz later."
      startBullets={[
        "14 questions across all nine Understand topics, Derive, and the Circle Explorer",
        "Immediate feedback explaining both correct answers and common mistakes",
        "Retry any incorrect question right away, and retake the quiz at any time",
      ]}
      reviewPartId="experiment"
      reviewPartLabel="Review the Circle Explorer"
      allowQuestionRetry
      resultMessages={{
        perfect: "Perfect score. You can calculate, reason, and interpret every major circle relationship accurately.",
        excellent: "Excellent work. You have a strong grasp of circle geometry and its formulas.",
        good: "Good progress. Read the explanations below to close the gaps, especially on the questions you missed.",
        retry: "Keep going. Work through each explanation below and revisit the Circle Explorer, then retry when you are ready.",
      }}
      onContinue={onContinue}
      continueLabel="Continue to Formula Reference"
      onGoToPart={onGoToPart}
      onOverview={onOverview}
    />
  );
}
