"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import type { BeforeAfterItem } from "@/cms/types";
import { useLinks } from "@/hooks/useCmsData";
import { BeforeAfterSlider } from "@/components/media/BeforeAfterSlider";
import { Visual } from "@/components/ui/Visual";
import { Icon } from "@/components/ui/Icon";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

type Item = BeforeAfterItem;

/** A case as a glass slab: the comparison (or a standalone showcase image) on top, what it is and a link to the procedure underneath. */
export function BeforeAfterCard({ item, locale, feature = false }: { item: Item; locale: Locale; feature?: boolean }) {
  const ui = getUI(locale);
  const links = useLinks(locale);
  const labels = { before: ui.common.before, after: ui.common.after, hint: ui.common.compareHint, compare: `${ui.common.compareLabel}: ${item.title[locale]}` };
  const mediaClass = cn("shrink-0 rounded-[1.6rem]", feature ? "aspect-[4/3] lg:aspect-auto lg:min-h-[26rem] lg:w-[58%]" : "aspect-[4/5]");

  return (
    <TiltCard max={feature ? 2.5 : 4} className="h-full rounded-[2rem]">
      <div className={cn("glass-slab relative flex h-full rounded-[2rem] p-2.5", feature ? "flex-col lg:flex-row" : "flex-col")}>
        <span aria-hidden className="sheen" />
        {item.image ? (
          <div className={cn("relative overflow-hidden", mediaClass)}>
            <Visual src={item.image} alt={item.title[locale]} tone="mix" />
            <span className="glass-slab-dark absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold text-canvas">
              <Icon name="scan" size={14} />
              {ui.common.digitalImaging}
            </span>
          </div>
        ) : (
          <BeforeAfterSlider before={item.before} after={item.after} alt={item.title[locale]} rtl={locale === "ar"} labels={labels} className={mediaClass} />
        )}
        <div className={cn("flex flex-1 flex-col p-5", feature && "lg:justify-center lg:p-10")}>
          <h3 className={cn("font-extrabold leading-snug text-plum-900", feature ? "text-2xl sm:text-3xl" : "text-xl")}>{item.title[locale]}</h3>
          <p className={cn("mt-2.5 text-plum-600", feature && "text-lg")}>{item.text[locale]}</p>
          <Link
            href={links.service(item.service)}
            className={cn("group/l flex items-center justify-between gap-3 pt-5 font-bold text-brand-700", feature ? "mt-6" : "mt-auto")}
          >
            {ui.common.viewProcedure}
            <span aria-hidden className="orb orb-on size-10 group-hover/l:rotate-45 rtl:-scale-x-100 rtl:group-hover/l:-rotate-45">
              <ArrowUpRight className="size-[1.15rem]" />
            </span>
          </Link>
        </div>
      </div>
    </TiltCard>
  );
}
