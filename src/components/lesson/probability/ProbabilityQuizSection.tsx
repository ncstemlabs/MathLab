"use client";

import { QuizEngine } from "@/components/lesson/QuizEngine";
import { COUNTING_PROBABILITY_LESSON } from "@/lib/lessons";
import { COUNTING_PROBABILITY_QUIZ_QUESTIONS } from "@/lib/probabilityQuiz";
import type { SectionId } from "@/lib/progress";

interface ProbabilityQuizSectionProps {
  lessonId: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
  onContinue: () => void;
}

/** Lesson 08 knowledge check: 21 varied questions on counting and probability. */
export function ProbabilityQuizSection({
  lessonId,
  onGoToPart,
  onOverview,
  onContinue,
}: ProbabilityQuizSectionProps) {
  return (
    <QuizEngine
      lessonId={lessonId}
      questions={COUNTING_PROBABILITY_QUIZ_QUESTIONS}
      parts={COUNTING_PROBABILITY_LESSON.parts}
      lessonTitle={COUNTING_PROBABILITY_LESSON.title}
      eyebrow="12 — Knowledge Check"
      title="Knowledge Check"
      lead="Twenty-one questions test the basic probability formula, counting outcomes, factorials, permutations, combinations, complements, unions and intersections, mutually exclusive events, conditional probability, independence, dependence, and probability trees. Questions include multiple choice, numerical calculations, interpretation, conceptual reasoning, and two combined-concept challenges. You get feedback and a full explanation after every answer, and your best score is saved in this browser."
      startBadge="21 questions"
      startTitle="Ready to check your understanding?"
      startText="The quiz mixes multiple-choice and numerical-response questions. Some ask you to calculate; others ask you to interpret, classify, or explain why a rule works. Take your time, and read every explanation: common mistakes are addressed directly."
      startBullets={[
        "Multiple-choice and numerical questions across all nine Understand topics",
        "Immediate feedback with explanations of common mistakes",
        "A final score with a full review, and you can retry at any time",
      ]}
      reviewPartId="experiment"
      reviewPartLabel="Review the Probability Lab"
      resultMessages={{
        perfect: "Perfect score. You can count outcomes, compute probabilities, and reason carefully about conditions and independence.",
        excellent: "Excellent work. You have a strong grasp of counting rules and probability reasoning.",
        good: "Good progress. Review the explanations below to close the gaps, especially on the questions you missed.",
        retry: "Keep going. Read each explanation below and revisit the Probability Lab if you need to, then retry when you are ready.",
      }}
      onContinue={onContinue}
      continueLabel="Continue to Formula Reference"
      onGoToPart={onGoToPart}
      onOverview={onOverview}
    />
  );
}
