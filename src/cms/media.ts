import type { Locale } from "@/i18n/config";
import type { SiteData, VideoSource } from "./types";

/**
 * Turns whatever the admin pasted/uploaded into a VideoSource:
 *  - YouTube link (watch / youtu.be / shorts / embed) → youtubeId
 *  - Facebook / fb.watch link                          → facebookUrl
 *  - anything else (an uploaded file in cms-videos)    → src
 */
export function parseVideoUrl(url: string | null | undefined, poster?: string | null): VideoSource {
  const u = (url ?? "").trim();
  const out: VideoSource = {};
  if (poster) out.poster = poster;
  if (!u) return out;
  const yt = u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/i);
  if (yt) return { ...out, youtubeId: yt[1] };
  if (/(?:facebook\.com|fb\.watch|fb\.com)/i.test(u)) return { ...out, facebookUrl: u };
  return { ...out, src: u };
}

/** wa.me link using the CMS number + the default message of the current locale. */
export function waLink(site: SiteData, locale: Locale, text?: string): string {
  const msg = text ?? site.whatsappMessage[locale];
  return `https://wa.me/${site.whatsapp.replace(/\D/g, "")}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;
}

export const telHref = (tel: string) => `tel:${tel.replace(/[^\d+]/g, "")}`;

/** Per-route article / service URLs. Slugs that exist at build time have a static page; CMS-only slugs use the client-rendered viewer. */
export function slugHref(kind: "services" | "articles", locale: Locale, slug: string, knownSlugs: ReadonlySet<string>): string {
  return knownSlugs.has(slug) ? `/${locale}/${kind}/${slug}/` : `/${locale}/${kind}/view/?slug=${encodeURIComponent(slug)}`;
}

/** Accepts a Google Maps embed URL or the whole <iframe ...> snippet; returns a safe https Google Maps src, or "". */
export function cleanMapEmbed(input: string | null | undefined): string {
  const raw = (input ?? "").trim();
  if (!raw) return "";
  const src = raw.match(/src=["']([^"']+)["']/i)?.[1] ?? raw;
  try {
    const u = new URL(src.replace(/&amp;/g, "&"));
    const ok = u.protocol === "https:" && /^(www\.)?google\.[a-z.]+$|^maps\.google\.[a-z.]+$/i.test(u.hostname) && u.pathname.startsWith("/maps");
    return ok ? u.toString() : "";
  } catch {
    return "";
  }
}
