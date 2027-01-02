import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <div className="container not-found">
        <p className="eyebrow">Page not found</p>
        <h1 className="page-title">This page is outside the graph.</h1>
        <p className="page-lead">
          The page you asked for does not exist. You can return to the homepage or open the complete
          Quadratics &amp; Parabolas lesson.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="button button-primary">Back to homepage</Link>
          <Link href="/lessons/quadratics" className="button button-ghost">Open the lesson</Link>
        </div>
      </div>
    </div>
  );
}
