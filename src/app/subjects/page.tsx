import type { Metadata } from "next";
import { SubjectLibrary } from "@/components/home/SubjectLibrary";

export const metadata: Metadata = {
  title: "Subjects",
  description: "Browse MathLab subjects and see which lessons are available now and which are planned.",
};

export default function SubjectsPage() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Subjects</p>
          <h1 className="page-title">A growing library of mathematics</h1>
          <p className="page-lead">
            Each subject is built from complete lessons rather than short summaries. Only lessons
            marked <strong>Available now</strong> can be opened. The rest are clearly marked as
            upcoming so you know what is real and what is still planned.
          </p>
        </div>
      </section>
      <section className="container page-section">
        <SubjectLibrary showIntro />
      </section>
    </div>
  );
}
