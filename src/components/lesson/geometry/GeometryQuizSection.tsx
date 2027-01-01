"use client";

import { QuizEngine } from "@/components/lesson/QuizEngine";
import { GEOMETRY_QUIZ_QUESTIONS } from "@/lib/geometryQuiz";
import { GEOMETRY_LESSON } from "@/lib/lessons";
import type { SectionId } from "@/lib/progress";

interface GeometryQuizSectionProps {
  lessonId: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
  onContinue: () => void;
}

/** Angles & Triangles knowledge check, rendered through the shared quiz engine. */
export function GeometryQuizSection({
  lessonId,
  onGoToPart,
  onOverview,
  onContinue,
}: GeometryQuizSectionProps) {
  return (
    <QuizEngine
      lessonId={lessonId}
      questions={GEOMETRY_QUIZ_QUESTIONS}
      parts={GEOMETRY_LESSON.parts}
      lessonTitle={GEOMETRY_LESSON.title}
      eyebrow="08 — Knowledge Check"
      title="Knowledge Check"
      lead="Thirteen questions cover angle types, angle pairs, parallel lines and transversals, triangle classification, the triangle theorems, triangle centers, multi-step reasoning, and one challenge problem. You get feedback right after each answer, with an explanation of why the answer is right or wrong. Your best score is saved in this browser."
      startBadge="13 questions"
      startTitle="Ready to check your understanding?"
      startText="The questions include angle classification, complementary and vertical angles, parallel-line relationships, triangle classification by sides and angles, the angle sum and exterior angle theorems, the triangle inequality, triangle centers, multi-step algebra, and a challenging geometry problem. Several questions include diagrams."
      startBullets={[
        "Multiple-choice, numerical-response, and diagram-based questions",
        "Immediate feedback and a detailed explanation for every question",
        "A final score with a full review, and you can retry at any time",
      ]}
      reviewPartId="lab"
      reviewPartLabel="Review the Triangle Lab"
      resultMessages={{
        perfect: "Perfect score. You can classify angles, justify triangle theorems, and reason through multi-step geometry problems.",
        excellent: "Excellent work. You have a strong grasp of angles, triangles, and geometric reasoning.",
        good: "Good progress. Review the explanations below to close the gaps, especially on the questions you missed.",
        retry: "Keep going. Read each explanation below, revisit the Triangle Lab if you need to, then retry the quiz when you are ready.",
      }}
      onContinue={onContinue}
      continueLabel="Continue to Formula Reference"
      onGoToPart={onGoToPart}
      onOverview={onOverview}
    />
  );
}
