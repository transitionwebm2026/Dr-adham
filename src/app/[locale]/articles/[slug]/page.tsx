import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { articles, getArticle, site } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { ArticleView } from "@/components/pages/ArticleView";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = getArticle(slug);
  if (!isLocale(locale) || !a) return {};
  return pageMetadata({
    locale,
    path: `/articles/${slug}`,
    title: `${a.title[locale]} | ${site.shortName[locale]}`,
    description: a.excerpt[locale],
    type: "article",
    publishedTime: a.date,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  return <ArticleView locale={locale as Locale} slug={slug} />;
}
