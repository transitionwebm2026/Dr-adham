import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { VideosView } from "@/components/pages/VideosView";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/videos", title: pages.videos.seoTitle[locale], description: pages.videos.seoDescription[locale] });
}

export default async function VideosPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <VideosView locale={locale} />;
}
