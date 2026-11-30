"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { Visual } from "@/components/ui/Visual";
import { Icon } from "@/components/ui/Icon";
import { Ambient } from "@/components/ui/Decor";
import { Button } from "@/components/ui/Button";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/**
 * Each procedure is a pile of glass: the front slab carries the content, two ghost panes sit behind it
 * and fan out on hover while the whole pile tilts toward the cursor. On entry the piles unfold one by one.
 */
export function FeaturedServices({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { headings, services } = useCmsData();
  const links = useLinks(locale);
  const h = headings.featured;
  const featuredServices = (services.some((s) => s.featured) ? services.filter((s) => s.featured) : services).slice(0, 3);
  const tones = ["teal", "plum", "mix"] as const;

  return (
    <section className="section relative isolate overflow-hidden">
      <Ambient className="-z-10" />
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={h.eyebrow[locale]} title={h.title[locale]} text={h.text[locale]} />
        </div>

        <RevealGroup className="mt-14 grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8" stagger={0.16}>
          {featuredServices.map((s, i) => (
            <RevealItem key={s.slug} variant="stack" className={cn(i === 1 && "lg:translate-y-14")}>
              <TiltCard max={6} className="h-full rounded-[2.25rem]">
                <span aria-hidden className="stack-layer stack-layer-2" />
                <span aria-hidden className="stack-layer stack-layer-1" />

                <Link href={links.service(s.slug)} className="glass-slab relative block h-full rounded-[2.25rem] p-3">
                  <span aria-hidden className="sheen" />

                  <div className="relative aspect-[4/3.2] overflow-hidden rounded-[1.75rem]">
                    <div className="size-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]">
                      <Visual src={s.image} alt={s.title[locale]} icon={s.icon} tone={tones[i % 3]} />
                    </div>
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-plum-950/45 to-transparent" />
                  </div>

                  <div className="relative px-4 pb-4">
                    {/* the sphere straddles the image edge */}
                    <span className="orb relative -mt-8 size-16 ring-[6px] ring-white/45 group-hover:-translate-y-1.5 group-hover:scale-105">
                      <Icon name={s.icon} size={26} />
                    </span>
                    <h3 className="mt-4 text-xl font-extrabold leading-snug">{s.title[locale]}</h3>
                    <p className="mt-3 text-plum-600">{s.short[locale]}</p>
                    <span className="mt-6 flex items-center justify-between gap-3 font-bold text-brand-700">
                      {ui.common.learnMore}
                      <span className="orb orb-on size-10 group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45">
                        <ArrowUpRight className="size-[1.15rem]" />
                      </span>
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-16 flex justify-center lg:mt-28">
          <Button href={href(locale, "/services")} variant="glass" size="lg">
            {ui.common.allServices}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
