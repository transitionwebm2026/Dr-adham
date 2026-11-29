"use client";

import Link from "next/link";
import { ArrowUpRight, Loader } from "lucide-react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "glass" | "light" | "sage";
type Size = "sm" | "md" | "lg";

/**
 * Glass-key buttons. The face / edge / glow live in globals.css (.btn + .btn-<variant>);
 * here we only pick the class and the colour of the little icon disc.
 */
const styles: Record<Variant, { cls: string; icon: string }> = {
  // Brand blue face, aubergine type
  primary: { cls: "btn-primary", icon: "bg-plum-900 text-sage-200 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_4px_10px_-3px_rgb(0_0_0/0.45)]" },
  // Frosted white key for light sections
  glass: { cls: "btn-glass", icon: "bg-brand-600 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.4),0_4px_10px_-3px_rgb(var(--c-brand-deep)/0.6)]" },
  // Frosted key for dark sections
  light: { cls: "btn-light", icon: "bg-sage-300 text-plum-900 shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_4px_10px_-3px_rgb(0_0_0/0.5)]" },
  // Ice face — the hero CTA on dark backgrounds
  sage: { cls: "btn-sage", icon: "bg-plum-900 text-sage-200 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_4px_10px_-3px_rgb(0_0_0/0.45)]" },
};

const sizes: Record<Size, { base: string; icon: string; noIcon: string }> = {
  sm: { base: "h-10 gap-2 text-sm ps-4 pe-1.5", icon: "size-7", noIcon: "px-4" },
  md: { base: "h-12 gap-3 text-[0.95rem] ps-5 pe-2", icon: "size-8", noIcon: "px-5" },
  lg: { base: "h-14 gap-3.5 text-base ps-7 pe-2.5", icon: "size-10", noIcon: "px-7" },
};

type Props = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: Size;
  /** Custom icon, or false to hide it. Defaults to the animated arrow. */
  icon?: ReactNode | false;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  magnetic?: boolean;
};

export function Button({
  children,
  href,
  external,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  icon,
  loading,
  disabled,
  className,
  ariaLabel,
  magnetic = true,
}: Props) {
  const wrap = useRef<HTMLSpanElement>(null);

  // Magnetic pull: offsets written to CSS variables, smoothed by a CSS transition (no JS animation loop).
  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    const el = wrap.current;
    if (!magnetic || e.pointerType !== "mouse" || !el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mgx", `${((e.clientX - (r.left + r.width / 2)) * 0.16).toFixed(1)}px`);
    el.style.setProperty("--mgy", `${((e.clientY - (r.top + r.height / 2)) * 0.22).toFixed(1)}px`);
  };
  const reset = () => {
    wrap.current?.style.setProperty("--mgx", "0px");
    wrap.current?.style.setProperty("--mgy", "0px");
  };

  const v = styles[variant];
  const s = sizes[size];
  const showIcon = icon !== false;

  const inner = (
    <>
      <span className="relative z-10 whitespace-nowrap font-bold">{children}</span>
      {showIcon && (
        <span
          aria-hidden
          className={cn(
            "relative z-10 grid shrink-0 place-items-center overflow-hidden rounded-full transition-transform duration-500 ease-[var(--ease-spring)] group-hover/btn:scale-110",
            s.icon,
            v.icon,
          )}
        >
          {loading ? (
            <Loader className="size-[55%] animate-spin" />
          ) : icon ? (
            icon
          ) : (
            <span className="relative grid size-full place-items-center rtl:-scale-x-100">
              <ArrowUpRight className="size-[55%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-[180%] group-hover/btn:-translate-y-[180%]" />
              <ArrowUpRight className="absolute size-[55%] -translate-x-[180%] translate-y-[180%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
            </span>
          )}
        </span>
      )}
    </>
  );

  const cls = cn(
    "btn group/btn inline-flex select-none items-center rounded-full",
    "disabled:pointer-events-none disabled:opacity-60",
    v.cls,
    showIcon ? s.base : cn(s.base, s.noIcon),
    className,
  );

  const common = {
    className: cls,
    "aria-label": ariaLabel,
  };

  let el: ReactNode;
  if (href && external) {
    el = (
      <a href={href} target="_blank" rel="noopener noreferrer" {...common}>
        {inner}
      </a>
    );
  } else if (href) {
    el = (
      <Link href={href} {...common}>
        {inner}
      </Link>
    );
  } else {
    el = (
      <button type={type} onClick={onClick} disabled={disabled || loading} {...common}>
        {inner}
      </button>
    );
  }

  return (
    <span
      ref={wrap}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="inline-flex [translate:var(--mgx,0px)_var(--mgy,0px)] transition-[translate] duration-500 ease-[var(--ease-spring)]"
    >
      {el}
    </span>
  );
}
