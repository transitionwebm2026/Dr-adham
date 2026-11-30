import type { Metadata } from "next";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { BySlug } from "@/components/pages/BySlug";

type Props = { params: Promise<{ locale: string }> };

// content opened through ?slug= is client-rendered: keep it out of the index (the pre-rendered pages carry the SEO)
export const metadata: Metadata = { robots: { index: false, follow: true } };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function ServiceBySlugPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  return <BySlug locale={locale as Locale} kind="service" />;
}
