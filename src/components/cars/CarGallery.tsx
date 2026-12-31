"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import { useState } from "react";
import type { Car, CarImage, ImageKind } from "@/data/types";
import { CarouselArrows } from "@/components/ui/CarouselArrows";
import { Lightbox } from "@/components/ui/Lightbox";
import { useCarousel } from "@/components/ui/useCarousel";

const kindLabel: Record<ImageKind, string> = { exterior: "من الخارج", interior: "من الداخل", detail: "تفاصيل" };

const altFor = (car: Car) => (img: CarImage, i: number) =>
  i === 0 ? car.coverAlt : `${car.name} ${car.color}، ${kindLabel[img.kind]}، صورة ${i + 1} من ${car.images.length}`;

/** Photo strip of one car with a full-screen viewer. */
export function CarGallery({ car }: { car: Car }) {
  const [viewport, c] = useCarousel();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const alt = altFor(car);

  return (
    <>
      <div className="relative [--sh:min(64vh,600px)] ps-5 sm:ps-8 lg:ps-[max(3rem,calc((100vw-1440px)/2+3rem))]">
        <div ref={viewport} className="overflow-hidden">
          <div className="-ms-3 flex touch-pan-y sm:-ms-4">
            {car.images.map((img, i) => (
              <div
                key={img.src}
                className="min-w-0 shrink-0 basis-[86%] ps-3 sm:basis-[52%] sm:ps-4 md:basis-auto"
                style={{ "--ar": img.width / img.height } as React.CSSProperties}
              >
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  aria-label={`${kindLabel[img.kind]}: عرض ${alt(img, i)} بحجم كامل`}
                  className="theme-dark group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ink md:aspect-auto md:h-(--sh) md:w-[calc(var(--sh)*var(--ar))]"
                >
                  <Image
                    src={img.src}
                    alt={alt(img, i)}
                    fill
                    preload={i === 0}
                    loading={i === 0 ? "eager" : undefined}
                    sizes="(min-width: 768px) 60vw, 86vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full bg-ink/60 px-3 py-1 text-xs text-paper/85 backdrop-blur-sm">
                    {kindLabel[img.kind]}
                  </span>
                  <span className="absolute top-3 left-3 grid size-10 place-items-center rounded-full bg-ink/60 text-paper opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand size={16} aria-hidden />
                  </span>
                </button>
              </div>
            ))}
            <div className="w-5 shrink-0 sm:w-8 lg:w-12" aria-hidden />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-5 flex max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <p className="text-sm text-paper/65" aria-live="polite">
          {car.images.length === 1
            ? "صورة واحدة. اطلب صور أكتر من المبيعات على واتساب."
            : c.count === car.images.length
              ? `صورة ${c.selected + 1} من ${car.images.length}`
              : `${car.images.length} صور`}
        </p>
        {car.images.length > 1 && (
          <CarouselArrows onPrev={c.prev} onNext={c.next} canPrev={c.canPrev} canNext={c.canNext} label="الصورة" className="max-md:hidden" />
        )}
      </div>

      {lightbox !== null && (
        <Lightbox images={car.images} startIndex={lightbox} title={`${car.name} ${car.color}`} altFor={alt} onClose={() => setLightbox(null)} />
      )}
    </>
  );
}
