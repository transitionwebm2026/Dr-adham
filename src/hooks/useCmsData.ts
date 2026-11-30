"use client";

import { useContext } from "react";
import { CmsContext } from "@/cms/context";
import { STATIC_ARTICLE_SLUGS, STATIC_SERVICE_SLUGS } from "@/cms/fallback";
import { slugHref, telHref, waLink } from "@/cms/media";
import type { Locale } from "@/i18n/config";
import type { CmsData, PageKey } from "@/cms/types";

/** All CMS content, merged over the static fallback. Safe to call anywhere under <CmsProvider>. */
export function useCmsData(): CmsData {
  return useContext(CmsContext).data;
}

/** `live` = Supabase data has been applied; `error` = the last fetch problem (if any). */
export function useCmsStatus() {
  const { live, error } = useContext(CmsContext);
  return { live, error };
}

export const useSite = () => useCmsData().site;
export const usePage = (key: PageKey) => useCmsData().pages[key];

/** WhatsApp / phone / detail-page link builders bound to the current CMS settings. */
export function useLinks(locale: Locale) {
  const site = useSite();
  return {
    whatsapp: (text?: string) => waLink(site, locale, text),
    tel: telHref(site.phone.tel),
    service: (slug: string) => slugHref("services", locale, slug, STATIC_SERVICE_SLUGS),
    article: (slug: string) => slugHref("articles", locale, slug, STATIC_ARTICLE_SLUGS),
  };
}
