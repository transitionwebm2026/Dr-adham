"use client";

import { Clock } from "lucide-react";
import { useCallback, useState } from "react";
import type { VideoSource } from "@/data/site";
import { cn } from "@/lib/utils";
import { PlayButton, VideoModal, type VideoLabels } from "./Video";

/** Vertical 9:16 "reel" card inside a glass phone-like frame. Opens a modal player. */
export function VideoCard({
  title,
  category,
  duration,
  source,
  labels,
  index = 0,
  landscape = false,
  className,
}: {
  title: string;
  category: string;
  duration: string;
  source: VideoSource;
  labels: VideoLabels;
  index?: number;
  /** 16:9 instead of 9:16 */
  landscape?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const tones = [
    "bg-[radial-gradient(120%_80%_at_80%_0%,#3a8084,#173436_60%,#170f19)]",
    "bg-[radial-gradient(120%_80%_at_20%_0%,#564358,#281b2a_60%,#170f19)]",
    "bg-[radial-gradient(120%_80%_at_50%_0%,#52989b,#235356_55%,#281b2a)]",
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "group glass-slab-dark relative block w-full rounded-[2.1rem] p-2 text-start transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-2",
          className,
        )}
      >
        <span aria-hidden className="sheen" />
        <div className={cn("relative overflow-hidden rounded-[1.65rem]", landscape ? "aspect-video" : "aspect-[9/16]", tones[index % tones.length])}>
          {source.poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={source.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          ) : (
            <>
              <div aria-hidden className="absolute inset-0 grid-lines opacity-50" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-mark-light.png" alt="" loading="lazy" className="absolute left-1/2 top-[38%] w-[70%] -translate-x-1/2 -translate-y-1/2 opacity-[0.14] transition-transform duration-[1.2s] group-hover:scale-110" />
            </>
          )}
          {/* phone notch */}
          <span aria-hidden className="absolute left-1/2 top-3 h-1.5 w-14 -translate-x-1/2 rounded-full bg-white/25" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum-950 via-plum-950/10 to-transparent" />

          <div className="absolute inset-x-0 top-8 flex items-center justify-between px-4">
            <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-bold text-canvas backdrop-blur">{category}</span>
            <span className="flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-1 text-xs font-bold text-canvas backdrop-blur" dir="ltr">
              <Clock className="size-3" /> {duration}
            </span>
          </div>

          <div className="absolute inset-0 grid place-items-center">
            <PlayButton size="md" />
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5">
            <span className="sr-only">{labels.play}: </span>
            <h3 className="text-lg font-extrabold leading-snug text-canvas">{title}</h3>
            <span aria-hidden className="mt-3 block h-0.5 w-10 rounded-full bg-sage-300 transition-all duration-500 group-hover:w-20" />
          </div>
        </div>
      </button>
      <VideoModal open={open} onClose={close} source={source} title={title} labels={labels} />
    </>
  );
}
