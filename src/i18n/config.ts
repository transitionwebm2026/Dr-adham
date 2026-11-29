export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

/** A value translated into every locale. */
export type L10n<T = string> = Record<Locale, T>;

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
export const otherLocale = (l: Locale): Locale => (l === "ar" ? "en" : "ar");
export const hreflangOf = (l: Locale) => (l === "ar" ? "ar-EG" : "en");

/** Build an internal href with the locale prefix and trailing slash (static export friendly). */
export function href(locale: Locale, path = "/"): string {
  const clean = path === "/" || path === "" ? "" : path.replace(/\/+$/, "");
  return `/${locale}${clean}/`;
}

/** Western digits in both languages (clearer for phone numbers & stats). */
export function formatNumber(n: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-US").format(n);
}

export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}
