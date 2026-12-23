"use client";

import { Clock, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { JsonLd, physicianLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { BookingForm } from "@/components/sections/contact/BookingForm";
import { ClinicMap } from "@/components/sections/contact/ClinicMap";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Ambient } from "@/components/ui/Decor";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { telHref } from "@/cms/media";

export function ContactView({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { site, pages, services } = useCmsData();
  const links = useLinks(locale);
  const p = pages.contact;
  const phones = [site.phone, site.phone2].filter((x) => x.display);

  return (
    <>
      <JsonLd data={physicianLd(locale)} />
      <PageHero
        locale={locale}
        image={p.heroImage}
        eyebrow={p.eyebrow[locale]}
        title={p.title[locale]}
        subtitle={p.subtitle[locale]}
        icon="message"
        crumbs={[
          { name: ui.common.home, path: "/" },
          { name: ui.nav.contact, path: "/contact" },
        ]}
      />

      <section className="section relative isolate">
        <Ambient className="-z-10" />
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="grid gap-8 lg:col-span-8">
            <Reveal variant="tilt">
              <BookingForm
                t={ui.form}
                whatsapp={site.whatsapp}
                clinics={site.clinics.map((c) => ({ value: c.id, label: c.name[locale] }))}
                services={services.map((s) => ({ value: s.slug, label: s.title[locale] }))}
              />
            </Reveal>

            {/* the clinic map sits right under the form — on tall screens this is also what fills the column
                when the sidebar's clinic list runs longer than the form, instead of leaving it blank */}
            <Reveal variant="tilt">
              <SectionHeading eyebrow={ui.contact.infoTitle} title={ui.contact.mapTitle} align="start" className="mb-6" />
              <ClinicMap
                title={ui.contact.mapTitle}
                directionsLabel={ui.common.directions}
                embedUrl={site.mapEmbedUrl}
                clinics={site.clinics.map((c) => ({ id: c.id, name: c.name[locale], address: c.address[locale], lat: c.geo.lat, lng: c.geo.lng }))}
              />
            </Reveal>
          </div>

          <RevealGroup className="grid content-start gap-5 lg:col-span-4" stagger={0.1}>
            <RevealItem>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="surface-dark edge relative overflow-hidden rounded-[2.25rem] p-6">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sage-300 text-plum-900">
                    <Phone className="size-5" />
                  </span>
                  <span className="mt-5 block text-sm font-bold text-canvas/60">{ui.contact.phone}</span>
                  {phones.map((ph) => (
                    <a key={ph.tel} href={telHref(ph.tel)} className="mt-1 block text-lg font-black text-canvas transition-colors hover:text-sage-200" dir="ltr">
                      {ph.display}
                    </a>
                  ))}
                </div>
                <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" className="group glass-slab relative overflow-hidden rounded-[2.25rem] p-6 transition-transform duration-500 hover:-translate-y-1">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#25D366] text-white transition-transform duration-500 group-hover:-rotate-12">
                    <WhatsappIcon size={22} />
                  </span>
                  <span className="mt-5 block text-sm font-bold text-plum-500">{ui.contact.whatsapp}</span>
                  <span className="mt-1 block text-lg font-black text-plum-900">{ui.common.chatWhatsapp}</span>
                </a>
              </div>
            </RevealItem>

            {site.clinics.map((c) => (
              <RevealItem key={c.id}>
                <div className="glass-slab rounded-[2.25rem] p-6">
                  <h3 className="text-xl font-extrabold">{c.name[locale]}</h3>
                  <ul className="mt-4 grid gap-3 text-plum-700">
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-1 size-5 shrink-0 text-brand-600" />
                      {c.address[locale]}
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="mt-1 size-5 shrink-0 text-brand-600" />
                      <span>
                        <span className="block text-sm font-bold text-plum-500">{ui.contact.hours}</span>
                        {c.hours[locale]}
                      </span>
                    </li>
                    {c.phone && (
                      <li className="flex items-start gap-3">
                        <Phone className="mt-1 size-5 shrink-0 text-brand-600" />
                        <a href={telHref(c.phone)} dir="ltr" className="font-bold hover:text-brand-700">
                          {c.phone}
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              </RevealItem>
            ))}

            <RevealItem>
              <div className="glass-slab flex flex-wrap items-center justify-between gap-4 rounded-[2.25rem] p-6">
                <p className="font-extrabold text-plum-900">{ui.contact.social}</p>
                <SocialLinks light={false} />
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <CTASection locale={locale} page="contact" />
    </>
  );
}
