"use client";

import { useState } from "react";
import { HardHat } from "lucide-react";
import Image from "next/image";
import type { ManagedImage } from "@/data/siteData";

interface ManagedMediaImageProps {
  image: ManagedImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ManagedMediaImage({
  image,
  className = "h-full w-full object-cover object-center",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: ManagedMediaImageProps) {
  const [failed, setFailed] = useState(!image.localPath);
  const pos = image.objectPosition?.trim();
  const isTailwindClass = Boolean(pos && pos.startsWith("object-"));
  const effectiveClassName = isTailwindClass
    ? className.replace(/\bobject-center\b/g, pos!)
    : className;
  const inlineStyle =
    pos && !isTailwindClass ? { objectPosition: pos } : undefined;
  const fallbackTitle = image.fallbackTitle ?? image.alt;

  return (
    <div className="relative h-full w-full overflow-hidden bg-cream">
      {failed ? (
        <div
          role="img"
          aria-label={fallbackTitle}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy via-[#34495a] to-[#b89b67] p-5 text-center text-white"
        >
          <HardHat className="h-10 w-10 text-gold" aria-hidden="true" />
          <span className="rounded-full border border-white/30 bg-navy/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white">
            Raad &amp; Barq Tech
          </span>
          <strong className="max-w-sm text-sm font-semibold leading-snug sm:text-base">
            {fallbackTitle}
          </strong>
        </div>
      ) : (
        <Image
          src={image.localPath}
          alt={image.alt}
          fill
          quality={95}
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(true)}
          style={inlineStyle}
          className={`absolute inset-0 ${effectiveClassName}`}
        />
      )}
    </div>
  );
}
