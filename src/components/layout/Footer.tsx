"use client";

import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { telHref } from "@/cms/media";
import { Logo } from "./Logo";
import { ArcMotif } from "@/components/ui/Decor";
import { SocialLinks } from "./SocialLinks";

export function Footer({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { site, services } = useCmsData();
  const links = useLinks(locale);
  const year = new Date().getFullYear();
  const label = (path: string, fallback: string) => site.navLabels[path]?.[locale] || fallback;
  const quick = [
    ["/", label("/", ui.nav.home)],
    ["/about", label("/about", ui.nav.about)],
    ["/services", label("/services", ui.nav.services)],
    ["/reviews", label("/reviews", ui.nav.reviews)],
    ["/before-after", label("/before-after", ui.nav.beforeAfter)],
    ["/videos", label("/videos", ui.nav.videos)],
    ["/articles", label("/articles", ui.nav.articles)],
    ["/contact", label("/contact", ui.nav.contact)],
  ] as const;

  return (
    <footer className="surface-dark cv-auto relative isolate mt-24 overflow-hidden rounded-t-[2.5rem] sm:rounded-t-[3.5rem]">
      <div aria-hidden className="absolute inset-0 -z-10 grid-lines opacity-50" />
      <ArcMotif className="absolute -end-40 -top-40 -z-10 w-[36rem] opacity-60" />

      <div className="container-x pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo locale={locale} />
            <p className="mt-6 max-w-sm text-canvas/65">{site.footerText[locale] || ui.footer.about}</p>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label={ui.footer.quick} className="lg:col-span-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-sage-300">{ui.footer.quick}</h2>
            <ul className="mt-5 grid gap-2.5">
              {quick.map(([p, label]) => (
                <li key={p}>
                  <Link href={href(locale, p)} className="text-canvas/70 transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={ui.footer.services} className="lg:col-span-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-sage-300">{ui.footer.services}</h2>
            <ul className="mt-5 grid gap-2.5">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link href={links.service(s.slug)} className="text-canvas/70 transition-colors hover:text-white">
                    {s.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* clinics: a full-width strip of its own so a long address list never leaves the nav columns beside it looking half-empty */}
        <div className="mt-14 border-t border-white/10 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-sage-300">{ui.footer.clinics}</h2>
            <div className="flex flex-wrap gap-2">
              {[site.phone, site.phone2].filter((p) => p.display).map((p) => (
                <a key={p.tel} href={telHref(p.tel)} className="btn btn-light inline-flex h-11 items-center gap-2 rounded-full px-4 font-bold" dir="ltr">
                  <Phone className="size-4 text-sage-300" />
                  {p.display}
                </a>
              ))}
              <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" className="btn btn-light inline-flex h-11 items-center gap-2 rounded-full px-4 font-bold">
                {ui.common.whatsapp}
              </a>
            </div>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {site.clinics.map((c) => (
              <li key={c.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-canvas/70">
                <p className="font-bold text-canvas">{c.name[locale]}</p>
                <p className="mt-2 flex items-start gap-2 text-sm"><MapPin className="mt-0.5 size-4 shrink-0 text-sage-300" />{c.address[locale]}</p>
                <p className="mt-1.5 flex items-start gap-2 text-sm"><Clock className="mt-0.5 size-4 shrink-0 text-sage-300" />{c.hours[locale]}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-canvas/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name[locale]} — {site.copyright[locale] || ui.footer.rights}
          </p>
          <p>{ui.footer.disclaimer}</p>
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="https://transitioneg.com/"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            aria-label="Transition — transitioneg.com"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-sage-200 via-sage-300 to-brand-300 py-1.5 pe-5 ps-5 text-plum-900 shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_14px_30px_-12px_rgb(var(--c-glow)/0.55)] ring-1 ring-white/20 transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
          >
            <span className="text-sm font-extrabold">Transition</span>
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-plum-900 p-2 shadow-[0_6px_16px_-4px_rgb(0_0_0/0.5)] ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/transition-logo.png" alt="Transition" width={160} height={160} loading="lazy" className="size-full object-contain" />
            </span>
            <span className="text-sm font-bold" dir={locale === "ar" ? "rtl" : "ltr"}>
              {locale === "ar" ? "تصميم وتطوير" : "Design & Development"}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
