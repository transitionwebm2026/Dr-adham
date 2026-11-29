import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { faqs, pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesBento } from "@/components/sections/services/ServicesBento";
import { Protocol } from "@/components/sections/services/Protocol";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/services", title: pages.services.seoTitle[locale], description: pages.services.seoDescription[locale] });
}

export default async function ServicesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const ui = getUI(locale);
  const p = pages.services;

  return (
    <>
      <PageHero
        locale={locale}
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
      <CTASection locale={locale} />
    </>
  );
}
