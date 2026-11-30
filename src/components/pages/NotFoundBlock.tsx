"use client";

import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import { useCmsStatus } from "@/hooks/useCmsData";

/** Shown by the client-side detail viewers when a slug is not in the CMS (or the CMS is still loading). */
export function NotFoundBlock({ locale, backPath, label }: { locale: Locale; backPath: string; label: string }) {
  const { live } = useCmsStatus();
  const ar = locale === "ar";
  return (
    <section className="section relative grid min-h-[70svh] place-items-center pt-40">
      <div className="container-x text-center">
        <p className="text-sm font-bold text-brand-700">{live ? "404" : ar ? "جارٍ التحميل…" : "Loading…"}</p>
        <h1 className="display mt-3 text-4xl text-plum-900">{live ? (ar ? "لم نعثر على هذه الصفحة" : "We couldn't find that page") : label}</h1>
        {live && (
          <Link href={href(locale, backPath)} className="btn btn-primary mt-8 inline-flex h-12 items-center rounded-full px-7 font-bold">
            {label}
          </Link>
        )}
      </div>
    </section>
  );
}
