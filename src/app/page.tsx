import type { Metadata } from "next";
import { defaultLocale } from "@/i18n/config";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: site.name.ar,
  robots: { index: false, follow: true },
  alternates: { canonical: `${site.url}/${defaultLocale}/` },
};

/**
 * "/" → "/ar/". Static export can't do server redirects, so this page redirects with a
 * meta refresh + JS (and on Hostinger the .htaccess also sends a proper 301).
 */
export default function RootPage() {
  const target = `/${defaultLocale}/`;
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta httpEquiv="refresh" content={`0; url=${target}`} />
        <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(target)}+location.search+location.hash)` }} />
      </head>
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, background: "#231824", color: "#f5f7fa" }}>
        <p>
          <a href="/ar/" style={{ color: "#bad0e8" }}>العربية</a> · <a href="/en/" style={{ color: "#bad0e8" }}>English</a>
        </p>
      </body>
    </html>
  );
}
