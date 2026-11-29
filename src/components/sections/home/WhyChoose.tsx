"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale, L10n } from "@/i18n/config";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Ambient, ArcMotif } from "@/components/ui/Decor";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn, pad2 } from "@/lib/utils";

type Point = { icon: IconName; title: L10n; text: L10n };

/**
 * Sticky split layout: the big counter on one side follows the point
 * currently in the middle of the viewport on the other side.
 */
export function WhyChoose({
  locale,
  points,
  eyebrow,
  title,
  text,
}: {
  locale: Locale;
  points: Point[];
  eyebrow: string;
  title: string;
  text: string;
}) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-45% 0px -45% 0px" }, // a thin band across the middle of the screen
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section relative isolate overflow-clip">
      <Ambient className="-z-10" />
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SplitHeading text={title} className="display text-[clamp(1.9rem,4.2vw,3.25rem)]" />
            <p className="mt-5 text-lg text-plum-600">{text}</p>

            {/* live counter card */}
            <Reveal variant="depth" delay={0.2} className="mt-10 hidden lg:block">
            <div className="surface-dark edge relative overflow-hidden rounded-[2.25rem] p-8 shadow-[0_2px_0_-1px_rgb(var(--c-accent)/0.3),0_5px_0_-2px_rgb(var(--c-brand)/0.3),0_9px_0_-4px_rgb(var(--c-brand)/0.15),0_40px_60px_-30px_rgb(var(--c-plum)/0.8)]">
              <span aria-hidden className="sheen" />
              <ArcMotif className="absolute -end-16 -top-16 w-72 animate-spin-slow" />
              <div className="relative flex items-end gap-3">
                <div className="relative h-[7.5rem] w-[9rem] overflow-hidden">
                  <span key={active} className="flip-in text-gradient-light absolute inset-0 text-[7.5rem] font-black leading-none" dir="ltr">
                    {pad2(active + 1)}
                  </span>
                </div>
                <span className="mb-3 text-2xl font-black text-canvas/30" dir="ltr">
                  / {pad2(points.length)}
                </span>
              </div>
              <div className="relative mt-6 h-1 overflow-hidden rounded-full bg-white/10">
                <span
                  className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-sage-300 to-brand-400 transition-transform duration-700 ease-[var(--ease-out-expo)] rtl:origin-right"
                  style={{ transform: `scaleX(${(active + 1) / points.length})` }}
                />
              </div>
              <div key={`t${active}`} className="fade-in relative mt-6 flex items-center gap-4">
                <span className="orb orb-dark size-12">
                  <Icon name={points[active].icon} size={22} />
                </span>
                <p className="text-lg font-bold leading-snug text-canvas">{points[active].title[locale]}</p>
              </div>
            </div>
            </Reveal>
          </div>
        </div>

        <ol ref={list} className="grid gap-5 lg:col-span-7 lg:gap-6 lg:py-10">
          {points.map((p, i) => {
            const isActive = i === active;
            return (
              <li key={i} data-index={i} data-reveal="depth" style={{ ["--rd" as string]: `${i * 0.08}s` }}>
                {/* the slab nearest the middle of the screen steps forward in 3D and glows along its edge */}
                <div
                  className={cn(
                    "glass-slab group relative overflow-hidden rounded-[2rem] p-6 transition-[transform,opacity,box-shadow] duration-700 ease-[var(--ease-out-expo)] sm:p-8",
                    isActive
                      ? "[transform:perspective(1000px)_translate3d(0,-4px,36px)] lg:[transform:perspective(1000px)_translate3d(-14px,-4px,44px)] rtl:lg:[transform:perspective(1000px)_translate3d(14px,-4px,44px)]"
                      : "[transform:perspective(1000px)_translate3d(0,0,-24px)] opacity-75",
                  )}
                >
                  <span aria-hidden className="sheen" />
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-y-5 start-0 w-1 rounded-full bg-gradient-to-b from-sage-300 via-brand-500 to-brand-700 shadow-[0_0_18px_2px_rgb(var(--c-brand)/0.7)] transition-transform duration-700 ease-[var(--ease-out-expo)]",
                      isActive ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                  <div className="flex items-start gap-5">
                    <span className={cn("orb size-14 sm:size-16", isActive && "orb-on")}>
                      <Icon name={p.icon} size={26} />
                    </span>
                    <div className="flex-1">
                      <h3 className="text-xl font-extrabold sm:text-2xl">{p.title[locale]}</h3>
                      <p className="mt-3 text-plum-600 sm:text-lg">{p.text[locale]}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
