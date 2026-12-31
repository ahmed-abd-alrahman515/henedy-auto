"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type HeroSlide = {
  src: string;
  alt: string;
  /** object-position, keeps the car in frame on tall phones */ pos?: string;
};

const INTERVAL_MS = 6000;

type Ctx = {
  index: number;
  count: number;
  go: (i: number) => void;
  next: () => void;
  prev: () => void;
  playing: boolean;
};
const HeroCtx = createContext<Ctx | null>(null);

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM).matches,
    () => false,
  );

/**
 * Full-bleed photo swiper behind the hero text. Slides cross-fade with a slow zoom,
 * advance on their own while the hero is on screen, and follow a swipe on touch screens.
 * Photos load one ahead of the current slide, so the first one stays the LCP image.
 */
export function HeroCarousel({
  slides,
  children,
}: {
  slides: HeroSlide[];
  children: ReactNode;
}) {
  const layer = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(1);
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();
  const [held, setHeld] = useState(false);
  const count = slides.length;

  const go = useCallback(
    (i: number) => {
      const n = (i + count) % count;
      setIndex(n);
      setMounted((m) => Math.max(m, Math.min(count, n + 2)));
    },
    [count],
  );
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    // fetch the second photo once the page has settled
    const t = window.setTimeout(() => setMounted((m) => Math.max(m, 2)), 1500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = !reduce && visible && !held;
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      if (!document.hidden) go(index + 1);
    }, INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [playing, index, go]);

  // swipe anywhere on the hero (the text layer sits on top of the photos)
  useEffect(() => {
    const section = layer.current?.parentElement;
    if (!section) return;
    let x0 = 0;
    let y0 = 0;
    let tracking = false;
    const down = (e: PointerEvent) => {
      if (
        e.pointerType === "mouse" ||
        (e.target as HTMLElement).closest("a,button")
      )
        return;
      tracking = true;
      x0 = e.clientX;
      y0 = e.clientY;
    };
    const up = (e: PointerEvent) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.clientX - x0;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(e.clientY - y0)) return;
      setHeld(true);
      // RTL: swiping left brings the next photo, like the rest of the site's carousels
      if (dx < 0) go(index + 1);
      else go(index - 1);
    };
    section.addEventListener("pointerdown", down);
    section.addEventListener("pointerup", up);
    section.addEventListener("pointercancel", () => (tracking = false));
    return () => {
      section.removeEventListener("pointerdown", down);
      section.removeEventListener("pointerup", up);
    };
  }, [go, index]);

  const value: Ctx = {
    index,
    count,
    playing,
    go: (i) => {
      setHeld(true);
      go(i);
    },
    next: () => {
      setHeld(true);
      next();
    },
    prev: () => {
      setHeld(true);
      prev();
    },
  };

  return (
    <HeroCtx value={value}>
      <div
        ref={layer}
        aria-hidden
        className="absolute inset-x-0 top-0 -z-20 h-[56%] bg-ink md:h-full"
      >
        {slides.slice(0, mounted).map((s, i) => {
          const on = i === index;
          return (
            <div
              key={s.src}
              className={`absolute inset-0 transition-opacity ease-out ${reduce ? "duration-300" : "duration-[1400ms]"} ${on ? "opacity-100" : "opacity-0"}`}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="100vw"
                preload={i === 0}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                style={{ objectPosition: s.pos ?? "50% 50%" }}
                className={`object-cover ${reduce ? "" : "transition-transform duration-[7000ms] ease-out"} ${on || reduce ? "scale-100" : "scale-[1.07]"}`}
              />
            </div>
          );
        })}
        <span className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink to-transparent md:hidden" />
      </div>
      {/* the photo in view, for screen readers */}
      <p className="sr-only" aria-live="polite">
        {slides[index]?.alt}
      </p>
      {children}
    </HeroCtx>
  );
}

/** Progress segments and arrows, placed inside the hero's bottom bar */
export function HeroControls({ className = "" }: { className?: string }) {
  const c = use(HeroCtx);
  if (!c) return null;
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span
        className="font-latin text-xs tracking-wider text-paper/70 tabular-nums sm:hidden"
        aria-hidden
      >
        {c.index + 1} / {c.count}
      </span>
      <div
        className="hidden items-center sm:flex"
        role="group"
        aria-label="اختار الصورة"
      >
        {Array.from({ length: c.count }, (_, i) => {
          const on = i === c.index;
          return (
            <button
              key={i}
              type="button"
              onClick={() => c.go(i)}
              aria-label={`الصورة ${i + 1} من ${c.count}`}
              aria-current={on}
              className="group grid h-6 min-w-6 place-items-center px-[5px]"
            >
              <span
                className={`relative block h-[3px] overflow-hidden rounded-full bg-paper/25 transition-all duration-500 group-hover:bg-paper/50 ${on ? "w-9" : "w-3.5"}`}
              >
                {on && (
                  <span
                    key={`${c.index}-${c.playing}`}
                    className={`absolute inset-0 origin-right rounded-full bg-gold-grad ${c.playing ? "animate-[heroprogress_6s_linear_both]" : ""}`}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={c.prev}
          aria-label="الصورة السابقة"
          className="relative grid size-10 place-items-center rounded-full border border-paper/25 bg-ink/30 text-paper backdrop-blur-sm transition-colors before:absolute before:-inset-1 before:rounded-full before:content-[''] hover:border-gold hover:text-gold"
        >
          <ChevronRight size={18} aria-hidden />
        </button>
        <button
          type="button"
          onClick={c.next}
          aria-label="الصورة التالية"
          className="relative grid size-10 place-items-center rounded-full border border-paper/25 bg-ink/30 text-paper backdrop-blur-sm transition-colors before:absolute before:-inset-1 before:rounded-full before:content-[''] hover:border-gold hover:text-gold"
        >
          <ChevronLeft size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}
