"use client";

import { useCmsData } from "@/hooks/useCmsData";
import { waLink } from "@/cms/media";
import { useLocaleFromPath } from "@/lib/useLocale";
import { cn } from "@/lib/utils";
import { FacebookIcon, InstagramIcon, TiktokIcon, WhatsappIcon, YoutubeIcon } from "@/components/ui/SocialIcons";

/** Renders only the networks that have a URL in site.ts (+ WhatsApp). */
export function SocialLinks({ className, light = true, size = "md" }: { className?: string; light?: boolean; size?: "md" | "lg" }) {
  const { site } = useCmsData();
  const locale = useLocaleFromPath();
  const items = [
    { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.socials.tiktok, label: "TikTok", Icon: TiktokIcon },
    { href: site.socials.youtube, label: "YouTube", Icon: YoutubeIcon },
    { href: waLink(site, locale), label: "WhatsApp", Icon: WhatsappIcon },
  ].filter((i) => i.href);

  return (
    <ul className={cn("flex flex-wrap gap-2.5", className)}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={cn(
              "btn grid place-items-center rounded-full",
              size === "lg" ? "size-12" : "size-11",
              light ? "btn-light" : "btn-glass text-brand-700",
            )}
          >
            <Icon size={19} className="relative" />
          </a>
        </li>
      ))}
    </ul>
  );
}
