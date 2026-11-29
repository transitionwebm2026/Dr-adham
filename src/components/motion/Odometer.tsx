import { formatNumber, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Two full turns of digits, one per line — the column rolls one turn and then lands on its digit. */
const STRIP = Array.from({ length: 20 }, (_, i) => i % 10).join("\n");

/**
 * Mechanical odometer. Server-rendered, no JavaScript of its own: every digit is a column that
 * CSS rolls from 0 to its value once an ancestor reveal gets [data-shown] (see globals.css).
 * The real number is in the HTML as screen-reader / search-engine text; the rolling digits are decoration.
 */
export function Odometer({ value, suffix = "", locale, className }: { value: number; suffix?: string; locale: Locale; className?: string }) {
  const text = formatNumber(value, locale);
  let k = 0;
  return (
    <span className={cn("odo", className)} dir="ltr">
      <span className="sr-only">
        {text}
        {suffix}
      </span>
      <span aria-hidden className="odo-row">
        {[...text].map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={i} className="odo-col">
              <span className="odo-strip" style={{ ["--d" as string]: 10 + Number(ch), ["--k" as string]: k++ }}>
                {STRIP}
              </span>
            </span>
          ) : (
            <span key={i} className="odo-sep">
              {ch}
            </span>
          ),
        )}
        {suffix && <span className="odo-sfx">{suffix}</span>}
      </span>
    </span>
  );
}
