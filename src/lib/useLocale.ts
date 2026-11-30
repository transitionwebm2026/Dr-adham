"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

/** Locale of the page the component is rendered in, derived from the URL prefix (/ar/..., /en/...). */
export function useLocaleFromPath(): Locale {
  const p = usePathname() || "";
  return p.startsWith("/en") ? "en" : "ar";
}
