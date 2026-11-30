"use client";

import { ArrowDown, ArrowUp, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabase } from "@/cms/client";
import { cn } from "@/lib/utils";
import { columnsOf, FormFields, IconBtn, validate, type FieldDef } from "./fields";
import { Btn, Notice, Spinner, useToast } from "./kit";

type Row = Record<string, any>;

async function db(): Promise<SupabaseClient> {
  const sb = await getSupabase("admin");
  if (!sb) throw new Error("إعدادات Supabase غير موجودة (.env.local)");
  return sb;
}

const friendly = (message: string) => {
  if (/row-level security|permission denied|violates row-level/i.test(message)) return "ليست لديك صلاحية التعديل — تأكّد أن حسابك مسجّل كمدير (grant_admin).";
  if (/relation .* does not exist|Could not find the table|schema cache/i.test(message)) return "الجداول غير موجودة بعد — شغّل ملف supabase/schema.sql في SQL Editor أولاً.";
  if (/duplicate key|unique/i.test(message)) return "القيمة مكررة (مثلاً: الرابط المختصر Slug مستخدم من قبل).";
  return message;
};

const pickKeys = (row: Row, cols: string[]) => Object.fromEntries(cols.filter((c) => c in row).map((c) => [c, row[c]]));

/* ═════════ one row (site settings, a page hero, home / about content …) ═════════ */
export function SingleRowEditor({
  table,
  match,
  fields,
  defaults = {},
  saveLabel = "حفظ التغييرات",
}: {
  table: string;
  /** { id: 1 } or { page_slug: "home" } */
  match: Row;
  fields: FieldDef[];
  defaults?: Row;
  saveLabel?: string;
}) {
  const toast = useToast();
  const [row, setRow] = useState<Row | null>(null);
  const [orig, setOrig] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const cols = useMemo(() => columnsOf(fields), [fields]);
  const matchKey = JSON.stringify(match);

  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const sb = await db();
        let q = sb.from(table).select("*");
        for (const [k, v] of Object.entries(match)) q = q.eq(k, v);
        const { data, error: e } = await q.maybeSingle();
        if (dead) return;
        if (e) return setError(friendly(e.message));
        const r = { ...defaults, ...(data ?? {}), ...match };
        setRow(r);
        setOrig(JSON.stringify(pickKeys(r, cols)));
      } catch (e) {
        if (!dead) setError(friendly(e instanceof Error ? e.message : String(e)));
      }
    })();
    return () => {
      dead = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, matchKey]);

  const dirty = row ? JSON.stringify(pickKeys(row, cols)) !== orig : false;

  // warn before leaving with unsaved edits
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const save = async () => {
    if (!row) return;
    const problem = validate(fields, row);
    if (problem) return toast("err", problem);
    setSaving(true);
    try {
      const sb = await db();
      const payload = { ...pickKeys(row, cols), ...match };
      const { error: e } = await sb.from(table).upsert(payload, { onConflict: Object.keys(match).join(",") });
      if (e) throw new Error(e.message);
      setOrig(JSON.stringify(pickKeys(row, cols)));
      toast("ok", "تم الحفظ — التغيير سيظهر على الموقع فور تحديث الصفحة");
    } catch (e) {
      toast("err", friendly(e instanceof Error ? e.message : String(e)));
    } finally {
      setSaving(false);
    }
  };

  if (error) return <Notice kind="err">{error}</Notice>;
  if (!row) return <Spinner />;

  return (
    <div>
      <FormFields fields={fields} value={row} onChange={setRow} />
      <div className="sticky bottom-0 z-20 -mx-5 mt-8 flex items-center justify-between gap-3 border-t border-plum-100 bg-white/90 px-5 py-3 backdrop-blur sm:-mx-7 sm:px-7">
        <span className={cn("text-sm font-bold", dirty ? "text-amber-700" : "text-plum-400")}>{dirty ? "● توجد تغييرات غير محفوظة" : "كل التغييرات محفوظة"}</span>
        <Btn onClick={save} busy={saving} disabled={!dirty}>
          <Save className="size-4" />
          {saveLabel}
        </Btn>
      </div>
    </div>
  );
}

/* ═════════ a collection (reviews, FAQs, videos, articles …) ═════════ */
export function CollectionEditor({
  table,
  fields,
  titleOf,
  subtitleOf,
  badgesOf,
  newRow,
  filter,
  orderCol = "sort_order",
  addLabel = "إضافة جديد",
  emptyText = "لا توجد عناصر بعد",
  renderExtra,
  afterSave,
  onChanged,
}: {
  table: string;
  fields: FieldDef[];
  titleOf: (r: Row) => string;
  subtitleOf?: (r: Row) => string;
  badgesOf?: (r: Row) => string[];
  newRow: () => Row;
  /** restrict to rows where col = val (e.g. procedures of one specialty) */
  filter?: { col: string; val: string };
  orderCol?: string | null;
  addLabel?: string;
  emptyText?: string;
  renderExtra?: (r: Row) => ReactNode;
  afterSave?: (saved: Row, sb: SupabaseClient) => Promise<void>;
  onChanged?: () => void;
}) {
  const toast = useToast();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Row | null>(null); // draft
  const [isNew, setIsNew] = useState(false);
  const [busy, setBusy] = useState(false);
  const cols = useMemo(() => columnsOf(fields), [fields]);

  const load = useCallback(async () => {
    try {
      const sb = await db();
      let q = sb.from(table).select("*");
      if (filter) q = q.eq(filter.col, filter.val);
      if (orderCol) q = q.order(orderCol, { ascending: true });
      const { data, error: e } = await q;
      if (e) return setError(friendly(e.message));
      setRows(data ?? []);
    } catch (e) {
      setError(friendly(e instanceof Error ? e.message : String(e)));
    }
  }, [table, filter?.col, filter?.val, orderCol]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    if (!editing) return;
    const problem = validate(fields, editing);
    if (problem) return toast("err", problem);
    setBusy(true);
    try {
      const sb = await db();
      const payload: Row = pickKeys(editing, cols);
      if (filter) payload[filter.col] = filter.val;
      let saved: Row;
      if (isNew) {
        if (orderCol) payload[orderCol] = ((rows ?? []).reduce((m, r) => Math.max(m, Number(r[orderCol]) || 0), 0) || 0) + 10;
        const { data, error: e } = await sb.from(table).insert(payload).select().single();
        if (e) throw new Error(e.message);
        saved = data;
      } else {
        const { data, error: e } = await sb.from(table).update(payload).eq("id", editing.id).select().single();
        if (e) throw new Error(e.message);
        saved = data;
      }
      await afterSave?.(saved, sb);
      toast("ok", "تم الحفظ");
      setEditing(null);
      setIsNew(false);
      await load();
      onChanged?.();
    } catch (e) {
      toast("err", friendly(e instanceof Error ? e.message : String(e)));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (r: Row) => {
    if (!confirm(`حذف «${titleOf(r) || "هذا العنصر"}» نهائياً؟`)) return;
    try {
      const sb = await db();
      const { error: e } = await sb.from(table).delete().eq("id", r.id);
      if (e) throw new Error(e.message);
      toast("ok", "تم الحذف");
      if (editing?.id === r.id) setEditing(null);
      await load();
      onChanged?.();
    } catch (e) {
      toast("err", friendly(e instanceof Error ? e.message : String(e)));
    }
  };

  const move = async (i: number, d: number) => {
    if (!rows || !orderCol) return;
    const j = i + d;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    const renumbered = next.map((r, k) => ({ ...r, [orderCol]: (k + 1) * 10 }));
    setRows(renumbered);
    try {
      const sb = await db();
      const changed = renumbered.filter((r, k) => r[orderCol] !== rows.find((o) => o.id === r.id)?.[orderCol] || k === i || k === j);
      await Promise.all(changed.map((r) => sb.from(table).update({ [orderCol]: r[orderCol] }).eq("id", r.id)));
      onChanged?.();
    } catch {
      toast("err", "تعذّر حفظ الترتيب");
      load();
    }
  };

  if (error) return <Notice kind="err">{error}</Notice>;
  if (!rows) return <Spinner />;

  return (
    <div>
      <div className="grid gap-2.5">
        {rows.length === 0 && !isNew && <p className="rounded-2xl bg-plum-50 px-4 py-8 text-center font-bold text-plum-400">{emptyText}</p>}
        {rows.map((r, i) => {
          const open = editing?.id === r.id && !isNew;
          return (
            <div key={r.id} className={cn("overflow-hidden rounded-2xl border bg-white transition-shadow", open ? "border-brand-300 shadow-lg" : "border-plum-100")}>
              <div className="flex items-center gap-1 pe-1.5 ps-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-plum-100 text-xs font-black text-plum-600">{i + 1}</span>
                <button type="button" onClick={() => (open ? setEditing(null) : (setIsNew(false), setEditing({ ...r })))} className="flex min-h-14 flex-1 flex-col justify-center gap-0.5 px-3 py-2 text-start">
                  <span className="line-clamp-1 font-extrabold text-plum-900">{titleOf(r) || "(بدون عنوان)"}</span>
                  {subtitleOf && <span dir="auto" className="line-clamp-1 text-sm text-plum-500">{subtitleOf(r)}</span>}
                </button>
                {badgesOf?.(r).map((b) => (
                  <span key={b} className="hidden shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-extrabold text-brand-700 sm:inline">
                    {b}
                  </span>
                ))}
                {orderCol && (
                  <>
                    <IconBtn label="أعلى" onClick={() => move(i, -1)} disabled={i === 0}>
                      <ArrowUp className="size-4" />
                    </IconBtn>
                    <IconBtn label="أسفل" onClick={() => move(i, 1)} disabled={i === rows.length - 1}>
                      <ArrowDown className="size-4" />
                    </IconBtn>
                  </>
                )}
                <IconBtn label="تعديل" onClick={() => (open ? setEditing(null) : (setIsNew(false), setEditing({ ...r })))}>
                  <Pencil className="size-4" />
                </IconBtn>
                <IconBtn label="حذف" danger onClick={() => remove(r)}>
                  <Trash2 className="size-4" />
                </IconBtn>
              </div>
              {open && editing && (
                <div className="border-t border-plum-100 bg-plum-50/30 p-4 sm:p-6">
                  <FormFields fields={fields} value={editing} onChange={setEditing} />
                  {renderExtra?.(editing)}
                  <div className="mt-6 flex flex-wrap justify-end gap-2">
                    <Btn variant="ghost" onClick={() => setEditing(null)}>
                      <X className="size-4" />
                      إلغاء
                    </Btn>
                    <Btn onClick={save} busy={busy}>
                      <Save className="size-4" />
                      حفظ
                    </Btn>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {isNew && editing && (
          <div className="overflow-hidden rounded-2xl border-2 border-brand-400 bg-white shadow-lg">
            <div className="flex items-center justify-between bg-brand-600 px-5 py-3 text-white">
              <span className="font-black">عنصر جديد</span>
            </div>
            <div className="p-4 sm:p-6">
              <FormFields fields={fields} value={editing} onChange={setEditing} />
              <div className="mt-6 flex flex-wrap justify-end gap-2">
                <Btn
                  variant="ghost"
                  onClick={() => {
                    setEditing(null);
                    setIsNew(false);
                  }}
                >
                  <X className="size-4" />
                  إلغاء
                </Btn>
                <Btn onClick={save} busy={busy}>
                  <Save className="size-4" />
                  إضافة وحفظ
                </Btn>
              </div>
            </div>
          </div>
        )}
      </div>

      {!isNew && (
        <Btn
          className="mt-4"
          onClick={() => {
            setIsNew(true);
            setEditing(newRow());
          }}
        >
          <Plus className="size-4" />
          {addLabel}
        </Btn>
      )}
    </div>
  );
}
