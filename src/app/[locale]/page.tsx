import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { HomeView } from "@/components/pages/HomeView";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/", title: pages.home.seoTitle[locale], description: pages.home.seoDescription[locale] });
}

export default async function HomePage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <HomeView locale={locale} />;
}
