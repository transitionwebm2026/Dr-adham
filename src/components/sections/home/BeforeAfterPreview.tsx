"use client";

import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData } from "@/hooks/useCmsData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Ambient } from "@/components/ui/Decor";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { BeforeAfterCard } from "@/components/sections/BeforeAfterCard";

/** how each panel of the triptych is posed on desktop: the outer two turn toward the middle one, which steps forward */
const pose = [
  "lg:[transform:perspective(1800px)_rotateY(8deg)] rtl:lg:[transform:perspective(1800px)_rotateY(-8deg)]",
  "lg:[transform:perspective(1800px)_translateY(-2.5rem)_translateZ(40px)]",
  "lg:[transform:perspective(1800px)_rotateY(-8deg)] rtl:lg:[transform:perspective(1800px)_rotateY(8deg)]",
];

export function BeforeAfterPreview({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { headings, beforeAfter } = useCmsData();
  const h = headings.beforeAfter;
  const featured = beforeAfter.filter((c) => c.home);
  const shown = (featured.length ? featured : beforeAfter).slice(0, 3);
  return (
    <section className="section relative isolate overflow-hidden">
      <Ambient className="-z-10" />
      <div className="container-x">
        <SectionHeading eyebrow={h.eyebrow[locale]} title={h.title[locale]} text={h.text[locale]} align="center" />

        <RevealGroup className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10 lg:pb-10" stagger={0.15}>
          {shown.map((c, i) => (
            <RevealItem key={c.id} variant="stack" className={i === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:mx-0 lg:w-auto" : undefined}>
              <div className={pose[i]}>
                <BeforeAfterCard item={c} locale={locale} />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-14 flex justify-center lg:mt-10">
          <Button href={href(locale, "/before-after")} variant="primary" size="lg">
            {ui.common.allResults}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
