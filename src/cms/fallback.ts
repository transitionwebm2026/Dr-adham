/**
 * Static fallback = the content in /src/data, reshaped into CmsData.
 * It is what the pages pre-render with at build time, what shows if Supabase is unreachable, and
 * the source for the SQL seed (scripts/build-schema.ts) — so the database starts identical to the site.
 */
import { getUI } from "@/i18n/ui";
import type { L10n } from "@/i18n/config";
import {
  articles,
  beforeAfter,
  certificates,
  doctorMessage,
  expertise,
  faqs,
  headings,
  intro,
  journey,
  marqueeWords,
  pages,
  protocol,
  reviews,
  services,
  site,
  stats,
  timeline,
  videos,
  whyPoints,
  type PageKey,
} from "@/data/content";
import type { CmsData, PageCopy } from "./types";

const both = (pick: (ui: ReturnType<typeof getUI>) => string): L10n => ({ ar: pick(getUI("ar")), en: pick(getUI("en")) });

/** Closing-CTA copy per page (the 2-line headline + supporting sentence above the two buttons). */
export const ctaCopy: Record<PageKey, { title: L10n; text: L10n }> = {
  home: {
    title: { ar: "وجهك وابتسامتك يستحقان متخصصاً.", en: "Your face and smile deserve a specialist." },
    text: {
      ar: "احجز استشارتك اليوم واحصل على تشخيص واضح وخطة صادقة وجرّاح يرافقك في كل خطوة.",
      en: "Book your consultation today and get a clear diagnosis, an honest plan and a surgeon who walks with you every step of the way.",
    },
  },
  about: {
    title: { ar: "تعرّف علينا في استشارة، لا في وعود.", en: "Meet us in a consultation, not in promises." },
    text: { ar: "اجلس مع الدكتور، اسأل ما تشاء، واخرج بخطة واضحة تناسب حالتك.", en: "Sit down with the doctor, ask anything, and leave with a clear plan for your case." },
  },
  services: {
    title: { ar: "لا تعرف أي إجراء يناسبك؟", en: "Not sure which procedure is right for you?" },
    text: { ar: "نحدد معك الخيار الأنسب بعد الفحص والأشعة، ونشرح لك كل البدائل بصدق.", en: "After the exam and imaging we'll help you choose, and explain every alternative honestly." },
  },
  reviews: {
    title: { ar: "قصتك قد تكون التالية.", en: "Your story could be the next one." },
    text: { ar: "ابدأ باستشارة واحدة، وسترى بنفسك لماذا يثق بنا مرضانا.", en: "Start with one consultation and see for yourself why our patients trust us." },
  },
  beforeAfter: {
    title: { ar: "تخيّل نتيجتك قبل أن تبدأ.", en: "Picture your result before you begin." },
    text: { ar: "احجز استشارتك لنتناقش في حالتك ونوضح لك النتيجة المتوقعة بواقعية.", en: "Book a consultation to discuss your case and see a realistic expected outcome." },
  },
  videos: {
    title: { ar: "هل لديك سؤال لم يجب عنه الفيديو؟", en: "Have a question the videos didn't answer?" },
    text: { ar: "اسألنا مباشرة على واتساب أو احجز استشارة وسنجيبك بالتفصيل.", en: "Ask us directly on WhatsApp or book a consultation and we'll answer in detail." },
  },
  articles: {
    title: { ar: "المعرفة بداية القرار الصحيح.", en: "Knowledge is the start of a good decision." },
    text: { ar: "لو لديك سؤال طبي بعد القراءة، فريقنا جاهز للرد عليك مباشرة.", en: "If reading raised a medical question, our team is ready to answer you directly." },
  },
  contact: {
    title: { ar: "خطوتك الأولى على بُعد رسالة.", en: "Your first step is one message away." },
    text: { ar: "اختر الطريقة الأنسب لك وسنرد عليك في أقرب وقت.", en: "Pick whichever way suits you and we'll reply as soon as possible." },
  },
};

const sampleHero = (key: PageKey): PageCopy => ({
  ...pages[key],
  heroImage: "",
  primaryBtn: both((u) => u.common.bookNow),
  secondaryBtn: both((u) => u.common.ourServices),
  ctaTitle: ctaCopy[key].title,
  ctaText: ctaCopy[key].text,
});

export const PAGE_KEYS: PageKey[] = ["home", "about", "services", "reviews", "beforeAfter", "videos", "articles", "contact"];
/** DB slug ↔ PageKey (the DB uses kebab-case for before-after). */
export const pageSlug = (k: PageKey) => (k === "beforeAfter" ? "before-after" : k);
export const pageKeyOf = (slug: string): PageKey | undefined => PAGE_KEYS.find((k) => pageSlug(k) === slug);

export const NAV_ROUTES: { path: string; key: "home" | "about" | "services" | "reviews" | "beforeAfter" | "videos" | "articles" | "contact" }[] = [
  { path: "/", key: "home" },
  { path: "/about", key: "about" },
  { path: "/services", key: "services" },
  { path: "/reviews", key: "reviews" },
  { path: "/before-after", key: "beforeAfter" },
  { path: "/videos", key: "videos" },
  { path: "/articles", key: "articles" },
  { path: "/contact", key: "contact" },
];

export const STATIC_SERVICE_SLUGS: ReadonlySet<string> = new Set(services.map((s) => s.slug));
export const STATIC_ARTICLE_SLUGS: ReadonlySet<string> = new Set(articles.map((a) => a.slug));

export const fallback: CmsData = {
  site: {
    url: site.url,
    name: site.name,
    shortName: site.shortName,
    title: site.title,
    logoUrl: "",
    navLabels: Object.fromEntries(NAV_ROUTES.map((r) => [r.path, both((u) => u.nav[r.key])])),
    navCta: both((u) => u.nav.book),
    footerText: both((u) => u.footer.about),
    copyright: both((u) => u.footer.rights),
    phone: site.phone,
    phone2: { display: "", tel: "" },
    whatsapp: site.whatsapp,
    whatsappMessage: {
      ar: "مرحباً د. أدهم، أودّ الاستفسار عن حجز استشارة.",
      en: "Hello Dr. Adham, I'd like to enquire about booking a consultation.",
    },
    email: site.email,
    socials: { ...site.socials },
    clinics: site.clinics,
    mapEmbedUrl: "",
    portrait: site.portrait,
  },
  pages: Object.fromEntries(PAGE_KEYS.map((k) => [k, sampleHero(k)])) as Record<PageKey, PageCopy>,
  headings: headings as unknown as Record<string, any>,
  intro: { ...intro, video: site.introVideo },
  stats,
  marqueeWords,
  whyPoints,
  journey,
  faqs: faqs.map((f, i) => ({ id: `faq-${i}`, q: f.q, a: f.a, home: Boolean(f.home) })),
  reviews: reviews.map((r, i) => ({
    id: `rev-${i}`,
    name: r.name,
    procedure: services.find((s) => s.slug === r.service)?.title ?? { ar: "", en: "" },
    rating: r.rating,
    text: r.text,
    home: i < 6,
  })),
  videos: videos.map((v, i) => ({
    id: v.id,
    category: v.category,
    duration: v.duration,
    title: v.title,
    source: v.source,
    videoUrl: "",
    thumbnailUrl: "",
    orientation: "vertical",
    home: i < 3,
  })),
  services: services.map((s) => ({ ...s, id: s.slug, procedures: [] })),
  protocol,
  articles: articles.map((a, i) => ({ ...a, id: a.slug, home: i < 3 })),
  beforeAfter: beforeAfter.map((b, i) => ({ ...b, home: i < 3 })),
  doctorMessage: { ...doctorMessage, portrait: "" },
  aboutVideo: {},
  timeline,
  expertise,
  certificates,
};
