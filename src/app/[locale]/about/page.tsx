import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { certificates, headings, pages, site, timeline } from "@/data/content";
import { pageMetadata, JsonLd, physicianLd } from "@/lib/seo";
import { videoLabels } from "@/lib/labels";
import { PageHero } from "@/components/sections/PageHero";
import { DoctorMessage } from "@/components/sections/about/DoctorMessage";
import { Timeline } from "@/components/sections/about/Timeline";
import { FullVideo } from "@/components/sections/about/FullVideo";
import { Expertise } from "@/components/sections/about/Expertise";
import { Certificates } from "@/components/sections/about/Certificates";
import { Stats } from "@/components/sections/Stats";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Ambient } from "@/components/ui/Decor";
import { Reveal } from "@/components/motion/Reveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/about", title: pages.about.seoTitle[locale], description: pages.about.seoDescription[locale] });
}

export default async function AboutPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const ui = getUI(locale);
  const p = pages.about;
  const h = headings;

  return (
    <>
      <JsonLd data={physicianLd(locale)} />
      <PageHero
        locale={locale}
        eyebrow={p.eyebrow[locale]}
        title={p.title[locale]}
        subtitle={p.subtitle[locale]}
        icon="stethoscope"
        crumbs={[
          { name: ui.common.home, path: "/" },
          { name: ui.nav.about, path: "/about" },
        ]}
      />

      <DoctorMessage locale={locale} />

      {/* not .section: that class sets content-visibility:auto, and the stacked timeline panels rely on position: sticky */}
      <section className="relative py-[clamp(4.5rem,9vw,8rem)]">
        <div className="container-x">
          <SectionHeading eyebrow={h.timeline.eyebrow[locale]} title={h.timeline.title[locale]} align="center" />
          <Timeline locale={locale} items={timeline} stageLabel={ui.common.stage} />
        </div>
      </section>

      <FullVideo source={site.introVideo} title={h.fullVideo.title[locale]} eyebrow={h.fullVideo.eyebrow[locale]} labels={videoLabels(locale)} />

      <Expertise locale={locale} />

      <section className="section relative isolate overflow-hidden">
        <Ambient className="-z-10" />
        <div className="container-x">
          <SectionHeading eyebrow={h.certificates.eyebrow[locale]} title={h.certificates.title[locale]} align="center" />
          <Reveal variant="depth" delay={0.1}>
            <Certificates locale={locale} items={certificates} viewLabel={ui.common.viewCertificate} closeLabel={ui.common.close} />
          </Reveal>
        </div>
      </section>

      <Stats locale={locale} eyebrow={h.achievements.eyebrow[locale]} title={h.achievements.title[locale]} />

      <CTASection locale={locale} />
    </>
  );
}
