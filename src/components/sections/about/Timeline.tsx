import { GraduationCap } from "lucide-react";
import type { Locale, L10n } from "@/i18n/config";
import { ArcMotif } from "@/components/ui/Decor";
import { Reveal } from "@/components/motion/Reveal";
import { cn, pad2 } from "@/lib/utils";

type Item = { year: string; title: L10n; place: L10n; text: L10n };

/**
 * A career as a stack of files. Each stage is an opaque panel that sticks near the top of the screen;
 * the next stage slides up and lands on it, so the story builds in layers as you scroll
 * (plain CSS `position: sticky`, no JavaScript). The big outlined figure is the year, or the stage number
 * until real years are filled in.
 */
export function Timeline({ locale, items, stageLabel }: { locale: Locale; items: Item[]; stageLabel: string }) {
  const n = items.length;
  return (
    <ol className="relative mx-auto mt-16 grid max-w-5xl gap-6 pb-4 lg:gap-10">
      {items.map((it, i) => {
        const alt = i % 2 === 1;
        return (
          <li key={i} className="sticky" style={{ top: `calc(5.5rem + ${i} * 0.9rem)` }}>
            <Reveal variant="depth">
              <article
                className={cn(
                  "surface-dark edge relative isolate overflow-hidden rounded-[2rem] p-6 sm:rounded-[2.5rem] sm:p-10 lg:p-12",
                  "shadow-[0_2px_0_-1px_rgb(var(--c-accent)/0.3),0_-26px_44px_-30px_rgb(var(--c-plum)/0.75),0_46px_70px_-34px_rgb(var(--c-plum)/0.7)]",
                  alt && "bg-[linear-gradient(160deg,#235356_0%,#173436_52%,#0d1f21_100%)]",
                )}
              >
                <span aria-hidden className="sheen" />
                <div aria-hidden className="absolute inset-0 -z-10 grid-lines opacity-60" />
                <ArcMotif className={cn("absolute -top-24 -z-10 w-80 opacity-70", alt ? "-start-24" : "-end-24")} />

                <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
                  {/* the figure */}
                  <p
                    className="text-outline select-none text-[clamp(4.5rem,11vw,8.5rem)] font-black leading-[0.9]"
                    dir="ltr"
                    aria-label={it.year || `${stageLabel} ${i + 1}`}
                  >
                    {it.year || pad2(i + 1)}
                  </p>

                  <div>
                    <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-sm font-bold text-sage-200">
                      <span className="size-1.5 rounded-full bg-sage-300" />
                      {it.place[locale]}
                    </p>
                    <h3 className="mt-4 max-w-[26ch] text-2xl font-extrabold leading-snug sm:text-3xl">{it.title[locale]}</h3>
                    <p className="mt-3 max-w-xl text-lg text-canvas/70">{it.text[locale]}</p>
                  </div>

                  <div className="hidden flex-col items-center gap-3 lg:flex">
                    <span className="orb orb-dark size-16">
                      <GraduationCap className="size-7" strokeWidth={1.5} />
                    </span>
                    <span className="text-sm font-bold text-canvas/50" dir="ltr">
                      {i + 1} / {n}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
