"use client";

import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData } from "@/hooks/useCmsData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Ambient } from "@/components/ui/Decor";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ArticleCard } from "@/components/sections/ArticleCard";

export function ArticlesPreview({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { headings, articles } = useCmsData();
  const h = headings.articles;
  const featured = articles.filter((a) => a.home);
  const [lead, ...rest] = (featured.length ? featured : articles).slice(0, 3);
  if (!lead) return null;

  return (
    <section className="section surface-dark relative isolate overflow-hidden">
      <Ambient tone="dark" className="-z-10" />
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={h.eyebrow[locale]} title={h.title[locale]} text={h.text[locale]} dark />
          <Reveal className="shrink-0">
            <Button href={href(locale, "/articles")} variant="light">
              {ui.common.allArticles}
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal variant="depth" className="lg:col-span-7">
            <ArticleCard article={lead} locale={locale} layout="card" index={0} dark className="[&_h3]:text-2xl sm:[&_h3]:text-3xl" />
          </Reveal>
          <div className="grid gap-6 lg:col-span-5">
            {rest.map((a, i) => (
              <Reveal key={a.slug} variant="slide" delay={0.14 * (i + 1)}>
                <ArticleCard article={a} locale={locale} layout="row" index={i + 1} dark />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
