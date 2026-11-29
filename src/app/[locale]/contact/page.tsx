import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { pages, services, site, whatsappLink } from "@/data/content";
import { pageMetadata, JsonLd, physicianLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { BookingForm } from "@/components/sections/contact/BookingForm";
import { ClinicMap } from "@/components/sections/contact/ClinicMap";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Ambient } from "@/components/ui/Decor";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: "/contact", title: pages.contact.seoTitle[locale], description: pages.contact.seoDescription[locale] });
}

export default async function ContactPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const ui = getUI(locale);
  const p = pages.contact;

  return (
    <>
      <JsonLd data={physicianLd(locale)} />
      <PageHero
        locale={locale}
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
          <Reveal variant="tilt" className="lg:col-span-7">
            <BookingForm
              t={ui.form}
              whatsapp={site.whatsapp}
              clinics={site.clinics.map((c) => ({ value: c.id, label: c.name[locale] }))}
              services={services.map((s) => ({ value: s.slug, label: s.title[locale] }))}
            />
          </Reveal>

          <RevealGroup className="grid content-start gap-5 lg:col-span-5" stagger={0.1}>
            <RevealItem>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a href={`tel:${site.phone.tel}`} className="group surface-dark edge relative overflow-hidden rounded-[1.75rem] p-6 transition-transform duration-500 hover:-translate-y-1">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sage-300 text-plum-900 transition-transform duration-500 group-hover:-rotate-12">
                    <Phone className="size-5" />
                  </span>
                  <span className="mt-5 block text-sm font-bold text-canvas/60">{ui.contact.phone}</span>
                  <span className="mt-1 block text-lg font-black text-canvas" dir="ltr">
                    {site.phone.display}
                  </span>
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group glass-slab relative overflow-hidden rounded-[1.75rem] p-6 transition-transform duration-500 hover:-translate-y-1">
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
                <div className="glass-slab rounded-[1.75rem] p-6">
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
                    <li className="flex items-start gap-3">
                      <Phone className="mt-1 size-5 shrink-0 text-brand-600" />
                      <a href={`tel:${c.phone.replace(/\s/g, "")}`} dir="ltr" className="font-bold hover:text-brand-700">
                        {c.phone}
                      </a>
                    </li>
                  </ul>
                </div>
              </RevealItem>
            ))}

            <RevealItem>
              <div className="glass-slab flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] p-6">
                <p className="font-extrabold text-plum-900">{ui.contact.social}</p>
                <SocialLinks light={false} />
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <section className="relative pb-8">
        <div className="container-x">
          <SectionHeading eyebrow={ui.contact.infoTitle} title={ui.contact.mapTitle} className="mb-10" />
          <Reveal variant="tilt">
            <ClinicMap
              title={ui.contact.mapTitle}
              directionsLabel={ui.common.directions}
              clinics={site.clinics.map((c) => ({ id: c.id, name: c.name[locale], address: c.address[locale], lat: c.geo.lat, lng: c.geo.lng }))}
            />
          </Reveal>
        </div>
      </section>

      <CTASection locale={locale} />
    </>
  );
}
