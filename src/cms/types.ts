/**
 * CMS data model — the exact shapes the public components render.
 * `fallback.ts` fills them from the static files in /src/data (instant first paint, zero CLS);
 * `map.ts` overlays whatever Supabase returns on top.
 */
import type { L10n } from "@/i18n/config";
import type { IconName } from "@/components/ui/Icon";
import type { Clinic, VideoSource } from "@/data/site";
import type { Service } from "@/data/services";
import type { Article } from "@/data/articles";
import type { PageKey, VideoCategory } from "@/data/content";

export type { PageKey, Service, Article, Clinic, VideoSource, L10n, IconName };

export type SiteData = {
  url: string;
  name: L10n;
  shortName: L10n;
  title: L10n;
  /** Uploaded logo (empty = the built-in brand mark). */
  logoUrl: string;
  /** Optional label overrides for the navbar, keyed by route ("/", "/about", …). */
  navLabels: Record<string, L10n>;
  navCta: L10n;
  footerText: L10n;
  copyright: L10n;
  phone: { display: string; tel: string };
  phone2: { display: string; tel: string };
  whatsapp: string;
  whatsappMessage: L10n;
  email: string;
  socials: { facebook: string; instagram: string; tiktok: string; youtube: string };
  clinics: Clinic[];
  mapEmbedUrl: string;
  portrait: string;
};

export type PageCopy = {
  seoTitle: L10n;
  seoDescription: L10n;
  eyebrow: L10n;
  title: L10n;
  subtitle: L10n;
  heroImage: string;
  primaryBtn: L10n;
  secondaryBtn: L10n;
  ctaTitle: L10n;
  ctaText: L10n;
};

export type HeadingCopy = { eyebrow: L10n; title: L10n; text: L10n };

export type Stat = { value: number; suffix: string; label: L10n };
export type Point = { icon: IconName; title: L10n; text: L10n };
export type Faq = { id: string; q: L10n; a: L10n; home: boolean };
export type Review = { id: string; name: L10n; procedure: L10n; rating: number; text: L10n; home: boolean };
export type VideoItem = {
  id: string;
  category: VideoCategory | string;
  duration: string;
  title: L10n;
  source: VideoSource;
  videoUrl: string;
  thumbnailUrl: string;
  orientation: "vertical" | "landscape";
  home: boolean;
};
export type BeforeAfterItem = {
  id: string;
  service: string;
  title: L10n;
  text: L10n;
  before?: string;
  after?: string;
  /** Single standalone showcase image (e.g. a 3D scan) — shown instead of the before/after slider when set. */
  image?: string;
  home: boolean;
};
export type TimelineItem = { year: string; title: L10n; place: L10n; text: L10n };
export type ExpertiseItem = { icon: IconName; slug: string; title: L10n; text: L10n; image?: string };
export type Certificate = { title: L10n; issuer: L10n; year: string; image?: string };
export type Procedure = { id: string; title: L10n; text: L10n; image?: string };
export type ProtocolStep = { icon: IconName; title: L10n; text: L10n };

/** A specialty (service_categories row) together with the procedures under it. */
export type ServiceItem = Service & { id: string; procedures: Procedure[] };
export type CmsArticle = Article & { id: string; home: boolean };

export type CmsData = {
  site: SiteData;
  pages: Record<PageKey, PageCopy>;
  headings: Record<string, any>;
  intro: { eyebrow: L10n; title: L10n; text: L10n; more: L10n; pillars: L10n[]; video: VideoSource };
  stats: Stat[];
  marqueeWords: L10n[];
  whyPoints: Point[];
  journey: Point[];
  faqs: Faq[];
  reviews: Review[];
  videos: VideoItem[];
  services: ServiceItem[];
  protocol: ProtocolStep[];
  articles: CmsArticle[];
  beforeAfter: BeforeAfterItem[];
  doctorMessage: { title: L10n; paragraphs: L10n[]; signature: L10n; portrait: string };
  aboutVideo: VideoSource;
  timeline: TimelineItem[];
  expertise: ExpertiseItem[];
  certificates: Certificate[];
};

/** Raw rows exactly as PostgREST returns them (keyed by table). `undefined` = not loaded / failed. */
export type Row = Record<string, any>;
export type RawTables = {
  site_settings?: Row[];
  page_heroes?: Row[];
  home_sections?: Row[];
  about_content?: Row[];
  service_categories?: Row[];
  services?: Row[];
  treatment_selection_steps?: Row[];
  reviews?: Row[];
  videos?: Row[];
  articles?: Row[];
  faqs?: Row[];
  before_after?: Row[];
};

export const TABLES = [
  "site_settings",
  "page_heroes",
  "home_sections",
  "about_content",
  "service_categories",
  "services",
  "treatment_selection_steps",
  "reviews",
  "videos",
  "articles",
  "faqs",
  "before_after",
] as const;
export type TableName = (typeof TABLES)[number];
