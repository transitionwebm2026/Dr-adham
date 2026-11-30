import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./Icon";
import { ArcMotif } from "./Decor";

const tones = {
  teal: "bg-[radial-gradient(120%_90%_at_80%_10%,#52989b_0%,#2b666a_40%,#173436_100%)]",
  plum: "bg-[radial-gradient(120%_90%_at_20%_0%,#564358_0%,#281b2a_55%,#170f19_100%)]",
  sage: "bg-[radial-gradient(120%_90%_at_70%_0%,#f7f8f1_0%,#c8cdaf_55%,#9ea47c_100%)]",
  mix: "bg-[linear-gradient(140deg,#281b2a_0%,#2b666a_100%)]",
};

/**
 * Image slot. If `src` is provided it renders the (pre-optimised) image;
 * otherwise a branded art placeholder built from the logo motif.
 * TODO(client): pass real images (WebP/AVIF, ~1600px max) via the data files.
 */
export function Visual({
  src,
  alt,
  icon,
  tone = "teal",
  className,
  priority = false,
  width = 1200,
  height = 900,
}: {
  src?: string;
  alt: string;
  icon?: IconName;
  tone?: keyof typeof tones;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={cn("size-full object-cover", className)}
      />
    );
  }
  const light = tone === "sage";
  return (
    <div role="img" aria-label={alt} className={cn("relative isolate size-full overflow-hidden", tones[tone], className)}>
      <div aria-hidden className={cn("absolute inset-0", light ? "grid-lines-light" : "grid-lines opacity-60")} />
      <ArcMotif
        className="absolute -end-[18%] -top-[22%] w-[85%] opacity-90 transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:rotate-[18deg]"
        strokeClass={light ? "stroke-brand-700/35" : "stroke-sage-300/35"}
      />
      <div aria-hidden className="absolute -bottom-1/3 -start-1/4 size-[80%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.18),transparent)]" />
      {icon && (
        <div className="absolute inset-0 grid place-items-center">
          <div
            className={cn(
              "grid size-24 place-items-center rounded-[1.75rem] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110 group-hover:-rotate-6 sm:size-28",
              light ? "glass-slab text-brand-700" : "glass-slab-dark text-sage-200",
            )}
          >
            <Icon name={icon} size={44} strokeWidth={1.4} />
          </div>
        </div>
      )}
    </div>
  );
}
