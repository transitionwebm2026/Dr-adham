/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — single source of truth for contact details.
 *  Every value marked TODO(client) is a placeholder to replace.
 * ─────────────────────────────────────────────────────────────
 */
import type { L10n } from "@/i18n/config";

export type VideoSource = {
  /** YouTube video id, e.g. "dQw4w9WgXcQ" */
  youtubeId?: string;
  /** Full Facebook video / reel URL */
  facebookUrl?: string;
  /** Self-hosted file under /public, e.g. "/videos/intro.mp4" */
  src?: string;
  /** Poster image under /public (optional) */
  poster?: string;
};

export type Clinic = {
  id: string;
  name: L10n;
  address: L10n;
  hours: L10n;
  phone: string;
  /** Used for the embedded map + JSON-LD */
  geo: { lat: number; lng: number };
};

export const site = {
  /** TODO(client): the real domain once purchased (used for canonical URLs, sitemap & SEO). */
  url: "https://www.dradhamsayed.com",

  name: { ar: "د. أدهم أحمد سيد", en: "Dr. Adham Ahmed Sayed" } as L10n,
  shortName: { ar: "د. أدهم", en: "Dr. Adham" } as L10n,
  title: { ar: "استشاري جراحة الوجه والفكين", en: "Consultant Oral & Maxillofacial Surgeon" } as L10n,

  /** TODO(client): real phone number. `tel` must be in international format. */
  phone: { display: "+20 100 000 0000", tel: "+201000000000" },
  /** TODO(client): WhatsApp number — international format, digits only (no + or spaces). */
  whatsapp: "201000000000",
  /** TODO(client): optional e-mail (leave empty to hide). */
  email: "",

  socials: {
    facebook: "https://www.facebook.com/share/1WCUb5PvVG/",
    instagram: "", // TODO(client)
    tiktok: "", // TODO(client)
    youtube: "", // TODO(client)
  },

  /** TODO(client): confirm hours & phone per clinic. */
  clinics: [
    {
      id: "nasr-city",
      name: { ar: "عيادة مدينة نصر", en: "Nasr City Clinic" },
      address: {
        ar: "مستشفى دار الفؤاد، شارع يوسف عباس، مدينة نصر، القاهرة",
        en: "Dar Al Fouad Hospital, Youssef Abbas St., Nasr City, Cairo",
      },
      hours: { ar: "السبت – الخميس: 5 م – 10 م", en: "Sat – Thu: 5 PM – 10 PM" },
      phone: "+20 100 000 0000",
      geo: { lat: 30.0659486, lng: 31.3195756 },
    },
    {
      id: "assiut",
      name: { ar: "عيادة أسيوط", en: "Assiut Clinic" },
      address: {
        ar: "عيادة سيميتري، شارع بين الجنايين، أسيوط",
        en: "Symmetry Clinic, Bein El-Ganayen St., Assiut",
      },
      hours: { ar: "الأحد – الأربعاء: 12 م – 4 م", en: "Sun – Wed: 12 PM – 4 PM" },
      phone: "+20 100 000 0000",
      geo: { lat: 27.1800233, lng: 31.1864663 },
    },
  ] satisfies Clinic[],

  /** TODO(client): the doctor's intro video (YouTube id, Facebook URL or /public file). */
  introVideo: {} as VideoSource,

  /** TODO(client): portrait photo of the doctor under /public (e.g. "/images/doctor.webp"). Empty = branded placeholder. */
  portrait: "",
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
