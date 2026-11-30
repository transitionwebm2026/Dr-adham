"use client";

/**
 * Schema-driven form renderer. Every editor in the dashboard is described by a FieldDef[] and rendered here,
 * so each text always has side-by-side Arabic | English inputs and every video always has its thumbnail uploader.
 *
 *  mode "flat"   → bilingual text lives in two columns:   title_ar / title_en   (a database row)
 *  mode "nested" → bilingual text lives in an object:      title: { ar, en }     (items inside jsonb)
 */
import { ArrowDown, ArrowUp, Camera, ChevronDown, Plus, Trash2 } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MediaUploader, uploadToBucket } from "./MediaUploader";
import { Btn, useToast } from "./kit";

type Base = { key: string; label: string; hint?: string; required?: boolean };
export type Option = { value: string; label: string };
export type FieldDef =
  | (Base & { type: "text" | "textarea" | "number" | "url" | "date"; rows?: number; ltr?: boolean; placeholder?: string; slug?: boolean })
  | (Base & { type: "bi" | "bitextarea"; rows?: number })
  | (Base & { type: "bool" })
  | (Base & { type: "select"; options: Option[] })
  | (Base & { type: "image"; folder?: string; aspect?: string })
  | (Base & { type: "video"; thumbKey: string; folder?: string; vertical?: boolean })
  | (Base & { type: "bilist"; itemLabel?: string; textarea?: boolean })
  | (Base & { type: "list"; itemLabel: string; fields: FieldDef[]; titleOf?: (item: any) => string; newItem: () => any; min?: number; max?: number })
  | (Base & { type: "object"; fields: FieldDef[] })
  | { type: "group"; key?: string; label: string; hint?: string; fields: FieldDef[] };

type Mode = "flat" | "nested";
type Val = Record<string, any>;

export const ICON_OPTIONS: Option[] = [
  { value: "scanFace", label: "وجه (scanFace)" },
  { value: "implant", label: "زراعة (implant)" },
  { value: "tooth", label: "سن (tooth)" },
  { value: "scalpel", label: "مشرط (scalpel)" },
  { value: "bandage", label: "ضمادة (bandage)" },
  { value: "microscope", label: "ميكروسكوب (microscope)" },
  { value: "activity", label: "نشاط (activity)" },
  { value: "stethoscope", label: "سماعة (stethoscope)" },
  { value: "scan", label: "أشعة (scan)" },
  { value: "shield", label: "أمان (shield)" },
  { value: "heart", label: "قلب (heart)" },
  { value: "smile", label: "ابتسامة (smile)" },
  { value: "message", label: "رسالة (message)" },
  { value: "clipboard", label: "ملف (clipboard)" },
  { value: "sparkles", label: "نتيجة (sparkles)" },
  { value: "target", label: "هدف (target)" },
  { value: "layers", label: "طبقات (layers)" },
  { value: "scale", label: "ميزان (scale)" },
  { value: "ear", label: "إنصات (ear)" },
  { value: "handshake", label: "اتفاق (handshake)" },
  { value: "orbit", label: "مدار (orbit)" },
];

const INPUT =
  "w-full rounded-xl border border-plum-200 bg-white px-3.5 text-[0.95rem] text-plum-900 outline-none transition-[border-color,box-shadow] placeholder:text-plum-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-600/10";
const one = `${INPUT} h-11`;
const area = `${INPUT} py-2.5 leading-relaxed`;

const biGet = (v: Val, key: string, mode: Mode, lang: "ar" | "en"): string => (mode === "flat" ? v[`${key}_${lang}`] : v[key]?.[lang]) ?? "";
const biSet = (v: Val, key: string, mode: Mode, lang: "ar" | "en", val: string): Val =>
  mode === "flat" ? { ...v, [`${key}_${lang}`]: val } : { ...v, [key]: { ...(v[key] ?? { ar: "", en: "" }), [lang]: val } };

/** DB columns touched by a set of fields (flat mode) */
export function columnsOf(fields: FieldDef[]): string[] {
  const out: string[] = [];
  for (const f of fields) {
    if (f.type === "group") out.push(...columnsOf(f.fields));
    else if (f.type === "bi" || f.type === "bitextarea") out.push(`${f.key}_ar`, `${f.key}_en`);
    else if (f.type === "video") out.push(f.key, f.thumbKey);
    else out.push(f.key);
  }
  return out;
}

/** First problem found (required fields + the mandatory video thumbnail rule), or null. */
export function validate(fields: FieldDef[], v: Val, mode: Mode = "flat"): string | null {
  for (const f of fields) {
    if (f.type === "group") {
      const e = validate(f.fields, v, mode);
      if (e) return e;
    } else if (f.type === "video") {
      if (f.required && !v[f.key]) return `«${f.label}»: ارفع ملف الفيديو أو الصق رابط يوتيوب`;
      if (v[f.key] && !v[f.thumbKey]) return `«${f.label}»: صورة الغلاف (Thumbnail) إجبارية لكل فيديو`;
    } else if (f.type === "bi" || f.type === "bitextarea") {
      if (f.required && (!biGet(v, f.key, mode, "ar").trim() || !biGet(v, f.key, mode, "en").trim())) return `«${f.label}»: اكتب النص بالعربية والإنجليزية`;
    } else if (f.type === "list") {
      const items: Val[] = v[f.key] ?? [];
      for (const it of items) {
        const e = validate(f.fields, it, "nested");
        if (e) return e;
      }
    } else if (f.type === "object") {
      const e = validate(f.fields, v[f.key] ?? {}, "nested");
      if (e) return e;
    } else if (f.type !== "bool" && "required" in f && f.required) {
      const x = v[f.key];
      if (x === undefined || x === null || String(x).trim() === "") return `«${f.label}» مطلوب`;
    }
  }
  return null;
}

function Label({ children, hint, required }: { children: ReactNode; hint?: string; required?: boolean }) {
  return (
    <span className="mb-1.5 block">
      <span className="text-sm font-extrabold text-plum-800">
        {children}
        {required && <span className="ms-1 text-red-600">*</span>}
      </span>
      {hint && <span className="mt-0.5 block text-xs text-plum-400">{hint}</span>}
    </span>
  );
}

/* ───────── video + mandatory thumbnail ───────── */
function VideoField({ f, v, set }: { f: Extract<FieldDef, { type: "video" }>; v: Val; set: (patch: Val) => void }) {
  const toast = useToast();
  const lastFile = useRef<File | null>(null);
  const [grabbing, setGrabbing] = useState(false);
  const url: string = v[f.key] ?? "";
  const isFile = /supabase\.co\/storage/.test(url);

  /** grab a poster from the video the doctor just picked (local file → no CORS issues) */
  const grabFrame = async () => {
    const file = lastFile.current;
    if (!file) return;
    setGrabbing(true);
    try {
      const obj = URL.createObjectURL(file);
      const vid = document.createElement("video");
      vid.muted = true;
      vid.playsInline = true;
      vid.src = obj;
      await new Promise<void>((res, rej) => {
        vid.onloadeddata = () => res();
        vid.onerror = () => rej(new Error("تعذّر قراءة الفيديو"));
      });
      vid.currentTime = Math.min(1, (vid.duration || 2) / 3);
      await new Promise<void>((res) => (vid.onseeked = () => res()));
      const c = document.createElement("canvas");
      const scale = Math.min(1, 1280 / Math.max(vid.videoWidth, vid.videoHeight));
      c.width = Math.round(vid.videoWidth * scale);
      c.height = Math.round(vid.videoHeight * scale);
      c.getContext("2d")!.drawImage(vid, 0, 0, c.width, c.height);
      URL.revokeObjectURL(obj);
      const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/webp", 0.85));
      if (!blob) throw new Error("تعذّر التقاط الصورة");
      const thumb = await uploadToBucket("cms-images", new File([blob], "thumb.webp", { type: "image/webp" }), f.folder ?? "thumbs");
      set({ [f.thumbKey]: thumb });
      toast("ok", "تم التقاط صورة الغلاف من الفيديو");
    } catch (e) {
      toast("err", e instanceof Error ? e.message : "تعذّر الالتقاط");
    } finally {
      setGrabbing(false);
    }
  };

  return (
    <div className="rounded-2xl border border-brand-100 bg-brand-50/40 p-4">
      <Label hint={f.hint} required={f.required}>
        {f.label}
      </Label>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <MediaUploader bucket="cms-videos" label="1) ملف الفيديو" value={isFile ? url : ""} onChange={(u) => set({ [f.key]: u })} folder={f.folder ?? "videos"} aspect={f.vertical ? "aspect-[9/12]" : "aspect-video"} onFilePicked={(file) => (lastFile.current = file)} />
          <label className="mt-3 block">
            <span className="text-xs font-bold text-plum-500">أو الصق رابط يوتيوب / فيسبوك بدل الرفع</span>
            <input dir="ltr" className={`${one} mt-1`} placeholder="https://www.youtube.com/watch?v=…" value={isFile ? "" : url} onChange={(e) => set({ [f.key]: e.target.value.trim() })} />
          </label>
        </div>
        <div>
          <MediaUploader bucket="cms-images" label="2) صورة الغلاف (Thumbnail) — إجبارية" required value={v[f.thumbKey]} onChange={(u) => set({ [f.thumbKey]: u })} folder="thumbs" aspect={f.vertical ? "aspect-[9/12]" : "aspect-video"} hint="تظهر قبل التشغيل — تجعل الصفحة أسرع لأن الفيديو لا يُحمَّل تلقائياً" />
          {lastFile.current && (
            <button type="button" onClick={grabFrame} disabled={grabbing} className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg border border-plum-200 bg-white px-3 text-sm font-extrabold text-plum-700 hover:bg-plum-50 disabled:opacity-50">
              <Camera className="size-4" />
              {grabbing ? "جارٍ الالتقاط…" : "التقاط صورة الغلاف من الفيديو"}
            </button>
          )}
        </div>
      </div>
      {url && !v[f.thumbKey] && <p className="mt-3 text-sm font-bold text-red-600">⚠ أضف صورة الغلاف قبل الحفظ.</p>}
    </div>
  );
}

/* ───────── list of bilingual strings ───────── */
function BiList({ f, v, set, mode }: { f: Extract<FieldDef, { type: "bilist" }>; v: Val; set: (patch: Val) => void; mode: Mode }) {
  const items: { ar: string; en: string }[] = v[f.key] ?? [];
  const update = (next: typeof items) => set({ [f.key]: next });
  const move = (i: number, d: number) => {
    const n = [...items];
    const j = i + d;
    if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]];
    update(n);
  };
  void mode;
  return (
    <div>
      <Label hint={f.hint}>{f.label}</Label>
      <div className="grid gap-2.5">
        {items.map((it, i) => (
          <div key={i} className="grid items-start gap-2 rounded-2xl bg-plum-50/60 p-2.5 md:grid-cols-[1fr_1fr_auto]">
            {(["ar", "en"] as const).map((l) =>
              f.textarea ? (
                <textarea key={l} rows={2} dir={l === "ar" ? "rtl" : "ltr"} lang={l} placeholder={l === "ar" ? "العربية" : "English"} className={area} value={it[l]} onChange={(e) => update(items.map((x, k) => (k === i ? { ...x, [l]: e.target.value } : x)))} />
              ) : (
                <input key={l} dir={l === "ar" ? "rtl" : "ltr"} lang={l} placeholder={l === "ar" ? "العربية" : "English"} className={one} value={it[l]} onChange={(e) => update(items.map((x, k) => (k === i ? { ...x, [l]: e.target.value } : x)))} />
              ),
            )}
            <div className="flex gap-1">
              <IconBtn label="أعلى" onClick={() => move(i, -1)} disabled={i === 0}>
                <ArrowUp className="size-4" />
              </IconBtn>
              <IconBtn label="أسفل" onClick={() => move(i, 1)} disabled={i === items.length - 1}>
                <ArrowDown className="size-4" />
              </IconBtn>
              <IconBtn label="حذف" danger onClick={() => update(items.filter((_, k) => k !== i))}>
                <Trash2 className="size-4" />
              </IconBtn>
            </div>
          </div>
        ))}
      </div>
      <Btn variant="soft" className="mt-3 h-10" onClick={() => update([...items, { ar: "", en: "" }])}>
        <Plus className="size-4" />
        {f.itemLabel ?? "إضافة عنصر"}
      </Btn>
    </div>
  );
}

export function IconBtn({ children, label, onClick, danger, disabled }: { children: ReactNode; label: string; onClick: () => void; danger?: boolean; disabled?: boolean }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn("grid size-10 place-items-center rounded-xl transition-colors disabled:opacity-30", danger ? "text-red-600 hover:bg-red-50" : "text-plum-500 hover:bg-white")}
    >
      {children}
    </button>
  );
}

/* ───────── list of structured items (timeline, stats, steps…) ───────── */
function ObjList({ f, v, set }: { f: Extract<FieldDef, { type: "list" }>; v: Val; set: (patch: Val) => void }) {
  const items: Val[] = v[f.key] ?? [];
  const [open, setOpen] = useState<number | null>(null);
  const update = (next: Val[]) => set({ [f.key]: next });
  const move = (i: number, d: number) => {
    const n = [...items];
    const j = i + d;
    if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]];
    update(n);
    setOpen(j);
  };
  const title = (it: Val, i: number) => (f.titleOf ? f.titleOf(it) : "") || `${f.itemLabel} ${i + 1}`;

  return (
    <div>
      <Label hint={f.hint}>{f.label}</Label>
      <div className="grid gap-2.5">
        {items.map((it, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-plum-100 bg-plum-50/40">
            <div className="flex items-center gap-1 pe-1.5 ps-3">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex h-12 flex-1 items-center gap-3 text-start" aria-expanded={open === i}>
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-600 text-xs font-black text-white">{i + 1}</span>
                <span className="line-clamp-1 flex-1 font-extrabold text-plum-800">{title(it, i)}</span>
                <ChevronDown className={cn("size-5 text-plum-400 transition-transform", open === i && "rotate-180")} />
              </button>
              <IconBtn label="أعلى" onClick={() => move(i, -1)} disabled={i === 0}>
                <ArrowUp className="size-4" />
              </IconBtn>
              <IconBtn label="أسفل" onClick={() => move(i, 1)} disabled={i === items.length - 1}>
                <ArrowDown className="size-4" />
              </IconBtn>
              <IconBtn
                label="حذف"
                danger
                disabled={f.min !== undefined && items.length <= f.min}
                onClick={() => {
                  if (confirm("حذف هذا العنصر؟")) update(items.filter((_, k) => k !== i));
                }}
              >
                <Trash2 className="size-4" />
              </IconBtn>
            </div>
            {open === i && (
              <div className="border-t border-plum-100 bg-white p-4">
                <FormFields fields={f.fields} value={it} mode="nested" onChange={(nv) => update(items.map((x, k) => (k === i ? nv : x)))} />
              </div>
            )}
          </div>
        ))}
      </div>
      {(f.max === undefined || items.length < f.max) && (
        <Btn
          variant="soft"
          className="mt-3 h-10"
          onClick={() => {
            update([...items, f.newItem()]);
            setOpen(items.length);
          }}
        >
          <Plus className="size-4" />
          إضافة {f.itemLabel}
        </Btn>
      )}
    </div>
  );
}

/* ───────── the renderer ───────── */
export function FormFields({ fields, value, onChange, mode = "flat" }: { fields: FieldDef[]; value: Val; onChange: (v: Val) => void; mode?: Mode }) {
  const set = (patch: Val) => onChange({ ...value, ...patch });

  return (
    <div className="grid gap-5">
      {fields.map((f, idx) => {
        const k = `${f.type}-${f.key ?? idx}`;
        switch (f.type) {
          case "group":
            return (
              <fieldset key={k} className="grid gap-5 rounded-3xl border border-plum-100 bg-plum-50/40 p-4 sm:p-5">
                <legend className="px-2 text-base font-black text-brand-700">{f.label}</legend>
                {f.hint && <p className="-mt-2 text-sm text-plum-500">{f.hint}</p>}
                <FormFields fields={f.fields} value={value} onChange={onChange} mode={mode} />
              </fieldset>
            );
          case "bi":
          case "bitextarea":
            return (
              <div key={k}>
                <Label hint={f.hint} required={f.required}>
                  {f.label}
                </Label>
                <div className="grid gap-3 md:grid-cols-2">
                  {(["ar", "en"] as const).map((l) => (
                    <label key={l} className="block">
                      <span className="mb-1 block text-xs font-extrabold text-plum-400">{l === "ar" ? "العربية" : "English"}</span>
                      {f.type === "bitextarea" ? (
                        <textarea rows={f.rows ?? 4} dir={l === "ar" ? "rtl" : "ltr"} lang={l} className={area} value={biGet(value, f.key, mode, l)} onChange={(e) => onChange(biSet(value, f.key, mode, l, e.target.value))} />
                      ) : (
                        <input dir={l === "ar" ? "rtl" : "ltr"} lang={l} className={one} value={biGet(value, f.key, mode, l)} onChange={(e) => onChange(biSet(value, f.key, mode, l, e.target.value))} />
                      )}
                    </label>
                  ))}
                </div>
              </div>
            );
          case "text":
          case "url":
          case "number":
          case "date":
            return (
              <label key={k} className="block">
                <Label hint={f.hint} required={f.required}>
                  {f.label}
                </Label>
                <input
                  type={f.type === "number" ? "number" : f.type === "date" ? "date" : "text"}
                  inputMode={f.type === "number" ? "decimal" : undefined}
                  dir={f.ltr || f.slug || f.type === "url" || f.type === "number" || f.type === "date" ? "ltr" : undefined}
                  placeholder={f.placeholder}
                  className={one}
                  value={value[f.key] ?? ""}
                  onChange={(e) =>
                    set({
                      [f.key]:
                        f.type === "number"
                          ? e.target.value === ""
                            ? ""
                            : Number(e.target.value)
                          : f.slug
                            ? e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+/, "")
                            : e.target.value,
                    })
                  }
                />
              </label>
            );
          case "textarea":
            return (
              <label key={k} className="block">
                <Label hint={f.hint} required={f.required}>
                  {f.label}
                </Label>
                <textarea rows={f.rows ?? 4} dir={f.ltr ? "ltr" : undefined} className={area} value={value[f.key] ?? ""} onChange={(e) => set({ [f.key]: e.target.value })} />
              </label>
            );
          case "bool":
            return (
              <label key={k} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-plum-100 bg-white px-4 py-3">
                <span className="relative inline-flex h-7 w-12 shrink-0 items-center">
                  <input type="checkbox" className="peer sr-only" checked={Boolean(value[f.key])} onChange={(e) => set({ [f.key]: e.target.checked })} />
                  <span className="absolute inset-0 rounded-full bg-plum-200 transition-colors peer-checked:bg-brand-600 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-600/20" />
                  <span className="absolute start-1 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5 rtl:peer-checked:-translate-x-5" />
                </span>
                <span>
                  <span className="block font-extrabold text-plum-800">{f.label}</span>
                  {f.hint && <span className="block text-xs text-plum-400">{f.hint}</span>}
                </span>
              </label>
            );
          case "select":
            return (
              <label key={k} className="block">
                <Label hint={f.hint} required={f.required}>
                  {f.label}
                </Label>
                <select className={one} value={value[f.key] ?? ""} onChange={(e) => set({ [f.key]: e.target.value })}>
                  {!f.options.some((o) => o.value === (value[f.key] ?? "")) && <option value={value[f.key] ?? ""}>{value[f.key] || "— اختر —"}</option>}
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            );
          case "image":
            return (
              <div key={k}>
                <MediaUploader bucket="cms-images" label={f.label} hint={f.hint} required={f.required} folder={f.folder ?? "images"} aspect={f.aspect} value={value[f.key]} onChange={(u) => set({ [f.key]: u })} />
              </div>
            );
          case "video":
            return <VideoField key={k} f={f} v={value} set={set} />;
          case "bilist":
            return <BiList key={k} f={f} v={value} set={set} mode={mode} />;
          case "list":
            return <ObjList key={k} f={f} v={value} set={set} />;
          case "object":
            return f.label ? (
              <fieldset key={k} className="grid gap-5 rounded-3xl border border-plum-100 bg-plum-50/40 p-4 sm:p-5">
                <legend className="px-2 text-base font-black text-brand-700">{f.label}</legend>
                {f.hint && <p className="-mt-2 text-sm text-plum-500">{f.hint}</p>}
                <FormFields fields={f.fields} value={value[f.key] ?? {}} mode="nested" onChange={(nv) => set({ [f.key]: nv })} />
              </fieldset>
            ) : (
              <FormFields key={k} fields={f.fields} value={value[f.key] ?? {}} mode="nested" onChange={(nv) => set({ [f.key]: nv })} />
            );
        }
      })}
    </div>
  );
}
