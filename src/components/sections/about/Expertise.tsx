"use client";

import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData } from "@/hooks/useCmsData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Ambient } from "@/components/ui/Decor";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ExpertiseRing } from "./ExpertiseRing";

/** Areas of expertise: a 3D ring of glass cards (see ExpertiseRing). Each card leads with a picture and links to its procedure. */
export function Expertise({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { expertise, headings } = useCmsData();
  const h = headings.expertise;
  const items = expertise.map((e) => ({ slug: e.slug, title: e.title[locale], text: e.text[locale], image: e.image }));

  return (
    <section className="section relative isolate overflow-hidden">
      <Ambient className="-z-10" />
      <div className="container-x">
        <SectionHeading eyebrow={h.eyebrow[locale]} title={h.title[locale]} align="center" />
        <Reveal variant="depth" delay={0.1}>
          <ExpertiseRing locale={locale} items={items} learnMore={ui.common.learnMore} labels={{ prev: ui.common.prev, next: ui.common.next }} />
        </Reveal>
        <Reveal className="mt-12 flex justify-center">
          <Button href={href(locale, "/services")} variant="primary" size="lg">
            {ui.common.allServices}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
