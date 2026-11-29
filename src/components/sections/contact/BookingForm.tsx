"use client";

import { ChevronDown, CircleCheck } from "lucide-react";
import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import type { UI } from "@/i18n/ui";
import { Button } from "@/components/ui/Button";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };
type Fields = {
  name: string;
  phone: string;
  age: string;
  clinic: string;
  service: string;
  date: string;
  time: string;
  xray: string;
  notes: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const fieldBase =
  "peer w-full rounded-2xl border border-sage-300/70 bg-white/60 px-4 text-plum-900 outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-transparent focus:border-brand-500 focus:bg-white focus:shadow-[0_0_0_4px_rgb(var(--c-brand-deep)/0.12)] aria-[invalid=true]:border-red-400";

function FloatingField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      {children}
      <label
        htmlFor={id}
        className="pointer-events-none absolute start-4 top-2 text-xs font-bold text-brand-700 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-semibold peer-placeholder-shown:text-plum-500 peer-focus:top-2 peer-focus:text-xs peer-focus:font-bold peer-focus:text-brand-700"
      >
        {label}
      </label>
      <ErrorText id={`${id}-err`} error={error} />
    </div>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="fade-in mt-1.5 ps-2 text-sm font-semibold text-red-600" role="alert">
      {error}
    </p>
  );
}

function Chips({ name, value, options, onChange }: { name: string; value: string; options: Option[]; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label
          key={o.value}
          className={cn(
            "cursor-pointer rounded-full px-4 py-2 text-sm font-bold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500",
            value === o.value ? "btn btn-primary" : "btn btn-glass",
          )}
        >
          <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
          {o.label}
        </label>
      ))}
    </div>
  );
}

/**
 * Consultation booking form → opens WhatsApp with a formatted message
 * containing every field (in the current page language).
 */
export function BookingForm({
  t,
  clinics,
  services,
  whatsapp,
}: {
  t: UI["form"];
  clinics: Option[];
  services: Option[];
  whatsapp: string;
}) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [f, setF] = useState<Fields>({ name: "", phone: "", age: "", clinic: clinics[0]?.value ?? "", service: "", date: "", time: "any", xray: "no", notes: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set = (k: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (f.name.trim().length < 2) e.name = t.required;
    const digits = f.phone.replace(/[^\d]/g, "");
    if (!f.phone.trim()) e.phone = t.required;
    else if (digits.length < 8 || digits.length > 15) e.phone = t.invalidPhone;
    if (!f.clinic) e.clinic = t.required;
    if (!f.service) e.service = t.required;
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(id(first))?.focus();
      return;
    }
    setStatus("sending");
    const label = (opts: Option[], v: string) => opts.find((o) => o.value === v)?.label ?? v;
    const timeLabel = f.time === "morning" ? t.morning : f.time === "evening" ? t.evening : t.anyTime;
    const lines: (string | null)[] = [
      `*${t.msgTitle}*`,
      "",
      `• ${t.name}: ${f.name.trim()}`,
      `• ${t.phone}: ${f.phone.trim()}`,
      f.age ? `• ${t.age}: ${f.age}` : null,
      `• ${t.clinic}: ${label(clinics, f.clinic)}`,
      `• ${t.service}: ${f.service === "other" ? t.other : label(services, f.service)}`,
      f.date ? `• ${t.date}: ${f.date}` : null,
      `• ${t.time}: ${timeLabel}`,
      `• ${t.xray} ${f.xray === "yes" ? t.yes : t.no}`,
      f.notes.trim() ? `• ${t.notes.replace(/\s*\(.*?\)\s*/, "")}: ${f.notes.trim()}` : null,
      "",
      `— ${t.msgFooter}`,
    ];
    const text = lines.filter((l): l is string => l !== null).join("\n");
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
    // (window.open with "noopener" returns null, so detach the opener manually)
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // popup blocked → open in the same tab
    setTimeout(() => setStatus("sent"), 600);
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={onSubmit} noValidate className="glass-slab relative overflow-hidden rounded-[2.25rem] p-6 sm:p-10">
      <div aria-hidden className="absolute -end-24 -top-24 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(var(--c-brand-deep)/0.18),transparent)]" />
      <h2 className="relative text-2xl font-black sm:text-3xl">{t.title}</h2>
      <p className="relative mt-2 text-plum-600">{t.subtitle}</p>

      <div className="relative mt-8 grid gap-5 sm:grid-cols-2">
        <FloatingField id={id("name")} label={`${t.name} *`} error={errors.name}>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            placeholder={t.name}
            value={f.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id("name")}-err` : undefined}
            className={cn(fieldBase, "h-14 pt-4")}
          />
        </FloatingField>
        <FloatingField id={id("phone")} label={`${t.phone} *`} error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder={t.phone}
            value={f.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id("phone")}-err` : undefined}
            className={cn(fieldBase, "h-14 pt-4 text-start rtl:text-right")}
          />
        </FloatingField>

        <FloatingField id={id("age")} label={t.age}>
          <input id={id("age")} name="age" type="number" min={1} max={110} inputMode="numeric" placeholder={t.age} value={f.age} onChange={set("age")} className={cn(fieldBase, "h-14 pt-4")} />
        </FloatingField>

        <div>
          <label htmlFor={id("clinic")} className="mb-1.5 block ps-1 text-sm font-bold text-plum-800">
            {t.clinic} *
          </label>
          <div className="relative">
            <select id={id("clinic")} name="clinic" value={f.clinic} onChange={set("clinic")} aria-invalid={!!errors.clinic} className={cn(fieldBase, "h-14 appearance-none pe-10")}>
              {clinics.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-brand-600" />
          </div>
          <ErrorText id={`${id("clinic")}-err`} error={errors.clinic} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={id("service")} className="mb-1.5 block ps-1 text-sm font-bold text-plum-800">
            {t.service} *
          </label>
          <div className="relative">
            <select
              id={id("service")}
              name="service"
              value={f.service}
              onChange={set("service")}
              aria-invalid={!!errors.service}
              aria-describedby={errors.service ? `${id("service")}-err` : undefined}
              className={cn(fieldBase, "h-14 appearance-none pe-10", !f.service && "text-plum-500")}
            >
              <option value="">{t.select}</option>
              {services.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
              <option value="other">{t.other}</option>
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-brand-600" />
          </div>
          <ErrorText id={`${id("service")}-err`} error={errors.service} />
        </div>

        <div>
          <label htmlFor={id("date")} className="mb-1.5 block ps-1 text-sm font-bold text-plum-800">
            {t.date}
          </label>
          <input id={id("date")} name="date" type="date" min={today} value={f.date} onChange={set("date")} className={cn(fieldBase, "h-14 [color-scheme:light]")} />
        </div>

        <fieldset>
          <legend className="mb-2 ps-1 text-sm font-bold text-plum-800">{t.time}</legend>
          <Chips
            name="time"
            value={f.time}
            onChange={(v) => setF((p) => ({ ...p, time: v }))}
            options={[
              { value: "morning", label: t.morning },
              { value: "evening", label: t.evening },
              { value: "any", label: t.anyTime },
            ]}
          />
        </fieldset>

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 ps-1 text-sm font-bold text-plum-800">{t.xray}</legend>
          <Chips
            name="xray"
            value={f.xray}
            onChange={(v) => setF((p) => ({ ...p, xray: v }))}
            options={[
              { value: "yes", label: t.yes },
              { value: "no", label: t.no },
            ]}
          />
        </fieldset>

        <div className="sm:col-span-2">
          <FloatingField id={id("notes")} label={t.notes}>
            <textarea id={id("notes")} name="notes" rows={4} placeholder={t.notes} value={f.notes} onChange={set("notes")} className={cn(fieldBase, "resize-y pb-3 pt-7")} />
          </FloatingField>
        </div>
      </div>

      <div className="relative mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary" size="lg" loading={status === "sending"} icon={<WhatsappIcon size={20} />}>
          {status === "sending" ? t.sending : t.submit}
        </Button>
        <p className="text-sm text-plum-500">{t.privacy}</p>
      </div>

      {status === "sent" && (
        <div role="status" className="fade-up relative mt-6 flex items-start gap-3 rounded-2xl border border-brand-500/30 bg-brand-50 p-4 font-semibold text-brand-800">
          <CircleCheck className="mt-0.5 size-5 shrink-0 text-brand-600" />
          {t.success}
        </div>
      )}
    </form>
  );
}
