"use client";

import { MessageCircleQuestion } from "lucide-react";
import type { Locale, L10n } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqExplorer } from "@/components/ui/FaqExplorer";
import { Ambient } from "@/components/ui/Decor";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { JsonLd, faqLd } from "@/lib/seo";

export function FAQSection({ locale, items, title }: { locale: Locale; items: { q: L10n; a: L10n }[]; title?: string }) {
  const ui = getUI(locale);
  const { headings } = useCmsData();
  const links = useLinks(locale);
  const h = headings.faq;
  const list = items.map((i) => ({ q: i.q[locale], a: i.a[locale] }));

  return (
    <section className="section relative isolate overflow-clip">
      <JsonLd data={faqLd(list)} />
      <Ambient className="-z-10" />
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={h.eyebrow[locale]} title={title ?? h.title[locale]} />
          <Reveal delay={0.15} variant="slide" className="shrink-0 lg:max-w-sm">
            <div className="surface-dark relative overflow-hidden rounded-[2rem] p-6 shadow-[0_2px_0_-1px_rgb(var(--c-accent)/0.3),0_5px_0_-2px_rgb(var(--c-brand)/0.3),0_30px_50px_-28px_rgb(var(--c-plum)/0.8)]">
              <span aria-hidden className="sheen" />
              <MessageCircleQuestion aria-hidden className="absolute -end-4 -top-4 size-28 text-white/5" />
              <p className="relative text-lg font-bold text-canvas">{h.text[locale]}</p>
              <div className="relative mt-5">
                <Button href={links.whatsapp()} external variant="sage" icon={<WhatsappIcon size={18} />}>
                  {ui.common.chatWhatsapp}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal variant="depth" className="mt-12 lg:mt-14">
          <FaqExplorer items={list} />
        </Reveal>
      </div>
    </section>
  );
}
