"use client";

import { ImagePlus, Loader2, Trash2, UploadCloud, Video as VideoIcon } from "lucide-react";
import { useCallback, useRef, useState, type DragEvent } from "react";
import { getSupabase, SUPABASE_KEY, SUPABASE_URL } from "@/cms/client";
import { cn } from "@/lib/utils";
import { useToast } from "./kit";

export type Bucket = "cms-images" | "cms-videos";
const LIMITS: Record<Bucket, number> = { "cms-images": 10 * 1024 * 1024, "cms-videos": 50 * 1024 * 1024 };

/** Shrinks big photos in the browser (max 2200px, WebP) so pages stay fast on Hostinger. */
async function optimizeImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 350 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2200 / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/webp", 0.86));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", { type: "image/webp" });
  } catch {
    return file;
  }
}

export const publicUrl = (bucket: Bucket, path: string) => `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}`;

/** Upload with real progress (XHR) straight to Supabase Storage using the admin's session token. */
export async function uploadToBucket(bucket: Bucket, file: File, folder: string, onProgress?: (pct: number) => void): Promise<string> {
  const sb = await getSupabase("admin");
  const token = (await sb?.auth.getSession())?.data.session?.access_token;
  if (!sb || !token) throw new Error("انتهت الجلسة، سجّل الدخول من جديد");
  const ext = (file.name.match(/\.([a-z0-9]{2,5})$/i)?.[1] ?? (file.type.split("/")[1] || "bin")).toLowerCase().replace("quicktime", "mov");
  const path = `${folder}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${SUPABASE_URL}/storage/v1/object/${bucket}/${path}`);
    xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    xhr.setRequestHeader("apikey", SUPABASE_KEY);
    xhr.setRequestHeader("x-upsert", "false");
    xhr.setRequestHeader("cache-control", "max-age=31536000");
    if (file.type) xhr.setRequestHeader("Content-Type", file.type);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(Math.round((e.loaded / e.total) * 100));
    xhr.onerror = () => reject(new Error("تعذّر الاتصال أثناء الرفع"));
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) return resolve();
      let msg = "فشل الرفع";
      try {
        const j = JSON.parse(xhr.responseText);
        msg = j.message || j.error || msg;
        if (xhr.status === 403 || /row-level security|not authorized/i.test(msg)) msg = "ليست لديك صلاحية الرفع. تأكّد أن حسابك مسجّل كمدير (grant_admin).";
        if (xhr.status === 413 || /exceeded the maximum|too large/i.test(msg)) msg = "حجم الملف أكبر من الحد المسموح للرفع";
      } catch {
        /* keep default */
      }
      reject(new Error(msg));
    };
    xhr.send(file);
  });
  return publicUrl(bucket, path);
}

/**
 * Drag-and-drop / click-to-browse uploader for an image or a video file.
 * Uploads to the given bucket and reports the public URL through onChange.
 */
export function MediaUploader({
  bucket,
  value,
  onChange,
  label,
  hint,
  folder = "misc",
  required,
  aspect = "aspect-video",
  onFilePicked,
}: {
  bucket: Bucket;
  value: string | null | undefined;
  onChange: (url: string) => void;
  label: string;
  hint?: string;
  folder?: string;
  required?: boolean;
  aspect?: string;
  /** called with the original File right after a successful pick (used to grab a poster frame) */
  onFilePicked?: (file: File) => void;
}) {
  const toast = useToast();
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const isVideo = bucket === "cms-videos";
  const isVideoUrl = (v: string) => /\.(mp4|webm|mov)(\?|$)/i.test(v);

  const handle = useCallback(
    async (picked: File | undefined | null) => {
      if (!picked) return;
      const okType = isVideo ? picked.type.startsWith("video/") : picked.type.startsWith("image/");
      if (!okType) return toast("err", isVideo ? "اختر ملف فيديو (MP4 أو WebM)" : "اختر ملف صورة (JPG / PNG / WebP)");
      let file = picked;
      if (!isVideo) file = await optimizeImage(picked);
      if (file.size > LIMITS[bucket]) {
        return toast(
          "err",
          isVideo ? `حجم الفيديو ${(file.size / 1048576).toFixed(0)}MB أكبر من 50MB. اضغط الفيديو أو الصق رابط يوتيوب بدل الرفع.` : "حجم الصورة أكبر من 10MB",
        );
      }
      try {
        setProgress(0);
        const url = await uploadToBucket(bucket, file, folder, setProgress);
        onChange(url);
        onFilePicked?.(picked);
        toast("ok", "تم رفع الملف — لا تنسَ الضغط على «حفظ»");
      } catch (e) {
        toast("err", e instanceof Error ? e.message : "فشل الرفع");
      } finally {
        setProgress(null);
        if (input.current) input.current.value = "";
      }
    },
    [bucket, folder, isVideo, onChange, onFilePicked, toast],
  );

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    handle(e.dataTransfer.files?.[0]);
  };

  const uploading = progress !== null;
  const Icon = isVideo ? VideoIcon : ImagePlus;

  return (
    <div>
      <p className="mb-1.5 flex items-center gap-1.5 text-sm font-extrabold text-plum-800">
        {label}
        {required && <span className="text-red-600">*</span>}
      </p>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        className={cn(
          "relative overflow-hidden rounded-2xl border-2 border-dashed transition-colors",
          drag ? "border-brand-500 bg-brand-50" : "border-plum-200 bg-plum-50/50",
          value && "border-solid border-plum-100 bg-white",
        )}
      >
        {value ? (
          <div className={cn("relative bg-plum-950", aspect, isVideo ? "" : "bg-[conic-gradient(#eee_25%,#fff_0_50%,#eee_0_75%,#fff_0)] bg-[length:16px_16px]")}>
            {isVideo || isVideoUrl(value) ? (
              <video src={value} controls preload="metadata" className="size-full bg-black object-contain" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={value} alt="" className="size-full object-contain" />
            )}
          </div>
        ) : (
          <button type="button" onClick={() => input.current?.click()} className={cn("flex w-full flex-col items-center justify-center gap-2 p-6 text-center text-plum-500", aspect === "aspect-video" ? "min-h-40" : "min-h-52")}>
            <Icon className="size-8 text-brand-600" />
            <span className="font-extrabold text-plum-800">اسحب الملف هنا أو اضغط للاختيار</span>
            <span className="text-xs">{hint ?? (isVideo ? "MP4 / WebM — حتى 50MB" : "JPG / PNG / WebP — حتى 10MB (تُضغط تلقائياً)")}</span>
          </button>
        )}

        {uploading && (
          <div className="absolute inset-0 grid place-items-center bg-white/85 backdrop-blur-sm">
            <div className="w-3/4 max-w-xs text-center">
              <Loader2 className="mx-auto size-6 animate-spin text-brand-600" />
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-plum-100">
                <div className="h-full rounded-full bg-brand-600 transition-[width] duration-200" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-sm font-extrabold text-plum-700" dir="ltr">
                {progress}%
              </p>
            </div>
          </div>
        )}
      </div>

      <input ref={input} type="file" hidden accept={isVideo ? "video/mp4,video/webm,video/quicktime" : "image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml"} onChange={(e) => handle(e.target.files?.[0])} />

      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => input.current?.click()} disabled={uploading} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-50 px-3 text-sm font-extrabold text-brand-700 hover:bg-brand-100 disabled:opacity-50">
          <UploadCloud className="size-4" />
          {value ? "استبدال الملف" : "رفع ملف"}
        </button>
        {value && (
          <button type="button" onClick={() => onChange("")} disabled={uploading} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 text-sm font-extrabold text-red-700 hover:bg-red-100 disabled:opacity-50">
            <Trash2 className="size-4" />
            إزالة
          </button>
        )}
      </div>
    </div>
  );
}
