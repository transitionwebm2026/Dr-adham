"use client";

import { ChevronsLeftRight } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { Visual } from "@/components/ui/Visual";
import { cn } from "@/lib/utils";

/**
 * Before / after comparison. The "before" sits on the start side (right in Arabic, left in English)
 * and is revealed by a scanner line you drag — pointer + touch (vertical scroll still works), and a hidden
 * range input gives keyboard / screen-reader control. Without photos it shows branded artwork.
 */
export function BeforeAfterSlider({
  before,
  after,
  alt,
  rtl,
  labels,
  className,
}: {
  before?: string;
  after?: string;
  alt: string;
  rtl: boolean;
  labels: { before: string; after: string; hint: string; compare: string };
  className?: string;
}) {
  const [pos, setPos] = useState(50); // % of the frame the "before" covers, measured from the start side
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromEvent = (e: PointerEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const f = (e.clientX - r.left) / r.width;
    setPos(Math.min(96, Math.max(4, (rtl ? 1 - f : f) * 100)));
  };
  const onDown = (e: PointerEvent) => {
    dragging.current = true;
    setTouched(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    fromEvent(e);
  };
  const onMove = (e: PointerEvent) => {
    if (dragging.current) fromEvent(e);
  };
  const stop = () => {
    dragging.current = false;
  };

  // physical left of the divider
  const left = rtl ? 100 - pos : pos;
  const clip = rtl ? `inset(0 0 0 ${100 - pos}%)` : `inset(0 ${100 - pos}% 0 0)`;

  return (
    <div
      ref={box}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      className={cn("relative isolate cursor-ew-resize touch-pan-y select-none overflow-hidden focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500", className)}
    >
      {/* after (full frame) */}
      <div className="absolute inset-0">
        <Visual src={after} alt={`${alt} — ${labels.after}`} tone="sage" />
      </div>

      {/* before (clipped to the start side) — cooler and flatter, with a scan grid */}
      <div className="absolute inset-0" style={{ clipPath: clip }}>
        <div className="size-full [filter:saturate(0.55)_brightness(0.92)]">
          <Visual src={before} alt={`${alt} — ${labels.before}`} tone="plum" />
        </div>
        <div aria-hidden className="grid-lines absolute inset-0 opacity-50" />
      </div>

      {/* labels stay in their corners */}
      <span className="glass-slab-dark absolute start-3 top-3 rounded-full px-3.5 py-1 text-xs font-extrabold text-canvas">{labels.before}</span>
      <span className="absolute end-3 top-3 rounded-full bg-white/85 px-3.5 py-1 text-xs font-extrabold text-brand-700 shadow-[0_6px_16px_-8px_rgb(var(--c-brand-deep)/0.6)] backdrop-blur">
        {labels.after}
      </span>

      {/* scanner line + handle */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 z-10 w-0 -translate-x-1/2" style={{ left: `${left}%` }}>
        <span className="absolute inset-y-0 -start-px w-0.5 bg-white shadow-[0_0_18px_3px_rgb(var(--c-accent)/0.9)]" />
        <span className="orb orb-on absolute start-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 ring-4 ring-white/50">
          {!touched && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-400/60" />}
          <ChevronsLeftRight className="relative size-5" />
        </span>
      </div>

      {!touched && (
        <span className="glass-slab-dark pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full px-4 py-1.5 text-xs font-bold text-canvas">{labels.hint}</span>
      )}

      {/* keyboard / assistive control */}
      <input
        type="range"
        min={4}
        max={96}
        step={2}
        value={pos}
        onChange={(e) => {
          setTouched(true);
          setPos(Number(e.target.value));
        }}
        aria-label={labels.compare}
        className="sr-only"
      />
    </div>
  );
}
