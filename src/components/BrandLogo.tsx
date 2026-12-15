"use client";

import { useId } from "react";
import { SITE_INFO } from "@/data/siteData";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  showSubtitle?: boolean;
}

export function BrandLogo({
  variant = "light",
  compact = false,
  showSubtitle = false,
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const uid = useId().replace(/:/g, "");

  return (
    <div className="inline-flex shrink-0 items-center gap-3 sm:gap-3.5">
      {/* Architectural Isometric Partition & Loft Prism Emblem */}
      <svg
        viewBox="0 0 100 100"
        width={compact ? 42 : 48}
        height={compact ? 42 : 48}
        role="img"
        aria-label="Raad & Barq Technical Services L.L.C. architectural emblem"
        className={`shrink-0 drop-shadow-[0_3px_8px_rgba(11,25,44,0.16)] ${
          compact ? "h-10 w-10" : "h-11 w-11 sm:h-12 sm:w-12"
        }`}
      >
        <defs>
          <linearGradient id={`rb-hex-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#17304F" />
            <stop offset="100%" stopColor="#0B192C" />
          </linearGradient>
          <linearGradient id={`rb-loft-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ECD17D" />
            <stop offset="100%" stopColor="#BA9237" />
          </linearGradient>
        </defs>

        {/* Crisp Architectural Hexagon Frame */}
        <polygon
          points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
          fill={`url(#rb-hex-${uid})`}
          stroke={isDark ? "#D4AF5A" : "none"}
          strokeWidth={isDark ? "2" : "0"}
          strokeLinejoin="round"
        />

        {/* Top Loft / Mezzanine Deck Plane */}
        <polygon points="50,20 77,35 50,50 23,35" fill={`url(#rb-loft-${uid})`} />

        {/* Left Partition Wall with Architectural Doorway Cutout */}
        <polygon points="23,38.5 48,52.5 48,80 23,66" fill="#FFFFFF" />
        <polygon points="31.5,52.5 40.5,57.5 40.5,75.8 31.5,70.8" fill="#102136" />

        {/* Right Structural Elevation with Twin Loft/Beam Tiers */}
        <polygon
          points="52,52.5 77,38.5 77,66 52,80"
          fill={isDark ? "#28466B" : "#1D3554"}
        />
        <polygon points="52,52.5 77,38.5 77,44.2 52,58.2" fill="#D8B35C" />
        <polygon
          points="52,66.5 77,52.5 77,57.2 52,71.2"
          fill="#D8B35C"
          opacity="0.88"
        />
      </svg>

      {/* Clean Swiss Geometric Wordmark */}
      <div className="flex flex-col justify-center leading-none">
        <span
          className={`font-ui font-bold tracking-[0.07em] whitespace-nowrap ${
            compact ? "text-[16px] sm:text-[18px]" : "text-[18px] sm:text-[21px]"
          } ${isDark ? "text-white" : "text-[#111E2D]"}`}
        >
          RAAD{" "}
          <span className={isDark ? "text-[#E4C46B]" : "text-[#B68F34]"}>
            &amp;
          </span>{" "}
          BARQ
        </span>
        <span
          className={`mt-1.5 whitespace-nowrap font-ui font-semibold uppercase tracking-[0.23em] ${
            compact ? "text-[8px]" : "text-[8.5px] sm:text-[9.5px]"
          } ${isDark ? "text-[#D5B263]" : "text-[#7B6233]"}`}
        >
          Technical Services L.L.C
        </span>
        {showSubtitle && !compact && (
          <span
            className={`mt-1 hidden text-[10px] font-medium tracking-wide sm:block ${
              isDark ? "text-on-dark-muted" : "text-ink-muted"
            }`}
          >
            {SITE_INFO.subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
