import { createElement } from "react";

/**
 * Heading revealed word-by-word (never letter-by-letter, so Arabic letters stay joined).
 * Words flip up in 3D from below — pure CSS transitions triggered by <RevealObserver/>.
 */
export function SplitHeading({
  text,
  as = "h2",
  className,
  highlight,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Optional word indexes rendered with the gradient accent */
  highlight?: number[];
}) {
  const words = text.split(" ");
  return createElement(
    as,
    { className, "data-reveal": "words" },
    words.map((w, i) => (
      <span key={i}>
        <span className={`w${highlight?.includes(i) ? " text-gradient" : ""}`} style={{ ["--i" as string]: i }}>
          {w}
        </span>
        {i < words.length - 1 ? " " : null}
      </span>
    )),
  );
}
