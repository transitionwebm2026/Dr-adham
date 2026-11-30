import type { Locale } from "@/i18n/config";
import { videoCategories } from "@/data/content";

/** Label for a video category key; unknown keys (typed in the CMS) are shown as written. */
export const categoryLabel = (key: string, locale: Locale): string => (videoCategories as Record<string, { ar: string; en: string }>)[key]?.[locale] ?? key;

export const videoFilters = (locale: Locale) => Object.entries(videoCategories).map(([key, label]) => ({ key, label: label[locale] }));
