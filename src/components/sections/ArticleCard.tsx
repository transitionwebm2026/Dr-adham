"use client";

import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { formatDate, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import type { Article } from "@/data/articles";
import { useLinks } from "@/hooks/useCmsData";
import { Visual } from "@/components/ui/Visual";
import { cn } from "@/lib/utils";

const tones = ["teal", "plum", "mix", "sage"] as const;

/** Editorial article card. `layout="feature"` = large horizontal lead card. */
export function ArticleCard({
  article,
  locale,
  index = 0,
  layout = "card",
  className,
  dark = false,
}: {
  article: Article;
  locale: Locale;
  index?: number;
  layout?: "card" | "feature" | "row";
  className?: string;
  /** for dark sections */
  dark?: boolean;
}) {
  const ui = getUI(locale);
  const links = useLinks(locale);
  const feature = layout === "feature";
  const row = layout === "row";

  return (
    <article
      className={cn(
        "group relative flex h-full overflow-hidden rounded-[2rem] p-2.5 transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1.5",
        dark ? "glass-slab-dark" : "glass-slab",
        feature ? "flex-col lg:flex-row" : row ? "flex-col sm:flex-row" : "flex-col",
        className,
      )}
    >
      <span aria-hidden className="sheen" />
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-[1.6rem]",
          feature ? "aspect-[16/10] lg:aspect-auto lg:w-[55%]" : row ? "aspect-[16/10] sm:aspect-auto sm:w-[42%]" : "aspect-[16/10]",
        )}
      >
        <div className="size-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.07] group-hover:rotate-[0.5deg]">
          <Visual src={article.image} alt={article.title[locale]} tone={tones[index % tones.length]} icon={feature ? "sparkles" : undefined} />
        </div>
        <span className="absolute start-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-brand-700 backdrop-blur">
          {article.category[locale]}
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col p-4 sm:p-5", feature && "lg:p-10")}>
        <div className={cn("flex items-center gap-3 text-sm font-semibold", dark ? "text-canvas/60" : "text-plum-500")}>
          <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
          <span className="size-1 rounded-full bg-sage-500" />
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {article.readMinutes} {ui.common.minRead}
          </span>
        </div>
        <h3 className={cn("mt-3 font-extrabold leading-snug", dark ? "text-canvas" : "text-plum-900", feature ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl")}>
          <Link
            href={links.article(article.slug)}
            className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-bottom bg-no-repeat transition-[background-size] duration-700 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_2px] after:absolute after:inset-0 after:content-['']"
          >
            {article.title[locale]}
          </Link>
        </h3>
        {feature && (
          <p className={cn("mt-3 line-clamp-3 text-lg font-medium leading-relaxed", dark ? "text-canvas/70" : "text-plum-600/90")}>
            {article.excerpt[locale]}
          </p>
        )}
        {row && <p className={cn("mt-3 line-clamp-3", dark ? "text-canvas/70" : "text-plum-600")}>{article.excerpt[locale]}</p>}
        <span className={cn("mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold", dark ? "text-sage-300" : "text-brand-700")}>
          {ui.common.readMore}
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
