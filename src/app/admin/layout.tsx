import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import type { ReactNode } from "react";
import "@/styles/globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });

export const metadata: Metadata = {
  title: "لوحة التحكم",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#281b2a", width: "device-width", initialScale: 1 };

// The dashboard is its own root document (Arabic / RTL) — never indexed, never linked from the public site.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>{children}</body>
    </html>
  );
}
