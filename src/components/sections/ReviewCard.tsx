import { Quote } from "lucide-react";
import { Stars } from "@/components/ui/Decor";
import { cn } from "@/lib/utils";

export type ReviewView = { name: string; text: string; rating: number; service: string };

export function ReviewCard({
  review,
  className,
  large = false,
  dark = false,
}: {
  review: ReviewView;
  className?: string;
  large?: boolean;
  dark?: boolean;
}) {
  return (
    <figure
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 sm:p-8",
        dark ? "surface-dark edge" : "glass-slab",
        className,
      )}
    >
      <span aria-hidden className="sheen" />
      <Quote aria-hidden className={cn("absolute end-6 top-6 size-14 rtl:-scale-x-100", dark ? "text-white/10" : "text-brand-600/10")} strokeWidth={1.5} />
      <Stars count={review.rating} />
      <blockquote className={cn("relative mt-5 flex-1", dark ? "text-canvas/85" : "text-plum-700", large ? "text-lg leading-relaxed sm:text-xl" : "text-base")}>
        <p>“{review.text}”</p>
      </blockquote>
      <figcaption className={cn("mt-7 flex items-center gap-3 border-t pt-5", dark ? "border-white/10" : "border-sage-300/40")}>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-plum-800 text-base font-black text-white">
          {review.name.trim().charAt(0)}
        </span>
        <span className="min-w-0">
          <span className={cn("block font-extrabold", dark ? "text-canvas" : "text-plum-900")}>{review.name}</span>
          <span className={cn("block truncate text-sm font-semibold", dark ? "text-sage-300" : "text-brand-700")}>{review.service}</span>
        </span>
      </figcaption>
    </figure>
  );
}
