"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { ReviewCard, type ReviewView } from "@/components/sections/ReviewCard";

/** A swipeable 3D deck: the front card is active, the rest fan out behind it (CSS transitions). */
export function ReviewsDeck({ reviews, rtl, labels }: { reviews: ReviewView[]; rtl: boolean; labels: { prev: string; next: string } }) {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const n = reviews.length;
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  const onDown = (e: PointerEvent) => {
    startX.current = e.clientX;
  };
  const onUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) < 50) return;
    // swipe toward the reading direction = next
    go((rtl ? dx > 0 : dx < 0) ? 1 : -1);
  };

  const side = rtl ? -1 : 1;

  return (
    <div>
      <div
        className="relative h-[25rem] touch-pan-y select-none [perspective:1400px] sm:h-[23rem]"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (startX.current = null)}
        aria-live="polite"
      >
        {reviews.map((r, i) => {
          const offset = (i - active + n) % n;
          const visible = offset < 3;
          return (
            <div
              key={i}
              aria-hidden={offset !== 0}
              className="absolute inset-0 cursor-grab transition-[transform,opacity] duration-700 ease-[var(--ease-out-expo)] active:cursor-grabbing"
              style={{
                transform: `translate3d(${offset * 7 * side}%, ${offset * 18}px, 0) rotateZ(${offset * 2.5 * side}deg) rotateY(${offset * -6 * side}deg) scale(${1 - offset * 0.06})`,
                opacity: visible ? 1 - offset * 0.28 : 0,
                zIndex: n - offset,
                transformOrigin: rtl ? "100% 100%" : "0% 100%",
                pointerEvents: offset === 0 ? "auto" : "none",
              }}
            >
              <ReviewCard review={r} large className={offset === 0 ? "bg-white/85" : ""} />
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex items-center gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={labels.prev}
          className="btn btn-glass grid size-12 place-items-center rounded-full"
        >
          <ArrowLeft className="relative z-10 size-5 rtl:rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={labels.next}
          className="btn btn-primary grid size-12 place-items-center rounded-full"
        >
          <ArrowRight className="relative z-10 size-5 rtl:rotate-180" />
        </button>
        <div className="ms-3 flex gap-1.5">
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-brand-600" : "w-1.5 bg-brand-600/25 hover:bg-brand-600/50"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
