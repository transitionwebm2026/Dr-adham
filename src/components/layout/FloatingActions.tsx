"use client";

import { Phone } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { useLinks } from "@/hooks/useCmsData";
import { WhatsappIcon } from "@/components/ui/SocialIcons";

/**
 * WhatsApp + Call buttons on every page.
 * `start-*` = inset-inline-start → bottom-RIGHT in Arabic (RTL) and bottom-LEFT in English (LTR).
 */
export function FloatingActions({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const links = useLinks(locale);
  const items = [
    { href: links.whatsapp(), label: ui.common.chatWhatsapp, external: true, color: "bg-[#25D366]", icon: <WhatsappIcon size={24} /> },
    { href: links.tel, label: ui.common.callUs, external: false, color: "bg-brand-600", icon: <Phone className="size-[22px]" /> },
  ];

  return (
    <div className="fixed bottom-5 start-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:start-6">
      {items.map((it, i) => (
        <a
          key={it.label}
          href={it.href}
          {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={it.label}
          className="group glass-slab-dark relative grid size-[3.6rem] place-items-center rounded-full p-1.5 transition-transform duration-500 ease-[var(--ease-spring)] hover:scale-110"
        >
          <span aria-hidden className={`absolute inset-1.5 rounded-full ${it.color} animate-pulse-ring`} style={{ animationDelay: `${i * 1.2}s` }} />
          <span className={`relative grid size-full place-items-center rounded-full text-white shadow-lg ${it.color}`}>{it.icon}</span>
          <span
            role="tooltip"
            className="pointer-events-none absolute start-full ms-3 whitespace-nowrap rounded-full bg-plum-900/90 px-3 py-1.5 text-sm font-bold text-canvas opacity-0 shadow-xl backdrop-blur transition-all duration-300 [translate:0_4px] group-hover:opacity-100 group-hover:[translate:0_0] group-focus-visible:opacity-100"
          >
            {it.label}
          </span>
        </a>
      ))}
    </div>
  );
}
