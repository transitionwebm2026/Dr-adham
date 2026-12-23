"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, CircleCheck, Plus, Sparkles } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { JsonLd, procedureLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { NotFoundBlock } from "@/components/pages/NotFoundBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Visual } from "@/components/ui/Visual";
import { Icon } from "@/components/ui/Icon";
import { Ambient } from "@/components/ui/Decor";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ScrollTilt } from "@/components/motion/ScrollTilt";
import { cn, pad2 } from "@/lib/utils";

/** Steps grid columns, picked so a short last row never ends up as one lonely orphan card: 5 → 3+2, 6 → 3+3. */
const STEPS_COLS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};
const stepsColsClass = (n: number) => STEPS_COLS[n] ?? "lg:grid-cols-3";

export function ServiceView({ locale, slug }: { locale: Locale; slug: string }) {
  const { services, headings } = useCmsData();
  const links = useLinks(locale);
  const ui = getUI(locale);
  const s = services.find((x) => x.slug === slug);
  const [openFaq, setOpenFaq] = useState(0 as number | null);
  if (!s) return <NotFoundBlock locale={locale} backPath="/services" label={ui.nav.services} />;
  const h = headings.serviceDetail;
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);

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

      {/* Overview */}
      <section className="section relative isolate">
        <Ambient className="-z-10" />
        <div className="container-x mx-auto max-w-4xl">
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
            <RevealGroup className={cn("grid gap-6 sm:grid-cols-2", stepsColsClass(s.steps.length))} stagger={0.12}>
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

      {/* FAQs + benefits */}
      <section className="section relative">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={s.title[locale]} title={h.faqs[locale]} />
            <div className="mt-10 grid gap-4">
              {s.faqs.map((f, i) => {
                const isOpen = openFaq === i;
                return (
                  <Reveal key={i} delay={i * 0.06}>
                    <div className={cn("glass-slab overflow-hidden rounded-[1.4rem] transition-shadow duration-500", isOpen && "shadow-[0_2px_0_-1px_rgb(var(--c-accent)/0.9),0_14px_30px_-18px_rgb(var(--c-brand-deep)/0.5)]")}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-4 px-5 py-5 text-start sm:px-6"
                      >
                        <span className="flex-1 text-[1.02rem] font-bold leading-snug text-plum-900 sm:text-lg">{f.q[locale]}</span>
                        <span
                          aria-hidden
                          className={cn(
                            "grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition-all duration-500 ease-[var(--ease-spring)]",
                            isOpen && "rotate-45 bg-sage-300 text-plum-900",
                          )}
                        >
                          <Plus className="size-4" />
                        </span>
                      </button>
                      <div className={cn("grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                        <div className="overflow-hidden">
                          <p className="px-5 pb-6 text-plum-600 sm:px-6">{f.a[locale]}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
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
