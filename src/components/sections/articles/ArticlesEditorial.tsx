"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Article } from "@/data/articles";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { cn } from "@/lib/utils";

/** Magazine layout: a lead story, category filter, then an asymmetric bento of the rest. */
export function ArticlesEditorial({ locale, articles, allLabel, featuredLabel }: { locale: Locale; articles: Article[]; allLabel: string; featuredLabel: string }) {
  const [filter, setFilter] = useState<string>("all");
  const lead = articles.find((a) => a.featured) ?? articles[0];
  const categories = Array.from(new Map(articles.map((a) => [a.category.en, a.category])).values());
  const rest = filter === "all" ? articles.filter((a) => a.slug !== lead.slug) : articles.filter((a) => a.category.en === filter);

  return (
    <>
      {filter === "all" && (
        <div data-reveal="tilt" className="relative">
          <span className="absolute -top-3 end-6 z-10 rounded-full bg-plum-900 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-sage-200">
            {featuredLabel}
          </span>
          <ArticleCard article={lead} locale={locale} layout="feature" index={0} />
        </div>
      )}

      <div role="tablist" className="glass mx-auto mt-14 flex w-fit max-w-full flex-wrap justify-center gap-1.5 rounded-[1.75rem] p-1.5">
        {[{ key: "all", label: allLabel }, ...categories.map((c) => ({ key: c.en, label: c[locale] }))].map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={filter === c.key}
            onClick={() => setFilter(c.key)}
            className={cn(
              "h-10 rounded-full px-5 text-sm font-extrabold transition-all duration-500",
              filter === c.key ? "btn btn-primary" : "text-plum-700 hover:bg-white/70",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div key={filter} className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((a, i) => {
          const wide = i % 5 === 0;
          return (
            <div key={a.slug} data-reveal="tilt" style={{ ["--rd" as string]: `${(i % 3) * 0.08}s` }} className={cn(wide && "md:col-span-2")}>
              <ArticleCard article={a} locale={locale} layout={wide ? "row" : "card"} index={i + 1} />
            </div>
          );
        })}
      </div>
    </>
  );
}
