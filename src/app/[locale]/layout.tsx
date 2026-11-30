import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { dirOf, isLocale, locales } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { site } from "@/data/site";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CmsProvider } from "@/cms/CmsProvider";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#281b2a",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    metadataBase: new URL(site.url),
    applicationName: site.name[locale],
    authors: [{ name: site.name[locale] }],
    creator: site.name[locale],
    formatDetection: { telephone: true },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUI(locale);

  return (
    <html lang={locale} dir={dirOf(locale)} className={cairo.variable}>
      <body>
        <a
          href="#main"
          className="fixed start-3 top-3 z-[100] -translate-y-24 rounded-full bg-brand-600 px-5 py-3 font-bold text-white transition-transform focus:translate-y-0"
        >
          {ui.nav.skip}
        </a>
        <CmsProvider>
          <Navbar locale={locale} ui={ui.nav} />
          <main id="main">{children}</main>
          <Footer locale={locale} />
          <FloatingActions locale={locale} />
        </CmsProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
