"use client";

import { usePathname } from "next/navigation";
import { otherLocale, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/**
 * AR ⇄ EN switch. Keeps the current page and does a full navigation so
 * <html lang/dir> and fonts are always correct for the new language.
 */
export function LanguageToggle({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const pathname = usePathname() || `/${locale}/`;
  const target = otherLocale(locale);
  let path = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${target}`);
  if (!path.endsWith("/")) path += "/";

  return (
    <a
      href={path}
      hrefLang={target}
      lang={target}
      title={label}
      className={cn(
        "btn btn-light group flex h-10 items-center rounded-full p-1 text-[0.78rem] font-extrabold",
        className,
      )}
    >
      {(["ar", "en"] as const).map((l) => (
        <span
          key={l}
          className={cn(
            "grid h-8 min-w-9 place-items-center rounded-full px-2 transition-all duration-500 ease-[var(--ease-out-expo)]",
            l === locale ? "bg-sage-300 text-plum-900 group-hover:bg-transparent group-hover:text-canvas/70" : "group-hover:bg-sage-300 group-hover:text-plum-900",
          )}
        >
          {l === "ar" ? "ع" : "EN"}
        </span>
      ))}
      <span className="sr-only">{label}</span>
    </a>
  );
}
