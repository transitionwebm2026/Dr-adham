"use client";

import { MapPin, Navigation } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type C = { id: string; name: string; address: string; lat: number; lng: number };

/** One lazily-loaded Google Map at a time, switchable per clinic (only one iframe → lighter page). */
export function ClinicMap({ clinics, directionsLabel, title, embedUrl }: { clinics: C[]; directionsLabel: string; title: string; embedUrl?: string }) {
  const [active, setActive] = useState(0);
  const c = clinics[active] ?? clinics[0];
  if (!c && !embedUrl) return null;

  return (
    <div className="glass-slab overflow-hidden rounded-[2.25rem] p-2.5">
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4">
        <div role="tablist" aria-label={title} className="flex flex-wrap gap-1.5">
          {clinics.map((cl, i) => (
            <button
              key={cl.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-extrabold transition-all duration-500",
                i === active ? "btn btn-primary" : "text-plum-700 hover:bg-white/70",
              )}
            >
              <MapPin className="size-4" />
              {cl.name}
            </button>
          ))}
        </div>
        {c && (
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-light inline-flex h-10 items-center gap-2 rounded-full bg-plum-900 px-4 text-sm font-extrabold"
        >
          <Navigation className="size-4" />
          {directionsLabel}
        </a>
        )}
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sage-100 sm:aspect-[16/7]">
        <iframe
          key={embedUrl || c.id}
          title={c ? `${title} — ${c.name}` : title}
          src={embedUrl || `https://maps.google.com/maps?q=${c.lat},${c.lng}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[35%] contrast-[1.05]"
        />
      </div>
    </div>
  );
}
