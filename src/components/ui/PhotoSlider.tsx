"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CarouselArrows } from "./CarouselArrows";
import { useCarousel } from "./useCarousel";

export type Slide = { src: string; alt: string; caption: string };

const AUTOPLAY_MS = 5500;

/**
 * Calm photo slider: one photo at a time, slow auto-advance that stops for good once the
 * visitor touches it (and never runs with reduced motion).
 */
export function PhotoSlider({
  slides,
  label,
  sizes,
  fit = "cover",
}: {
  slides: Slide[];
  label: string;
  sizes: string;
  /** contain = the whole photo is shown over a blurred copy of itself (portrait and landscape mixed) */
  fit?: "cover" | "contain";
}) {
  const [viewport, c] = useCarousel({ loop: true, align: "center" });
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!c.api || stopped || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (!document.hidden) c.api?.scrollNext();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [c.api, stopped, paused]);

  useEffect(() => {
    if (!c.api) return;
    const stop = () => setStopped(true);
    c.api.on("pointerDown", stop);
    return () => {
      c.api?.off("pointerDown", stop);
    };
  }, [c.api]);

  const go = (fn: () => void) => () => {
    setStopped(true);
    fn();
  };

  return (
    <div
      role="region"
      aria-roledescription="سلايدر صور"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setStopped(true)}
      className="theme-dark relative h-full overflow-hidden rounded-3xl bg-coal"
    >
      <div ref={viewport} className="h-full overflow-hidden">
        <ul className="flex h-full touch-pan-y">
          {slides.map((s, i) => (
            <li
              key={s.src}
              className="relative h-full min-w-0 shrink-0 basis-full"
              aria-roledescription="صورة"
              aria-label={`${i + 1} من ${slides.length}`}
              aria-hidden={i !== c.selected}
            >
              {fit === "contain" && (
                // same src and sizes as the photo, so the browser fetches it once
                <Image src={s.src} alt="" aria-hidden fill sizes={sizes} className="scale-110 object-cover opacity-45 blur-2xl" />
              )}
              <Image src={s.src} alt={s.alt} fill sizes={sizes} className={fit === "contain" ? "object-contain" : "object-cover"} />
            </li>
          ))}
        </ul>
      </div>

      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ink/85 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-bold" aria-live="polite">
            {slides[c.selected]?.caption}
          </p>
          <div className="mt-3 flex gap-1.5" aria-hidden>
            {slides.map((s, i) => (
              <span
                key={s.src}
                className={`h-1 rounded-full transition-all duration-500 ${i === c.selected ? "w-7 bg-gold-grad" : "w-2.5 bg-paper/35"}`}
              />
            ))}
          </div>
        </div>
        <CarouselArrows onPrev={go(c.prev)} onNext={go(c.next)} canPrev={c.count > 1} canNext={c.count > 1} label="الصورة" tone="glass" />
      </div>
    </div>
  );
}
