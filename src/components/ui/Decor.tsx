import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The logo motif: an open circle (arc) crossed by the sharp "A" angle.
 * Used as a decorative layer across sections. Pure SVG + CSS (no JS).
 */
export function ArcMotif({ className, draw = false, strokeClass = "stroke-sage-300/40" }: { className?: string; draw?: boolean; strokeClass?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={cn("pointer-events-none", className)}>
      {/* entrance uses transform/opacity only (GPU-composited, no per-frame repaint) */}
      <g style={draw ? { animation: "arc-in 1.6s var(--ease-out-expo) 0.2s both", transformOrigin: "200px 200px" } : undefined}>
        <circle
          cx="200"
          cy="200"
          r="178"
          className={strokeClass}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="840 280"
          transform="rotate(-160 200 200)"
        />
        <path d="M70 360 L210 28 L262 150" className={strokeClass} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="200" cy="200" r="120" className={strokeClass} strokeWidth="1" strokeDasharray="2 10" />
      </g>
    </svg>
  );
}

/** Soft animated colour blobs behind glass. tone = light | dark */
export function Ambient({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  if (tone === "dark") {
    return (
      <div aria-hidden className={cn("mesh", className)}>
        <div className="blob animate-drift -top-1/4 start-[-10%] size-[60vmax] bg-[radial-gradient(closest-side,rgb(var(--c-brand-deep)/0.55),transparent)]" />
        <div className="blob animate-drift-slow -bottom-1/3 end-[-15%] size-[55vmax] bg-[radial-gradient(closest-side,rgb(var(--c-accent)/0.16),transparent)]" />
        <div className="blob animate-drift top-1/3 end-1/4 size-[30vmax] bg-[radial-gradient(closest-side,rgb(var(--c-glow)/0.25),transparent)]" />
        <div className="absolute inset-0 grid-lines opacity-70" />
      </div>
    );
  }
  return (
    <div aria-hidden className={cn("mesh", className)}>
      <div className="blob animate-drift -top-40 start-[-12%] size-[42rem] bg-[radial-gradient(closest-side,rgb(var(--c-brand-deep)/0.12),transparent)]" />
      <div className="blob animate-drift-slow top-1/3 end-[-10%] size-[38rem] bg-[radial-gradient(closest-side,rgb(var(--c-accent)/0.35),transparent)]" />
      <div className="blob animate-drift -bottom-40 start-1/3 size-[30rem] bg-[radial-gradient(closest-side,rgb(var(--c-plum)/0.06),transparent)]" />
    </div>
  );
}

export function Stars({ count = 5, className }: { count?: number; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5 text-[#d9a441]", className)} role="img" aria-label={`${count}/5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={cn("size-4", i >= count && "opacity-25")} fill="currentColor" aria-hidden>
          <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6z" />
        </svg>
      ))}
    </span>
  );
}
