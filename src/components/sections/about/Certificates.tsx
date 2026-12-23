"use client";

import { ArrowLeft, ArrowRight, Award, X, ZoomIn } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import type { Locale, L10n } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Cert = { title: L10n; issuer: L10n; year: string; image?: string };

function CertificateArt({ cert, locale, big = false }: { cert: Cert; locale: Locale; big?: boolean }) {
  if (cert.image)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={cert.image} alt={cert.title[locale]} loading="lazy" className="size-full object-contain" />;
  return (
    <div className="relative grid size-full place-items-center bg-[linear-gradient(150deg,#fbfcfa,#eef0e2)] p-[8%] text-center">
      <div aria-hidden className="absolute inset-[5%] rounded-[1rem] border-2 border-double border-sage-400/70" />
      <div className="relative">
        <span className={cn("orb orb-on mx-auto", big ? "size-20" : "size-12")}>
          <Award className={big ? "size-10" : "size-6"} strokeWidth={1.5} />
        </span>
        <p className={cn("mt-4 font-extrabold text-plum-900", big ? "text-2xl sm:text-3xl" : "text-sm")}>{cert.title[locale]}</p>
        <p className={cn("mt-1.5 font-semibold text-brand-700", big ? "text-lg" : "text-xs")}>{cert.issuer[locale]}</p>
        {cert.year && <p className={cn("mt-2 font-bold text-plum-500", big ? "text-base" : "text-xs")}>{cert.year}</p>}
      </div>
    </div>
  );
}

/**
 * A 3D gallery: the certificates stand in an arc like panes of glass in a gallery.
 * The one in the middle faces you; the others angle away and sink back. Swipe, use the keys,
 * or click a side pane to bring it forward; click the front pane (or the button) to open it full size.
 */
export function Certificates({ locale, items, viewLabel, closeLabel }: { locale: Locale; items: Cert[]; viewLabel: string; closeLabel: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const ui = getUI(locale);
  const n = items.length;
  const rtl = locale === "ar";
  const side = rtl ? -1 : 1;
  const go = (d: number) => setActive((a) => (a + d + n) % n);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onDown = (e: PointerEvent) => {
    startX.current = e.clientX;
    swiped.current = false;
  };
  const onUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) < 50) return;
    swiped.current = true;
    go((rtl ? dx > 0 : dx < 0) ? 1 : -1);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(rtl ? -1 : 1);
    else if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
  };

  const cur = items[active];

  return (
    <>
      <div className="relative mt-14">
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label={cur.title[locale]}
          tabIndex={0}
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerCancel={() => (startX.current = null)}
          className="grid touch-pan-y select-none place-items-center py-6 outline-offset-8 [--cs:8.5rem] [perspective:1700px] sm:[--cs:14rem] lg:[--cs:21rem]"
        >
          {items.map((c, i) => {
            // shortest signed distance around the ring
            let d = i - active;
            if (d > n / 2) d -= n;
            if (d < -n / 2) d += n;
            const abs = Math.abs(d);
            const visible = abs <= 2;
            const front = d === 0;
            return (
              <button
                key={i}
                type="button"
                tabIndex={visible ? 0 : -1}
                aria-label={`${c.title[locale]}${front ? ` — ${viewLabel}` : ""}`}
                aria-current={front ? "true" : undefined}
                onClick={() => {
                  if (swiped.current) return;
                  if (front) setOpen(i);
                  else setActive(i);
                }}
                className="group glass-slab col-start-1 row-start-1 aspect-[4/3] w-[68%] cursor-pointer rounded-[1.75rem] p-2 transition-[transform,opacity,box-shadow] duration-[900ms] ease-[var(--ease-out-expo)] sm:w-[22rem] lg:w-[31rem]"
                style={{
                  transform: `translate3d(calc(var(--cs) * ${d * side}), 0, ${-abs * 150}px) rotateY(${-d * side * 34}deg)`,
                  opacity: visible ? 1 - abs * 0.22 : 0,
                  zIndex: 10 - abs,
                  visibility: visible ? "visible" : "hidden",
                }}
              >
                {front && <span aria-hidden className="sheen" />}
                <span className="block size-full overflow-hidden rounded-[1.35rem]">
                  <CertificateArt cert={c} locale={locale} />
                </span>
                {front && (
                  <span aria-hidden className="absolute end-5 top-5 grid size-10 place-items-center rounded-full bg-plum-900/70 text-sage-200 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <ZoomIn className="size-5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* floor glow under the arc */}
        <div aria-hidden className="pointer-events-none mx-auto -mt-2 h-10 w-[70%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--c-brand-deep)/0.35),transparent)] blur-md" />

        {/* caption + controls */}
        <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center gap-6 text-center">
          <div aria-live="polite" key={active} className="fade-in">
            <h3 className="text-xl font-extrabold text-plum-900 sm:text-2xl">{cur.title[locale]}</h3>
            <p className="mt-1.5 font-semibold text-brand-700">
              {cur.issuer[locale]}
              {cur.year && <span className="text-plum-500"> · {cur.year}</span>}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => go(rtl ? 1 : -1)} aria-label={ui.common.prev} className="btn btn-glass grid size-12 place-items-center rounded-full">
              <ArrowLeft className="relative z-10 size-5 rtl:rotate-180" />
            </button>
            <Button variant="primary" onClick={() => setOpen(active)} icon={<ZoomIn className="size-[55%]" />}>
              {viewLabel}
            </Button>
            <button type="button" onClick={() => go(rtl ? -1 : 1)} aria-label={ui.common.next} className="btn btn-glass grid size-12 place-items-center rounded-full">
              <ArrowRight className="relative z-10 size-5 rtl:rotate-180" />
            </button>
          </div>

          <div className="flex gap-1.5" aria-hidden>
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                onClick={() => setActive(i)}
                className={cn("h-1.5 rounded-full transition-all duration-500", i === active ? "w-8 bg-brand-600" : "w-1.5 bg-brand-600/25 hover:bg-brand-600/50")}
              />
            ))}
          </div>
        </div>
      </div>

      {mounted &&
        open !== null &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label={items[open].title[locale]} className="fade-in fixed inset-0 z-[80] grid place-items-center p-4">
            <button type="button" tabIndex={-1} aria-label={closeLabel} onClick={() => setOpen(null)} className="absolute inset-0 bg-plum-950/80 backdrop-blur-md" />
            <div className="pop-in glass-slab-dark relative aspect-[4/3] w-[min(92vw,56rem)] overflow-hidden rounded-[2rem] p-2.5">
              <div className="size-full overflow-hidden rounded-[1.5rem]">
                <CertificateArt cert={items[open]} locale={locale} big />
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(null)}
              aria-label={closeLabel}
              className="btn btn-light absolute end-4 top-4 grid size-12 place-items-center rounded-full sm:end-8 sm:top-8"
            >
              <X className="relative z-10 size-5" />
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
