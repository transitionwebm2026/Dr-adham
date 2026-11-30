import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getService, services, site } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { ServiceView } from "@/components/pages/ServiceView";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = getService(slug);
  if (!isLocale(locale) || !s) return {};
  return pageMetadata({
    locale,
    path: `/services/${slug}`,
    title: `${s.title[locale]} | ${site.name[locale]}`,
    description: s.short[locale] + " " + s.overview[locale].slice(0, 90) + "…",
  });
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  return <ServiceView locale={locale as Locale} slug={slug} />;
}
