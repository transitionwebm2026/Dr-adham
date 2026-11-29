"use client";

import { useEffect, useRef } from "react";
import type { Locale, L10n } from "@/i18n/config";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Ambient } from "@/components/ui/Decor";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { pad2 } from "@/lib/utils";

type Step = { icon: IconName; title: L10n; text: L10n };

/**
 * Desktop: the section pins and the steps travel horizontally while you scroll
 * (direction-aware for RTL), with a progress line drawing between them.
 * Mobile: a vertical timeline. Vanilla rAF-throttled scroll handler, transform-only writes.
 */
export function Journey({ locale, steps, eyebrow, title, text }: { locale: Locale; steps: Step[]; eyebrow: string; title: string; text: string }) {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current, vp = viewport.current, tr = track.current, ln = rail.current;
    if (!sec || !vp || !tr || !ln) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dir = locale === "ar" ? 1 : -1;
    let distance = 0;
    let raf = 0;

    const stepEls = Array.from(tr.children) as HTMLElement[];
    const light = (p: number) => {
      // a step's lens lights up once the progress line has reached it
      stepEls.forEach((el, i) => el.toggleAttribute("data-lit", i <= p * (stepEls.length - 1) + 0.6));
    };

    const measure = () => {
      if (!mq.matches || reduce) {
        distance = 0;
        tr.style.transform = "";
        ln.style.transform = "";
        stepEls.forEach((el) => el.setAttribute("data-lit", ""));
        return;
      }
      const cs = getComputedStyle(vp);
      const inner = vp.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      distance = Math.max(0, tr.scrollWidth - inner);
      update();
    };
    const update = () => {
      raf = 0;
      if (!distance) return;
      const r = sec.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      tr.style.transform = `translate3d(${(p * distance * dir).toFixed(1)}px,0,0)`;
      ln.style.transform = `scaleX(${p.toFixed(4)})`;
      light(p);
    };
    const onScroll = () => {
      if (!raf && distance) raf = requestAnimationFrame(update);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", measure);
      cancelAnimationFrame(raf);
    };
  }, [locale]);

  return (
    <section ref={section} className="surface-dark relative isolate lg:h-[300vh]">
      <div className="relative overflow-hidden py-24 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
        <Ambient tone="dark" className="-z-10" />

        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SplitHeading text={title} className="display text-[clamp(1.9rem,4.2vw,3.25rem)]" />
            </div>
            <p className="max-w-md text-lg text-canvas/65">{text}</p>
          </div>
        </div>

        <div ref={viewport} className="container-x mt-14 lg:mt-16">
          <div className="relative">
            {/* progress rail (desktop) */}
            <div aria-hidden className="absolute inset-x-0 top-[2.1rem] hidden h-px bg-white/10 lg:block">
              {/* inline transform (not the scale-x-0 utility): Tailwind v4 sets the separate `scale` property, which would multiply with it */}
              <div ref={rail} style={{ transform: "scaleX(0)" }} className="h-full origin-left bg-gradient-to-r from-sage-300 via-brand-300 to-sage-300 shadow-[0_0_14px_rgb(var(--c-brand)/0.9)] rtl:origin-right" />
            </div>
            {/* vertical rail (mobile) */}
            <div aria-hidden className="absolute bottom-8 start-[1.6rem] top-8 w-px bg-gradient-to-b from-sage-300/60 via-white/10 to-transparent lg:hidden" />

            <div ref={track} className="relative flex flex-col gap-5 lg:w-max lg:flex-row lg:gap-6 lg:will-change-transform">
              {steps.map((s, i) => (
                <div key={i} data-reveal="up" className="step relative flex gap-5 lg:block lg:w-[22rem]" style={{ ["--rd" as string]: `${Math.min(i, 2) * 0.1}s` }}>
                  <div className="lens relative z-10 grid size-[3.25rem] shrink-0 place-items-center rounded-full lg:size-[4.25rem]">
                    <Icon name={s.icon} size={24} />
                  </div>
                  <div className="group glass-slab-dark spotlight spotlight-dark relative flex-1 overflow-hidden rounded-[1.75rem] p-6 transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-2 lg:mt-7 lg:min-h-[15rem] lg:p-7">
                    <span aria-hidden className="sheen" />
                    <span aria-hidden className="text-outline absolute -bottom-7 end-3 text-[6.5rem] font-black leading-none">
                      {pad2(i + 1)}
                    </span>
                    <p className="relative text-sm font-extrabold text-sage-300">
                      {locale === "ar" ? "الخطوة" : "Step"} {i + 1}
                    </p>
                    <h3 className="relative mt-3 text-xl font-extrabold text-canvas sm:text-2xl">{s.title[locale]}</h3>
                    <p className="relative mt-3 text-canvas/70">{s.text[locale]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
