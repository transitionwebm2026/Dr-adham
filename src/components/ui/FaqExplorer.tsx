"use client";

import { ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ArcMotif } from "@/components/ui/Decor";
import { cn } from "@/lib/utils";

export type FaqItem = { q: string; a: string };

/**
 * Questions as glass slabs.
 *  - Phones: an accordion (one slab per question, the answer unfolds inside it).
 *  - Desktop: a question index on the start side + one large answer pane. All panes share one grid
 *    area, so the pane keeps the height of the longest answer and nothing jumps when you switch.
 * Same DOM for both — the layout is switched in globals.css (.faq*). Every answer is always in the HTML.
 */
export function FaqExplorer({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  // On desktop one answer must always be showing (an empty pane would look broken).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      if (mq.matches) setOpen((o) => o ?? 0);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const toggle = (i: number) => {
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    setOpen((o) => (o === i && !desktop ? null : i));
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = items.length;
    const to = e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowUp" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    btns.current[to]?.focus();
  };

  return (
    <div className="faq" style={{ ["--n" as string]: items.length }}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div key={i} data-open={isOpen} className="faq-item glass-slab rounded-[1.6rem] transition-shadow duration-500 lg:contents">
            <h3 className="faq-q" style={{ ["--r" as string]: i + 1 }}>
              <button
                ref={(el) => {
                  btns.current[i] = el;
                }}
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group flex w-full items-center gap-4 rounded-[1.6rem] px-5 py-5 text-start sm:px-6 lg:glass-slab lg:py-[1.15rem]"
              >
                <span className="flex-1 text-[1.02rem] font-bold leading-snug text-plum-900 sm:text-lg">{item.q}</span>
                <span aria-hidden className={cn("orb size-10 group-hover:scale-110", isOpen && "orb-on")}>
                  {/* phones: plus morphs into minus */}
                  <span className="relative block size-4 lg:hidden">
                    <span className="absolute start-0 top-1/2 h-0.5 w-4 -translate-y-1/2 rounded bg-current" />
                    <span
                      className={cn(
                        "absolute start-1/2 top-0 h-4 w-0.5 -translate-x-1/2 rounded bg-current transition-transform duration-500 rtl:translate-x-1/2",
                        isOpen && "scale-y-0",
                      )}
                    />
                  </span>
                  {/* desktop: points at the answer pane */}
                  <ChevronRight className="hidden size-5 rtl:rotate-180 lg:block" />
                </span>
              </button>
            </h3>

            <div id={panelId} role="region" aria-labelledby={btnId} className="faq-a" data-open={isOpen}>
              <div className="faq-a-clip">
                <div className="faq-a-card relative">
                  <ArcMotif className="absolute -end-24 -top-24 hidden w-80 lg:block" strokeClass="stroke-sage-300/25" />
                  <p aria-hidden className="relative mb-5 hidden max-w-[34ch] text-base font-bold text-sage-300 lg:block">
                    {item.q}
                  </p>
                  <p className="relative px-5 pb-6 text-plum-600 sm:px-6 sm:ps-[1.5rem] lg:p-0 lg:text-[1.3rem] lg:leading-[1.95] lg:text-canvas/90">{item.a}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
