import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, List } from "lucide-react";
import { formatDate, href, isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { articles, getArticle, headings, site } from "@/data/content";
import { pageMetadata, JsonLd, articleLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { ReadingProgress } from "@/components/sections/articles/ReadingProgress";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Ambient } from "@/components/ui/Decor";
import { FacebookIcon, WhatsappIcon } from "@/components/ui/SocialIcons";
import { Reveal } from "@/components/motion/Reveal";
import { pad2 } from "@/lib/utils";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = getArticle(slug);
  if (!isLocale(locale) || !a) return {};
  return pageMetadata({
    locale,
    path: `/articles/${slug}`,
    title: `${a.title[locale]} | ${site.shortName[locale]}`,
    description: a.excerpt[locale],
    type: "article",
    publishedTime: a.date,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const a = getArticle(slug);
  if (!a) notFound();
  const ui = getUI(locale);
  const h = headings.article;
  const url = new URL(href(locale, `/articles/${a.slug}`), site.url).toString();
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <ReadingProgress />
      <JsonLd data={articleLd(a, locale)} />
      <PageHero
        locale={locale}
        eyebrow={a.category[locale]}
        title={a.title[locale]}
        subtitle={a.excerpt[locale]}
        icon="layers"
        crumbs={[
          { name: ui.common.home, path: "/" },
          { name: ui.nav.articles, path: "/articles" },
          { name: a.title[locale], path: `/articles/${a.slug}` },
        ]}
        meta={
          <div className="flex flex-wrap gap-2 text-sm font-bold text-canvas/75">
            <span className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2">
              <CalendarDays className="size-4 text-sage-300" />
              <time dateTime={a.date}>{formatDate(a.date, locale)}</time>
            </span>
            <span className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2">
              <Clock className="size-4 text-sage-300" />
              {a.readMinutes} {ui.common.minRead}
            </span>
          </div>
        }
      />

      <section className="section relative isolate">
        <Ambient className="-z-10" />
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4 lg:order-none">
            <div className="grid gap-5 lg:sticky lg:top-28">
              <nav aria-label={h.toc[locale]} className="glass-slab rounded-[1.75rem] p-6">
                <p className="flex items-center gap-2 font-extrabold text-plum-900">
                  <List className="size-5 text-brand-600" />
                  {h.toc[locale]}
                </p>
                <ol className="mt-4 grid gap-1">
                  {a.body.map((s, i) => (
                    <li key={i}>
                      <a href={`#s-${i + 1}`} className="group flex items-start gap-3 rounded-xl px-2 py-2 text-plum-600 transition-colors hover:bg-brand-50 hover:text-brand-700">
                        <span className="text-sm font-black text-sage-500 group-hover:text-brand-600">{pad2(i + 1)}</span>
                        <span className="font-semibold">{s.heading[locale]}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="glass-slab rounded-[1.75rem] p-6">
                <p className="font-extrabold text-plum-900">{h.share[locale]}</p>
                <div className="mt-4 flex gap-2">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="btn btn-primary grid size-11 place-items-center rounded-full"
                  >
                    <FacebookIcon size={18} />
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${a.title[locale]} ${url}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="btn grid size-11 place-items-center rounded-full bg-[#25D366] text-white [--edge-c:#14803f]"
                  >
                    <WhatsappIcon size={18} />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          <article className="lg:col-span-8">
            <div className="prose-article glass-slab rounded-[2rem] p-6 text-plum-700 sm:p-10 lg:p-12">
              <p className="text-xl font-semibold leading-relaxed text-plum-800">{a.excerpt[locale]}</p>
              {a.body.map((s, i) => (
                <Reveal key={i} variant="up" amount={0.1}>
                  <h2 id={`s-${i + 1}`}>{s.heading[locale]}</h2>
                  {s.paragraphs.map((p, j) => (
                    <p key={j}>{p[locale]}</p>
                  ))}
                  {s.list && (
                    <ul>
                      {s.list.map((li, j) => (
                        <li key={j}>{li[locale]}</li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}
            </div>

            {/* author */}
            <Reveal className="mt-8">
              <Link href={href(locale, "/about")} className="group surface-dark edge flex items-center gap-5 overflow-hidden rounded-[2rem] p-6 sm:p-8">
                <span className="grid size-20 shrink-0 place-items-center rounded-[1.5rem] bg-white/8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/logo-mark-light.png" alt="" width={72} height={72} loading="lazy" className="size-16" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-sage-300">{h.author[locale]}</span>
                  <span className="mt-1 block text-xl font-extrabold text-canvas">{site.name[locale]}</span>
                  <span className="block text-canvas/65">{site.title[locale]}</span>
                </span>
              </Link>
            </Reveal>
          </article>
        </div>
      </section>

      <section className="section relative pt-0">
        <div className="container-x">
          <SectionHeading eyebrow={ui.nav.articles} title={h.related[locale]} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} variant="tilt" delay={i * 0.1}>
                <ArticleCard article={r} locale={locale} index={i + 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection locale={locale} />
    </>
  );
}
