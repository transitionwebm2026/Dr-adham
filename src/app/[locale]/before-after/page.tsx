import type { Metadata } from "next";
import { Info } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { beforeAfter, pages } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { BeforeAfterCard } from "@/components/sections/BeforeAfterCard";
import { Ambient } from "@/components/ui/Decor";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/before-after", title: pages.beforeAfter.seoTitle[locale], description: pages.beforeAfter.seoDescription[locale] });
}

export default async function BeforeAfterPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const ui = getUI(locale);
  const p = pages.beforeAfter;
  const [lead, ...rest] = beforeAfter;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={p.eyebrow[locale]}
        title={p.title[locale]}
        subtitle={p.subtitle[locale]}
        icon="scan"
        crumbs={[
          { name: ui.common.home, path: "/" },
          { name: ui.nav.beforeAfter, path: "/before-after" },
        ]}
      />

      <section className="section relative isolate overflow-hidden">
        <Ambient className="-z-10" />
        <div className="container-x">
          {/* featured case: wide, with its text beside it */}
          <Reveal variant="depth">
            <BeforeAfterCard item={lead} locale={locale} feature />
          </Reveal>

          <RevealGroup className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10" stagger={0.12}>
            {rest.map((c, i) => (
              <RevealItem key={c.id} variant="stack" className={i % 3 === 1 ? "lg:translate-y-10" : undefined}>
                <BeforeAfterCard item={c} locale={locale} />
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-20 flex justify-center lg:mt-24">
            <p className="glass-slab inline-flex max-w-2xl items-start gap-3 rounded-[1.5rem] px-6 py-4 text-plum-700">
              <Info aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" />
              {ui.common.resultsNote}
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection locale={locale} />
    </>
  );
}
