/** DB rows -> CmsData, layered over the static fallback. */
import { fallback, PAGE_KEYS, pageSlug } from "./fallback";
import { buildArticleBody } from "./article-text";
import { cleanMapEmbed, parseVideoUrl } from "./media";
import type { CmsData, L10n, PageCopy, RawTables, Row, ServiceItem } from "./types";

const has = (v: unknown) => v !== null && v !== undefined;
/** value if the column is set (even ""), else fallback. */
const pick = <T,>(v: T | null | undefined, fb: T): T => (has(v) ? (v as T) : fb);
const l10 = (r: Row, base: string, fb: L10n): L10n => ({ ar: pick(r[`${base}_ar`], fb.ar), en: pick(r[`${base}_en`], fb.en) });
const arr = <T,>(v: unknown, fb: T[]): T[] => (Array.isArray(v) ? (v as T[]) : fb);
const tel = (display: string) => display.replace(/[^\d+]/g, "");

/** Recursively merge plain objects (arrays and primitives are replaced). */
function deepMerge<T>(base: T, over: unknown): T {
  if (!over || typeof over !== "object" || Array.isArray(over) || !base || typeof base !== "object" || Array.isArray(base)) return (has(over) ? over : base) as T;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(over as Record<string, unknown>)) out[k] = deepMerge((base as Record<string, unknown>)[k], v);
  return out as T;
}

export function buildCms(raw: RawTables): CmsData {
  const fb = fallback;
  const out: CmsData = { ...fb };
  const empty: L10n = { ar: "", en: "" };

  /* site settings */
  const s = raw.site_settings?.[0];
  if (s) {
    const f = fb.site;
    const p1 = pick<string>(s.phone_primary, f.phone.display);
    const p2 = pick<string>(s.phone_secondary, "");
    out.site = {
      url: pick<string>(s.site_url, f.url) || f.url,
      name: l10(s, "name", f.name),
      shortName: l10(s, "short_name", f.shortName),
      title: l10(s, "title", f.title),
      logoUrl: pick(s.logo_url, ""),
      navLabels: deepMerge(f.navLabels, s.nav_labels),
      navCta: l10(s, "nav_cta", f.navCta),
      footerText: l10(s, "footer_text", f.footerText),
      copyright: l10(s, "copyright", f.copyright),
      phone: { display: p1, tel: tel(p1) },
      phone2: { display: p2, tel: tel(p2) },
      whatsapp: pick<string>(s.whatsapp_number, f.whatsapp).replace(/\D/g, ""),
      whatsappMessage: l10(s, "whatsapp_message", f.whatsappMessage),
      email: pick(s.email, f.email),
      socials: {
        facebook: pick(s.facebook_url, f.socials.facebook),
        instagram: pick(s.instagram_url, f.socials.instagram),
        tiktok: pick(s.tiktok_url, f.socials.tiktok),
        youtube: pick(s.youtube_url, f.socials.youtube),
      },
      clinics: arr(s.clinics, f.clinics),
      mapEmbedUrl: cleanMapEmbed(s.map_embed_url),
      portrait: pick(s.portrait_url, f.portrait),
    };
  }

  /* page heroes + closing CTA */
  if (raw.page_heroes) {
    const pages = { ...fb.pages } as Record<string, PageCopy>;
    for (const k of PAGE_KEYS) {
      const r = raw.page_heroes.find((x) => x.page_slug === pageSlug(k));
      if (!r) continue;
      const f = fb.pages[k];
      pages[k] = {
        ...f,
        eyebrow: l10(r, "eyebrow", f.eyebrow),
        title: l10(r, "title", f.title),
        subtitle: l10(r, "subtitle", f.subtitle),
        heroImage: pick(r.hero_image_url, ""),
        primaryBtn: l10(r, "primary_btn", f.primaryBtn),
        secondaryBtn: l10(r, "secondary_btn", f.secondaryBtn),
        ctaTitle: l10(r, "cta_title", f.ctaTitle),
        ctaText: l10(r, "cta_text", f.ctaText),
      };
    }
    out.pages = pages as CmsData["pages"];
  }

  /* home sections */
  const h = raw.home_sections?.[0];
  if (h) {
    out.intro = {
      eyebrow: l10(h, "intro_eyebrow", fb.intro.eyebrow),
      title: l10(h, "intro_title", fb.intro.title),
      text: l10(h, "intro_text", fb.intro.text),
      more: l10(h, "intro_more", fb.intro.more),
      pillars: arr(h.intro_pillars, fb.intro.pillars),
      video: parseVideoUrl(h.intro_video_url, h.intro_thumbnail_url),
    };
    out.stats = arr(h.stats, fb.stats);
    out.marqueeWords = arr(h.marquee_words, fb.marqueeWords);
    out.whyPoints = arr(h.why_points, fb.whyPoints);
    out.journey = arr(h.journey_steps, fb.journey);
    out.headings = deepMerge(fb.headings, h.headings);
  }

  /* about */
  const a = raw.about_content?.[0];
  if (a) {
    out.doctorMessage = {
      title: l10(a, "message_title", fb.doctorMessage.title),
      paragraphs: arr(a.message_paragraphs, fb.doctorMessage.paragraphs),
      signature: l10(a, "signature", fb.doctorMessage.signature),
      portrait: pick(a.portrait_url, ""),
    };
    out.aboutVideo = parseVideoUrl(a.video_url, a.video_thumbnail_url);
    out.timeline = arr(a.timeline, fb.timeline);
    out.expertise = arr(a.expertise, fb.expertise);
    out.certificates = arr(a.certificates, fb.certificates);
  }

  /* services (specialties + the procedures under them) */
  if (raw.service_categories) {
    const procs = raw.services ?? [];
    out.services = raw.service_categories.map((r): ServiceItem => {
      const d = (r.details ?? {}) as Record<string, any>;
      const base = fb.services.find((x) => x.slug === r.slug);
      return {
        id: r.id,
        slug: r.slug,
        icon: pick(r.icon, base?.icon ?? "sparkles"),
        featured: Boolean(r.is_featured_on_home),
        image: r.cover_image_url || undefined,
        title: l10(r, "title", empty),
        short: l10(r, "description", empty),
        overview: d.overview ?? base?.overview ?? empty,
        facts: d.facts ?? base?.facts ?? { duration: empty, anesthesia: empty, recovery: empty },
        indications: arr(d.indications, base?.indications ?? []),
        steps: arr(d.steps, base?.steps ?? []),
        recovery: arr(d.recovery, base?.recovery ?? []),
        benefits: arr(d.benefits, base?.benefits ?? []),
        faqs: arr(d.faqs, base?.faqs ?? []),
        procedures: procs
          .filter((p) => p.category_id === r.id)
          .map((p) => ({ id: p.id, title: l10(p, "title", empty), text: l10(p, "description", empty), image: p.image_url || undefined })),
      };
    });
  }
  if (raw.treatment_selection_steps) {
    out.protocol = raw.treatment_selection_steps.map((r) => ({
      icon: pick(r.icon, "sparkles"),
      title: l10(r, "title", empty),
      text: l10(r, "text", empty),
    }));
  }

  /* reviews / videos / faqs / before-after / articles */
  if (raw.reviews)
    out.reviews = raw.reviews.map((r) => ({
      id: r.id,
      name: l10(r, "name", empty),
      procedure: l10(r, "procedure", empty),
      rating: Number(pick(r.rating, 5)),
      text: l10(r, "text", empty),
      home: Boolean(r.is_featured_on_home),
    }));
  if (raw.videos)
    out.videos = raw.videos.map((r) => ({
      id: r.id,
      category: pick(r.category, "awareness"),
      duration: pick(r.duration, ""),
      title: l10(r, "title", empty),
      source: parseVideoUrl(r.video_url, r.thumbnail_url),
      videoUrl: pick(r.video_url, ""),
      thumbnailUrl: pick(r.thumbnail_url, ""),
      orientation: r.orientation === "landscape" ? "landscape" : "vertical",
      home: Boolean(r.is_featured_on_home),
    }));
  if (raw.faqs) out.faqs = raw.faqs.map((r) => ({ id: r.id, q: l10(r, "question", empty), a: l10(r, "answer", empty), home: Boolean(r.show_on_home) }));
  if (raw.before_after)
    out.beforeAfter = raw.before_after.map((r) => ({
      id: r.id,
      service: pick(r.service_slug, ""),
      title: l10(r, "title", empty),
      text: l10(r, "description", empty),
      before: r.before_image_url || undefined,
      after: r.after_image_url || undefined,
      image: r.image_url || undefined,
      home: Boolean(r.is_featured_on_home),
    }));
  if (raw.articles)
    out.articles = raw.articles.map((r) => ({
      id: r.id,
      slug: r.slug,
      category: l10(r, "category", empty),
      date: String(pick(r.published_at, "")).slice(0, 10) || new Date().toISOString().slice(0, 10),
      readMinutes: Number(pick(r.read_minutes, 5)),
      image: r.cover_image_url || undefined,
      featured: Boolean(r.is_featured_hero),
      home: Boolean(r.is_featured_on_home),
      title: l10(r, "title", empty),
      excerpt: l10(r, "excerpt", empty),
      body: buildArticleBody(pick(r.content_ar, ""), pick(r.content_en, "")),
    }));

  return out;
}
