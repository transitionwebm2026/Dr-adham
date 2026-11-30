"use client";

import type { Locale } from "@/i18n/config";
import { useCmsData } from "@/hooks/useCmsData";
import { Odometer } from "@/components/motion/Odometer";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/**
 * Dark band: a keyword marquee, then the figures as four glass dials — a bezel of tick marks, a
 * light that circles each one at its own speed, and the number rolling like an odometer inside.
 * The dials sit at alternating heights so the row reads as a wave, not a table.
 */
export function Stats({ locale, eyebrow, title }: { locale: Locale; eyebrow?: string; title?: string }) {
  const { marqueeWords, stats } = useCmsData();
  const words = [...marqueeWords, ...marqueeWords];
  return (
    <section className="surface-dark cv-auto relative isolate overflow-hidden py-20 sm:py-24">
      <div aria-hidden className="absolute inset-0 -z-10 grid-lines opacity-60" />
      <div aria-hidden className="absolute -top-1/2 left-1/2 -z-10 size-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--c-brand-deep)/0.5),transparent)]" />

      {/* marquee */}
      <div className="marquee relative mb-14 overflow-hidden border-y border-white/8 py-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" aria-hidden>
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center gap-10">
              {words.map((w, i) => (
                <span key={`${k}-${i}`} className="flex items-center gap-10 text-xl font-black text-canvas/25 sm:text-2xl">
                  {w[locale]}
                  <span className="size-2 rotate-45 bg-sage-300/50" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container-x">
        {title && <SectionHeading eyebrow={eyebrow} title={title} dark align="center" className="mb-14" />}

        <RevealGroup className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-6 lg:pb-14" stagger={0.14}>
          {stats.map((s, i) => (
            <RevealItem key={i} variant="depth" className={cn("flex flex-col items-center", i % 2 === 1 && "lg:translate-y-14")}>
              <div className="glass-slab-dark group relative grid aspect-square w-full max-w-[17rem] place-items-center rounded-full">
                {/* bezel: tick marks + a lit arc that circles slowly */}
                <svg viewBox="0 0 200 200" aria-hidden className="pointer-events-none absolute inset-[3%] size-[94%]">
                  <circle cx="100" cy="100" r="92" fill="none" className="stroke-sage-200/35" strokeWidth="5" strokeDasharray="1.2 7.9" />
                  <circle cx="100" cy="100" r="78" fill="none" className="stroke-sage-300/20" strokeWidth="1" strokeDasharray="2 6" />
                  <g className="animate-spin-slow [transform-origin:100px_100px]" style={{ animationDuration: `${26 + i * 9}s`, animationDirection: i % 2 ? "reverse" : "normal" }}>
                    <circle cx="100" cy="100" r="92" fill="none" className="stroke-sage-300 [filter:drop-shadow(0_0_6px_rgb(var(--c-accent)/0.9))]" strokeWidth="3" strokeLinecap="round" strokeDasharray="120 458" />
                  </g>
                </svg>
                {/* a small light on its own orbit */}
                <span aria-hidden className="animate-spin-slow pointer-events-none absolute inset-[1%]" style={{ animationDuration: `${18 + i * 5}s`, animationDirection: i % 2 ? "normal" : "reverse" }}>
                  <span className="absolute start-1/2 top-0 size-2.5 -translate-x-1/2 rounded-full bg-sage-200 shadow-[0_0_14px_3px_rgb(var(--c-accent)/0.8)]" />
                </span>
                <div aria-hidden className="absolute inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgb(var(--c-brand)/0.28),transparent)]" />
                <span aria-hidden className="sheen" />

                <Odometer value={s.value} suffix={s.suffix} locale={locale} className="relative text-[clamp(1.7rem,4.2vw,3.1rem)]" />
              </div>
              <p className="mt-6 max-w-[14rem] text-center text-sm font-semibold leading-snug text-canvas/80 sm:text-base">{s.label[locale]}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
