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

/**
 * Asymmetric bento of every procedure. Small cards fill with teal "liquid" on hover;
 * feature cards carry the visual. Every card opens /services/[slug].
 */
export function ServicesBento({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { headings, services } = useCmsData();
  const links = useLinks(locale);
  const h = headings.specialties;
  const layout: Record<number, string> = {
    0: "md:col-span-2 lg:row-span-2",
    5: "md:col-span-2",
    8: "md:col-span-2 lg:col-span-4",
  };

  return (
    <section className="section relative">
      <div className="container-x">
        <SectionHeading eyebrow={h.eyebrow[locale]} title={h.title[locale]} />
        <RevealGroup className="mt-14 grid grid-flow-dense gap-5 md:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {services.map((s, i) => {
            const feature = i === 0 || i === 8;
            const link = links.service(s.slug);

            if (feature) {
              return (
                <RevealItem key={s.slug} className={layout[i]}>
                  <TiltCard dark max={4} className="surface-dark edge h-full overflow-hidden rounded-[2.25rem]">
                    <Link href={link} className={cn("relative flex h-full flex-col", i === 8 ? "lg:flex-row" : "")}>
                      <div className={cn("relative overflow-hidden", i === 0 ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-[16/9] lg:aspect-auto lg:w-1/2")}>
                        <div className="size-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105">
                          <Visual src={s.image} alt={s.title[locale]} icon={s.icon} tone={i === 0 ? "teal" : "mix"} />
                        </div>
                      </div>
                      <div className={cn("relative flex flex-col p-7 sm:p-9", i === 8 && "lg:w-1/2 lg:justify-center")}>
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
              <RevealItem key={s.slug} className={layout[i]}>
                <TiltCard max={6} className="glass-slab h-full overflow-hidden rounded-[2.25rem]">
                  <Link href={link} className="relative flex h-full min-h-[17rem] flex-col p-7">
                    {/* liquid fill */}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[115%] origin-bottom translate-y-full rounded-t-[50%] bg-gradient-to-t from-plum-900 via-brand-700 to-brand-600 transition-[translate,border-radius] duration-700 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:rounded-t-[2.25rem]"
                    />
                    <div className="relative flex items-start justify-between">
                      <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-all duration-700 ease-[var(--ease-spring)] group-hover:-rotate-12 group-hover:bg-sage-300 group-hover:text-plum-900">
                        <Icon name={s.icon} size={26} />
                      </span>
                      <span className="text-sm font-black text-sage-500 transition-colors duration-500 group-hover:text-sage-300">{pad2(i + 1)}</span>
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
