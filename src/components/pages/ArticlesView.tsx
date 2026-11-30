"use client";

import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData } from "@/hooks/useCmsData";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ArticlesEditorial } from "@/components/sections/articles/ArticlesEditorial";
import { Ambient } from "@/components/ui/Decor";

export function ArticlesView({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { pages, articles, headings } = useCmsData();
  const p = pages.articles;

  return (
    <>
      <PageHero
        locale={locale}
        image={p.heroImage}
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
      <CTASection locale={locale} page="articles" />
    </>
  );
}
