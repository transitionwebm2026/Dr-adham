"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData } from "@/hooks/useCmsData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Ambient } from "@/components/ui/Decor";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { pad2 } from "@/lib/utils";

/** Diagnostic protocol as a flow-chart: numbered glass steps connected by chevrons, ending in a CTA tile. */
export function Protocol({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { headings, protocol, pages } = useCmsData();
  const h = headings.protocol;
  const Arrow = locale === "ar" ? ChevronLeft : ChevronRight;

  return (
    <section className="surface-dark section relative isolate overflow-hidden">
      <Ambient tone="dark" className="-z-10" />
      <div className="container-x">
        <SectionHeading eyebrow={h.eyebrow[locale]} title={h.title[locale]} text={h.text[locale]} dark />
        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.09}>
          {protocol.map((p, i) => (
            <RevealItem key={i} className="relative">
              <div className="group glass-slab-dark spotlight spotlight-dark relative h-full overflow-hidden rounded-[2rem] p-7 transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-2">
                <span aria-hidden className="text-outline absolute -bottom-9 end-2 text-[6rem] font-black leading-none opacity-70">
                  {pad2(i + 1)}
                </span>
                <div className="relative flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-sage-200 transition-all duration-500 group-hover:bg-sage-300 group-hover:text-plum-900">
                    <Icon name={p.icon} size={22} />
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sage-300/80">
                    {ui.common.step} {pad2(i + 1)}
                  </span>
                </div>
                <h3 className="relative mt-6 text-xl font-extrabold text-canvas">{p.title[locale]}</h3>
                <p className="relative mt-3 text-canvas/70">{p.text[locale]}</p>
              </div>
              {/* connector to the next tile (not at the end of a row) */}
              {(i + 1) % 4 !== 0 && (
                <span
                  aria-hidden
                  className="absolute -end-4 top-1/2 z-10 hidden size-8 -translate-y-1/2 place-items-center rounded-full border border-sage-300/30 bg-plum-900 text-sage-300 lg:grid"
                >
                  <Arrow className="size-4" />
                </span>
              )}
            </RevealItem>
          ))}
          <RevealItem>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-sage-300 p-7 text-plum-900">
              <Icon name="sparkles" size={34} />
              <div className="mt-8">
                <p className="text-xl font-extrabold">{pages.services.ctaTitle[locale] || ui.cta.title}</p>
                <div className="mt-5">
                  <Button href={href(locale, "/contact")} variant="primary" size="sm">
                    {ui.common.bookNow}
                  </Button>
                </div>
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
