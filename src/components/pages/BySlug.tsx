"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { ArticleView } from "./ArticleView";
import { ServiceView } from "./ServiceView";

/**
 * Detail pages for items created in the dashboard AFTER the last build have no pre-rendered file,
 * so they open here: /ar/articles/view/?slug=my-new-article  (rendered entirely client-side from the CMS).
 */
function Inner({ locale, kind }: { locale: Locale; kind: "article" | "service" }) {
  const slug = useSearchParams().get("slug") ?? "";
  return kind === "article" ? <ArticleView locale={locale} slug={slug} /> : <ServiceView locale={locale} slug={slug} />;
}

export function BySlug({ locale, kind }: { locale: Locale; kind: "article" | "service" }) {
  return (
    <Suspense fallback={null}>
      <Inner locale={locale} kind={kind} />
    </Suspense>
  );
}
