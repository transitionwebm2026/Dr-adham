"use client";

import type { Locale } from "@/i18n/config";
import type { Article } from "@/data/articles";
import { ArticleCard } from "@/components/sections/ArticleCard";

/** Magazine layout: a lead story, then a uniform grid of the rest. */
export function ArticlesEditorial({ locale, articles, featuredLabel }: { locale: Locale; articles: Article[]; featuredLabel: string }) {
  const lead = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a.slug !== lead.slug);

  return (
    <>
      <div data-reveal="tilt" className="relative">
        <span className="absolute -top-3 end-6 z-10 rounded-full bg-plum-900 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-sage-200">
          {featuredLabel}
        </span>
        <ArticleCard article={lead} locale={locale} layout="feature" index={0} />
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((a, i) => (
          <div key={a.slug} data-reveal="tilt" style={{ ["--rd" as string]: `${(i % 3) * 0.08}s` }}>
            <ArticleCard article={a} locale={locale} layout="card" index={i + 1} />
          </div>
        ))}
      </div>
    </>
  );
}
