"use client";

import { ExternalLink, Film, Home, KeyRound, LayoutDashboard, LayoutGrid, Loader2, LogOut, Menu, MessageSquareQuote, Settings2, ShieldAlert, X } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cmsEnabled, getSupabase } from "@/cms/client";
import { cn } from "@/lib/utils";
import { Btn, Notice, Spinner, ToastHost } from "./kit";
import { HeroesSection, HomeAboutSection, MediaSection, OverviewSection, ReviewsFaqSection, ServicesSection, SiteSection, type SectionKey } from "./sections";

type Auth = { kind: "loading" } | { kind: "login" } | { kind: "denied"; email: string; reason: "not-admin" | "no-schema" } | { kind: "ready"; email: string };

const SECTIONS: { key: SectionKey; label: string; hint: string; icon: typeof Home }[] = [
  { key: "overview", label: "لوحة التحكم", hint: "نظرة عامة على المحتوى", icon: LayoutDashboard },
  { key: "site", label: "الهوية والتواصل والفوتر", hint: "اللوجو · الهاتف · الواتساب · العيادات · السوشيال", icon: Settings2 },
  { key: "heroes", label: "بنرات الصفحات والـ CTA", hint: "صورة الدكتور وعناوين كل صفحة والقسم الختامي", icon: LayoutGrid },
  { key: "home", label: "الرئيسية وعن الدكتور", hint: "الفيديو · الأرقام · المسيرة · الشهادات", icon: Home },
  { key: "services", label: "الخدمات والعمليات", hint: "التخصصات والعمليات وخطوات تحديد العلاج", icon: LayoutGrid },
  { key: "media", label: "الفيديوهات والمقالات", hint: "الفيديوهات · المقالات · قبل وبعد", icon: Film },
  { key: "reviews", label: "التقييمات والأسئلة الشائعة", hint: "آراء المرضى والأسئلة الشائعة", icon: MessageSquareQuote },
];

export function AdminApp() {
  const [auth, setAuth] = useState<Auth>({ kind: "loading" });

  const resolve = useCallback(async (sb: SupabaseClient) => {
    const { data } = await sb.auth.getSession();
    const user = data.session?.user;
    if (!user) return setAuth({ kind: "login" });
    const { data: row, error } = await sb.from("admin_users").select("user_id").maybeSingle();
    if (error) return setAuth({ kind: "denied", email: user.email ?? "", reason: "no-schema" });
    setAuth(row ? { kind: "ready", email: user.email ?? "" } : { kind: "denied", email: user.email ?? "", reason: "not-admin" });
  }, []);

  useEffect(() => {
    if (!cmsEnabled) return;
    let unsub: (() => void) | undefined;
    (async () => {
      const sb = await getSupabase("admin");
      if (!sb) return;
      await resolve(sb);
      const { data } = sb.auth.onAuthStateChange((event) => {
        if (event === "SIGNED_OUT") setAuth({ kind: "login" });
        if (event === "SIGNED_IN") resolve(sb);
      });
      unsub = () => data.subscription.unsubscribe();
    })();
    return () => unsub?.();
  }, [resolve]);

  const logout = async () => {
    const sb = await getSupabase("admin");
    await sb?.auth.signOut();
    setAuth({ kind: "login" });
  };

  if (!cmsEnabled)
    return (
      <Centered>
        <Notice kind="err">متغيرات Supabase غير موجودة. أنشئ ملف <code dir="ltr">.env.local</code> وضع فيه <code dir="ltr">NEXT_PUBLIC_SUPABASE_URL</code> و<code dir="ltr">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> ثم أعد بناء الموقع.</Notice>
      </Centered>
    );
  if (auth.kind === "loading")
    return (
      <Centered>
        <Spinner />
      </Centered>
    );
  if (auth.kind === "login") return <Login />;
  if (auth.kind === "denied")
    return (
      <Centered>
        <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-xl">
          <ShieldAlert className="mx-auto size-12 text-amber-600" />
          <h1 className="mt-4 text-2xl font-black text-plum-900">{auth.reason === "no-schema" ? "قاعدة البيانات غير جاهزة" : "حسابك غير مفعّل كمدير"}</h1>
          <p className="mt-3 text-plum-600">
            {auth.reason === "no-schema"
              ? "شغّل ملف supabase/schema.sql مرة واحدة في Supabase ← SQL Editor، ثم أعد تحميل الصفحة."
              : <>تم تسجيل الدخول بالحساب <b dir="ltr">{auth.email}</b> لكنه ليس ضمن قائمة المديرين. من SQL Editor شغّل: <code dir="ltr" className="mt-2 block rounded-xl bg-plum-50 p-3 text-start text-sm">select public.grant_admin(&apos;{auth.email}&apos;);</code></>}
          </p>
          <Btn variant="ghost" className="mt-6" onClick={logout}>
            <LogOut className="size-4" />
            تسجيل الخروج
          </Btn>
        </div>
      </Centered>
    );
  return (
    <ToastHost>
      <Shell email={auth.email} onLogout={logout} />
    </ToastHost>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="grid min-h-svh place-items-center bg-canvas p-5">{children}</div>;
}

/* ───────── login ───────── */
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const sb = await getSupabase("admin");
    const { error: err } = (await sb?.auth.signInWithPassword({ email: email.trim(), password })) ?? { error: new Error("no client") };
    if (err) setError(/invalid login/i.test(err.message) ? "البريد الإلكتروني أو كلمة المرور غير صحيحة" : /email not confirmed/i.test(err.message) ? "لم يتم تأكيد البريد بعد — فعّل «Auto Confirm» للمستخدم من لوحة Supabase" : err.message);
    setBusy(false);
  };

  return (
    <div className="relative grid min-h-svh place-items-center overflow-hidden bg-[linear-gradient(160deg,#1b121c_0%,#281b2a_45%,#123234_100%)] p-5">
      <div aria-hidden className="absolute -end-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--c-glow)/0.45),transparent)]" />
      <div aria-hidden className="absolute -bottom-48 -start-32 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--c-accent)/0.16),transparent)]" />
      <form onSubmit={submit} className="glass-slab-dark relative w-full max-w-md rounded-[2rem] p-8 sm:p-10">
        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-mark-light.png" alt="" width={72} height={72} className="size-[4.5rem]" />
          <h1 className="mt-5 text-2xl font-black text-canvas">لوحة تحكم الموقع</h1>
          <p className="mt-1.5 text-sm text-canvas/60">سجّل الدخول لإدارة المحتوى</p>
        </div>
        <div className="mt-8 grid gap-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-canvas/80">البريد الإلكتروني</span>
            <input type="email" required autoComplete="username" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 w-full rounded-xl border border-white/15 bg-white/8 px-4 text-canvas outline-none transition focus:border-sage-300 focus:ring-4 focus:ring-sage-300/15" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-canvas/80">كلمة المرور</span>
            <input type="password" required autoComplete="current-password" dir="ltr" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 w-full rounded-xl border border-white/15 bg-white/8 px-4 text-canvas outline-none transition focus:border-sage-300 focus:ring-4 focus:ring-sage-300/15" />
          </label>
          {error && (
            <p role="alert" className="rounded-xl bg-red-500/15 px-4 py-3 text-sm font-bold text-red-200">
              {error}
            </p>
          )}
          <button type="submit" disabled={busy} className="btn btn-sage mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-xl font-extrabold disabled:opacity-60">
            {busy ? <Loader2 className="size-4 animate-spin" /> : <KeyRound className="size-4" />}
            تسجيل الدخول
          </button>
        </div>
      </form>
    </div>
  );
}

/* ───────── shell ───────── */
function Shell({ email, onLogout }: { email: string; onLogout: () => void }) {
  const [section, setSection] = useState<SectionKey>("overview");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const h = window.location.hash.slice(1) as SectionKey;
    if (SECTIONS.some((s) => s.key === h)) setSection(h);
  }, []);
  const go = useCallback((k: SectionKey) => {
    if (typeof window !== "undefined") history.replaceState(null, "", `#${k}`);
    setSection(k);
    setMenu(false);
    window.scrollTo({ top: 0 });
  }, []);

  const current = SECTIONS.find((s) => s.key === section)!;

  const nav = (
    <nav aria-label="أقسام اللوحة" className="grid gap-1">
      {SECTIONS.map((s, i) => {
        const I = s.icon;
        const on = s.key === section;
        return (
          <button key={s.key} type="button" onClick={() => go(s.key)} aria-current={on ? "page" : undefined} className={cn("flex items-center gap-3 rounded-2xl px-3.5 py-3 text-start transition-colors", on ? "bg-white/14 text-white" : "text-canvas/70 hover:bg-white/8 hover:text-white")}>
            <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl text-xs font-black", on ? "bg-sage-300 text-plum-900" : "bg-white/10")}>{i === 0 ? <I className="size-4" /> : i}</span>
            <span className="font-extrabold leading-snug">{s.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-svh bg-canvas text-plum-900 lg:grid lg:grid-cols-[19rem_1fr]">
      {/* sidebar (desktop) */}
      <aside className="surface-dark sticky top-0 hidden h-svh flex-col gap-6 overflow-y-auto p-5 lg:flex">
        <div className="flex items-center gap-3 px-2 pt-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-mark-light.png" alt="" width={44} height={44} className="size-11" />
          <div>
            <p className="font-black text-canvas">لوحة التحكم</p>
            <p className="text-xs text-canvas/55">إدارة محتوى الموقع</p>
          </div>
        </div>
        {nav}
        <div className="mt-auto grid gap-2 border-t border-white/10 pt-4">
          <a href="/ar/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-canvas/70 hover:bg-white/8 hover:text-white">
            <ExternalLink className="size-4" />
            عرض الموقع
          </a>
          <p className="truncate px-3 text-xs text-canvas/45" dir="ltr">
            {email}
          </p>
          <button type="button" onClick={onLogout} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-canvas/70 hover:bg-white/8 hover:text-white">
            <LogOut className="size-4" />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* top bar (mobile) */}
      <header className="surface-dark sticky top-0 z-40 flex items-center justify-between gap-3 px-4 py-3 lg:hidden">
        <button type="button" onClick={() => setMenu(true)} aria-label="القائمة" className="grid size-11 place-items-center rounded-xl bg-white/10 text-white">
          <Menu className="size-5" />
        </button>
        <p className="line-clamp-1 flex-1 font-black text-canvas">{current.label}</p>
        <button type="button" onClick={onLogout} aria-label="تسجيل الخروج" className="grid size-11 place-items-center rounded-xl bg-white/10 text-white">
          <LogOut className="size-5" />
        </button>
      </header>
      {menu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="إغلاق" className="absolute inset-0 bg-plum-950/60" onClick={() => setMenu(false)} />
          <div className="surface-dark absolute inset-y-0 start-0 w-[min(20rem,86vw)] overflow-y-auto p-5">
            <button type="button" onClick={() => setMenu(false)} aria-label="إغلاق" className="mb-4 grid size-10 place-items-center rounded-xl bg-white/10 text-white">
              <X className="size-5" />
            </button>
            {nav}
          </div>
        </div>
      )}

      <main className="min-w-0 px-4 pb-24 pt-6 sm:px-8 lg:px-10 lg:pt-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-7">
            <h1 className="text-2xl font-black text-plum-900 sm:text-3xl">{current.label}</h1>
            <p className="mt-1.5 text-plum-500">{current.hint}</p>
          </div>
          {section === "overview" && <OverviewSection go={go} />}
          {section === "site" && <SiteSection />}
          {section === "heroes" && <HeroesSection />}
          {section === "home" && <HomeAboutSection />}
          {section === "services" && <ServicesSection />}
          {section === "media" && <MediaSection />}
          {section === "reviews" && <ReviewsFaqSection />}
        </div>
      </main>
    </div>
  );
}
