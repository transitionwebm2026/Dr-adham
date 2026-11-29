import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { articles, headings, pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ArticlesEditorial } from "@/components/sections/articles/ArticlesEditorial";
import { Ambient } from "@/components/ui/Decor";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/articles", title: pages.articles.seoTitle[locale], description: pages.articles.seoDescription[locale] });
}

export default async function ArticlesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const ui = getUI(locale);
  const p = pages.articles;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={p.eyebrow[locale]}
        title={p.title[locale]}
        subtitle={p.subtitle[locale]}
        icon="layers"
        crumbs={[
          { name: ui.common.home, path: "/" },
          { name: ui.nav.articles, path: "/articles" },
        ]}
      />
      <section className="section relative isolate">
        <Ambient className="-z-10" />
        <div className="container-x">
          <ArticlesEditorial locale={locale} articles={articles} allLabel={ui.common.all} featuredLabel={headings.article.featured[locale]} />
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
