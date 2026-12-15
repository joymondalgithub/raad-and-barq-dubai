"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  ALL_RECENT_ITEMS,
  EXTRA_RECENT_ITEMS,
  FEATURED_RECENT_ITEMS,
  type RecentMediaItem,
} from "@/data/recentMedia";
import { buildWhatsAppHref, SITE_INFO } from "@/data/siteData";
import { SectionReveal } from "@/components/SectionReveal";

export function RecentProjectsSection({
  initialShowAll = false,
}: {
  initialShowAll?: boolean;
}) {
  const [showAll, setShowAll] = useState(initialShowAll);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = showAll ? ALL_RECENT_ITEMS : FEATURED_RECENT_ITEMS;
  const activeItem: RecentMediaItem | null =
    activeIndex !== null ? (ALL_RECENT_ITEMS[activeIndex] ?? null) : null;

  const closeModal = useCallback(() => setActiveIndex(null), []);
  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + ALL_RECENT_ITEMS.length) % ALL_RECENT_ITEMS.length
    );
  }, []);
  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % ALL_RECENT_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeModal, goNext, goPrev]);

  return (
    <div className="w-full">
      <SectionReveal
        direction="down"
        className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
            Verified Client Work Across Dubai &amp; UAE
          </span>
          <h2 className="mt-2 font-heading text-[28px] leading-[1.2] tracking-[-0.015em] text-ink sm:text-[34px] lg:text-[40px] lg:leading-[1.18]">
            OUR RECENT PROJECTS
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-muted sm:text-base sm:leading-[1.6]">
            Real on-site worksite photography and video from completed installations across Dubai and the UAE.
          </p>
        </div>

        <a
          href={buildWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#169C46] px-5 py-2.5 text-sm font-semibold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#127D38]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp {SITE_INFO.phoneDisplay}</span>
        </a>
      </SectionReveal>

      {/* Balanced 3x3 Featured Grid -> 4x4 (16 items) clean symmetrical expanded grid with zero orphan cards */}
      <div
        className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
          showAll ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {visibleItems.map((item, idx) => {
          const globalIndex = ALL_RECENT_ITEMS.findIndex(
            (x) => x.id === item.id
          );
          const isVideo = item.type === "video";

          return (
            <SectionReveal
              key={item.id}
              direction="up"
              delay={(idx % (showAll ? 4 : 3)) * 0.065}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#18232E]/12 bg-surface shadow-sm transition-all duration-200 md:hover:-translate-y-1 hover:border-gold hover:shadow-lg active:scale-[0.99]">
              <button
                type="button"
                onClick={() => setActiveIndex(globalIndex)}
                aria-label={`View full-resolution media for ${item.title}`}
                className={`relative aspect-[4/3] w-full overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-gold ${
                  isVideo ? "bg-[#18232E]" : "bg-[#F3F0EA]"
                }`}
              >
                {isVideo ? (
                  <video
                    src={`${item.src}#t=0.5`}
                    muted
                    playsInline
                    preload="metadata"
                    aria-label={item.alt}
                    className="relative z-10 h-full w-full object-contain"
                  />
                ) : (
                  <Image
                    src={item.thumbnailSrc ?? item.src}
                    alt={item.alt}
                    fill
                    quality={95}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={
                      item.objectPosition
                        ? { objectPosition: item.objectPosition }
                        : undefined
                    }
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}

                {/* Compact Top-Right Corner Icon Trigger */}
                <span className="absolute right-2.5 top-2.5 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy/90 text-white shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-gold">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>

                {/* Play Video Overlay strictly inside Video Card */}
                {isVideo && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-navy/35 transition-colors group-hover:bg-navy/25">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-gold text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-white" aria-hidden="true" />
                    </span>
                    <span className="mt-2 rounded-full bg-navy/90 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-gold">
                      Play Video {item.duration ? `• ${item.duration}` : ""}
                    </span>
                  </div>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="font-heading text-[19px] leading-[1.28] text-ink sm:text-[21px]">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-border-warm bg-cream px-3 py-1 text-xs font-semibold text-navy">
                    {item.category}
                  </span>
                </div>
              </div>
              </article>
            </SectionReveal>
          );
        })}
      </div>

      {/* Centered "See All Recent Projects" Expansion Button */}
      {!initialShowAll && EXTRA_RECENT_ITEMS.length > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex flex-col items-center rounded-xl border border-gold/50 bg-navy px-7 py-3.5 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep"
          >
            <span className="inline-flex items-center gap-2 text-sm font-bold sm:text-base">
              <span>
                {showAll
                  ? "Show Less (Featured 9 Projects)"
                  : "See All Recent Projects"}
              </span>
              {showAll ? (
                <ChevronUp className="h-4 w-4 text-gold" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gold" aria-hidden="true" />
              )}
            </span>
            {!showAll && (
              <span className="mt-0.5 text-[11px] font-medium text-gold">
                (+{EXTRA_RECENT_ITEMS.filter((i) => i.type === "image").length} More Photos &amp; Worksite Video)
              </span>
            )}
          </button>
        </div>
      )}

      {/* Original View Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-navy-deep text-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold">
                  {activeItem.category} • {(activeIndex ?? 0) + 1} /{" "}
                  {ALL_RECENT_ITEMS.length}
                </span>
                <p className="truncate font-heading text-lg font-bold text-white sm:text-xl">
                  {activeItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-gold"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-[320px] flex-1 items-center justify-center bg-black/50 p-3 sm:p-5">
              {activeItem.type === "video" ? (
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
                />
              )}

              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project item"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-navy/80 p-2.5 text-white transition-colors hover:bg-gold"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project item"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-navy/80 p-2.5 text-white transition-colors hover:bg-gold"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
