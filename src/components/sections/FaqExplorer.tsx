"use client";

import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export type FaqItem = { q: string; a: string; img: string; alt: string };

const AUTOPLAY_MS = 7000;

/**
 * Questions in a box on the right (its own scroll), the answer with a photo on the left.
 * While nobody has touched it and it is on screen, it moves to the next question slowly.
 * All answers are in the HTML, so search engines read every one.
 */
export function FaqExplorer({ items }: { items: FaqItem[] }) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (touched || !visible || hover) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % items.length), AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [touched, visible, hover, items.length]);

  // keep the active question in view inside the box, without moving the page.
  // Skipped on first render: the first question is already in view, and reading
  // offsetTop there would force a layout while the page is still loading.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const box = list.current;
    const tab = tabs.current[active];
    if (!box || !tab) return;
    const top = tab.offsetTop - box.clientHeight / 2 + tab.clientHeight / 2;
    box.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [active]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + items.length) % items.length;
    pick(n);
    tabs.current[n]?.focus();
  };

  return (
    <div
      ref={root}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="grid gap-5 lg:grid-cols-12 lg:gap-6"
    >
      {/* questions (right in RTL) */}
      <div className="card-lux overflow-hidden rounded-3xl lg:col-span-5">
        <div
          ref={list}
          role="tablist"
          aria-orientation="vertical"
          aria-label="الأسئلة"
          className="no-scrollbar max-h-[18.5rem] overflow-y-auto overscroll-contain p-2.5 [mask-image:linear-gradient(to_bottom,transparent,#000_1.25rem,#000_calc(100%-1.25rem),transparent)] lg:h-[27rem] lg:max-h-none"
        >
          {items.map((f, i) => {
            const on = i === active;
            return (
              <button
                key={f.q}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-t${i}`}
                aria-selected={on}
                aria-controls={`${id}-p${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => pick(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`group flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-start font-display text-[1.02rem] leading-snug font-bold transition-colors duration-300 ${
                  on ? "bg-gold-grad text-on-gold" : "text-paper/80 hover:bg-paper/5 hover:text-paper"
                }`}
              >
                <span>{f.q}</span>
                <ChevronLeft size={18} aria-hidden className={`shrink-0 transition-transform duration-300 ${on ? "-translate-x-1" : "opacity-40"}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* answer with a photo (left in RTL) */}
      <div className="card-lux overflow-hidden rounded-3xl lg:col-span-7">
        {items.map((f, i) => (
          <div
            key={f.q}
            role="tabpanel"
            id={`${id}-p${i}`}
            aria-labelledby={`${id}-t${i}`}
            hidden={i !== active}
            className="grid h-full sm:grid-cols-[1fr_1.05fr] lg:h-[27rem]"
          >
            <div className="flex flex-col justify-center p-7 sm:p-9">
              <span className="font-latin text-sm font-bold text-accent" aria-hidden>
                {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-2xl leading-snug font-bold">{f.q}</h3>
              <p className="rise mt-4 text-lg leading-[1.9] text-paper/75 [animation-duration:0.6s]">{f.a}</p>
            </div>
            <div className="theme-dark relative min-h-[14rem] bg-coal max-sm:order-first">
              <Image src={f.img} alt={f.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="rise object-cover [animation-duration:0.8s]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
