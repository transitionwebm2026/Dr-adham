import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { pages, videoCategories, videos } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { videoLabels } from "@/lib/labels";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { VideosGrid } from "@/components/sections/videos/VideosGrid";
import { Ambient } from "@/components/ui/Decor";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/videos", title: pages.videos.seoTitle[locale], description: pages.videos.seoDescription[locale] });
}

export default async function VideosPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const ui = getUI(locale);
  const p = pages.videos;

  return (
    <>
      <PageHero
        locale={locale}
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
              categoryLabel: videoCategories[v.category][locale],
              duration: v.duration,
              title: v.title[locale],
              source: v.source,
            }))}
            filters={Object.entries(videoCategories).map(([key, label]) => ({ key, label: label[locale] }))}
            allLabel={ui.common.all}
            labels={videoLabels(locale)}
          />
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
