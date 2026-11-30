import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { ServicesView } from "@/components/pages/ServicesView";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/services", title: pages.services.seoTitle[locale], description: pages.services.seoDescription[locale] });
}

export default async function ServicesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <ServicesView locale={locale} />;
}
