"use client";

import type { Locale } from "@/i18n/config";
import { useCmsData } from "@/hooks/useCmsData";
import { JsonLd, physicianLd } from "@/lib/seo";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { IntroVideo } from "@/components/sections/home/IntroVideo";
import { Stats } from "@/components/sections/Stats";
import { BeforeAfterPreview } from "@/components/sections/home/BeforeAfterPreview";
import { FeaturedServices } from "@/components/sections/home/FeaturedServices";
import { WhyChoose } from "@/components/sections/home/WhyChoose";
import { Journey } from "@/components/sections/home/Journey";
import { ReviewsPreview } from "@/components/sections/home/ReviewsPreview";
import { VideosPreview } from "@/components/sections/home/VideosPreview";
import { ArticlesPreview } from "@/components/sections/home/ArticlesPreview";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export function HomeView({ locale }: { locale: Locale }) {
  const { headings: h, whyPoints, journey, faqs } = useCmsData();
  const homeFaqs = faqs.filter((f) => f.home);
  return (
    <>
      <JsonLd data={physicianLd(locale)} />
      <HomeHero locale={locale} />
      <IntroVideo locale={locale} />
      <Stats locale={locale} />
      <BeforeAfterPreview locale={locale} />
      <FeaturedServices locale={locale} />
      <WhyChoose locale={locale} points={whyPoints} eyebrow={h.why.eyebrow[locale]} title={h.why.title[locale]} text={h.why.text[locale]} />
      <Journey locale={locale} steps={journey} eyebrow={h.journey.eyebrow[locale]} title={h.journey.title[locale]} text={h.journey.text[locale]} />
      <ReviewsPreview locale={locale} />
      <VideosPreview locale={locale} />
      <ArticlesPreview locale={locale} />
      <FAQSection locale={locale} items={homeFaqs.length ? homeFaqs : faqs.slice(0, 4)} />
      <CTASection locale={locale} page="home" />
    </>
  );
}
