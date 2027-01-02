"use client";

import { QuizEngine } from "@/components/lesson/QuizEngine";
import { UNIT_CIRCLE_LESSON } from "@/lib/lessons";
import { UNIT_CIRCLE_QUIZ_QUESTIONS } from "@/lib/unitCircleQuiz";
import type { SectionId } from "@/lib/progress";

interface UnitCircleQuizSectionProps {
  lessonId: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
  onContinue: () => void;
}

/** The Unit Circle knowledge check. */
export function UnitCircleQuizSection({
  lessonId,
  onGoToPart,
  onOverview,
  onContinue,
}: UnitCircleQuizSectionProps) {
  return (
    <QuizEngine
      lessonId={lessonId}
      questions={UNIT_CIRCLE_QUIZ_QUESTIONS}
      parts={UNIT_CIRCLE_LESSON.parts}
      lessonTitle={UNIT_CIRCLE_LESSON.title}
      eyebrow="09 — Knowledge Check"
      title="Knowledge Check"
      lead="Fifteen questions cover the definition and equation of the unit circle, degrees and radians, conversions, coordinates, sine and cosine relationships, quadrant signs, exact special-angle values, reference angles, coterminal and negative angles, undefined tangent, and one conceptual question that ties it all together. You get feedback and a full explanation after every answer, and your best score is saved in this browser."
      startBadge="15 questions"
      startTitle="Ready to check your understanding?"
      startText="The quiz mixes multiple-choice, numerical-response, exact-value, and diagram-based questions. You do not need a calculator for most of them. Take your time: every explanation is a chance to strengthen the connection between angles, coordinates, and trigonometric values."
      startBullets={[
        "Multiple-choice, numerical, exact-value, and diagram-based questions",
        "Immediate feedback and a detailed explanation for every question",
        "A final score with a full review, and you can retry at any time",
      ]}
      reviewPartId="lab"
      reviewPartLabel="Review the Unit Circle Lab"
      resultMessages={{
        perfect: "Perfect score. You can connect angles, coordinates, radians, and exact values on the unit circle.",
        excellent: "Excellent work. You have a strong grasp of the unit circle and its trigonometric values.",
        good: "Good progress. Review the explanations below to close the gaps, especially on the questions you missed.",
        retry: "Keep going. Read each explanation below, revisit the Unit Circle Lab if you need to, then retry the quiz when you are ready.",
      }}
      onContinue={onContinue}
      continueLabel="Continue to Formula Reference"
      onGoToPart={onGoToPart}
      onOverview={onOverview}
    />
  );
}
