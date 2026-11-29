"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * CSS-3D stage for the hero: layers float at different depths and the whole scene
 * tilts toward the cursor (desktop only). Pointer position → CSS variables (rAF-throttled),
 * smoothed by a CSS transition. No WebGL, no animation library.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !fine || reduce) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      x = (e.clientX / window.innerWidth) * 2 - 1;
      y = (e.clientY / window.innerHeight) * 2 - 1;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--hx", x.toFixed(3));
        el.style.setProperty("--hy", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] [perspective:1400px]">
      <div
        ref={ref}
        className="relative size-full transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] [transform-style:preserve-3d] [transform:rotateX(calc(var(--hy,0)*-10deg))_rotateY(calc(var(--hx,0)*14deg))]"
      >
        {children}
      </div>
    </div>
  );
}
