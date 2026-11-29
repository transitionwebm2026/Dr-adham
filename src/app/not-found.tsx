import { Cairo } from "next/font/google";
import "@/styles/globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });

/** Global 404 (exported as /404.html). Bilingual because it lives outside a locale. */
export default function NotFound() {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        <main className="surface-dark relative isolate grid min-h-svh place-items-center overflow-hidden px-6 text-center">
          <div aria-hidden className="absolute inset-0 -z-10 grid-lines" />
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-mark-light.png" alt="" width={120} height={120} className="mx-auto size-28 opacity-90" />
            <p className="text-gradient-light mt-6 text-[7rem] font-black leading-none" dir="ltr">404</p>
            <h1 className="mt-4 text-2xl font-extrabold">الصفحة غير موجودة · Page not found</h1>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="/ar/" className="btn btn-sage inline-flex h-12 items-center rounded-full px-6 font-extrabold">
                العودة للرئيسية
              </a>
              <a href="/en/" lang="en" className="btn btn-light inline-flex h-12 items-center rounded-full px-6 font-extrabold">
                Back to home
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
