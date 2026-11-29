import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { pages, reviews } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ReviewCard } from "@/components/sections/ReviewCard";
import { reviewViews } from "@/components/sections/home/ReviewsPreview";
import { Ambient, Stars } from "@/components/ui/Decor";
import { Reveal } from "@/components/motion/Reveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/reviews", title: pages.reviews.seoTitle[locale], description: pages.reviews.seoDescription[locale] });
}

export default async function ReviewsPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const ui = getUI(locale);
  const p = pages.reviews;
  const list = reviewViews(locale);
  const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={p.eyebrow[locale]}
        title={p.title[locale]}
        subtitle={p.subtitle[locale]}
        icon="heart"
        crumbs={[
          { name: ui.common.home, path: "/" },
          { name: ui.nav.reviews, path: "/reviews" },
        ]}
        meta={
          <div className="glass-slab-dark inline-flex items-center gap-4 rounded-3xl px-5 py-3">
            <span className="text-3xl font-black text-canvas" dir="ltr">
              {avg.toFixed(1)}
            </span>
            <Stars count={Math.round(avg)} />
            <span className="text-sm font-semibold text-canvas/60" dir="ltr">
              ({reviews.length})
            </span>
          </div>
        }
      />

      <section className="section relative isolate">
        <Ambient className="-z-10" />
        <div className="container-x columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {list.map((r, i) => (
            <Reveal key={i} variant="tilt" delay={(i % 3) * 0.08} className="break-inside-avoid">
              <ReviewCard review={r} large={i % 4 === 0} dark={i % 4 === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection locale={locale} />
    </>
  );
}
