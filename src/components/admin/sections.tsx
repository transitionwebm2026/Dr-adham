"use client";

/** The 7 dashboard sections. Every editor is a FieldDef[] schema rendered by FormFields. */
import { ArrowUpRight, FileText, Film, HelpCircle, Home as HomeIcon, Images, LayoutGrid, MessageSquareQuote, Settings2, Stethoscope } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getSupabase } from "@/cms/client";
import { fallback, NAV_ROUTES, PAGE_KEYS, pageSlug } from "@/cms/fallback";
import { Btn, Card, Notice, Spinner, Tabs } from "./kit";
import { CollectionEditor, SingleRowEditor } from "./editors";
import { ICON_OPTIONS, type FieldDef, type Option } from "./fields";

export type SectionKey = "overview" | "site" | "heroes" | "home" | "services" | "media" | "reviews";

/* ───────────────────────── shared option lists ───────────────────────── */
const PAGE_LABELS: Record<string, string> = {
  home: "الرئيسية",
  about: "عن الدكتور",
  services: "الخدمات",
  reviews: "آراء المرضى",
  "before-after": "قبل وبعد",
  videos: "الفيديوهات",
  articles: "المقالات",
  contact: "تواصل معنا",
};
const NAV_LABELS: Record<string, string> = {
  "/": "الرئيسية",
  "/about": "عن الدكتور",
  "/services": "الخدمات",
  "/reviews": "آراء المرضى",
  "/before-after": "قبل وبعد",
  "/videos": "الفيديوهات",
  "/articles": "المقالات",
  "/contact": "تواصل معنا",
};
const VIDEO_CATEGORIES: Option[] = [
  { value: "awareness", label: "توعية" },
  { value: "cases", label: "حالات" },
  { value: "tips", label: "نصائح" },
];
const RATINGS: Option[] = [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: "★".repeat(n) }));

const emptyBi = { ar: "", en: "" };

/** specialties as <select> options (slug → Arabic title) */
function useServiceOptions(): Option[] {
  const [opts, setOpts] = useState<Option[]>([]);
  useEffect(() => {
    (async () => {
      const sb = await getSupabase("admin");
      const { data } = (await sb?.from("service_categories").select("slug,title_ar").order("sort_order")) ?? { data: null };
      setOpts((data ?? []).map((r) => ({ value: r.slug, label: r.title_ar })));
    })();
  }, []);
  return opts;
}

/* ───────────────────────── 2. identity / contact / footer ───────────────────────── */
const SITE_FIELDS: FieldDef[] = [
  {
    type: "group",
    label: "الهوية",
    fields: [
      { type: "bi", key: "name", label: "اسم الدكتور", required: true },
      { type: "bi", key: "short_name", label: "الاسم المختصر" },
      { type: "bi", key: "title", label: "اللقب / التخصص" },
      { type: "image", key: "logo_url", label: "اللوجو (يستبدل اللوجو الافتراضي في الـ Navbar والفوتر)", aspect: "aspect-[3/1]", folder: "brand", hint: "PNG شفاف يُفضّل. اتركه فارغاً لاستخدام لوجو «Adham logo»." },
      { type: "image", key: "portrait_url", label: "صورة الدكتور الافتراضية (الصفحة الرئيسية وصفحة عن الدكتور)", aspect: "aspect-[4/5]", folder: "portraits" },
      { type: "text", key: "site_url", label: "رابط الموقع النهائي (للـ SEO)", ltr: true, placeholder: "https://www.example.com" },
    ],
  },
  {
    type: "group",
    label: "القائمة العلوية (Navbar)",
    fields: [
      { type: "bi", key: "nav_cta", label: "نص زر الحجز" },
      {
        type: "object",
        key: "nav_labels",
        label: "أسماء الصفحات في القائمة",
        fields: NAV_ROUTES.map((r) => ({ type: "bi" as const, key: r.path, label: NAV_LABELS[r.path] })),
      },
    ],
  },
  {
    type: "group",
    label: "أرقام التواصل والواتساب",
    fields: [
      { type: "text", key: "phone_primary", label: "رقم الهاتف الرئيسي", ltr: true, placeholder: "+20 100 000 0000", required: true },
      { type: "text", key: "phone_secondary", label: "رقم هاتف ثانٍ (اختياري)", ltr: true },
      { type: "text", key: "whatsapp_number", label: "رقم الواتساب (بالصيغة الدولية، أرقام فقط)", ltr: true, placeholder: "201000000000", hint: "بدون + وبدون مسافات", required: true },
      { type: "bitextarea", key: "whatsapp_message", label: "رسالة الواتساب الجاهزة", rows: 2 },
      { type: "text", key: "email", label: "البريد الإلكتروني (اختياري)", ltr: true },
    ],
  },
  {
    type: "group",
    label: "العيادات والعناوين",
    fields: [
      {
        type: "list",
        key: "clinics",
        label: "العيادات",
        itemLabel: "عيادة",
        titleOf: (c) => c.name?.ar,
        newItem: () => ({ id: `clinic-${Date.now().toString(36)}`, name: { ...emptyBi }, address: { ...emptyBi }, hours: { ...emptyBi }, phone: "", geo: { lat: 30.0444, lng: 31.2357 } }),
        fields: [
          { type: "bi", key: "name", label: "اسم العيادة" },
          { type: "bitextarea", key: "address", label: "العنوان", rows: 2 },
          { type: "bitextarea", key: "hours", label: "مواعيد العمل", rows: 2 },
          { type: "text", key: "phone", label: "هاتف العيادة", ltr: true },
          {
            type: "object",
            key: "geo",
            label: "الإحداثيات (لزر الاتجاهات)",
            hint: "من خرائط جوجل: اضغط بزر الماوس الأيمن على المكان ثم انسخ الرقمين.",
            fields: [
              { type: "number", key: "lat", label: "خط العرض (lat)" },
              { type: "number", key: "lng", label: "خط الطول (lng)" },
            ],
          },
        ],
      },
      {
        type: "textarea",
        key: "map_embed_url",
        label: "كود خريطة جوجل (اختياري)",
        rows: 3,
        ltr: true,
        hint: "خرائط جوجل ← مشاركة ← تضمين خريطة ← انسخ الكود كله (iframe) أو الرابط فقط. إن تُرك فارغاً تُستخدم إحداثيات العيادة.",
      },
    ],
  },
  {
    type: "group",
    label: "السوشيال ميديا",
    fields: [
      { type: "url", key: "facebook_url", label: "فيسبوك" },
      { type: "url", key: "instagram_url", label: "إنستجرام" },
      { type: "url", key: "tiktok_url", label: "تيك توك" },
      { type: "url", key: "youtube_url", label: "يوتيوب" },
    ],
  },
  {
    type: "group",
    label: "الفوتر",
    fields: [
      { type: "bitextarea", key: "footer_text", label: "نبذة الفوتر", rows: 3 },
      { type: "bi", key: "copyright", label: "نص حقوق النشر (بعد الاسم والسنة)" },
    ],
  },
];

/* ───────────────────────── 3. heroes + closing CTA ───────────────────────── */
const HERO_FIELDS: FieldDef[] = [
  {
    type: "group",
    label: "بنر الصفحة (Hero)",
    fields: [
      { type: "image", key: "hero_image_url", label: "صورة الدكتور في البنر (بعرض البنر كله)", aspect: "aspect-[16/7]", folder: "heroes", hint: "صورة أفقية عريضة (مثلاً 1920×900) والدكتور في المنتصف. جهة النص (يمين في العربي / يسار في الإنجليزي) تُترك فاضية. بتتغطّي بتدرّج داكن لوضوح النص." },
      { type: "bi", key: "eyebrow", label: "العنوان الصغير فوق العنوان" },
      { type: "bi", key: "title", label: "العنوان الرئيسي", required: true },
      { type: "bitextarea", key: "subtitle", label: "النص التعريفي (سطران)", rows: 3 },
    ],
  },
  {
    type: "group",
    label: "أزرار البنر (الصفحة الرئيسية فقط)",
    fields: [
      { type: "bi", key: "primary_btn", label: "نص الزر الأول (حجز استشارة)" },
      { type: "bi", key: "secondary_btn", label: "نص الزر الثاني (خدماتنا)" },
    ],
  },
  {
    type: "group",
    label: "القسم الختامي (CTA) أسفل الصفحة",
    fields: [
      { type: "bi", key: "cta_title", label: "العنوان (سطران)" },
      { type: "bitextarea", key: "cta_text", label: "النص الداعم", rows: 2 },
    ],
  },
];

export function HeroesSection() {
  const [page, setPage] = useState("home");
  return (
    <div className="grid gap-5">
      <Tabs tabs={PAGE_KEYS.map((k) => ({ key: pageSlug(k), label: PAGE_LABELS[pageSlug(k)] }))} value={page} onChange={setPage} />
      <Card title={`بنر وCTA صفحة «${PAGE_LABELS[page]}»`} hint="زرّا الـ CTA (تواصل معنا / واتساب) ثابتان ويستخدمان بيانات التواصل من قسم «الهوية والتواصل».">
        <SingleRowEditor key={page} table="page_heroes" match={{ page_slug: page }} fields={HERO_FIELDS} defaults={{}} />
      </Card>
    </div>
  );
}

/* ───────────────────────── 4. home + about ───────────────────────── */
const HEADING_GROUPS: Record<string, string> = {
  featured: "الرئيسية — أهم الجراحات",
  why: "الرئيسية — لماذا الدكتور",
  journey: "الرئيسية — رحلة المريض",
  reviews: "الرئيسية — آراء المرضى",
  beforeAfter: "الرئيسية — قبل وبعد",
  videos: "الرئيسية — الفيديوهات",
  articles: "الرئيسية — المقالات",
  faq: "الأسئلة الشائعة",
  message: "عن الدكتور — كلمة الدكتور",
  timeline: "عن الدكتور — المسيرة",
  fullVideo: "عن الدكتور — الفيديو التعريفي",
  expertise: "عن الدكتور — مجالات الخبرة",
  certificates: "عن الدكتور — الشهادات",
  achievements: "عن الدكتور — الإنجازات",
  specialties: "الخدمات — التخصصات",
  protocol: "الخدمات — كيف نحدد العلاج",
  serviceDetail: "صفحة تفاصيل الخدمة — عناوين الأقسام",
  article: "صفحة المقال — عناوين الأقسام",
};
const HEADING_PARTS: Record<string, string> = {
  eyebrow: "العنوان الصغير",
  title: "العنوان",
  text: "النص",
  overview: "نظرة عامة",
  facts: "معلومات سريعة",
  duration: "مدة الإجراء",
  anesthesia: "التخدير",
  recoveryTime: "فترة التعافي",
  indications: "متى تحتاج هذا الإجراء؟",
  steps: "خطوات الإجراء",
  recovery: "رحلة التعافي",
  benefits: "ماذا ستكسب؟",
  faqs: "أسئلة عن الإجراء",
  related: "ذات صلة",
  procedures: "الإجراءات داخل التخصص",
  note: "ملاحظة",
  toc: "محتوى المقال",
  author: "كتبه",
  share: "شارك المقال",
  featured: "مقال مميز",
};
const HEADING_FIELDS: FieldDef[] = Object.entries(fallback.headings).map(([group, parts]) => ({
  type: "object" as const,
  key: group,
  label: HEADING_GROUPS[group] ?? group,
  fields: Object.keys(parts as object).map((p) => ({
    type: p === "text" || p === "note" ? ("bitextarea" as const) : ("bi" as const),
    key: p,
    label: HEADING_PARTS[p] ?? p,
    rows: 2,
  })),
}));

const POINT_FIELDS: FieldDef[] = [
  { type: "select", key: "icon", label: "الأيقونة", options: ICON_OPTIONS },
  { type: "bi", key: "title", label: "العنوان" },
  { type: "bitextarea", key: "text", label: "الوصف", rows: 3 },
];
const newPoint = () => ({ icon: "sparkles", title: { ...emptyBi }, text: { ...emptyBi } });
const pointTitle = (p: any) => p.title?.ar;

type HomeTab = "intro" | "stats" | "why" | "journey" | "headings" | "message" | "aboutVideo" | "timeline" | "expertise" | "certs";
const HOME_TABS: { key: HomeTab; label: string }[] = [
  { key: "intro", label: "الفيديو التعريفي والنبذة" },
  { key: "stats", label: "الأرقام والإحصائيات" },
  { key: "why", label: "لماذا الدكتور (4 نقاط)" },
  { key: "journey", label: "رحلة المريض" },
  { key: "headings", label: "عناوين الأقسام" },
  { key: "message", label: "كلمة الدكتور" },
  { key: "aboutVideo", label: "فيديو «عن الدكتور»" },
  { key: "timeline", label: "المسيرة العلمية" },
  { key: "expertise", label: "مجالات الخبرة" },
  { key: "certs", label: "الشهادات" },
];

export function HomeAboutSection() {
  const [tab, setTab] = useState<HomeTab>("intro");
  const services = useServiceOptions();
  const home = { table: "home_sections", match: { id: 1 } };
  const about = { table: "about_content", match: { id: 1 } };

  const body = (() => {
    switch (tab) {
      case "intro":
        return (
          <Card title="الفيديو التعريفي (الصفحة الرئيسية) والنبذة عن الدكتور" hint="فيديو أفقي 16:9 مع صورة غلاف إجبارية.">
            <SingleRowEditor
              {...home}
              fields={[
                { type: "video", key: "intro_video_url", thumbKey: "intro_thumbnail_url", label: "الفيديو التعريفي", folder: "intro" },
                { type: "bi", key: "intro_eyebrow", label: "العنوان الصغير" },
                { type: "bi", key: "intro_title", label: "العنوان" },
                { type: "bitextarea", key: "intro_text", label: "نبذة عن الدكتور (مختصرة)", rows: 5 },
                { type: "bi", key: "intro_more", label: "نص زر «اقرأ المزيد»" },
                { type: "bilist", key: "intro_pillars", label: "الكلمات الثلاث العائمة حول الفيديو", itemLabel: "إضافة كلمة" },
              ]}
            />
          </Card>
        );
      case "stats":
        return (
          <Card title="الأرقام المتحركة" hint="تظهر في شريط الأرقام (الرئيسية) وفي «عن الدكتور». أول رقم يظهر أيضاً في بنر الرئيسية.">
            <SingleRowEditor
              {...home}
              fields={[
                {
                  type: "list",
                  key: "stats",
                  label: "الأرقام",
                  itemLabel: "رقم",
                  titleOf: (s) => `${s.value ?? ""}${s.suffix ?? ""} — ${s.label?.ar ?? ""}`,
                  newItem: () => ({ value: 0, suffix: "+", label: { ...emptyBi } }),
                  fields: [
                    { type: "number", key: "value", label: "الرقم" },
                    { type: "text", key: "suffix", label: "رمز بعد الرقم (+ أو %)", ltr: true },
                    { type: "bi", key: "label", label: "الوصف" },
                  ],
                },
                { type: "bilist", key: "marquee_words", label: "الشريط المتحرك فوق الأرقام", itemLabel: "إضافة كلمة" },
              ]}
            />
          </Card>
        );
      case "why":
        return (
          <Card title="لماذا تختار الدكتور؟" hint="تظهر كنقاط مرقّمة 1 – 4.">
            <SingleRowEditor {...home} fields={[{ type: "list", key: "why_points", label: "النقاط", itemLabel: "نقطة", titleOf: pointTitle, newItem: newPoint, fields: POINT_FIELDS }]} />
          </Card>
        );
      case "journey":
        return (
          <Card title="رحلة المريض" hint="من الاستشارة حتى المتابعة — رتّب الخطوات بالأسهم.">
            <SingleRowEditor {...home} fields={[{ type: "list", key: "journey_steps", label: "الخطوات", itemLabel: "خطوة", titleOf: pointTitle, newItem: newPoint, fields: POINT_FIELDS }]} />
          </Card>
        );
      case "headings":
        return <HeadingsCard />;
      case "message":
        return (
          <Card title="كلمة الدكتور (بصيغة المتكلم)" hint="نص شخصي مختلف عن النبذة المختصرة في الرئيسية.">
            <SingleRowEditor
              {...about}
              fields={[
                { type: "image", key: "portrait_url", label: "صورة الدكتور بجانب الكلمة", aspect: "aspect-[4/5]", folder: "portraits" },
                { type: "bi", key: "message_title", label: "عنوان الكلمة" },
                { type: "bilist", key: "message_paragraphs", label: "فقرات الكلمة", itemLabel: "إضافة فقرة", textarea: true },
                { type: "bi", key: "signature", label: "التوقيع" },
              ]}
            />
          </Card>
        );
      case "aboutVideo":
        return (
          <Card title="الفيديو التعريفي بعرض الشاشة (صفحة عن الدكتور)">
            <SingleRowEditor {...about} fields={[{ type: "video", key: "video_url", thumbKey: "video_thumbnail_url", label: "الفيديو التعريفي", folder: "about" }]} />
          </Card>
        );
      case "timeline":
        return (
          <Card title="المسيرة العلمية والمهنية" hint="سنة التخرج، الجامعة، الزمالات، الخبرة…">
            <SingleRowEditor
              {...about}
              fields={[
                {
                  type: "list",
                  key: "timeline",
                  label: "المحطات",
                  itemLabel: "محطة",
                  titleOf: (t) => `${t.year ? `${t.year} — ` : ""}${t.title?.ar ?? ""}`,
                  newItem: () => ({ year: "", title: { ...emptyBi }, place: { ...emptyBi }, text: { ...emptyBi } }),
                  fields: [
                    { type: "text", key: "year", label: "السنة", ltr: true },
                    { type: "bi", key: "title", label: "العنوان (الدرجة / المنصب)" },
                    { type: "bi", key: "place", label: "الجهة" },
                    { type: "bitextarea", key: "text", label: "وصف مختصر", rows: 3 },
                  ],
                },
              ]}
            />
          </Card>
        );
      case "expertise":
        return (
          <Card title="مجالات الخبرة والتخصص">
            <SingleRowEditor
              {...about}
              fields={[
                {
                  type: "list",
                  key: "expertise",
                  label: "المجالات",
                  itemLabel: "مجال",
                  titleOf: (e) => e.title?.ar,
                  newItem: () => ({ icon: "sparkles", slug: "", title: { ...emptyBi }, text: { ...emptyBi }, image: "" }),
                  fields: [
                    { type: "select", key: "icon", label: "الأيقونة", options: ICON_OPTIONS },
                    { type: "select", key: "slug", label: "يفتح صفحة الخدمة", options: services },
                    { type: "bi", key: "title", label: "العنوان" },
                    { type: "bi", key: "text", label: "وصف قصير" },
                    { type: "image", key: "image", label: "صورة (اختياري)", folder: "expertise" },
                  ],
                },
              ]}
            />
          </Card>
        );
      case "certs":
        return (
          <Card title="الشهادات والاعتمادات" hint="ارفع صورة الشهادة لتظهر مكبّرة عند الضغط.">
            <SingleRowEditor
              {...about}
              fields={[
                {
                  type: "list",
                  key: "certificates",
                  label: "الشهادات",
                  itemLabel: "شهادة",
                  titleOf: (c) => c.title?.ar,
                  newItem: () => ({ title: { ...emptyBi }, issuer: { ...emptyBi }, year: "", image: "" }),
                  fields: [
                    { type: "bi", key: "title", label: "اسم الشهادة" },
                    { type: "bi", key: "issuer", label: "الجهة المانحة" },
                    { type: "text", key: "year", label: "السنة", ltr: true },
                    { type: "image", key: "image", label: "صورة الشهادة", folder: "certificates", aspect: "aspect-[4/3]" },
                  ],
                },
              ]}
            />
          </Card>
        );
    }
  })();

  return (
    <div className="grid gap-5">
      <Tabs tabs={HOME_TABS} value={tab} onChange={setTab} />
      {body}
    </div>
  );
}

function HeadingsCard() {
  return (
    <Card title="عناوين الأقسام ونصوصها" hint="العنوان الصغير + العنوان + النص لكل قسم في كل صفحات الموقع.">
      <SingleRowEditor table="home_sections" match={{ id: 1 }} fields={[{ type: "object", key: "headings", label: "", fields: HEADING_FIELDS }]} />
    </Card>
  );
}

/* ───────────────────────── 5. services ───────────────────────── */
const CATEGORY_FIELDS: FieldDef[] = [
  { type: "text", key: "slug", label: "الرابط المختصر (Slug) — إنجليزي بدون مسافات", slug: true, required: true, hint: "مثال: dental-implants — يظهر في رابط الصفحة" },
  { type: "bi", key: "title", label: "اسم التخصص / الجراحة", required: true },
  { type: "bitextarea", key: "description", label: "وصف مختصر (يظهر في الكارت)", rows: 3 },
  { type: "image", key: "cover_image_url", label: "صورة الكارت", folder: "services", aspect: "aspect-[4/3]" },
  { type: "select", key: "icon", label: "الأيقونة", options: ICON_OPTIONS },
  { type: "bool", key: "is_featured_on_home", label: "عرض في الصفحة الرئيسية", hint: "يظهر أول 3 تخصصات مفعّلة في «أهم الجراحات»" },
  {
    type: "object",
    key: "details",
    label: "تفاصيل صفحة التخصص",
    fields: [
      { type: "bitextarea", key: "overview", label: "نظرة عامة", rows: 5 },
      {
        type: "object",
        key: "facts",
        label: "معلومات سريعة",
        fields: [
          { type: "bi", key: "duration", label: "مدة الإجراء" },
          { type: "bi", key: "anesthesia", label: "التخدير" },
          { type: "bi", key: "recovery", label: "فترة التعافي" },
        ],
      },
      { type: "bilist", key: "indications", label: "متى تحتاج هذا الإجراء؟", itemLabel: "إضافة حالة" },
      {
        type: "list",
        key: "steps",
        label: "خطوات الإجراء",
        itemLabel: "خطوة",
        titleOf: (s) => s.title?.ar,
        newItem: () => ({ title: { ...emptyBi }, text: { ...emptyBi } }),
        fields: [
          { type: "bi", key: "title", label: "عنوان الخطوة" },
          { type: "bitextarea", key: "text", label: "الشرح", rows: 3 },
        ],
      },
      {
        type: "list",
        key: "recovery",
        label: "رحلة التعافي",
        itemLabel: "مرحلة",
        titleOf: (s) => s.time?.ar,
        newItem: () => ({ time: { ...emptyBi }, text: { ...emptyBi } }),
        fields: [
          { type: "bi", key: "time", label: "الفترة (مثال: الأسبوع 1 – 2)" },
          { type: "bitextarea", key: "text", label: "ماذا يحدث", rows: 2 },
        ],
      },
      { type: "bilist", key: "benefits", label: "ماذا ستكسب؟", itemLabel: "إضافة فائدة" },
      {
        type: "list",
        key: "faqs",
        label: "أسئلة عن هذا الإجراء",
        itemLabel: "سؤال",
        titleOf: (s) => s.q?.ar,
        newItem: () => ({ q: { ...emptyBi }, a: { ...emptyBi } }),
        fields: [
          { type: "bi", key: "q", label: "السؤال" },
          { type: "bitextarea", key: "a", label: "الإجابة", rows: 3 },
        ],
      },
    ],
  },
];

const PROCEDURE_FIELDS: FieldDef[] = [
  { type: "bi", key: "title", label: "اسم العملية / الإجراء", required: true },
  { type: "bitextarea", key: "description", label: "الوصف", rows: 3 },
  { type: "image", key: "image_url", label: "صورة", folder: "procedures", aspect: "aspect-[16/10]" },
];

type ServicesTab = "categories" | "protocol";
export function ServicesSection() {
  const [tab, setTab] = useState<ServicesTab>("categories");
  return (
    <div className="grid gap-5">
      <Tabs
        tabs={[
          { key: "categories", label: "التخصصات والعمليات" },
          { key: "protocol", label: "كيف نحدد العلاج المناسب" },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === "categories" ? (
        <Card title="التخصصات الدقيقة والجراحات" hint="كل تخصص له صفحة تفاصيل. افتح التخصص لتضيف العمليات المحددة التي تندرج تحته.">
          <CollectionEditor
            table="service_categories"
            fields={CATEGORY_FIELDS}
            titleOf={(r) => r.title_ar}
            subtitleOf={(r) => r.title_en}
            badgesOf={(r) => (r.is_featured_on_home ? ["في الرئيسية"] : [])}
            addLabel="إضافة تخصص جديد"
            newRow={() => ({ slug: "", icon: "sparkles", title_ar: "", title_en: "", description_ar: "", description_en: "", cover_image_url: "", is_featured_on_home: false, details: { overview: { ...emptyBi }, facts: { duration: { ...emptyBi }, anesthesia: { ...emptyBi }, recovery: { ...emptyBi } }, indications: [], steps: [], recovery: [], benefits: [], faqs: [] } })}
            renderExtra={(r) =>
              r.id ? (
                <div className="mt-6 rounded-3xl border border-brand-100 bg-white p-4 sm:p-5">
                  <h4 className="text-base font-black text-brand-700">العمليات والإجراءات داخل «{r.title_ar || "التخصص"}»</h4>
                  <p className="mb-4 mt-1 text-sm text-plum-500">كروت فرعية تظهر داخل صفحة التخصص.</p>
                  <CollectionEditor table="services" filter={{ col: "category_id", val: r.id }} fields={PROCEDURE_FIELDS} titleOf={(p) => p.title_ar} subtitleOf={(p) => p.title_en} addLabel="إضافة عملية" emptyText="لم تُضف عمليات لهذا التخصص بعد" newRow={() => ({ title_ar: "", title_en: "", description_ar: "", description_en: "", image_url: "" })} />
                </div>
              ) : (
                <Notice>احفظ التخصص أولاً ثم أضف العمليات التابعة له.</Notice>
              )
            }
          />
        </Card>
      ) : (
        <Card title="كيف يُحدَّد العلاج المناسب؟" hint="خطوات التقييم الطبي وتخطيط العلاج في صفحة الخدمات.">
          <CollectionEditor
            table="treatment_selection_steps"
            fields={[
              { type: "select", key: "icon", label: "الأيقونة", options: ICON_OPTIONS },
              { type: "bi", key: "title", label: "عنوان الخطوة", required: true },
              { type: "bitextarea", key: "text", label: "الشرح", rows: 3 },
            ]}
            titleOf={(r) => r.title_ar}
            subtitleOf={(r) => r.title_en}
            addLabel="إضافة خطوة"
            newRow={() => ({ icon: "sparkles", title_ar: "", title_en: "", text_ar: "", text_en: "" })}
          />
        </Card>
      )}
    </div>
  );
}

/* ───────────────────────── 6. videos + articles + before/after ───────────────────────── */
type MediaTab = "videos" | "articles" | "ba";
export function MediaSection() {
  const [tab, setTab] = useState<MediaTab>("videos");
  const services = useServiceOptions();
  const articleFields = useMemo<FieldDef[]>(
    () => [
      { type: "bi", key: "title", label: "عنوان المقال", required: true },
      { type: "text", key: "slug", label: "الرابط المختصر (Slug) — إنجليزي بدون مسافات", slug: true, required: true, hint: "مثال: wisdom-teeth-guide" },
      { type: "bi", key: "category", label: "التصنيف" },
      { type: "image", key: "cover_image_url", label: "صورة الغلاف", folder: "articles", aspect: "aspect-[16/10]" },
      { type: "bitextarea", key: "excerpt", label: "ملخص قصير", rows: 3 },
      {
        type: "bitextarea",
        key: "content",
        label: "نص المقال",
        rows: 16,
        hint: "اكتب عنوان القسم بعد ## ، افصل الفقرات بسطر فارغ، وابدأ النقاط بـ - . مثال:\n## عنوان القسم\nفقرة نصية…\n\n- نقطة أولى\n- نقطة ثانية",
      },
      { type: "date", key: "published_at", label: "تاريخ النشر" },
      { type: "number", key: "read_minutes", label: "مدة القراءة (دقائق)" },
      { type: "bool", key: "is_featured_hero", label: "المقال المميز (الكبير أعلى صفحة المقالات)", hint: "مقال واحد فقط — تفعيله هنا يلغيه عن غيره" },
      { type: "bool", key: "is_featured_on_home", label: "عرض في الصفحة الرئيسية" },
    ],
    [],
  );

  return (
    <div className="grid gap-5">
      <Tabs
        tabs={[
          { key: "videos", label: "الفيديوهات" },
          { key: "articles", label: "المقالات" },
          { key: "ba", label: "قبل وبعد" },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === "videos" && (
        <Card title="الفيديوهات" hint="لكل فيديو ملف الفيديو + صورة الغلاف (إجبارية) حتى لا يُحمَّل الفيديو تلقائياً ويبقى الموقع سريعاً. 9 فيديوهات عمودية تملأ شبكة 3×3.">
          <CollectionEditor
            table="videos"
            fields={[
              { type: "bi", key: "title", label: "عنوان الفيديو", required: true },
              { type: "video", key: "video_url", thumbKey: "thumbnail_url", label: "الفيديو وصورة الغلاف", required: true, vertical: true },
              { type: "select", key: "orientation", label: "الاتجاه", options: [{ value: "vertical", label: "عمودي 9:16 (ريلز)" }, { value: "landscape", label: "أفقي 16:9" }] },
              { type: "select", key: "category", label: "التصنيف", options: VIDEO_CATEGORIES },
              { type: "text", key: "duration", label: "المدة (مثال 1:12)", ltr: true },
              { type: "bool", key: "is_featured_on_home", label: "عرض في الصفحة الرئيسية", hint: "أول 3 فيديوهات مفعّلة" },
            ]}
            titleOf={(r) => r.title_ar}
            subtitleOf={(r) => r.title_en}
            badgesOf={(r) => [r.thumbnail_url ? "" : "بدون غلاف ⚠", r.is_featured_on_home ? "في الرئيسية" : ""].filter(Boolean)}
            addLabel="إضافة فيديو"
            newRow={() => ({ title_ar: "", title_en: "", video_url: "", thumbnail_url: "", orientation: "vertical", category: "awareness", duration: "", is_featured_on_home: false })}
          />
        </Card>
      )}
      {tab === "articles" && (
        <Card title="المقالات الطبية" hint="مقال جديد يظهر في صفحة المقالات فوراً، ويُنشأ له رابط تلقائي.">
          <CollectionEditor
            table="articles"
            fields={articleFields}
            titleOf={(r) => r.title_ar}
            subtitleOf={(r) => r.title_en}
            badgesOf={(r) => [r.is_featured_hero ? "المقال المميز" : "", r.is_featured_on_home ? "في الرئيسية" : ""].filter(Boolean)}
            addLabel="كتابة مقال جديد"
            newRow={() => ({ slug: "", title_ar: "", title_en: "", excerpt_ar: "", excerpt_en: "", content_ar: "", content_en: "", category_ar: "", category_en: "", cover_image_url: "", published_at: new Date().toISOString().slice(0, 10), read_minutes: 5, is_featured_hero: false, is_featured_on_home: false })}
            afterSave={async (saved, sb) => {
              if (saved.is_featured_hero) await sb.from("articles").update({ is_featured_hero: false }).neq("id", saved.id);
            }}
          />
        </Card>
      )}
      {tab === "ba" && (
        <Card title="قبل وبعد" hint="إمّا صورتا «قبل» و«بعد» بنفس الزاوية والحجم، أو — لحالة ليس لها مقارنة (مثل أشعة أو تخطيط رقمي) — «صورة مفردة» فقط فتظهر في كارت واحد بلا مقارنة. أول 3 حالات مفعّلة تظهر في الرئيسية، وأول حالة هي المميزة في الصفحة. تأكّد من موافقة المريض على النشر، ومن خلوّ الصورة من أي بيانات تُعرّف هويته (الاسم، تاريخ الميلاد، اسم المستشفى).">
          <CollectionEditor
            table="before_after"
            fields={[
              { type: "bi", key: "title", label: "عنوان الحالة", required: true },
              { type: "bitextarea", key: "description", label: "وصف مختصر", rows: 2 },
              { type: "image", key: "before_image_url", label: "صورة «قبل»", folder: "cases", aspect: "aspect-[4/5]" },
              { type: "image", key: "after_image_url", label: "صورة «بعد»", folder: "cases", aspect: "aspect-[4/5]" },
              { type: "image", key: "image_url", label: "صورة مفردة (بديل عن قبل/بعد — لأشعة أو تخطيط رقمي)", folder: "cases", aspect: "aspect-[4/5]" },
              { type: "select", key: "service_slug", label: "رابط «شاهد الإجراء» يفتح", options: services },
              { type: "bool", key: "is_featured_on_home", label: "عرض في الصفحة الرئيسية" },
            ]}
            titleOf={(r) => r.title_ar}
            subtitleOf={(r) => r.title_en}
            badgesOf={(r) => [(!r.before_image_url || !r.after_image_url) && !r.image_url ? "ناقص صورة ⚠" : ""].filter(Boolean)}
            addLabel="إضافة حالة"
            newRow={() => ({ service_slug: "", title_ar: "", title_en: "", description_ar: "", description_en: "", before_image_url: "", after_image_url: "", image_url: "", is_featured_on_home: false })}
          />
        </Card>
      )}
    </div>
  );
}

/* ───────────────────────── 7. reviews + FAQs ───────────────────────── */
type RevTab = "reviews" | "faqs";
export function ReviewsFaqSection() {
  const [tab, setTab] = useState<RevTab>("reviews");
  return (
    <div className="grid gap-5">
      <Tabs
        tabs={[
          { key: "reviews", label: "آراء المرضى" },
          { key: "faqs", label: "الأسئلة الشائعة" },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === "reviews" ? (
        <Card title="آراء المرضى" hint="9 آراء تملأ شبكة 3×3 في صفحة الآراء. فعّل «عرض في الرئيسية» لما يظهر في الشريط المتحرك (حتى 6).">
          <CollectionEditor
            table="reviews"
            fields={[
              { type: "bi", key: "name", label: "اسم المريض (مثال: أحمد م.)", required: true },
              { type: "bi", key: "procedure", label: "الإجراء" },
              { type: "bitextarea", key: "text", label: "نص الرأي", rows: 4, required: true },
              { type: "select", key: "rating", label: "التقييم", options: RATINGS },
              { type: "bool", key: "is_featured_on_home", label: "عرض في الصفحة الرئيسية" },
            ]}
            titleOf={(r) => `${r.name_ar} — ${"★".repeat(Number(r.rating) || 0)}`}
            subtitleOf={(r) => r.text_ar}
            badgesOf={(r) => (r.is_featured_on_home ? ["في الرئيسية"] : [])}
            addLabel="إضافة رأي"
            newRow={() => ({ name_ar: "", name_en: "", procedure_ar: "", procedure_en: "", text_ar: "", text_en: "", rating: 5, is_featured_on_home: false })}
          />
        </Card>
      ) : (
        <Card title="الأسئلة الشائعة" hint="الأسئلة المفعّل عليها «عرض في الرئيسية» تظهر في الصفحة الرئيسية (يُفضَّل 4)، وكلها تظهر في صفحة الخدمات.">
          <CollectionEditor
            table="faqs"
            fields={[
              { type: "bi", key: "question", label: "السؤال", required: true },
              { type: "bitextarea", key: "answer", label: "الإجابة", rows: 4, required: true },
              { type: "bool", key: "show_on_home", label: "عرض في الصفحة الرئيسية" },
            ]}
            titleOf={(r) => r.question_ar}
            subtitleOf={(r) => r.question_en}
            badgesOf={(r) => (r.show_on_home ? ["في الرئيسية"] : [])}
            addLabel="إضافة سؤال"
            newRow={() => ({ question_ar: "", question_en: "", answer_ar: "", answer_en: "", show_on_home: false })}
          />
        </Card>
      )}
    </div>
  );
}

export function SiteSection() {
  return (
    <Card title="الهوية والتواصل والفوتر" hint="اللوجو، الأرقام، الواتساب، العيادات، الخريطة، السوشيال، ونصوص القائمة العلوية والفوتر.">
      <SingleRowEditor table="site_settings" match={{ id: 1 }} fields={SITE_FIELDS} />
    </Card>
  );
}

/* ───────────────────────── 1. overview ───────────────────────── */
const COUNTS: { table: string; label: string; to: SectionKey; icon: typeof FileText }[] = [
  { table: "service_categories", label: "تخصصات وجراحات", to: "services", icon: Stethoscope },
  { table: "services", label: "عمليات فرعية", to: "services", icon: LayoutGrid },
  { table: "reviews", label: "آراء مرضى", to: "reviews", icon: MessageSquareQuote },
  { table: "faqs", label: "أسئلة شائعة", to: "reviews", icon: HelpCircle },
  { table: "videos", label: "فيديوهات", to: "media", icon: Film },
  { table: "articles", label: "مقالات", to: "media", icon: FileText },
  { table: "before_after", label: "حالات قبل وبعد", to: "media", icon: Images },
];

export function OverviewSection({ go }: { go: (k: SectionKey) => void }) {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [noThumb, setNoThumb] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const sb = await getSupabase("admin");
      if (!sb) return;
      const res = await Promise.all(COUNTS.map((c) => sb.from(c.table).select("id", { count: "exact", head: true })));
      if (res.some((r) => r.error)) {
        setError("الجداول غير موجودة بعد — شغّل ملف supabase/schema.sql في SQL Editor.");
        return;
      }
      setCounts(Object.fromEntries(COUNTS.map((c, i) => [c.table, res[i].count ?? 0])));
      const { count } = await sb.from("videos").select("id", { count: "exact", head: true }).eq("thumbnail_url", "");
      setNoThumb(count ?? 0);
    })();
  }, []);

  if (error) return <Notice kind="err">{error}</Notice>;
  if (!counts) return <Spinner />;

  const jump: { to: SectionKey; label: string; hint: string; icon: typeof FileText }[] = [
    { to: "site", label: "الهوية والتواصل والفوتر", hint: "اللوجو، الهاتف، الواتساب، العيادات", icon: Settings2 },
    { to: "heroes", label: "بنرات الصفحات والـ CTA", hint: "صورة الدكتور وعناوين كل صفحة", icon: LayoutGrid },
    { to: "home", label: "الرئيسية وعن الدكتور", hint: "الفيديو، الأرقام، المسيرة، الشهادات", icon: HomeIcon },
  ];

  return (
    <div className="grid gap-6">
      {noThumb > 0 && <Notice kind="warn">يوجد {noThumb} فيديو بدون صورة غلاف — أضف صورة الغلاف من قسم «الفيديوهات والمقالات».</Notice>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {COUNTS.map(({ table, label, to, icon: I }) => (
          <button key={table} type="button" onClick={() => go(to)} className="group rounded-3xl border border-plum-100 bg-white p-5 text-start transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg">
            <span className="grid size-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
              <I className="size-5" />
            </span>
            <span className="mt-4 block text-3xl font-black text-plum-900" dir="ltr">
              {counts[table]}
            </span>
            <span className="text-sm font-bold text-plum-500">{label}</span>
          </button>
        ))}
      </div>
      <Card title="اذهب مباشرة إلى">
        <div className="grid gap-3 md:grid-cols-3">
          {jump.map(({ to, label, hint, icon: I }) => (
            <button key={to} type="button" onClick={() => go(to)} className="flex items-center gap-4 rounded-2xl bg-plum-50 p-4 text-start transition-colors hover:bg-brand-50">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
                <I className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block font-extrabold text-plum-900">{label}</span>
                <span className="text-sm text-plum-500">{hint}</span>
              </span>
              <ArrowUpRight className="size-5 text-brand-600 rtl:-scale-x-100" />
            </button>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <a href="/ar/" target="_blank" rel="noopener noreferrer">
            <Btn variant="soft">فتح الموقع (عربي)</Btn>
          </a>
          <a href="/en/" target="_blank" rel="noopener noreferrer">
            <Btn variant="soft">Open site (English)</Btn>
          </a>
        </div>
      </Card>
      <Notice>بعد الحفظ، حدّث صفحة الموقع لترى التغيير. النصوص والصور تُحمَّل من قاعدة البيانات مباشرة — لا حاجة لإعادة رفع الموقع على Hostinger.</Notice>
    </div>
  );
}
