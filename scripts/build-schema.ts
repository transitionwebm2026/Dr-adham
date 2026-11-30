/**
 * Builds supabase/schema.sql = supabase/schema.base.sql (DDL, RLS, storage) + a seed block generated from the
 * static content in /src/data, so the database starts identical to what the site already shows.
 *
 *   npm run db:schema
 *
 * The seed is re-runnable and never overwrites the doctor's edits: single-row tables / slugs use
 * `on conflict do nothing`, list tables are only seeded while they are still empty.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fallback as fb, PAGE_KEYS, pageSlug } from "../src/cms/fallback";
import { serializeArticle } from "../src/cms/article-text";

const q = (v: unknown): string => (v === null || v === undefined || v === "" ? "''" : `'${String(v).replace(/'/g, "''")}'`);
const qn = (v: unknown): string => (v === null || v === undefined || v === "" ? "null" : q(v));
const js = (v: unknown): string => `$j$${JSON.stringify(v)}$j$::jsonb`;
const b = (v: boolean) => (v ? "true" : "false");

/** insert … select … where the table is still empty */
function seedIfEmpty(table: string, cols: string[], rows: string[][]): string {
  if (!rows.length) return "";
  const values = rows.map((r) => `  (${r.join(", ")})`).join(",\n");
  return `insert into public.${table} (${cols.join(", ")})\nselect * from (values\n${values}\n) as v(${cols.join(", ")})\nwhere not exists (select 1 from public.${table});\n`;
}

const out: string[] = [];
out.push("-- ---------- 4. seed data (generated from /src/data — do not edit by hand) ----------");

/* site_settings */
const s = fb.site;
out.push(`insert into public.site_settings (id, site_url, name_ar, name_en, short_name_ar, short_name_en, title_ar, title_en, logo_url, nav_labels, nav_cta_ar, nav_cta_en,
  footer_text_ar, footer_text_en, copyright_ar, copyright_en, phone_primary, phone_secondary, whatsapp_number, whatsapp_message_ar, whatsapp_message_en, email,
  facebook_url, instagram_url, tiktok_url, youtube_url, clinics, map_embed_url, portrait_url)
values (1, ${q(s.url)}, ${q(s.name.ar)}, ${q(s.name.en)}, ${q(s.shortName.ar)}, ${q(s.shortName.en)}, ${q(s.title.ar)}, ${q(s.title.en)}, null, ${js(s.navLabels)},
  ${q(s.navCta.ar)}, ${q(s.navCta.en)}, ${q(s.footerText.ar)}, ${q(s.footerText.en)}, ${q(s.copyright.ar)}, ${q(s.copyright.en)},
  ${q(s.phone.display)}, ${q(s.phone2.display)}, ${q(s.whatsapp)}, ${q(s.whatsappMessage.ar)}, ${q(s.whatsappMessage.en)}, ${q(s.email)},
  ${q(s.socials.facebook)}, ${q(s.socials.instagram)}, ${q(s.socials.tiktok)}, ${q(s.socials.youtube)}, ${js(s.clinics)}, '', '')
on conflict (id) do nothing;
`);

/* page_heroes */
out.push(
  `insert into public.page_heroes (page_slug, eyebrow_ar, eyebrow_en, title_ar, title_en, subtitle_ar, subtitle_en, hero_image_url, primary_btn_ar, primary_btn_en,
  secondary_btn_ar, secondary_btn_en, cta_title_ar, cta_title_en, cta_text_ar, cta_text_en) values\n` +
    PAGE_KEYS.map((k) => {
      const p = fb.pages[k];
      return `  (${q(pageSlug(k))}, ${q(p.eyebrow.ar)}, ${q(p.eyebrow.en)}, ${q(p.title.ar)}, ${q(p.title.en)}, ${q(p.subtitle.ar)}, ${q(p.subtitle.en)}, '', ${q(p.primaryBtn.ar)}, ${q(p.primaryBtn.en)}, ${q(p.secondaryBtn.ar)}, ${q(p.secondaryBtn.en)}, ${q(p.ctaTitle.ar)}, ${q(p.ctaTitle.en)}, ${q(p.ctaText.ar)}, ${q(p.ctaText.en)})`;
    }).join(",\n") +
    `\non conflict (page_slug) do nothing;\n`,
);

/* home_sections */
const i = fb.intro;
out.push(`insert into public.home_sections (id, intro_eyebrow_ar, intro_eyebrow_en, intro_title_ar, intro_title_en, intro_text_ar, intro_text_en, intro_more_ar, intro_more_en,
  intro_pillars, intro_video_url, intro_thumbnail_url, stats, marquee_words, why_points, journey_steps, headings)
values (1, ${q(i.eyebrow.ar)}, ${q(i.eyebrow.en)}, ${q(i.title.ar)}, ${q(i.title.en)}, ${q(i.text.ar)}, ${q(i.text.en)}, ${q(i.more.ar)}, ${q(i.more.en)},
  ${js(i.pillars)}, '', '', ${js(fb.stats)}, ${js(fb.marqueeWords)}, ${js(fb.whyPoints)}, ${js(fb.journey)}, ${js(fb.headings)})
on conflict (id) do nothing;
`);

/* about_content */
const d = fb.doctorMessage;
out.push(`insert into public.about_content (id, message_title_ar, message_title_en, message_paragraphs, signature_ar, signature_en, portrait_url, video_url, video_thumbnail_url,
  timeline, expertise, certificates)
values (1, ${q(d.title.ar)}, ${q(d.title.en)}, ${js(d.paragraphs)}, ${q(d.signature.ar)}, ${q(d.signature.en)}, '', '', '',
  ${js(fb.timeline)}, ${js(fb.expertise)}, ${js(fb.certificates)})
on conflict (id) do nothing;
`);

/* service_categories */
out.push(
  `insert into public.service_categories (slug, icon, title_ar, title_en, description_ar, description_en, cover_image_url, is_featured_on_home, sort_order, details) values\n` +
    fb.services
      .map((x, n) => {
        const details = { overview: x.overview, facts: x.facts, indications: x.indications, steps: x.steps, recovery: x.recovery, benefits: x.benefits, faqs: x.faqs };
        return `  (${q(x.slug)}, ${q(x.icon)}, ${q(x.title.ar)}, ${q(x.title.en)}, ${q(x.short.ar)}, ${q(x.short.en)}, null, ${b(Boolean(x.featured))}, ${(n + 1) * 10}, ${js(details)})`;
      })
      .join(",\n") +
    `\non conflict (slug) do nothing;\n`,
);

/* treatment_selection_steps */
out.push(
  seedIfEmpty(
    "treatment_selection_steps",
    ["icon", "title_ar", "title_en", "text_ar", "text_en", "sort_order"],
    fb.protocol.map((p, n) => [q(p.icon), q(p.title.ar), q(p.title.en), q(p.text.ar), q(p.text.en), String((n + 1) * 10)]),
  ),
);

/* reviews */
out.push(
  seedIfEmpty(
    "reviews",
    ["name_ar", "name_en", "procedure_ar", "procedure_en", "text_ar", "text_en", "rating", "is_featured_on_home", "sort_order"],
    fb.reviews.map((r, n) => [q(r.name.ar), q(r.name.en), q(r.procedure.ar), q(r.procedure.en), q(r.text.ar), q(r.text.en), String(r.rating), b(r.home), String((n + 1) * 10)]),
  ),
);

/* videos (no files yet: the doctor uploads video + thumbnail from the dashboard) */
out.push(
  seedIfEmpty(
    "videos",
    ["title_ar", "title_en", "video_url", "thumbnail_url", "orientation", "category", "duration", "is_featured_on_home", "sort_order"],
    fb.videos.map((v, n) => [q(v.title.ar), q(v.title.en), "''", "''", "'vertical'", q(v.category), q(v.duration), b(v.home), String((n + 1) * 10)]),
  ),
);

/* articles */
out.push(
  `insert into public.articles (slug, title_ar, title_en, excerpt_ar, excerpt_en, content_ar, content_en, category_ar, category_en, cover_image_url, published_at, read_minutes,
  is_featured_hero, is_featured_on_home, sort_order) values\n` +
    fb.articles
      .map(
        (a, n) =>
          `  (${q(a.slug)}, ${q(a.title.ar)}, ${q(a.title.en)}, ${q(a.excerpt.ar)}, ${q(a.excerpt.en)}, ${q(serializeArticle(a.body, "ar"))}, ${q(serializeArticle(a.body, "en"))}, ${q(a.category.ar)}, ${q(a.category.en)}, null, ${q(a.date)}, ${a.readMinutes}, ${b(Boolean(a.featured))}, ${b(a.home)}, ${(n + 1) * 10})`,
      )
      .join(",\n") +
    `\non conflict (slug) do nothing;\n`,
);

/* faqs */
out.push(
  seedIfEmpty(
    "faqs",
    ["question_ar", "question_en", "answer_ar", "answer_en", "show_on_home", "sort_order"],
    fb.faqs.map((f, n) => [q(f.q.ar), q(f.q.en), q(f.a.ar), q(f.a.en), b(f.home), String((n + 1) * 10)]),
  ),
);

/* before_after */
out.push(
  seedIfEmpty(
    "before_after",
    ["service_slug", "title_ar", "title_en", "description_ar", "description_en", "before_image_url", "after_image_url", "is_featured_on_home", "sort_order"],
    fb.beforeAfter.map((x, n) => [q(x.service), q(x.title.ar), q(x.title.en), q(x.text.ar), q(x.text.en), "''", "''", b(x.home), String((n + 1) * 10)]),
  ),
);

out.push(`-- ---------- 5. make the doctor an admin ----------
-- The doctor's account already exists in Authentication -> Users. This grants it dashboard (write) access.
-- (For another person later: add the user in Authentication -> Users, then run select public.grant_admin('their@email');)
select public.grant_admin('Dr.Adham.web@hotmail.com');

-- Also turn OFF Authentication -> Sign In / Providers -> "Allow new users to sign up" (the site never needs public sign-ups).
`);

const base = readFileSync(resolve("supabase/schema.base.sql"), "utf8");
writeFileSync(resolve("supabase/schema.sql"), `${base}\n${out.filter(Boolean).join("\n")}`, "utf8");
console.log("supabase/schema.sql written");
