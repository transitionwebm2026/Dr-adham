import type { MetadataRoute } from "next";
import { href, hreflangOf, locales } from "@/i18n/config";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { articles } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => new URL(p, site.url).toString();
  const paths: { path: string; priority: number; lastModified?: string }[] = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    { path: "/reviews", priority: 0.6 },
    { path: "/before-after", priority: 0.7 },
    { path: "/videos", priority: 0.6 },
    { path: "/articles", priority: 0.7 },
    { path: "/contact", priority: 0.9 },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    ...articles.map((a) => ({ path: `/articles/${a.slug}`, priority: 0.6, lastModified: a.date })),
  ];

  return paths.flatMap(({ path, priority, lastModified }) =>
    locales.map((l) => ({
      url: abs(href(l, path)),
      lastModified: lastModified ?? new Date().toISOString().slice(0, 10),
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((x) => [hreflangOf(x), abs(href(x, path))]),
          ["x-default", abs(href("ar", path))],
        ]),
      },
    })),
  );
}
