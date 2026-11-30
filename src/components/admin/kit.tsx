"use client";

/** Small UI kit for the dashboard (Arabic / RTL first). */
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Loader2, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

/* ───────── toasts ───────── */
type Toast = { id: number; kind: "ok" | "err"; text: string };
const ToastCtx = createContext<(kind: "ok" | "err", text: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastHost({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const n = useRef(0);
  const push = useCallback((kind: "ok" | "err", text: string) => {
    const id = ++n.current;
    setItems((l) => [...l, { id, kind, text }]);
    setTimeout(() => setItems((l) => l.filter((t) => t.id !== id)), kind === "err" ? 7000 : 3200);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4" aria-live="polite">
        {items.map((t) => (
          <div
            key={t.id}
            role={t.kind === "err" ? "alert" : "status"}
            className={cn(
              "pointer-events-auto flex max-w-lg items-start gap-3 rounded-2xl px-5 py-3.5 text-sm font-bold shadow-2xl",
              t.kind === "ok" ? "bg-plum-900 text-canvas" : "bg-red-600 text-white",
            )}
          >
            {t.kind === "ok" ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-sage-300" /> : <TriangleAlert className="mt-0.5 size-5 shrink-0" />}
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ───────── buttons ───────── */
export function Btn({
  children,
  onClick,
  variant = "primary",
  busy,
  disabled,
  type = "button",
  className,
  title,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "danger" | "soft";
  busy?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
  title?: string;
}) {
  return (
    <button
      type={type}
      title={title}
      onClick={onClick}
      disabled={disabled || busy}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-extrabold transition-all disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-brand-600 text-white shadow-[0_6px_16px_-6px_rgb(var(--c-brand)/0.7)] hover:bg-brand-700",
        variant === "soft" && "bg-brand-50 text-brand-700 hover:bg-brand-100",
        variant === "ghost" && "border border-plum-200 bg-white text-plum-700 hover:bg-plum-50",
        variant === "danger" && "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100",
        className,
      )}
    >
      {busy && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  );
}

/* ───────── layout bits ───────── */
export function Card({ title, hint, children, className, actions }: { title?: string; hint?: string; children: ReactNode; className?: string; actions?: ReactNode }) {
  return (
    <section className={cn("rounded-3xl border border-plum-100 bg-white p-5 shadow-[0_1px_0_rgb(var(--c-plum)/0.04)] sm:p-7", className)}>
      {(title || actions) && (
        <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h3 className="text-lg font-black text-plum-900">{title}</h3>}
            {hint && <p className="mt-1 text-sm text-plum-500">{hint}</p>}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { key: T; label: string }[]; value: T; onChange: (k: T) => void }) {
  return (
    <div role="tablist" className="flex flex-wrap gap-1.5 rounded-2xl bg-plum-50 p-1.5">
      {tabs.map((t) => (
        <button
          key={t.key}
          type="button"
          role="tab"
          aria-selected={value === t.key}
          onClick={() => onChange(t.key)}
          className={cn(
            "h-10 rounded-xl px-4 text-sm font-extrabold transition-colors",
            value === t.key ? "bg-brand-600 text-white shadow" : "text-plum-600 hover:bg-white",
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function Spinner({ label = "جارٍ التحميل…" }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 font-bold text-plum-500">
      <Loader2 className="size-5 animate-spin" />
      {label}
    </div>
  );
}

export function Notice({ kind = "info", children }: { kind?: "info" | "warn" | "err"; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-2xl border px-4 py-3 text-sm font-semibold leading-relaxed",
        kind === "info" && "border-brand-200 bg-brand-50 text-brand-800",
        kind === "warn" && "border-amber-200 bg-amber-50 text-amber-900",
        kind === "err" && "border-red-200 bg-red-50 text-red-800",
      )}
    >
      {children}
    </div>
  );
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-plum-950/60 p-4" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.stopPropagation()} className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3 className="text-lg font-black text-plum-900">{title}</h3>
          <button type="button" onClick={onClose} aria-label="إغلاق" className="grid size-8 place-items-center rounded-full hover:bg-plum-50">
            <X className="size-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
