import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/", "/ar/articles/view/", "/en/articles/view/", "/ar/services/view/", "/en/services/view/"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
