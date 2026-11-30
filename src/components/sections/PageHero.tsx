import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { href, type Locale } from "@/i18n/config";
import { Ambient, ArcMotif } from "@/components/ui/Decor";
import { Icon, type IconName } from "@/components/ui/Icon";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="word" style={{ ["--i" as string]: i }}>
            {w}
          </span>{" "}
        </span>
      ))}
    </>
  );
}

/** Inner-page hero — same language as the home hero, lighter (CSS 3D only). */
export function PageHero({
  locale,
  eyebrow,
  title,
  subtitle,
  crumbs,
  icon = "sparkles",
  meta,
  image,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumbs: { name: string; path: string }[];
  icon?: IconName;
  meta?: ReactNode;
  /** hero portrait from the CMS (page_heroes.hero_image_url); empty = branded icon panel */
  image?: string;
}) {
  const Chevron = locale === "ar" ? ChevronLeft : ChevronRight;

  return (
    <section className="surface-dark relative isolate flex min-h-[78svh] items-end overflow-hidden pb-16 pt-36 sm:pb-20 lg:min-h-[72svh] lg:items-center">
      <JsonLd data={breadcrumbLd(crumbs, locale)} />
      {image && (
        <>
          {/* the doctor, full width of the hero (object-cover / centred); text stays on the start side */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-center" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-plum-950/90 via-plum-950/55 to-plum-950/25 lg:hidden" />
          <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-plum-950/90 via-plum-950/55 via-[45%] to-transparent to-[72%] rtl:bg-gradient-to-l lg:block" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-gradient-to-t from-plum-950/70 to-transparent" />
        </>
      )}
      <Ambient tone="dark" className="-z-10" />
      {!image && <ArcMotif draw className="absolute -start-40 -top-40 -z-10 w-[34rem] opacity-50" />}

      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className={image ? "lg:col-span-5" : "lg:col-span-8"}>
          <nav aria-label="Breadcrumb" className="fade-up mb-7" style={{ ["--d" as string]: "0ms" }}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-canvas/55">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-1.5">
                  {i > 0 && <Chevron aria-hidden className="size-3.5 opacity-60" />}
                  {i < crumbs.length - 1 ? (
                    <Link href={href(locale, c.path)} className="transition-colors hover:text-sage-200">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-sage-200">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {eyebrow && (
            <p className="fade-up mt-8 inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-sm font-bold text-sage-300" style={{ ["--d" as string]: "60ms" }}>
              {eyebrow}
            </p>
          )}
          <h1 className="display mt-5 max-w-4xl text-[clamp(2.3rem,5.6vw,4.6rem)] text-canvas [perspective:800px]">
            <Words text={title} />
          </h1>
          {subtitle && (
            <p className="fade-up mt-6 max-w-2xl text-lg text-canvas/70 sm:text-xl" style={{ ["--d" as string]: "380ms" }}>
              {subtitle}
            </p>
          )}
          {meta && (
            <div className="fade-up mt-8" style={{ ["--d" as string]: "480ms" }}>
              {meta}
            </div>
          )}
        </div>

        {/* stacked 3D glass panels */}
        <div aria-hidden className={"fade-up relative hidden h-[22rem] lg:col-span-4 [perspective:1200px]" + (image ? "" : " lg:block")} style={{ ["--d" as string]: "250ms" }}>
          <div className="absolute inset-0 [transform:rotateY(-26deg)_rotateX(12deg)] [transform-style:preserve-3d] rtl:[transform:rotateY(26deg)_rotateX(12deg)]">
            <div className="absolute inset-x-10 inset-y-4 [transform:translateZ(-90px)]">
              <div className="glass-dark size-full animate-float rounded-[2rem] opacity-60 [animation-delay:-2s]" />
            </div>
            <div className="absolute inset-x-6 inset-y-10 [transform:translateZ(-30px)]">
              <div className="glass-dark size-full animate-float rounded-[2rem] opacity-80 [animation-delay:-4s]" />
            </div>
            <div className="absolute inset-x-2 inset-y-16 [transform:translateZ(50px)]">
              <div className="glass-slab-dark grid size-full animate-float place-items-center overflow-hidden rounded-[2rem]">
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={image} alt="" width={480} height={520} decoding="async" className="absolute inset-0 size-full object-cover object-center" />
                ) : (
                  <>
                    <div className="absolute inset-0 grid-lines opacity-60" />
                    <div className="relative grid size-28 place-items-center rounded-[2rem] bg-sage-300 text-plum-900 shadow-[0_0_60px_rgb(var(--c-accent)/0.35)]">
                      <Icon name={icon} size={52} strokeWidth={1.4} />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
