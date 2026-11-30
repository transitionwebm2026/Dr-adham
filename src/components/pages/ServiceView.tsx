"use client";

import Link from "next/link";
import { ArrowUpRight, CircleCheck, Clock, Info, Sparkles, Syringe, Timer } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { JsonLd, procedureLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { NotFoundBlock } from "@/components/pages/NotFoundBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Visual } from "@/components/ui/Visual";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Ambient } from "@/components/ui/Decor";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ScrollTilt } from "@/components/motion/ScrollTilt";
import { pad2 } from "@/lib/utils";

export function ServiceView({ locale, slug }: { locale: Locale; slug: string }) {
  const { services, headings } = useCmsData();
  const links = useLinks(locale);
  const ui = getUI(locale);
  const s = services.find((x) => x.slug === slug);
  if (!s) return <NotFoundBlock locale={locale} backPath="/services" label={ui.nav.services} />;
  const h = headings.serviceDetail;
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const facts = [
    { icon: Clock, label: h.duration[locale], value: s.facts.duration[locale] },
    { icon: Syringe, label: h.anesthesia[locale], value: s.facts.anesthesia[locale] },
    { icon: Timer, label: h.recoveryTime[locale], value: s.facts.recovery[locale] },
  ];

  return (
    <>
      <JsonLd data={procedureLd(s, locale)} />
      <PageHero
        locale={locale}
        image={s.image}
        eyebrow={ui.nav.services}
        title={s.title[locale]}
        subtitle={s.short[locale]}
        icon={s.icon}
        crumbs={[
          { name: ui.common.home, path: "/" },
          { name: ui.nav.services, path: "/services" },
          { name: s.title[locale], path: `/services/${s.slug}` },
        ]}
      />

      {/* Overview + quick facts */}
      <section className="section relative isolate">
        <Ambient className="-z-10" />
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={h.overview[locale]} title={s.title[locale]} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-loose text-plum-700">{s.overview[locale]}</p>
            </Reveal>
            <ScrollTilt rotate={16} className="mt-10">
              <div className="glass-slab overflow-hidden rounded-[2rem] p-2.5">
                <div className="aspect-[16/9] overflow-hidden rounded-[1.6rem]">
                  <Visual src={s.image} alt={s.title[locale]} icon={s.icon} tone="mix" />
                </div>
              </div>
            </ScrollTilt>
          </div>
          <aside className="lg:col-span-5">
            <Reveal variant="tilt" className="lg:sticky lg:top-28">
              <div className="surface-dark edge relative overflow-hidden rounded-[2.25rem] p-7 sm:p-9">
                <div aria-hidden className="absolute inset-0 grid-lines opacity-50" />
                <p className="relative text-sm font-extrabold uppercase tracking-[0.2em] text-sage-300">{h.facts[locale]}</p>
                <ul className="relative mt-6 grid gap-3">
                  {facts.map(({ icon: I, label, value }) => (
                    <li key={label} className="glass-slab-dark flex items-center gap-4 rounded-2xl p-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sage-300 text-plum-900">
                        <I className="size-5" />
                      </span>
                      <span>
                        <span className="block text-sm text-canvas/60">{label}</span>
                        <span className="block font-extrabold text-canvas">{value}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="relative mt-7 flex flex-wrap gap-3">
                  <Button href={href(locale, "/contact")} variant="sage">
                    {ui.common.bookNow}
                  </Button>
                  <Button
                    href={links.whatsapp(`${s.title[locale]} — ${ui.form.msgTitle}`)}
                    external
                    variant="light"
                    icon={<WhatsappIcon size={18} />}
                  >
                    {ui.common.whatsapp}
                  </Button>
                </div>
                <p className="relative mt-6 flex gap-2 text-sm text-canvas/55">
                  <Info className="mt-0.5 size-4 shrink-0" />
                  {h.note[locale]}
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Indications */}
      <section className="section relative pt-0">
        <div className="container-x">
          <SectionHeading eyebrow={s.title[locale]} title={h.indications[locale]} />
          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2" stagger={0.08}>
            {s.indications.map((it, i) => (
              <RevealItem key={i}>
                <div className="group glass-slab flex h-full items-center gap-4 rounded-[1.6rem] p-5 transition-transform duration-500 hover:-translate-y-1">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <CircleCheck className="size-6" />
                  </span>
                  <p className="text-lg font-bold text-plum-800">{it[locale]}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Procedures under this specialty (managed in the dashboard) */}
      {s.procedures.length > 0 && (
        <section className="section relative pt-0">
          <div className="container-x">
            <SectionHeading eyebrow={s.title[locale]} title={h.procedures[locale]} />
            <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
              {s.procedures.map((p, i) => (
                <RevealItem key={p.id} variant="stack">
                  <TiltCard max={5} className="glass-slab h-full overflow-hidden rounded-[1.9rem] p-2.5">
                    <div className="aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                      <Visual src={p.image} alt={p.title[locale]} icon={s.icon} tone={i % 2 ? "plum" : "teal"} />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-extrabold text-plum-900">{p.title[locale]}</h3>
                      <p className="mt-2 text-plum-600">{p.text[locale]}</p>
                    </div>
                  </TiltCard>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      {/* Steps */}
      <section className="surface-dark section relative isolate overflow-hidden">
        <Ambient tone="dark" className="-z-10" />
        <div className="container-x">
          <SectionHeading eyebrow={s.title[locale]} title={h.steps[locale]} dark />
          <div className="relative mt-14">
            <div aria-hidden className="absolute inset-x-0 top-7 hidden h-px bg-gradient-to-r from-sage-300/0 via-sage-300/50 to-sage-300/0 lg:block" />
            <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
              {s.steps.map((st, i) => (
                <RevealItem key={i}>
                  <div className="relative z-10 grid size-14 place-items-center rounded-full border border-sage-300/40 bg-plum-900 text-lg font-black text-sage-200 shadow-[0_0_0_8px_rgb(var(--c-plum))]">
                    {pad2(i + 1)}
                  </div>
                  <div className="glass-slab-dark mt-6 rounded-[1.6rem] p-6">
                    <h3 className="text-xl font-extrabold text-canvas">{st.title[locale]}</h3>
                    <p className="mt-3 text-canvas/70">{st.text[locale]}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Recovery + benefits */}
      <section className="section relative">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={h.recoveryTime[locale]} title={h.recovery[locale]} />
            <ol className="relative mt-10 grid gap-4 border-s-2 border-dashed border-sage-300 ps-8">
              {s.recovery.map((r, i) => (
                <li key={i} className="relative">
                  <span aria-hidden className="absolute -start-[2.65rem] top-5 size-4 rounded-full border-4 border-canvas bg-brand-600 shadow-[0_0_0_4px_rgb(var(--c-brand-deep)/0.2)]" />
                  <Reveal delay={i * 0.08}>
                    <div className="glass-slab rounded-[1.4rem] p-5">
                      <p className="text-sm font-black text-brand-700">{r.time[locale]}</p>
                      <p className="mt-1.5 text-plum-700">{r.text[locale]}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading eyebrow={s.title[locale]} title={h.benefits[locale]} />
            <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2" stagger={0.1}>
              {s.benefits.map((b, i) => (
                <RevealItem key={i}>
                  <TiltCard max={6} className="glass-slab h-full rounded-[1.6rem] p-6">
                    <Sparkles className="size-7 text-brand-600" />
                    <p className="mt-5 text-lg font-extrabold text-plum-900">{b[locale]}</p>
                  </TiltCard>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <FAQSection locale={locale} items={s.faqs} title={h.faqs[locale]} />

      {/* Related */}
      <section className="section relative pt-0">
        <div className="container-x">
          <SectionHeading eyebrow={ui.nav.services} title={h.related[locale]} />
          <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.1}>
            {related.map((r) => (
              <RevealItem key={r.slug}>
                <Link
                  href={links.service(r.slug)}
                  className="group glass-slab flex h-full items-start gap-4 rounded-[1.75rem] p-6 transition-transform duration-500 hover:-translate-y-1.5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-600 text-white transition-transform duration-500 group-hover:-rotate-12">
                    <Icon name={r.icon} size={22} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-lg font-extrabold text-plum-900">{r.title[locale]}</span>
                    <span className="mt-1.5 block text-sm text-plum-600">{r.short[locale]}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-brand-600 transition-transform duration-500 group-hover:rotate-45 rtl:-scale-x-100" />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CTASection locale={locale} page="services" />
    </>
  );
}
