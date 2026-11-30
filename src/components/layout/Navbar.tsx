"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { href, type Locale } from "@/i18n/config";
import type { UI } from "@/i18n/ui";
import { useCmsData, useLinks } from "@/hooks/useCmsData";
import { cn, pad2 } from "@/lib/utils";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { Button } from "@/components/ui/Button";
import { FacebookIcon, WhatsappIcon } from "@/components/ui/SocialIcons";

export function Navbar({ locale, ui }: { locale: Locale; ui: UI["nav"] }) {
  const pathname = usePathname() || "";
  const { site } = useCmsData();
  const lk = useLinks(locale);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const openBtn = useRef<HTMLButtonElement>(null);

  // hide on scroll down, reveal on scroll up (rAF-throttled, state only changes at thresholds)
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const trigger = openBtn.current;
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const nl = (path: string, fallback: string) => site.navLabels[path]?.[locale] || fallback;
  const links = [
    { path: "/", label: nl("/", ui.home) },
    { path: "/about", label: nl("/about", ui.about) },
    { path: "/services", label: nl("/services", ui.services) },
    { path: "/reviews", label: nl("/reviews", ui.reviews) },
    { path: "/before-after", label: nl("/before-after", ui.beforeAfter) },
    { path: "/videos", label: nl("/videos", ui.videos) },
    { path: "/articles", label: nl("/articles", ui.articles) },
    { path: "/contact", label: nl("/contact", ui.contact) },
  ];
  const bookLabel = site.navCta[locale] || ui.book;
  // the menu button sits at the inline-end: left in Arabic, right in English
  const origin = locale === "ar" ? "8% 5%" : "92% 5%";
  const norm = (p: string) => p.replace(/\/+$/, "");
  const isActive = (path: string) => {
    const target = norm(href(locale, path));
    const cur = norm(pathname);
    return path === "/" ? cur === target : cur === target || cur.startsWith(target + "/");
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-3 z-50 px-3 transition-transform duration-500 ease-[var(--ease-out-expo)] sm:top-4",
          hidden && !open ? "-translate-y-[140%]" : "translate-y-0",
        )}
      >
        <nav
          aria-label="Main"
          className={cn(
            "glass-dark blur-always mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-full pe-2 ps-3 transition-[background-color,box-shadow] duration-500",
            scrolled ? "bg-plum-900/85 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] lg:bg-plum-900/75" : "bg-plum-900/60 lg:bg-plum-900/45",
          )}
        >
          <Logo locale={locale} className="min-w-0" />

          <ul className="hidden items-center gap-0.5 xl:flex">
            {links.map((l) => {
              const active = isActive(l.path);
              return (
                <li key={l.path}>
                  <Link
                    href={href(locale, l.path)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative block rounded-full px-3.5 py-2 text-[0.9rem] font-semibold transition-colors duration-300",
                      active ? "bg-white/12 text-white" : "text-canvas/70 hover:text-white",
                    )}
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-1/2 -bottom-0.5 h-0.5 rounded-full bg-sage-300 transition-all duration-500 ease-[var(--ease-out-expo)]",
                        active ? "inset-x-4" : "group-hover:inset-x-4",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageToggle locale={locale} label={ui.switchLabel} />
            <span className="hidden sm:block">
              <Button href={href(locale, "/contact")} variant="sage" size="sm">
                {bookLabel}
              </Button>
            </span>
            <button
              ref={openBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={ui.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="btn btn-light grid size-11 place-items-center rounded-full xl:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu — always mounted, revealed with a circular clip-path from the menu button */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={ui.menu}
        inert={!open}
        style={{ clipPath: open ? `circle(150% at ${origin})` : `circle(0% at ${origin})` }}
        className={cn(
          "surface-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto px-6 pb-8 pt-6 transition-[clip-path,visibility] duration-700 ease-[var(--ease-out-expo)] xl:hidden",
          open ? "visible" : "invisible",
        )}
      >
        <div className="flex items-center justify-between">
          <Logo locale={locale} />
          <button ref={closeBtn} type="button" onClick={() => setOpen(false)} aria-label={ui.close} className="btn btn-light grid size-11 place-items-center rounded-full">
            <X className="size-5" />
          </button>
        </div>

        <ul className="mt-10 grid gap-1">
          {links.map((l, i) => (
            <li
              key={l.path}
              className={cn("transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)]", open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")}
              style={{ transitionDelay: open ? `${200 + i * 60}ms` : "0ms" }}
            >
              <Link
                href={href(locale, l.path)}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-baseline gap-4 border-b border-white/8 py-3.5 text-3xl font-black transition-colors",
                  isActive(l.path) ? "text-sage-300" : "text-canvas hover:text-sage-200",
                )}
              >
                <span className="text-sm font-bold text-sage-300/60">{pad2(i + 1)}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-auto grid gap-3 pt-10">
          <Button href={href(locale, "/contact")} variant="sage" size="lg" className="w-full justify-between">
            {bookLabel}
          </Button>
          <div className="flex items-center gap-3">
            <a href={lk.tel} className="btn btn-light flex h-12 flex-1 items-center justify-center gap-2 rounded-full font-bold" dir="ltr">
              <Phone className="size-4" /> {site.phone.display}
            </a>
            <a href={lk.whatsapp()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="btn btn-light grid size-12 place-items-center rounded-full">
              <WhatsappIcon />
            </a>
            {site.socials.facebook && (
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="btn btn-light grid size-12 place-items-center rounded-full">
                <FacebookIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
