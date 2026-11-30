"use client";

import { Quote } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { useCmsData } from "@/hooks/useCmsData";
import { Ambient, ArcMotif } from "@/components/ui/Decor";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

/** Portrait in a layered glass frame + a first-person message from the doctor. */
export function DoctorMessage({ locale }: { locale: Locale }) {
  const { doctorMessage, site } = useCmsData();
  const portrait = doctorMessage.portrait || site.portrait;
  return (
    <section className="section relative isolate overflow-hidden">
      <Ambient className="-z-10" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal variant="tilt" className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            {/* back layers */}
            <div aria-hidden className="absolute inset-0 translate-x-5 translate-y-5 rotate-3 rounded-[2.75rem] bg-brand-600/15 rtl:-translate-x-5 rtl:-rotate-3" />
            <div aria-hidden className="glass absolute inset-0 -translate-x-4 translate-y-8 -rotate-2 rounded-[2.75rem] rtl:translate-x-4 rtl:rotate-2" />
            <TiltCard dark className="surface-dark edge relative aspect-[4/5] overflow-hidden rounded-[2.75rem]">
              <div aria-hidden className="absolute inset-0 grid-lines opacity-60" />
              <ArcMotif className="absolute -end-16 -top-16 w-80 animate-spin-slow" />
              {portrait ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={portrait} alt={site.name[locale]} loading="lazy" className="absolute inset-0 size-full object-cover" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/brand/logo-mark-light.png"
                  alt={site.name[locale]}
                  loading="lazy"
                  width={320}
                  height={320}
                  className="absolute left-1/2 top-[42%] w-[72%] -translate-x-1/2 -translate-y-1/2 opacity-90 [transform:translateZ(40px)]"
                />
              )}
              <div className="absolute inset-x-4 bottom-4 [transform:translateZ(60px)]">
                <div className="glass-slab-dark rounded-2xl px-5 py-4">
                  <p className="font-extrabold text-canvas">{site.name[locale]}</p>
                  <p className="text-sm font-semibold text-sage-300">{site.title[locale]}</p>
                </div>
              </div>
            </TiltCard>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <div className="relative">
            <Quote aria-hidden className="absolute -top-14 end-0 size-24 text-brand-600/[0.07] rtl:-scale-x-100" strokeWidth={1.2} />
            <SplitHeading text={doctorMessage.title[locale]} className="display relative text-[clamp(1.9rem,4.2vw,3.1rem)]" highlight={[doctorMessage.title[locale].split(" ").length - 1]} />
          </div>
          <RevealGroup className="mt-7 grid gap-5" stagger={0.15}>
            {doctorMessage.paragraphs.map((p, i) => (
              <RevealItem key={i} variant="up">
                <p className={i === 0 ? "text-xl leading-relaxed text-plum-800" : "text-lg text-plum-600"}>{p[locale]}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal delay={0.3}>
            <div className="mt-10 flex items-center gap-4">
              <svg aria-hidden viewBox="0 0 120 40" className="h-10 w-28 text-brand-600" fill="none">
                <path d="M2 30 C 20 2, 30 38, 48 18 S 80 6, 92 22 S 112 30, 118 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <span className="text-gradient text-2xl font-black">{doctorMessage.signature[locale]}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
