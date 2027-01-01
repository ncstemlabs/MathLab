"use client";

import { QuizEngine } from "@/components/lesson/QuizEngine";
import { DESCRIBING_DATA_LESSON } from "@/lib/lessons";
import { DESCRIBING_DATA_QUIZ_QUESTIONS } from "@/lib/statsQuiz";
import type { SectionId } from "@/lib/progress";

interface DescribingDataQuizSectionProps {
  lessonId: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
  onContinue: () => void;
}

/** Lesson 07 knowledge check: 16 varied questions on describing data. */
export function DescribingDataQuizSection({
  lessonId,
  onGoToPart,
  onOverview,
  onContinue,
}: DescribingDataQuizSectionProps) {
  return (
    <QuizEngine
      lessonId={lessonId}
      questions={DESCRIBING_DATA_QUIZ_QUESTIONS}
      parts={DESCRIBING_DATA_LESSON.parts}
      lessonTitle={DESCRIBING_DATA_LESSON.title}
      eyebrow="10 — Knowledge Check"
      title="Knowledge Check"
      lead="Sixteen questions test types of data, mean, median, mode, range, quartiles, IQR, population and sample variance and standard deviation, outlier fences, distribution shape, and reading dot plots, box plots, and histograms. Questions include multiple choice, numerical calculations, interpretation, visual data reading, and conceptual reasoning. You get feedback and a full explanation after every answer, and your best score is saved in this browser."
      startBadge="16 questions"
      startTitle="Ready to check your understanding?"
      startText="The quiz mixes multiple-choice and numerical-response questions, including three visual data-reading questions with charts. Some questions ask you to calculate; others ask you to interpret or reason about a dataset. Take your time, and read every explanation: common mistakes are addressed directly."
      startBullets={[
        "Multiple-choice, numerical, visual data-reading, and conceptual questions",
        "Immediate feedback with explanations of common mistakes",
        "A final score with a full review, and you can retry at any time",
      ]}
      reviewPartId="experiment"
      reviewPartLabel="Review the Data Explorer"
      resultMessages={{
        perfect: "Perfect score. You can calculate, visualize, compare, and interpret datasets with confidence.",
        excellent: "Excellent work. You have a strong grasp of center, spread, shape, and outliers.",
        good: "Good progress. Review the explanations below to close the gaps, especially on the questions you missed.",
        retry: "Keep going. Read each explanation below and revisit the Data Explorer if you need to, then retry when you are ready.",
      }}
      onContinue={onContinue}
      continueLabel="Continue to Formula Reference"
      onGoToPart={onGoToPart}
      onOverview={onOverview}
    />
  );
}
