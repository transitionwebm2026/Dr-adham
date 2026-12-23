"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import type { Locale } from "@/i18n/config";
import { useLinks } from "@/hooks/useCmsData";
import { Visual } from "@/components/ui/Visual";
import { cn } from "@/lib/utils";

type Item = { slug: string; title: string; text: string; image?: string };
const tones = ["teal", "plum", "mix"] as const;

/** Card width per breakpoint (rem) — keep in sync with the --w classes below. */
const RING_WIDTH = { base: 17, sm: 20, lg: 22 };
/**
 * Radius for a ring of `n` cards of width `w`, picked so the immediate left/right neighbours
 * peek out from behind the front card by a fixed fraction of its width — a coverflow look that
 * stays the same regardless of how many cards are in the ring, instead of spacing them apart
 * strictly by the full ring's geometry (which flattens into a plain row once n gets large).
 */
const PEEK = 1.1;
const ringRadius = (w: number, n: number) => PEEK * w / Math.sin((2 * Math.PI) / Math.max(n, 2));

/**
 * Areas of expertise on a 3D carousel: the cards stand around a ring like the panes of a lantern.
 * The one in front faces you and links to its procedure; click a neighbour (or swipe / use the arrows or
 * keys) and the whole ring turns to bring it forward. Pure CSS 3D — the ring is one rotating element.
 */
export function ExpertiseRing({ locale, items, learnMore, labels }: { locale: Locale; items: Item[]; learnMore: string; labels: { prev: string; next: string } }) {
  const links = useLinks(locale);
  const n = items.length;
  const rtl = locale === "ar";
  const side = rtl ? -1 : 1;
  const gap = 360 / n;
  const [step, setStep] = useState(0); // keeps counting (never wraps) so the ring always turns the short way
  const active = ((step % n) + n) % n;
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const go = (d: number) => setStep((s) => s + d);

  const onDown = (e: PointerEvent) => {
    startX.current = e.clientX;
    swiped.current = false;
  };
  const onUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) < 50) return;
    swiped.current = true;
    go((rtl ? dx > 0 : dx < 0) ? 1 : -1);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(rtl ? -1 : 1);
    else if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
  };

  return (
    <div className="relative mt-14">
      <div
        role="group"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (startX.current = null)}
        style={{
          ["--R-base" as string]: `${ringRadius(RING_WIDTH.base, n).toFixed(2)}rem`,
          ["--R-sm" as string]: `${ringRadius(RING_WIDTH.sm, n).toFixed(2)}rem`,
          ["--R-lg" as string]: `${ringRadius(RING_WIDTH.lg, n).toFixed(2)}rem`,
        }}
        className="touch-pan-y select-none py-6 outline-offset-8 [--R:var(--R-base)] [--w:17rem] [perspective:2400px] sm:[--R:var(--R-sm)] sm:[--w:20rem] lg:[--R:var(--R-lg)] lg:[--w:22rem]"
      >
        <div className="relative mx-auto h-[27rem] w-[var(--w)] lg:h-[28rem]">
          <div
            className="absolute inset-0 transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] [transform-style:preserve-3d]"
            style={{ transform: `translateZ(calc(var(--R) * -1)) rotateY(${-step * gap * side}deg)` }}
          >
            {items.map((it, i) => {
              let d = i - active;
              if (d > n / 2) d -= n;
              if (d < -n / 2) d += n;
              const front = d === 0;
              const near = Math.abs(d) <= 1;
              return (
                <Link
                  key={it.slug}
                  href={links.service(it.slug)}
                  tabIndex={front ? 0 : -1}
                  aria-hidden={front ? undefined : true}
                  onClick={(e: MouseEvent) => {
                    if (swiped.current) return e.preventDefault();
                    if (!front) {
                      e.preventDefault();
                      go(d);
                    }
                  }}
                  className={cn(
                    "slab-solid group absolute inset-0 flex flex-col rounded-[2rem] p-2.5 [backface-visibility:hidden] transition-[opacity,box-shadow,transform] duration-700",
                    !front && "cursor-pointer",
                  )}
                  style={{
                    transform: `rotateY(${i * gap * side}deg) translateZ(var(--R)) translateY(${front ? "-1.5rem" : "0.75rem"})`,
                    opacity: near ? (front ? 1 : 0.8) : 0,
                    pointerEvents: near ? "auto" : "none",
                  }}
                >
                  <div className="relative aspect-[16/10] shrink-0 overflow-hidden rounded-[1.6rem]">
                    <div className="size-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]">
                      <Visual src={it.image} alt={it.title} tone={tones[i % 3]} />
                    </div>
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-plum-950/40 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="text-lg font-extrabold leading-snug text-plum-900 sm:text-xl">{it.title}</h3>
                    <p className="mt-2 text-sm text-plum-600 sm:text-base">{it.text}</p>
                    <span className="mt-auto flex items-center justify-between gap-3 pt-3 font-bold text-brand-700">
                      {learnMore}
                      <span aria-hidden className="orb orb-on size-10 group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45">
                        <ArrowUpRight className="size-[1.15rem]" />
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* floor glow under the ring */}
      <div aria-hidden className="pointer-events-none mx-auto -mt-1 h-10 w-[60%] max-w-xl rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--c-brand-deep)/0.38),transparent)] blur-md" />

      <div className="mt-6 flex flex-col items-center gap-5">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className="btn btn-glass grid size-12 place-items-center rounded-full">
            <ArrowLeft className="relative z-10 size-5 rtl:rotate-180" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className="btn btn-primary grid size-12 place-items-center rounded-full">
            <ArrowRight className="relative z-10 size-5 rtl:rotate-180" />
          </button>
        </div>
        <div className="flex gap-1.5" aria-hidden>
          {items.map((_, i) => {
            let d = i - active;
            if (d > n / 2) d -= n;
            if (d < -n / 2) d += n;
            return (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                onClick={() => go(d)}
                className={cn("h-1.5 rounded-full transition-all duration-500", i === active ? "w-8 bg-brand-600" : "w-1.5 bg-brand-600/25 hover:bg-brand-600/50")}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
