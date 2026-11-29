import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";

/**
 * Scroll-triggered entrances WITHOUT per-element JavaScript.
 * These render plain elements with data-attributes; a single <RevealObserver/> marks them
 * [data-shown] when they enter the viewport and CSS transitions (GPU-composited
 * transform/opacity) do the animation. Far cheaper than one animation component per element.
 *
 * Variants
 *  up     rises from below
 *  tilt   rises while standing up from a tilted-back pose
 *  scale  grows slightly
 *  fade   opacity only
 *  depth  comes forward out of the screen (glass panels)
 *  slide  arrives from the inline-start side (flips automatically in RTL)
 *  stack  (group items only) slabs unfold from behind each other, staggered
 */
export type RevealVariant = "up" | "tilt" | "scale" | "fade" | "depth" | "slide" | "stack";

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  /** kept for API compatibility */
  amount?: number;
};

export function Reveal({ children, className, style, delay = 0, duration, variant = "up" }: Props) {
  return (
    <div
      data-reveal={variant}
      className={className}
      style={{ ...(delay ? { ["--rd" as string]: `${delay}s` } : null), ...(duration ? { ["--rdur" as string]: `${duration}s` } : null), ...style }}
    >
      {children}
    </div>
  );
}

/** Parent that staggers its <RevealItem> children (index injected as --i). */
export function RevealGroup({
  children,
  className,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  amount?: number;
}) {
  let i = 0;
  const items = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    const el = child as ReactElement<{ style?: CSSProperties }>;
    return cloneElement(el, { style: { ...el.props.style, ["--i" as string]: i++ } });
  });
  return (
    <div data-reveal-group="" className={className} style={{ ["--stagger" as string]: `${stagger}s` }}>
      {items}
    </div>
  );
}

export function RevealItem({
  children,
  className,
  style,
  variant = "tilt",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  variant?: RevealVariant;
}) {
  return (
    <div data-reveal-item={variant} className={className} style={style}>
      {children}
    </div>
  );
}
