import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { AboutView } from "@/components/pages/AboutView";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/about", title: pages.about.seoTitle[locale], description: pages.about.seoDescription[locale] });
}

export default async function AboutPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <AboutView locale={locale} />;
}
