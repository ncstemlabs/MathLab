"use client";

import { QuizEngine } from "@/components/lesson/QuizEngine";
import { TRIG_QUIZ_QUESTIONS } from "@/lib/trigQuiz";
import { TRIG_LESSON } from "@/lib/lessons";
import type { SectionId } from "@/lib/progress";

interface TrigQuizSectionProps {
  lessonId: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
  onContinue: () => void;
}

/** Right Triangles & Trigonometric Ratios knowledge check. */
export function TrigQuizSection({
  lessonId,
  onGoToPart,
  onOverview,
  onContinue,
}: TrigQuizSectionProps) {
  return (
    <QuizEngine
      lessonId={lessonId}
      questions={TRIG_QUIZ_QUESTIONS}
      parts={TRIG_LESSON.parts}
      lessonTitle={TRIG_LESSON.title}
      eyebrow="09 — Knowledge Check"
      title="Knowledge Check"
      lead="Thirteen questions cover the hypotenuse, opposite and adjacent sides, the Pythagorean theorem, similar triangles, the meaning of sine, cosine, and tangent, choosing a ratio, missing sides, missing angles, special angles, and real-world applications. You get feedback after every answer, with an explanation of why it is right or wrong. Your best score is saved in this browser."
      startBadge="13 questions"
      startTitle="Ready to check your understanding?"
      startText="The quiz mixes multiple-choice, numerical-response, and diagram-based questions. You need a calculator in degree mode for some questions. Do not worry about a perfect first score: every explanation is a chance to close a gap."
      startBullets={[
        "Multiple-choice, numerical-response, and diagram-based questions",
        "Immediate feedback and a detailed explanation for every question",
        "A final score with a full review, and you can retry at any time",
      ]}
      reviewPartId="lab"
      reviewPartLabel="Review the Trigonometry Lab"
      resultMessages={{
        perfect: "Perfect score. You can identify sides, choose ratios, solve right triangles, and use trigonometry in context.",
        excellent: "Excellent work. You have a strong grasp of right-triangle trigonometry and its ratios.",
        good: "Good progress. Review the explanations below to close the gaps, especially on the questions you missed.",
        retry: "Keep going. Read each explanation below, revisit the Trigonometry Lab if you need to, then retry the quiz when you are ready.",
      }}
      onContinue={onContinue}
      continueLabel="Continue to Formula Reference"
      onGoToPart={onGoToPart}
      onOverview={onOverview}
    />
  );
}
