import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { ContactView } from "@/components/pages/ContactView";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/contact", title: pages.contact.seoTitle[locale], description: pages.contact.seoDescription[locale] });
}

export default async function ContactPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <ContactView locale={locale} />;
}
