"use client";

import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData } from "@/hooks/useCmsData";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesBento } from "@/components/sections/services/ServicesBento";
import { Protocol } from "@/components/sections/services/Protocol";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export function ServicesView({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { pages, faqs } = useCmsData();
  const p = pages.services;

  return (
    <>
      <PageHero
        locale={locale}
        image={p.heroImage}
        eyebrow={p.eyebrow[locale]}
        title={p.title[locale]}
        subtitle={p.subtitle[locale]}
        icon="scanFace"
        crumbs={[
          { name: ui.common.home, path: "/" },
          { name: ui.nav.services, path: "/services" },
        ]}
      />
      <ServicesBento locale={locale} />
      <Protocol locale={locale} />
      <FAQSection locale={locale} items={faqs} />
      <CTASection locale={locale} page="services" />
    </>
  );
}
