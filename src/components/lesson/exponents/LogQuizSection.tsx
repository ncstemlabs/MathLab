"use client";

import { QuizEngine } from "@/components/lesson/QuizEngine";
import { EXPONENTS_LESSON } from "@/lib/lessons";
import type { SectionId } from "@/lib/progress";
import { LOG_QUIZ_QUESTIONS } from "@/lib/logQuiz";

interface LogQuizSectionProps {
  lessonId: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
  onContinue: () => void;
}

/** Exponents & Logarithms knowledge check, rendered through the shared quiz engine. */
export function LogQuizSection({ lessonId, onGoToPart, onOverview, onContinue }: LogQuizSectionProps) {
  return (
    <QuizEngine
      lessonId={lessonId}
      questions={LOG_QUIZ_QUESTIONS}
      parts={EXPONENTS_LESSON.parts}
      lessonTitle={EXPONENTS_LESSON.title}
      eyebrow="07 — Knowledge Check"
      title="Knowledge Check"
      lead="Twelve questions cover exponents, logarithms, graphs, equations, and one application. You get feedback right after each answer, with an explanation of why the answer is right or wrong. Your best score is saved in this browser."
      startBadge="12 questions"
      startTitle="Ready to check your understanding?"
      startText="The questions cover exponent fundamentals and properties, negative and fractional exponents, the meaning of logarithms, converting between forms, evaluating logarithms, logarithm properties, solving logarithmic equations, inverse functions, graph interpretation, and a doubling-time application."
      startBullets={[
        "Multiple-choice, numerical-response, and one expression-response question",
        "Immediate feedback and a clear explanation for every question",
        "A final score with a full review, and you can retry at any time",
      ]}
      reviewPartId="lab"
      reviewPartLabel="Review the Logarithm Lab"
      resultMessages={{
        perfect: "Perfect score. You can explain exponents, logarithms, and how they connect.",
        excellent: "Excellent work. You have a strong grasp of exponents and logarithms.",
        good: "Good progress. Review the explanations below to close the gaps.",
        retry: "Keep going. Read each explanation below, then retry the quiz when you are ready.",
      }}
      onContinue={onContinue}
      continueLabel="Continue to Lesson Summary"
      onGoToPart={onGoToPart}
      onOverview={onOverview}
    />
  );
}
