import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { ArticlesView } from "@/components/pages/ArticlesView";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/articles", title: pages.articles.seoTitle[locale], description: pages.articles.seoDescription[locale] });
}

export default async function ArticlesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <ArticlesView locale={locale} />;
}
