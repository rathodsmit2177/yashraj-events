"use client";

import { useEffect, useMemo, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { eventTypeLabels, gallery, type EventType } from "@/data/site";
import ImageBox from "./ImageBox";
import { cn } from "@/lib/utils";

export default function GalleryGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<EventType | "all">("all");
  const [active, setActive] = useState<number | null>(null);

  const categories = useMemo(() => Array.from(new Set(gallery.map((g) => g.eventType))), []);
  const items = useMemo(() => {
    const list = filter === "all" ? gallery : gallery.filter((g) => g.eventType === filter);
    return limit ? list.slice(0, limit) : list;
  }, [filter, limit]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((a) => (a === null ? a : (a + 1) % items.length));
      if (e.key === "ArrowLeft") setActive((a) => (a === null ? a : (a - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, items.length]);

  return (
    <div>
      {!limit && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {(["all", ...categories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition",
                filter === c ? "bg-maroon-600 text-cream" : "bg-white text-maroon-700 ring-1 ring-maroon-100 hover:bg-maroon-50"
              )}
            >
              {c === "all" ? "All" : eventTypeLabels[c]}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setActive(i)}
            className={cn(
              "group relative overflow-hidden rounded-xl",
              i % 5 === 0 ? "row-span-2 aspect-[3/4] md:aspect-auto" : "aspect-square"
            )}
          >
            <ImageBox src={item.image} alt={item.title} className="transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-maroon-900/80 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
              <div className="text-left">
                <p className="font-serif text-cream">{item.title}</p>
                <p className="text-xs uppercase tracking-wider text-gold-300">{eventTypeLabels[item.eventType]}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {active !== null && items[active] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button className="absolute right-5 top-5 text-3xl text-cream" aria-label="Close">
            <FaTimes />
          </button>
          <button
            className="absolute left-3 text-3xl text-cream md:left-8"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setActive((active - 1 + items.length) % items.length);
            }}
          >
            <FaChevronLeft />
          </button>
          <div
            className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageBox src={items[active].image} alt={items[active].title} sizes="90vw" className="object-contain" />
          </div>
          <button
            className="absolute right-3 text-3xl text-cream md:right-8"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setActive((active + 1) % items.length);
            }}
          >
            <FaChevronRight />
          </button>
          <p className="absolute bottom-6 text-center font-serif text-lg text-cream">{items[active].title}</p>
        </div>
      )}
    </div>
  );
}
