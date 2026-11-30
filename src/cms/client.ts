import type { SupabaseClient } from "@supabase/supabase-js";

// Both values are PUBLIC by design (they ship in every browser bundle; Row Level Security is what protects the data),
// so they are built in as defaults: a deploy on Vercel / Hostinger works with zero environment-variable setup.
// Set NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY to point the site at a different project.
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://kcrqiaxcgvezqibmzvtq.supabase.co";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_iMYH0HFi0DSsrzlEvfvHnw_RpKvQby1";

/** false when the env vars are missing → the site simply keeps rendering its static fallback. */
export const cmsEnabled = Boolean(URL && KEY);
export const SUPABASE_URL = URL;
export const SUPABASE_KEY = KEY;

let reader: Promise<SupabaseClient | null> | null = null;
let admin: Promise<SupabaseClient | null> | null = null;

/**
 * supabase-js is loaded lazily (dynamic import) so it never sits in the critical path of the public pages.
 * - public reader: no session storage, no token refresh (anonymous SELECTs only)
 * - admin: persistent session (localStorage) for the dashboard
 */
export function getSupabase(mode: "public" | "admin" = "public"): Promise<SupabaseClient | null> {
  if (!cmsEnabled) return Promise.resolve(null);
  if (mode === "admin") {
    admin ??= import("@supabase/supabase-js").then((m) =>
      m.createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: "adham-admin-auth" } }),
    );
    return admin;
  }
  reader ??= import("@supabase/supabase-js").then((m) =>
    m.createClient(URL, KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }),
  );
  return reader;
}
