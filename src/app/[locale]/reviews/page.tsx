import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { ReviewsView } from "@/components/pages/ReviewsView";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/reviews", title: pages.reviews.seoTitle[locale], description: pages.reviews.seoDescription[locale] });
}

export default async function ReviewsPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <ReviewsView locale={locale} />;
}
