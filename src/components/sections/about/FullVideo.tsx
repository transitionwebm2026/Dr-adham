import type { VideoSource } from "@/data/site";
import { InlineVideo, type VideoLabels } from "@/components/media/Video";

/**
 * Full-viewport intro film: it starts as an inset rounded card and grows to
 * fill the whole screen (100vw × 100vh) as you scroll into it — CSS scroll-timeline.
 */
export function FullVideo({ source, title, eyebrow, labels }: { source: VideoSource; title: string; eyebrow: string; labels: VideoLabels }) {
  return (
    <section className="relative mx-auto h-[100svh] w-[80%] overflow-hidden bg-canvas">
      <div className="scroll-grow relative size-full overflow-hidden">
        <InlineVideo source={source} title={title} labels={labels} className="size-full">
          <div className="scroll-rise absolute inset-x-0 bottom-0 p-6 sm:p-12 lg:p-16">
            <span className="inline-block rounded-full bg-white/12 px-4 py-1.5 text-sm font-bold text-sage-200 backdrop-blur">{eyebrow}</span>
            <p className="display mt-4 max-w-3xl text-[clamp(2rem,5vw,4.25rem)] text-canvas">{title}</p>
          </div>
        </InlineVideo>
      </div>
    </section>
  );
}
