import { href, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { headings, videoCategories, videos } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Ambient } from "@/components/ui/Decor";
import { Button } from "@/components/ui/Button";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion/Reveal";
import { VideoCard } from "@/components/media/VideoCard";
import { videoLabels } from "@/lib/labels";
import { cn } from "@/lib/utils";

export function VideosPreview({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const h = headings.videos;
  const labels = videoLabels(locale);

  return (
    <section className="section relative isolate overflow-hidden">
      <Ambient className="-z-10" />
      <div className="container-x">
        <SectionHeading eyebrow={h.eyebrow[locale]} title={h.title[locale]} text={h.text[locale]} align="center" />
        <RevealGroup className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-3 sm:gap-5 lg:gap-8" stagger={0.15}>
          {videos.slice(0, 3).map((v, i) => (
            <RevealItem key={v.id} variant="stack" className={cn(i === 1 ? "sm:-translate-y-10" : "sm:translate-y-6", "mx-auto w-full max-w-[20rem]")}>
              <VideoCard
                index={i}
                title={v.title[locale]}
                category={videoCategories[v.category][locale]}
                duration={v.duration}
                source={v.source}
                labels={labels}
              />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-16 flex justify-center">
          <Button href={href(locale, "/videos")} variant="glass" size="lg">
            {ui.common.allVideos}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
