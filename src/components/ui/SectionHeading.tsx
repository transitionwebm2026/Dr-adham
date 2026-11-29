import { cn } from "@/lib/utils";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "start",
  dark = false,
  className,
  as = "h2",
  highlight,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "start" | "center";
  dark?: boolean;
  className?: string;
  as?: "h1" | "h2";
  highlight?: number[];
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <SplitHeading
        as={as}
        text={title}
        highlight={highlight}
        className={cn("display text-[clamp(1.9rem,4.2vw,3.25rem)]", dark && "text-canvas")}
      />
      {text && (
        <Reveal delay={0.15}>
          <p className={cn("mt-5 text-[1.05rem] sm:text-lg", dark ? "text-canvas/70" : "text-plum-600")}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
