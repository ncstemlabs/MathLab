"use client";

import { QuizEngine } from "@/components/lesson/QuizEngine";
import { POLYNOMIALS_LESSON } from "@/lib/lessons";
import { POLYNOMIALS_QUIZ_QUESTIONS } from "@/lib/polynomialsQuiz";
import type { SectionId } from "@/lib/progress";

interface PolynomialQuizSectionProps {
  lessonId: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
  onContinue: () => void;
}

/** Lesson 10 knowledge check: 25 varied questions on polynomials. */
export function PolynomialQuizSection({
  lessonId,
  onGoToPart,
  onOverview,
  onContinue,
}: PolynomialQuizSectionProps) {
  return (
    <QuizEngine
      lessonId={lessonId}
      questions={POLYNOMIALS_QUIZ_QUESTIONS}
      parts={POLYNOMIALS_LESSON.parts}
      lessonTitle={POLYNOMIALS_LESSON.title}
      eyebrow="12 — Knowledge Check"
      title="Knowledge Check"
      lead="Twenty-five questions test polynomial classification, degrees and coefficients, addition and subtraction, multiplication and FOIL, special products, factoring, long and synthetic division, zeros and multiplicity, the Factor and Remainder Theorems, end behavior, and graph interpretation. Several questions ask you to combine ideas in multi-step problems. Every answer gets immediate feedback with an explanation, and your best score is saved in this browser."
      startBadge="25 questions"
      startTitle="Ready to check your understanding?"
      startText="The quiz mixes multiple-choice and numerical-response questions. Some ask you to calculate; others ask you to classify, interpret a graph, or explain why a rule works. Read each explanation carefully: common mistakes are addressed directly."
      startBullets={[
        "25 questions across all nine Understand topics, Derive, and the Polynomial Explorer",
        "Immediate feedback with explanations of correct answers and common mistakes",
        "A final lesson score with a full review, and you can retry at any time",
      ]}
      reviewPartId="experiment"
      reviewPartLabel="Review the Polynomial Explorer"
      resultMessages={{
        perfect: "Perfect score. You can classify, manipulate, factor, divide, and graph polynomials accurately.",
        excellent: "Excellent work. You have a strong grasp of polynomial structure and reasoning.",
        good: "Good progress. Review the explanations below to close the gaps, especially on the questions you missed.",
        retry: "Keep going. Read each explanation below and revisit the Polynomial Explorer if you need to, then retry when you are ready.",
      }}
      onContinue={onContinue}
      continueLabel="Continue to Formula Reference"
      onGoToPart={onGoToPart}
      onOverview={onOverview}
    />
  );
}
