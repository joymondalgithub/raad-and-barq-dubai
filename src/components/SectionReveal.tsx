"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "down" | "left" | "up";
}

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealState, setRevealState] = useState<"ready" | "hidden" | "visible">(
    "ready"
  );
  const [offsetPx, setOffsetPx] = useState(14);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) {
      return;
    }

    let rafHide = 0;
    let observer: IntersectionObserver | null = null;

    rafHide = window.requestAnimationFrame(() => {
      const latestRect = el.getBoundingClientRect();
      if (latestRect.top <= window.innerHeight * 0.94) {
        return;
      }
      setOffsetPx(window.innerWidth < 768 ? 8 : 14);
      setRevealState("hidden");

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (
              entry.isIntersecting ||
              entry.boundingClientRect.top < window.innerHeight
            ) {
              setRevealState("visible");
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
      );
      observer.observe(el);
    });

    return () => {
      if (rafHide !== 0) window.cancelAnimationFrame(rafHide);
      observer?.disconnect();
    };
  }, []);

  const cappedDelayMs = Math.min(Math.max(Math.round(delay * 1000), 0), 210);

  const hiddenTransform =
    direction === "left"
      ? `translate3d(-${offsetPx}px, 0, 0)`
      : direction === "down"
        ? `translate3d(0, -${offsetPx}px, 0)`
        : `translate3d(0, ${offsetPx}px, 0)`;

  const style: React.CSSProperties =
    revealState === "hidden"
      ? {
          opacity: 0,
          transform: hiddenTransform,
          willChange: "transform, opacity",
        }
      : revealState === "visible"
        ? {
            opacity: 1,
            transform: "translate3d(0, 0, 0)",
            transition: `opacity 380ms cubic-bezier(0.16, 1, 0.3, 1) ${cappedDelayMs}ms, transform 380ms cubic-bezier(0.16, 1, 0.3, 1) ${cappedDelayMs}ms`,
          }
        : {};

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}

interface CountUpMetricProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export function CountUpMetric({
  target,
  prefix = "",
  suffix = "",
  duration = 0.85,
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    let rafId = 0;
    let started = false;

    const runCount = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();
      const durationMs = Math.max(250, duration * 1000);

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(target * eased));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runCount();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
