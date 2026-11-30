"use client";

import { useState } from "react";
import type { VideoSource } from "@/data/site";
import { VideoCard } from "@/components/media/VideoCard";
import type { VideoLabels } from "@/components/media/Video";
import { cn } from "@/lib/utils";

type V = { id: string; category: string; categoryLabel: string; duration: string; title: string; source: VideoSource; landscape?: boolean };

/** Filterable 3×3 grid of vertical videos (new cards rise in via the shared reveal system). */
export function VideosGrid({ videos, filters, allLabel, labels }: { videos: V[]; filters: { key: string; label: string }[]; allLabel: string; labels: VideoLabels }) {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? videos : videos.filter((v) => v.category === filter);
  const chips = [{ key: "all", label: allLabel }, ...filters];

  return (
    <>
      <div role="tablist" className="glass mx-auto flex w-fit flex-wrap justify-center gap-1.5 rounded-full p-1.5">
        {chips.map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={filter === c.key}
            onClick={() => setFilter(c.key)}
            className={cn(
              "h-10 rounded-full px-5 text-sm font-extrabold transition-all duration-500 ease-[var(--ease-out-expo)]",
              filter === c.key ? "btn btn-primary" : "text-plum-700 hover:bg-white/70",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div key={filter} className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {shown.map((v, i) => (
          <div
            key={v.id}
            data-reveal="tilt"
            style={{ ["--rd" as string]: `${(i % 3) * 0.08}s` }}
            className={cn("mx-auto w-full max-w-[20rem]", i % 3 === 1 && "lg:translate-y-10")}
          >
            <VideoCard index={i} title={v.title} category={v.categoryLabel} duration={v.duration} source={v.source} labels={labels} landscape={v.landscape} />
          </div>
        ))}
      </div>
    </>
  );
}
