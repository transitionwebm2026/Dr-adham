import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { faqs, headings, journey, pages, whyPoints } from "@/data/content";
import { pageMetadata, JsonLd, physicianLd } from "@/lib/seo";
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

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/", title: pages.home.seoTitle[locale], description: pages.home.seoDescription[locale] });
}

export default async function HomePage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const h = headings;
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
      <FAQSection locale={locale} items={faqs.filter((f) => f.home)} />
      <CTASection locale={locale} />
    </>
  );
}
