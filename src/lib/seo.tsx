import type { Metadata } from "next";
import { href, hreflangOf, locales, type Locale } from "@/i18n/config";
import { site } from "@/data/site";
import type { Service } from "@/data/services";
import type { Article } from "@/data/articles";

const abs = (path: string) => new URL(path, site.url).toString();

/** Per-page metadata with canonical + hreflang alternates + OG/Twitter. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
  publishedTime,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const url = abs(href(locale, path));
  const languages: Record<string, string> = {};
  for (const l of locales) languages[hreflangOf(l)] = abs(href(l, path));
  languages["x-default"] = abs(href("ar", path));

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name[locale],
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_EG"],
      images: [{ url: abs("/og.png"), width: 1200, height: 630, alt: site.name[locale] }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [abs("/og.png")] },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/* ───────── Structured data builders ───────── */

export function physicianLd(locale: Locale) {
  const physicianId = `${site.url}/#physician`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        "@id": physicianId,
        name: site.name[locale],
        description: site.title[locale],
        url: abs(href(locale)),
        image: abs("/brand/logo-full.png"),
        logo: abs("/brand/logo-full.png"),
        telephone: site.phone.tel,
        medicalSpecialty: ["Dentistry", "Surgical"],
        knowsLanguage: ["ar", "en"],
        areaServed: { "@type": "Country", name: "Egypt" },
        sameAs: Object.values(site.socials).filter(Boolean),
        address: {
          "@type": "PostalAddress",
          addressLocality: site.clinics[0].address[locale],
          addressCountry: "EG",
        },
      },
      ...site.clinics.map((c) => ({
        "@type": ["MedicalClinic", "Dentist"],
        "@id": `${site.url}/#clinic-${c.id}`,
        name: `${site.name[locale]} — ${c.name[locale]}`,
        url: abs(href(locale, "/contact")),
        image: abs("/og.png"),
        telephone: c.phone.replace(/\s/g, ""),
        address: { "@type": "PostalAddress", streetAddress: c.address[locale], addressCountry: "EG" },
        geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng },
        employee: { "@id": physicianId },
      })),
    ],
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(href(locale, it.path)),
    })),
  };
}

export function procedureLd(s: Service, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: s.title[locale],
    description: s.overview[locale],
    url: abs(href(locale, `/services/${s.slug}`)),
    procedureType: "https://schema.org/SurgicalProcedure",
    howPerformed: s.steps.map((st) => `${st.title[locale]}: ${st.text[locale]}`).join(" "),
    followup: s.recovery.map((r) => `${r.time[locale]}: ${r.text[locale]}`).join(" "),
    indication: s.indications.map((i) => ({ "@type": "MedicalIndication", name: i[locale] })),
    inLanguage: locale,
  };
}

export function articleLd(a: Article, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title[locale],
    description: a.excerpt[locale],
    datePublished: a.date,
    dateModified: a.date,
    inLanguage: locale,
    image: abs(a.image ?? "/og.png"),
    mainEntityOfPage: abs(href(locale, `/articles/${a.slug}`)),
    author: { "@type": "Person", name: site.name[locale], jobTitle: site.title[locale], url: abs(href(locale, "/about")) },
    publisher: { "@type": "Organization", name: site.name[locale], logo: { "@type": "ImageObject", url: abs("/brand/logo-full.png") } },
  };
}
