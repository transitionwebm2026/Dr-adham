"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { Icon } from "@/components/ui/Icon";
import { Visual } from "@/components/ui/Visual";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { cn, pad2 } from "@/lib/utils";

/** Branded art tones cycled across cards so every service reads differently. */
const TONES = ["teal", "plum", "sage", "mix"] as const;
/** Hero tiles sit on a dark panel, so they only use the brighter tones (the dark ones would vanish into it). */
const HERO_TONES = ["teal", "sage"] as const;

type Cell = { cls: string; hero?: boolean; heroTone?: (typeof HERO_TONES)[number] };

/**
 * Irregular 6-column mosaic, laid out one logical "row" (or hero block) at a time so every
 * row's spans always add up to 6 — the grid never has to leave a gap to the next item, and the
 * last row is never a half-empty leftover: whatever's left just gets sized to fill it.
 */
function buildLayout(count: number): Cell[] {
  const cells: Cell[] = [];
  const cycle = ["hero", "row3", "row2", "row3"] as const;
  let heroCount = 0;
  let i = 0;
  let b = 0;
  while (i < count) {
    const left = count - i;
    const block = cycle[b % cycle.length];
    b++;

    if (block === "hero") {
      const heroTone = HERO_TONES[heroCount++ % HERO_TONES.length];
      if (left === 1) {
        cells.push({ cls: "lg:col-span-6", hero: true, heroTone });
        i += 1;
      } else if (left === 2) {
        cells.push({ cls: "lg:col-span-4 lg:row-span-2", hero: true, heroTone });
        cells.push({ cls: "lg:col-span-2 lg:row-span-2" });
        i += 2;
      } else {
        cells.push({ cls: "lg:col-span-4 lg:row-span-2", hero: true, heroTone });
        cells.push({ cls: "lg:col-span-2" });
        cells.push({ cls: "lg:col-span-2" });
        i += 3;
      }
    } else if (block === "row3") {
      if (left === 1) {
        cells.push({ cls: "lg:col-span-6" });
        i += 1;
      } else if (left === 2) {
        cells.push({ cls: "lg:col-span-3" });
        cells.push({ cls: "lg:col-span-3" });
        i += 2;
      } else {
        cells.push({ cls: "lg:col-span-2" });
        cells.push({ cls: "lg:col-span-2" });
        cells.push({ cls: "lg:col-span-2" });
        i += 3;
      }
    } else {
      if (left === 1) {
        cells.push({ cls: "lg:col-span-6" });
        i += 1;
      } else {
        cells.push({ cls: "lg:col-span-3" });
        cells.push({ cls: "lg:col-span-3" });
        i += 2;
      }
    }
  }
  return cells.map((c) => ({ ...c, hero: c.hero ?? false }));
}

/**
 * Mosaic of every procedure, sized asymmetrically instead of a plain grid.
 * Hero cards always carry their visual; every other card reveals it on hover.
 * Every card opens /services/[slug].
 */
export function ServicesBento({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { headings, services } = useCmsData();
  const links = useLinks(locale);
  const h = headings.specialties;
  const layout = buildLayout(services.length);

  return (
    <section className="section relative">
      <div className="container-x">
        <SectionHeading eyebrow={h.eyebrow[locale]} title={h.title[locale]} />
        <RevealGroup className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6" stagger={0.07}>
          {services.map((s, i) => {
            const cell = layout[i];
            const tone = TONES[i % TONES.length];
            const link = links.service(s.slug);

            if (cell.hero) {
              return (
                <RevealItem key={s.slug} className={cn(cell.cls, "md:col-span-2 md:row-span-2")}>
                  <TiltCard dark max={4} className="surface-dark edge h-full overflow-hidden rounded-[2.25rem]">
                    <Link href={link} className="relative flex h-full flex-col lg:flex-row">
                      <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:w-1/2">
                        <div className="size-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105">
                          <Visual src={s.image} alt={s.title[locale]} icon={s.icon} tone={cell.heroTone ?? "teal"} />
                        </div>
                      </div>
                      <div className="relative flex flex-col justify-center p-7 sm:p-9 lg:w-1/2">
                        <span className="text-sm font-black text-sage-300">{pad2(i + 1)}</span>
                        <h3 className="mt-2 text-2xl font-extrabold text-canvas sm:text-3xl">{s.title[locale]}</h3>
                        <p className="mt-3 text-canvas/70">{s.short[locale]}</p>
                        <span className="mt-6 inline-flex items-center gap-2 font-bold text-sage-200">
                          {ui.common.learnMore}
                          <span className="grid size-9 place-items-center rounded-full bg-sage-300 text-plum-900 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 rtl:-scale-x-100">
                            <ArrowUpRight className="size-4" />
                          </span>
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                </RevealItem>
              );
            }

            return (
              <RevealItem key={s.slug} className={cell.cls}>
                <TiltCard max={6} className="glass-slab h-full overflow-hidden rounded-[2.25rem]">
                  <Link href={link} className="relative flex h-full min-h-[16rem] flex-col p-7">
                    {/* the service's design — hidden until hover */}
                    <div
                      aria-hidden
                      className="absolute inset-0 scale-110 opacity-0 transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100"
                    >
                      <Visual src={s.image} alt={s.title[locale]} icon={s.icon} tone={tone} />
                    </div>
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/15 to-transparent opacity-0 transition-opacity duration-500 ease-[var(--ease-out-expo)] group-hover:opacity-100"
                    />
                    <div className="relative flex items-start justify-between">
                      <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-all duration-500 ease-[var(--ease-spring)] group-hover:scale-0 group-hover:opacity-0">
                        <Icon name={s.icon} size={26} />
                      </span>
                      <span className="text-sm font-black text-sage-500 transition-colors duration-500 group-hover:text-canvas/80">{pad2(i + 1)}</span>
                    </div>
                    <h3 className="relative mt-8 text-xl font-extrabold transition-colors duration-500 group-hover:text-canvas">{s.title[locale]}</h3>
                    <p className="relative mt-2 text-sm text-plum-600 transition-colors duration-500 group-hover:text-canvas/75">{s.short[locale]}</p>
                    <span className="relative mt-auto flex items-center justify-end pt-6">
                      <span className="grid size-10 place-items-center rounded-full border border-brand-600/30 text-brand-700 transition-all duration-500 group-hover:border-transparent group-hover:bg-sage-300 group-hover:text-plum-900 rtl:-scale-x-100">
                        <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                      </span>
                    </span>
                  </Link>
                </TiltCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
