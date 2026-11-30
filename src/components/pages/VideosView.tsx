"use client";

import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData } from "@/hooks/useCmsData";
import { videoLabels } from "@/lib/labels";
import { categoryLabel, videoFilters } from "@/lib/views";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { VideosGrid } from "@/components/sections/videos/VideosGrid";
import { Ambient } from "@/components/ui/Decor";

export function VideosView({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { pages, videos } = useCmsData();
  const p = pages.videos;
  // only categories that are actually in use get a filter chip
  const known = videoFilters(locale);
  const used = new Set(videos.map((v) => v.category));
  const filters = [...known.filter((f) => used.has(f.key)), ...Array.from(used).filter((c) => !known.some((f) => f.key === c)).map((c) => ({ key: c, label: c }))];

  return (
    <>
      <PageHero
        locale={locale}
        image={p.heroImage}
        eyebrow={p.eyebrow[locale]}
        title={p.title[locale]}
        subtitle={p.subtitle[locale]}
        icon="sparkles"
        crumbs={[
          { name: ui.common.home, path: "/" },
          { name: ui.nav.videos, path: "/videos" },
        ]}
      />
      <section className="section relative isolate">
        <Ambient className="-z-10" />
        <div className="container-x">
          <VideosGrid
            videos={videos.map((v) => ({
              id: v.id,
              category: v.category,
              categoryLabel: categoryLabel(v.category, locale),
              duration: v.duration,
              title: v.title[locale],
              source: v.source,
              landscape: v.orientation === "landscape",
            }))}
            filters={filters}
            allLabel={ui.common.all}
            labels={videoLabels(locale)}
          />
        </div>
      </section>
      <CTASection locale={locale} page="videos" />
    </>
  );
}
