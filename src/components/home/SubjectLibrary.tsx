import Link from "next/link";
import { SUBJECTS } from "@/lib/lessons";

export function SubjectLibrary({ showIntro = false }: { showIntro?: boolean }) {
  return (
    <div className="subject-library">
      {showIntro && (
        <p className="subject-library-note">
          Algebra, Geometry, Trigonometry, and Probability &amp; Statistics are open now: three
          Algebra lessons (Quadratics &amp; Parabolas, Exponents &amp; Logarithms, and Polynomials),
          Angles &amp; Triangles, Circles, Right Triangles &amp; Trigonometric Ratios, The Unit
          Circle, Describing Data, and Counting &amp; Probability. The other subjects show planned
          lessons that are still in development. They are not available to open yet.
        </p>
      )}
      <div className="subject-grid">
        {SUBJECTS.map((subject) => {
          const available = subject.lessons.filter((lesson) => lesson.status === "available");
          const upcoming = subject.lessons.filter((lesson) => lesson.status === "upcoming");
          return (
            <article key={subject.id} className={`subject-card${available.length > 0 ? " has-lesson" : ""}`}>
              <div className="subject-card-head">
                <span className="subject-mark" aria-hidden="true">{subject.mark}</span>
                <span className={`subject-status${available.length > 0 ? " is-live" : ""}`}>
                  {available.length > 0 ? "Available now" : "In development"}
                </span>
              </div>
              <h3 className="subject-name">{subject.name}</h3>
              <p className="subject-blurb">{subject.blurb}</p>

              <ul className="subject-lessons">
                {available.map((lesson) => (
                  <li key={lesson.title}>
                    <Link href={`/lessons/${lesson.lessonId}`} className="subject-lesson-link">
                      <span>
                        <span className="subject-lesson-title">{lesson.title}</span>
                        <span className="subject-lesson-meta">{lesson.note}</span>
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </li>
                ))}
                {upcoming.map((lesson) => (
                  <li key={lesson.title} className="subject-upcoming">
                    <span className="subject-upcoming-dot" aria-hidden="true" />
                    <span className="subject-upcoming-title">{lesson.title}</span>
                    <span className="subject-upcoming-tag">Upcoming</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
