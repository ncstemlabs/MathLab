"use client";

import { QuizEngine } from "@/components/lesson/QuizEngine";
import { QUADRATICS_LESSON } from "@/lib/lessons";
import type { SectionId } from "@/lib/progress";
import { QUIZ_QUESTIONS } from "@/lib/quiz";

interface QuizSectionProps {
  lessonId: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
}

/** Quadratics knowledge check, rendered through the shared quiz engine. */
export function QuizSection({ lessonId, onGoToPart, onOverview }: QuizSectionProps) {
  return (
    <QuizEngine
      lessonId={lessonId}
      questions={QUIZ_QUESTIONS}
      parts={QUADRATICS_LESSON.parts}
      lessonTitle={QUADRATICS_LESSON.title}
      eyebrow="04 — Test"
      title="Knowledge check"
      lead="Ten questions on quadratics and parabolas. You get feedback right after each answer, with an explanation of why the answer is right. Your best score is saved in this browser."
      startBadge="10 questions"
      startTitle="Ready to check your understanding?"
      startText="The questions cover recognising quadratics, coefficients, parabola shape, vertices, roots, the discriminant, the quadratic formula, graphs, and one application problem."
      startBullets={[
        "Multiple-choice and numerical-response questions",
        "Immediate feedback and a clear explanation for every question",
        "A final score with a full review, and you can retry at any time",
      ]}
      reviewPartId="experiment"
      reviewPartLabel="Review the Experiment"
      resultMessages={{
        perfect: "Perfect score. You can explain the ideas, use the formula, and read the graph.",
        excellent: "Excellent work. You have a strong grasp of quadratics.",
        good: "Good progress. Review the explanations below to close the gaps.",
        retry: "Keep going. Read each explanation below, then retry the quiz when you are ready.",
      }}
      onGoToPart={onGoToPart}
      onOverview={onOverview}
    />
  );
}
