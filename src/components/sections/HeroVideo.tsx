"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Background video that is attached only after mount, so the poster image
 * stays the LCP element. Skipped for reduced motion and data-saver users.
 */
export function HeroVideo({ desktop, mobile, className }: { desktop: string; mobile: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const pick = () => setSrc(window.matchMedia("(min-aspect-ratio: 1/1)").matches ? desktop : mobile);
    // start the video only after the page has loaded and gone quiet
    let id = 0;
    const schedule = () => {
      id = window.setTimeout(pick, 1200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("load", schedule);
    };
  }, [desktop, mobile]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    // play only while the hero is on screen
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => setReady(false));
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  if (!src) return null;
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setReady(true)}
      onError={() => setReady(false)}
      className={`${className ?? ""} transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
}
