import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { BeforeAfterView } from "@/components/pages/BeforeAfterView";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/before-after", title: pages.beforeAfter.seoTitle[locale], description: pages.beforeAfter.seoDescription[locale] });
}

export default async function BeforeAfterPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <BeforeAfterView locale={locale} />;
}
