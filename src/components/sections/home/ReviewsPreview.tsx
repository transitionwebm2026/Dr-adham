"use client";

import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData } from "@/hooks/useCmsData";
import type { Review } from "@/cms/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Ambient, Stars } from "@/components/ui/Decor";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ReviewsDeck } from "./ReviewsDeck";

export const reviewViews = (reviews: Review[], locale: Locale) =>
  reviews.map((r) => ({
    name: r.name[locale],
    text: r.text[locale],
    rating: r.rating,
    service: r.procedure[locale],
  }));

export function ReviewsPreview({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { headings, reviews } = useCmsData();
  const h = headings.reviews;
  const avg = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 5;
  const featured = reviews.filter((r) => r.home);

  return (
    <section className="section relative isolate overflow-hidden">
      <Ambient className="-z-10" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={h.eyebrow[locale]} title={h.title[locale]} text={h.text[locale]} />
          <Reveal delay={0.15}>
            <div className="glass-slab mt-8 inline-flex items-center gap-4 rounded-3xl px-5 py-4">
              <span className="text-4xl font-black text-plum-900" dir="ltr">
                {avg.toFixed(1)}
              </span>
              <span>
                <Stars count={Math.round(avg)} />
                <span className="mt-1 block text-sm font-semibold text-plum-600">{h.eyebrow[locale]}</span>
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.25} className="mt-8">
            <Button href={href(locale, "/reviews")} variant="primary">
              {ui.common.allReviews}
            </Button>
          </Reveal>
        </div>
        <Reveal variant="tilt" className="lg:col-span-7 lg:ps-6">
          <ReviewsDeck reviews={reviewViews(featured.length ? featured : reviews.slice(0, 6), locale)} rtl={locale === "ar"} labels={{ prev: ui.common.prev, next: ui.common.next }} />
        </Reveal>
      </div>
    </section>
  );
}
