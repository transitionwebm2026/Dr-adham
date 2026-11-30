"use client";

import { Phone } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import type { PageKey } from "@/data/content";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { Button } from "@/components/ui/Button";
import { ArcMotif } from "@/components/ui/Decor";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollTilt } from "@/components/motion/ScrollTilt";
import { WhatsappIcon } from "@/components/ui/SocialIcons";

export function CTASection({ locale, page = "home" }: { locale: Locale; page?: PageKey }) {
  const ui = getUI(locale);
  const { site, pages } = useCmsData();
  const links = useLinks(locale);
  const copy = pages[page];
  return (
    <section className="cv-auto relative pb-8 pt-12 sm:pt-16">
      <div className="container-x">
        <ScrollTilt rotate={14} scaleFrom={0.92}>
          <div className="surface-dark edge relative isolate overflow-hidden rounded-[2.5rem] px-6 py-16 sm:rounded-[3rem] sm:px-12 lg:px-20 lg:py-24">
            <div aria-hidden className="absolute inset-0 -z-10 grid-lines" />
            <div aria-hidden className="absolute -end-32 -top-40 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--c-glow)/0.5),transparent)] animate-drift" />
            <div aria-hidden className="absolute -bottom-48 -start-24 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--c-accent)/0.18),transparent)] animate-drift-slow" />
            <ArcMotif className="absolute -end-24 top-1/2 -z-10 w-[30rem] -translate-y-1/2 animate-spin-slow opacity-70" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-mark-light.png"
              alt=""
              aria-hidden
              loading="lazy"
              width={320}
              height={320}
              className="pointer-events-none absolute -end-6 top-1/2 -z-10 hidden w-[19rem] -translate-y-1/2 opacity-[0.12] lg:block rtl:-scale-x-100"
            />

            <div className="max-w-3xl">
              <SplitHeading key={copy.ctaTitle[locale]} text={copy.ctaTitle[locale] || ui.cta.title} className="display text-[clamp(2.1rem,5.2vw,4.25rem)] text-canvas" />
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-xl text-lg text-canvas/70">{copy.ctaText[locale] || ui.cta.text}</p>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <Button href={href(locale, "/contact")} variant="sage" size="lg">
                    {ui.common.bookNow}
                  </Button>
                  <Button href={links.whatsapp()} external variant="light" size="lg" icon={<WhatsappIcon size={20} />}>
                    {ui.common.whatsapp}
                  </Button>
                  <a href={links.tel} className="ms-1 inline-flex items-center gap-2 font-extrabold text-canvas/80 transition-colors hover:text-sage-200" dir="ltr">
                    <Phone className="size-4 text-sage-300" />
                    {site.phone.display}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </ScrollTilt>
      </div>
    </section>
  );
}
