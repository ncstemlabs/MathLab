import type { Metadata } from "next";
import { ProgressView } from "@/components/progress/ProgressView";

export const metadata: Metadata = {
  title: "My Progress",
  description: "See your MathLab lesson progress, completed sections, and quiz scores.",
};

export default function ProgressPage() {
  return <ProgressView />;
}
