import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Element lies tilted back in 3D and stands up / scales in as it scrolls into place.
 * Pure CSS scroll-driven animation (runs on the compositor, no JavaScript);
 * browsers without scroll-timelines show it flat.
 */
export function ScrollTilt({
  children,
  className,
  rotate = 18,
  scaleFrom = 0.88,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
  scaleFrom?: number;
}) {
  return (
    <div className={cn("scroll-tilt", className)} style={{ ["--tilt" as string]: `${rotate}deg`, ["--tilt-scale" as string]: scaleFrom } as CSSProperties}>
      {children}
    </div>
  );
}
