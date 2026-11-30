"use client";

import { Play, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { VideoSource } from "@/data/site";
import { useSite } from "@/hooks/useCmsData";
import { cn } from "@/lib/utils";
import { FacebookIcon } from "@/components/ui/SocialIcons";

export const hasSource = (s: VideoSource) => Boolean(s.youtubeId || s.facebookUrl || s.src);

export type VideoLabels = { play: string; close: string; soon: string; follow: string };

/** The real player — only mounted after the user clicks play (facade pattern). */
export function VideoEmbed({ source, title }: { source: VideoSource; title: string }) {
  const cls = "absolute inset-0 size-full border-0";
  if (source.youtubeId)
    return (
      <iframe
        className={cls}
        src={`https://www.youtube-nocookie.com/embed/${source.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  if (source.facebookUrl)
    return (
      <iframe
        className={cls}
        src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(source.facebookUrl)}&show_text=false&autoplay=true`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  if (source.src)
    return <video className={cn(cls, "bg-black object-contain")} src={source.src} poster={source.poster} controls autoPlay playsInline />;
  return null;
}

function VideoSoon({ labels, compact }: { labels: VideoLabels; compact?: boolean }) {
  const site = useSite();
  return (
    <div className="surface-dark absolute inset-0 grid place-items-center p-6 text-center">
      <div className={cn("max-w-sm", compact && "max-w-[15rem]")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-mark-light.png" alt="" width={80} height={80} className="mx-auto size-16 opacity-80" />
        <p className={cn("mt-4 text-canvas/80", compact ? "text-sm" : "text-base")}>{labels.soon}</p>
        {site.socials.facebook && (
        <a
          href={site.socials.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sage mt-5 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-extrabold"
        >
          <FacebookIcon size={18} />
          {labels.follow}
        </a>
        )}
      </div>
    </div>
  );
}

export function PlayButton({ label, size = "lg" }: { label?: string; size?: "md" | "lg" }) {
  return (
    <span
      aria-hidden={!label}
      className={cn(
        "relative grid place-items-center rounded-full text-plum-900 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110",
        size === "lg" ? "size-20 sm:size-24" : "size-14",
      )}
    >
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-sage-300/70" />
      <span className="absolute inset-0 rounded-full bg-sage-300 shadow-[0_0_40px_rgb(var(--c-accent)/0.6)]" />
      <Play className={cn("relative translate-x-[2px] fill-current", size === "lg" ? "size-8" : "size-5")} />
    </span>
  );
}

/** Wide 16:9 facade that swaps itself for the player in place. */
export function InlineVideo({
  source,
  title,
  labels,
  className,
  children,
}: {
  source: VideoSource;
  title: string;
  labels: VideoLabels;
  className?: string;
  children?: ReactNode;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-plum-950", className)}>
      {!playing ? (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full text-start">
          <span className="sr-only">
            {labels.play}: {title}
          </span>
          {source.poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={source.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          ) : (
            <div aria-hidden className="surface-dark absolute inset-0">
              <div className="absolute inset-0 grid-lines opacity-60" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-mark-light.png" alt="" loading="lazy" className="absolute -end-[6%] top-1/2 w-[46%] -translate-y-1/2 opacity-[0.13] transition-transform duration-[1.2s] group-hover:scale-105 rtl:-scale-x-100" />
            </div>
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum-950/80 via-transparent to-transparent" />
          <div className="absolute inset-0 grid place-items-center">
            <PlayButton />
          </div>
          {children}
        </button>
      ) : hasSource(source) ? (
        <VideoEmbed source={source} title={title} />
      ) : (
        <VideoSoon labels={labels} />
      )}
    </div>
  );
}

/** Fullscreen modal player (used by vertical reels). */
export function VideoModal({
  open,
  onClose,
  source,
  title,
  labels,
  vertical = true,
}: {
  open: boolean;
  onClose: () => void;
  source: VideoSource;
  title: string;
  labels: VideoLabels;
  vertical?: boolean;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [open, onClose]);

  if (!mounted || !open) return null;
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title} className="fade-in fixed inset-0 z-[80] grid place-items-center p-4">
      <button type="button" aria-label={labels.close} onClick={onClose} className="absolute inset-0 bg-plum-950/80 backdrop-blur-md" tabIndex={-1} />
      <div
        className={cn(
          "pop-in glass-slab-dark relative overflow-hidden rounded-[2rem] p-2",
          vertical ? "aspect-[9/16] h-[min(82svh,46rem)]" : "aspect-video w-[min(92vw,70rem)]",
        )}
      >
        <div className="relative size-full overflow-hidden rounded-[1.5rem] bg-black">
          {hasSource(source) ? <VideoEmbed source={source} title={title} /> : <VideoSoon labels={labels} compact={vertical} />}
        </div>
      </div>
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={labels.close}
        className="btn btn-light absolute end-4 top-4 grid size-12 place-items-center rounded-full sm:end-8 sm:top-8"
      >
        <X className="size-5" />
      </button>
    </div>,
    document.body,
  );
}
