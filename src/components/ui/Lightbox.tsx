"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { CarImage } from "@/data/types";
import { CarouselArrows } from "./CarouselArrows";
import { useCarousel } from "./useCarousel";

type Props = {
  images: CarImage[];
  startIndex: number;
  title: string;
  altFor: (img: CarImage, i: number) => string;
  onClose: () => void;
};

/** Fullscreen photo viewer on a native <dialog>: focus trap, Esc to close, swipe and arrow keys. */
export function Lightbox({ images, startIndex, title, altFor, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  // set when our own cleanup closes the dialog, so its close event is not taken as the user's
  const selfClose = useRef(false);
  const [viewport, c] = useCarousel({ startIndex, align: "center", containScroll: false, loop: images.length > 1 });

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    // React removes the dialog before the browser can restore focus, so do it here
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      if (d.open) {
        selfClose.current = true;
        d.close();
      }
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    c.api?.reInit();
  }, [c.api]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") c.next();
    if (e.key === "ArrowRight") c.prev();
  };

  return (
    <dialog
      ref={dialog}
      aria-label={`صور ${title}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // any native close (e.g. the Android back gesture) must also update state
      onClose={() => {
        if (selfClose.current) selfClose.current = false;
        else onClose();
      }}
      onKeyDown={onKey}
      className="theme-dark fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-paper backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-4 py-4 sm:px-8">
          <p className="text-sm text-paper/70">
            <span className="font-display text-base font-bold text-paper">{title}</span>
            <span className="mx-3 text-paper/30" aria-hidden>|</span>
            <span aria-live="polite">
              {c.selected + 1} من {images.length}
            </span>
          </p>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="إغلاق"
            className="grid size-12 place-items-center rounded-full bg-paper/10 transition-colors hover:bg-gold-grad hover:text-on-gold"
          >
            <X size={22} />
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <div ref={viewport} className="h-full overflow-hidden">
            <div className="flex h-full touch-pan-y">
              {images.map((img, i) => (
                <div key={img.src} className="relative h-full min-w-0 shrink-0 basis-full px-2 sm:px-16">
                  <div className="relative h-full">
                    <Image
                      src={img.src}
                      alt={altFor(img, i)}
                      fill
                      sizes="100vw"
                      loading={Math.abs(i - startIndex) <= 1 ? "eager" : "lazy"}
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          {images.length > 1 && (
            <CarouselArrows
              onPrev={c.prev}
              onNext={c.next}
              canPrev={c.canPrev}
              canNext={c.canNext}
              label="الصورة"
              tone="glass"
              className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 justify-between max-sm:hidden [&>button]:pointer-events-auto"
            />
          )}
        </div>
        <div className="h-6 sm:h-10" />
      </div>
    </dialog>
  );
}
