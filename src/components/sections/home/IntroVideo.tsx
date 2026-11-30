"use client";

import { Check } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useCmsData } from "@/hooks/useCmsData";
import { Ambient, ArcMotif } from "@/components/ui/Decor";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal } from "@/components/motion/Reveal";
import { InlineVideo } from "@/components/media/Video";
import { videoLabels } from "@/lib/labels";

/** where each floating tag sits around the video frame on desktop (logical, so it mirrors in Arabic) */
const tagPos = ["lg:-start-10 lg:top-14", "lg:-end-6 lg:top-[38%]", "lg:end-20 lg:-bottom-7"];

/**
 * "Meet the doctor" as a scene instead of a two-column block: the film sits in a tilted glass frame
 * with scanner brackets and a light sweeping over the poster, three tags float in front of it at their
 * own depth (the frame follows the cursor), and the story card overlaps the frame's corner.
 */
export function IntroVideo({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { intro } = useCmsData();
  return (
    <section className="section relative isolate overflow-hidden">
      <Ambient className="-z-10" />
      <ArcMotif className="absolute -end-40 top-0 -z-10 hidden w-[36rem] animate-spin-slow lg:block" strokeClass="stroke-brand-500/25" />

      <div className="container-x grid gap-x-10 gap-y-12 lg:grid-cols-12 lg:gap-y-0">
        {/* title */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end lg:pb-12">
          <SectionHeading eyebrow={intro.eyebrow[locale]} title={intro.title[locale]} />
        </div>

        {/* the film */}
        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
          <Reveal variant="depth" duration={1.1}>
            <div className="lg:[transform:perspective(1800px)_rotateY(-9deg)_rotateX(2deg)] rtl:lg:[transform:perspective(1800px)_rotateY(9deg)_rotateX(2deg)]">
              <TiltCard max={4} className="rounded-[2.25rem]">
                <div className="glass-slab relative rounded-[2.25rem] p-2.5">
                  <InlineVideo source={intro.video} title={intro.eyebrow[locale]} labels={videoLabels(locale)} className="aspect-video rounded-[1.75rem]">
                    {/* scanner brackets + a light sweeping over the poster; gone once the film plays */}
                    <span aria-hidden className="pointer-events-none absolute inset-3.5">
                      <i className="absolute start-0 top-0 size-8 rounded-ss-2xl border-s-2 border-t-2 border-sage-300/80" />
                      <i className="absolute end-0 top-0 size-8 rounded-se-2xl border-e-2 border-t-2 border-sage-300/80" />
                      <i className="absolute bottom-0 start-0 size-8 rounded-es-2xl border-b-2 border-s-2 border-sage-300/80" />
                      <i className="absolute bottom-0 end-0 size-8 rounded-ee-2xl border-b-2 border-e-2 border-sage-300/80" />
                    </span>
                    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-full animate-[scan_5s_ease-in-out_infinite]">
                      <span className="block h-px w-full bg-gradient-to-r from-transparent via-sage-200 to-transparent shadow-[0_0_22px_4px_rgb(var(--c-accent)/0.45)]" />
                    </span>
                    <span className="absolute bottom-10 end-10 rounded-full bg-white/12 px-4 py-1.5 text-sm font-bold text-canvas backdrop-blur">
                      {intro.eyebrow[locale]}
                    </span>
                  </InlineVideo>
                  <span aria-hidden className="sheen" />
                </div>

                {/* tags: stacked under the film on phones, floating in front of it on desktop */}
                <ul className="mt-5 flex flex-wrap gap-3 lg:mt-0 lg:contents">
                  {intro.pillars.map((p, i) => (
                    <li key={p.en} className={`lg:absolute lg:[transform:translateZ(90px)] ${tagPos[i % tagPos.length]}`}>
                      <span
                        className="glass-slab inline-flex items-center gap-2.5 rounded-full py-1.5 pe-5 ps-1.5 text-sm font-bold text-plum-800 lg:animate-float"
                        style={{ animationDelay: `${-i * 2.3}s` }}
                      >
                        <span className="orb orb-on size-7">
                          <Check className="size-3.5" strokeWidth={3} />
                        </span>
                        {p[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </div>
          </Reveal>
        </div>

        {/* story card, overlapping the frame's corner */}
        <div className="relative z-20 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:-me-12 lg:self-start">
          <Reveal variant="slide" delay={0.15}>
            <div className="glass-slab relative rounded-[2rem] p-7 sm:p-9">
              <span aria-hidden className="sheen" />
              <p className="text-lg leading-relaxed text-plum-700">{intro.text[locale]}</p>
              <div className="mt-7">
                <Button href={href(locale, "/about")} variant="primary">
                  {intro.more[locale] ?? ui.common.learnMore}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
