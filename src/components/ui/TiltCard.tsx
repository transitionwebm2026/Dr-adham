"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * Glass card with real 3D tilt + cursor-following spotlight.
 * Children can use `[transform:translateZ(..)]` to float at different depths.
 * Pointer position is written to CSS variables (no React re-render, no JS animation loop);
 * a CSS transition smooths the motion. Mouse only — touch devices get the static card.
 */
export function TiltCard({
  children,
  className,
  max = 8,
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (e.pointerType !== "mouse" || !el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-(py - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn(
        "group spotlight relative [transform-style:preserve-3d] [transform:perspective(1100px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)]",
        dark && "spotlight-dark",
        className,
      )}
    >
      {children}
    </div>
  );
}
