"use client";

import katex from "katex";
import { Fragment, useMemo } from "react";

interface MathProps {
  children: string;
  display?: boolean;
  className?: string;
}

/** Renders TeX with KaTeX. Works in server and client components. */
export function Math({ children, display = false, className }: MathProps) {
  const html = useMemo(
    () =>
      katex.renderToString(children, {
        displayMode: display,
        throwOnError: false,
        strict: "ignore",
        output: "html",
      }),
    [children, display],
  );

  if (display) {
    return (
      <div className={`math-display ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: html }} />
    );
  }
  return <span className={`math-inline ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * Renders a string where text between $ signs is TeX and text between ** is bold.
 * Example: "Because $a = 2 > 0$, the parabola opens **upward**."
 * Write \\$ for a literal dollar sign, such as a currency amount.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const parts = useMemo(() => {
    const segments: string[] = [];
    let current = "";
    for (let i = 0; i < text.length; i += 1) {
      const char = text[i];
      if (char === "\\" && text[i + 1] === "$") {
        current += "$";
        i += 1;
      } else if (char === "$") {
        segments.push(current);
        current = "";
      } else {
        current += char;
      }
    }
    segments.push(current);
    return segments;
  }, [text]);
  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (index % 2 === 1 && part.length > 0) {
          return <Math key={index}>{part}</Math>;
        }
        if (part.length === 0) return null;
        if (!part.includes("**")) return <Fragment key={index}>{part}</Fragment>;
        const pieces = part.split("**");
        return (
          <Fragment key={index}>
            {pieces.map((piece, pieceIndex) =>
              pieceIndex % 2 === 1 ? <strong key={pieceIndex}>{piece}</strong> : <Fragment key={pieceIndex}>{piece}</Fragment>,
            )}
          </Fragment>
        );
      })}
    </span>
  );
}
