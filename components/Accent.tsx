import { Fragment, type ReactNode } from "react";

/**
 * Renders copy with *one word* marked as the heading's accent (serif italic in
 * the warm gradient, `.accent` in globals.css). Text without asterisks is
 * returned as is.
 */
export function accent(text: string): ReactNode {
  if (!text.includes("*")) return text;
  return text.split(/\*([^*]+)\*/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="accent">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** The same copy as plain text (for metadata and share images). */
export const plain = (text: string) => text.replace(/\*([^*]+)\*/g, "$1");
