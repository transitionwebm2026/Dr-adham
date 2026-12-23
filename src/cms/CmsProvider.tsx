"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { CmsContext } from "./context";
import { cmsEnabled, getSupabase } from "./client";
import { fallback } from "./fallback";
import { buildCms } from "./map";
import { TABLES, type RawTables, type TableName } from "./types";

const CACHE_KEY = "adham-cms-v1";
const ORDERED: TableName[] = ["service_categories", "services", "treatment_selection_steps", "reviews", "videos", "articles", "faqs", "before_after"];

/**
 * Pre-renders with the static fallback (so server HTML == first client render: zero CLS, no hydration warnings),
 * then — after the page is idle — fetches every CMS table client-side and swaps the live content in.
 * The last response is cached in localStorage so repeat visits show the live content almost immediately.
 */
export function CmsProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<RawTables | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!cmsEnabled) return;
    let dead = false;
    let lastLoad = 0;

    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) setRaw(JSON.parse(cached) as RawTables);
    } catch {
      /* private mode / blocked storage — fine */
    }

    const load = async () => {
      lastLoad = Date.now();
      try {
        const sb = await getSupabase("public");
        if (!sb || dead) return;
        const results = await Promise.all(
          TABLES.map((t) => {
            const q = sb.from(t).select("*");
            return ORDERED.includes(t) ? q.order("sort_order", { ascending: true }) : q;
          }),
        );
        const next: RawTables = {};
        let firstError: string | null = null;
        results.forEach((res, i) => {
          if (res.error) firstError ??= `${TABLES[i]}: ${res.error.message}`;
          else if (res.data) next[TABLES[i]] = res.data;
        });
        if (dead) return;
        setError(firstError);
        if (Object.keys(next).length) {
          setRaw((prev) => ({ ...prev, ...next }));
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ ...next }));
          } catch {
            /* quota — ignore */
          }
        }
      } catch (e) {
        if (!dead) setError(e instanceof Error ? e.message : "CMS unreachable");
      }
    };

    // never compete with first paint / LCP
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const idle = typeof w.requestIdleCallback === "function";
    const id = idle ? w.requestIdleCallback!(load, { timeout: 800 }) : window.setTimeout(load, 1200);

    // re-check for content saved in the admin panel while this tab was in the background
    // (otherwise a page left open never sees an edit until it's reloaded)
    const onFocus = () => {
      if (document.visibilityState === "visible" && Date.now() - lastLoad > 15_000) load();
    };
    document.addEventListener("visibilitychange", onFocus);
    window.addEventListener("focus", onFocus);

    return () => {
      dead = true;
      if (idle) w.cancelIdleCallback?.(id);
      else clearTimeout(id);
      document.removeEventListener("visibilitychange", onFocus);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const value = useMemo(() => ({ data: raw ? buildCms(raw) : fallback, live: Boolean(raw), error }), [raw, error]);
  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}
