"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, MoveHorizontal } from "lucide-react";
import {
  BEFORE_AFTER_PAIRS,
  type BeforeAfterPair,
} from "@/data/recentMedia";

function ComparisonCard({ pair }: { pair: BeforeAfterPair }) {
  const [position, setPosition] = useState(50);
  const isContain = pair.fit === "contain";
  const imgClass = isContain
    ? "object-contain object-center p-1"
    : "object-cover object-center";

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#18232E]/12 bg-surface p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
          {pair.code} • {pair.title}
        </span>
      </div>

      <div
        className={`group/slider relative aspect-[16/10] w-full select-none overflow-hidden rounded-xl border border-[#18232E]/12 ${
          isContain ? "bg-[#111922]" : "bg-cream"
        }`}
      >
        {/* After Image (Base) */}
        <Image
          src={pair.afterSrc}
          alt={pair.afterAlt}
          fill
          quality={95}
          loading="lazy"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={imgClass}
        />

        {/* Before Image (Clipped) */}
        <div
          className={`absolute inset-0 overflow-hidden ${
            isContain ? "bg-[#111922]" : ""
          }`}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={pair.beforeSrc}
            alt={pair.beforeAlt}
            fill
            quality={95}
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={imgClass}
          />
        </div>

        {/* BEFORE & AFTER Badges */}
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-md border border-border-warm bg-white/95 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-ink shadow-sm">
          BEFORE
        </span>
        <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-md bg-navy/95 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-gold shadow-sm">
          AFTER
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute bottom-0 top-0 z-20 w-0.5 bg-gold shadow-[0_0_12px_rgba(24,35,46,0.5)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-white bg-navy px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold shadow-xl">
            <MoveHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">← SLIDE TO COMPARE →</span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label={`Slide to compare before and after for ${pair.title}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-4">
        <h3 className="font-heading text-[20px] leading-[1.25] text-ink sm:text-[22px]">
          {pair.title}
        </h3>
        <p className="mt-1.5 text-[15px] leading-[1.6] text-ink-muted">
          {pair.summary}
        </p>
      </div>
    </article>
  );
}

export function BeforeAfterReservation() {
  const [showMore, setShowMore] = useState(false);
  const featured = BEFORE_AFTER_PAIRS.slice(0, 2);
  const extra = BEFORE_AFTER_PAIRS.slice(2);
  const visiblePairs = showMore ? BEFORE_AFTER_PAIRS : featured;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {visiblePairs.map((pair) => (
          <ComparisonCard key={pair.id} pair={pair} />
        ))}
      </div>

      {extra.length > 0 && (
        <div className="flex justify-center">
          <button
            type="button"
            aria-expanded={showMore}
            onClick={() => setShowMore((prev) => !prev)}
            className="inline-flex flex-col items-center rounded-xl border border-gold/50 bg-navy px-7 py-3.5 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep"
          >
            <span className="inline-flex items-center gap-2 text-sm font-bold sm:text-base">
              <span>
                {showMore
                  ? "Show Less (Featured 2)"
                  : "See More Transformations"}
              </span>
              {showMore ? (
                <ChevronUp className="h-4 w-4 text-gold" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gold" aria-hidden="true" />
              )}
            </span>
            {!showMore && (
              <span className="mt-0.5 text-xs font-medium text-gold">
                (+{extra.length} More{" "}
                {extra.length === 1 ? "Transformation" : "Transformations"})
              </span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
