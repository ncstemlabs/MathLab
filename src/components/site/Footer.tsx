"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LESSON_PATH = "/lessons/quadratics";

export function Footer() {
  const pathname = usePathname();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-wordmark">MathLab</span>
          <span className="footer-tagline">Mathematics, understood.</span>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <Link href="/explore">Explore</Link>
          <Link href="/subjects">Subjects</Link>
          <Link
            href={LESSON_PATH}
            onClick={(event) => {
              // On the lesson page itself, return to the lesson overview and let LessonPage sync its view.
              if (pathname === LESSON_PATH) {
                event.preventDefault();
                window.history.replaceState(null, "", LESSON_PATH);
                window.dispatchEvent(new Event("mathlab:locationchange"));
                const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
              }
            }}
          >
            Quadratics &amp; Parabolas
          </Link>
          <Link href="/progress">My Progress</Link>
        </nav>
        <p className="footer-note">Progress is saved only in this browser. No account needed.</p>
      </div>
    </footer>
  );
}
