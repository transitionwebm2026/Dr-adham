"use client";

import { Phone, ScanLine, ShieldCheck, Sparkles } from "lucide-react";
import { href, formatNumber, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { Button } from "@/components/ui/Button";
import { Ambient, ArcMotif } from "@/components/ui/Decor";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { HeroStage } from "./HeroStage";

/** Splits a string into CSS-animated words (paints immediately → good LCP). */
function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="word" style={{ ["--i" as string]: i + offset }}>
            {w}
          </span>{" "}
        </span>
      ))}
    </>
  );
}

export function HomeHero({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { pages, site, stats } = useCmsData();
  const links = useLinks(locale);
  const p = pages.home;
  const years = stats[0] ?? { value: 0, suffix: "", label: { ar: "", en: "" } };
  const portrait = p.heroImage || site.portrait;

  return (
    <section className="surface-dark relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 lg:pt-28">
      {portrait && (
        <>
          {/* the doctor, full width of the hero (object-cover / centred); text stays on the start side */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portrait} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 size-full object-cover [object-position:50%_28%]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-plum-950/90 via-plum-950/55 to-plum-950/25 lg:hidden" />
          <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-plum-950/90 via-plum-950/55 via-[45%] to-transparent to-[72%] rtl:bg-gradient-to-l lg:block" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-gradient-to-t from-plum-950/70 to-transparent" />
        </>
      )}
      <Ambient tone="dark" className="-z-10" />

      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className={portrait ? "lg:col-span-5" : "lg:col-span-6"}>
          {p.eyebrow[locale] && (
            <p className="fade-up mb-5 inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-sm font-bold text-sage-300" style={{ ["--d" as string]: "0ms" }}>
              {p.eyebrow[locale]}
            </p>
          )}
          <h1 className="display text-[clamp(1.75rem,3.8vw,3.2rem)] text-canvas [perspective:800px]">
            <Words key={p.title[locale]} text={p.title[locale] || site.name[locale]} />
          </h1>

          <p className="fade-up mt-6 max-w-xl text-lg text-canvas/75 sm:text-xl" style={{ ["--d" as string]: "420ms" }}>
            {p.subtitle[locale]}
          </p>

          <div className="fade-up mt-9 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "560ms" }}>
            <Button href={href(locale, "/contact")} variant="sage" size="lg">
              {p.primaryBtn[locale] || ui.common.bookNow}
            </Button>
            <Button href={href(locale, "/services")} variant="light" size="lg">
              {p.secondaryBtn[locale] || ui.common.ourServices}
            </Button>
          </div>

          <div className="fade-up mt-10 flex flex-wrap items-center gap-4" style={{ ["--d" as string]: "700ms" }}>
            <a
              href={links.tel}
              className="group glass-slab-dark inline-flex h-12 items-center gap-3 rounded-full pe-5 ps-1.5 text-canvas transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="relative grid size-9 place-items-center rounded-full bg-brand-600">
                <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-500" />
                <Phone className="relative size-4" />
              </span>
              <span dir="ltr" className="font-extrabold tracking-wide">
                {site.phone.display}
              </span>
            </a>
            <span aria-hidden className="hidden h-8 w-px bg-white/15 sm:block" />
            <SocialLinks />
          </div>
        </div>

        {/* 3D stage (only while no hero photo has been uploaded) */}
        {!portrait && (
        <div className="fade-up lg:col-span-6" style={{ ["--d" as string]: "300ms" }}>
          <HeroStage>
            {/* orbit rings */}
            <div className="absolute inset-0 [transform:translateZ(-80px)]">
              <ArcMotif draw className="size-full animate-spin-slow" strokeClass="stroke-sage-300/45" />
            </div>
            <div aria-hidden className="absolute inset-[12%] rounded-full border border-dashed border-sage-300/20 [transform:translateZ(-40px)]" />

            {/* portrait / mark frame */}
            <div className="absolute inset-[16%] [transform:translateZ(40px)]">
              <div className="glass-slab-dark relative size-full overflow-hidden rounded-[2.75rem] [transform:rotateY(-8deg)_rotateX(4deg)]">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_35%,rgb(var(--c-glow)/0.5),transparent_70%)]" />
                {portrait ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={portrait} alt={site.name[locale]} width={640} height={640} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src="/brand/logo-mark-light.png"
                    alt={site.name[locale]}
                    width={320}
                    height={320}
                    fetchPriority="high"
                    className="absolute inset-[12%] size-[76%] object-contain opacity-95 lg:drop-shadow-[0_0_30px_rgb(var(--c-accent)/0.4)]"
                  />
                )}
                {/* CBCT scan line */}
                <div aria-hidden className="absolute inset-x-0 top-0 h-full animate-[scan_4.5s_ease-in-out_infinite]">
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-sage-200 to-transparent shadow-[0_0_24px_4px_rgb(var(--c-accent)/0.5)]" />
                </div>
                <div aria-hidden className="absolute inset-0 grid-lines opacity-40" />
              </div>
            </div>

            {/* floating glass chips (each at its own depth) */}
            <div className="absolute start-[-2%] top-[14%] [transform:translateZ(120px)]">
              <div className="glass-slab-dark flex animate-float items-center gap-3 rounded-2xl py-2.5 pe-5 ps-2.5">
                <span className="orb orb-on size-11">
                  <Sparkles className="size-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-2xl font-black text-canvas">
                    {formatNumber(years.value, locale)}
                    {years.suffix}
                  </span>
                  <span className="text-xs font-semibold text-canvas/65">{years.label[locale]}</span>
                </span>
              </div>
            </div>

            <div className="absolute bottom-[12%] end-[-4%] [transform:translateZ(150px)]">
              <div className="glass-slab-dark flex animate-float items-center gap-3 rounded-2xl py-2.5 pe-5 ps-2.5 [animation-delay:-3s]">
                <span className="orb orb-dark size-11">
                  <ScanLine className="size-5" />
                </span>
                <span className="text-sm font-bold text-canvas">{locale === "ar" ? "تخطيط رقمي 3D" : "3D digital planning"}</span>
              </div>
            </div>

            <div className="absolute bottom-[2%] start-[10%] [transform:translateZ(90px)]">
              <div className="glass-slab-dark flex animate-float items-center gap-2 rounded-full px-4 py-2.5 [animation-delay:-5s]">
                <ShieldCheck className="size-4 text-sage-300" />
                <span className="text-xs font-bold text-canvas/85">{locale === "ar" ? "أعلى معايير الأمان" : "Highest safety standards"}</span>
              </div>
            </div>
          </HeroStage>
        </div>
        )}
      </div>

      {/* scroll cue */}
      <div aria-hidden className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-canvas/40 rtl:translate-x-1/2 md:flex">
        <span className="grid h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
          <span className="block size-1.5 rounded-full bg-sage-300 animate-[scroll-dot_1.8s_ease-in-out_infinite]" />
        </span>
        {ui.common.scroll}
      </div>
    </section>
  );
}
