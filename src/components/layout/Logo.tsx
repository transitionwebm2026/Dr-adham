"use client";

import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import { useSite } from "@/hooks/useCmsData";
import { cn } from "@/lib/utils";

/** Logo mark + name. `light` = for dark surfaces. */
export function Logo({ locale, light = true, className, compact = false }: { locale: Locale; light?: boolean; className?: string; compact?: boolean }) {
  const site = useSite();
  return (
    <Link href={href(locale)} className={cn("group flex items-center gap-3", className)} aria-label={site.name[locale]}>
      <span className={cn("relative grid size-11 shrink-0 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg]", light ? "bg-white/8" : "bg-white")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={site.logoUrl || (light ? "/brand/logo-mark-light.png" : "/brand/logo-mark.png")}
          alt=""
          width={44}
          height={44}
          className="size-10"
          decoding="async"
        />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className={cn("block whitespace-nowrap text-[0.98rem] font-extrabold", light ? "text-canvas" : "text-plum-900")}>{site.name[locale]}</span>
          <span className={cn("hidden text-[0.7rem] font-semibold sm:block", light ? "text-sage-300/80" : "text-brand-700")}>{site.title[locale]}</span>
        </span>
      )}
    </Link>
  );
}
