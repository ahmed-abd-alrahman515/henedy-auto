"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { useState } from "react";
import { site } from "@/config/site";
import { cars } from "@/data/cars";
import { videos } from "@/data/videos";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { CarouselArrows } from "@/components/ui/CarouselArrows";
import { Reveal } from "@/components/ui/Reveal";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { VideoModal } from "@/components/ui/VideoModal";
import { useCarousel } from "@/components/ui/useCarousel";

export function VideoShowcase() {
  const [viewport, c] = useCarousel();
  const [open, setOpen] = useState<number | null>(null);

  if (videos.length === 0) return null;

  return (
    <section id="videos" aria-labelledby="videos-title" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <Reveal>
          <h2 id="videos-title" className="title-metal font-display text-4xl leading-[1.3] font-bold sm:text-5xl">
            جولة في المعرض
          </h2>
          <p className="mt-4 max-w-[30rem] text-lg text-paper/65">شوف العربية في الفيديو، وارجع لصورها لو حابب تقف عند تفصيلة معيّنة.</p>
        </Reveal>
        <CarouselArrows onPrev={c.prev} onNext={c.next} canPrev={c.canPrev} canNext={c.canNext} label="مجموعة الفيديوهات" className="max-md:hidden" />
      </div>

      <div className="mt-12 ps-5 sm:ps-8 lg:ps-[max(3rem,calc((100vw-1440px)/2+3rem))]">
        <div ref={viewport} className="overflow-hidden">
          <ul className="-ms-3 flex touch-pan-y sm:-ms-5">
            {videos.map((v, i) => (
              <li key={v.id} className="min-w-0 shrink-0 basis-[78%] ps-3 sm:basis-[44%] sm:ps-5 lg:basis-[31.5%]">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`تشغيل فيديو ${v.title}`}
                  className="theme-dark group relative block w-full overflow-hidden bg-coal text-start"
                  style={{ aspectRatio: v.aspect }}
                >
                  <Image
                    src={v.poster}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 78vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.04]"
                  />
                  <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/10 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5">
                    <span className="font-display text-lg font-bold">{v.title}</span>
                    <span className="grid size-13 shrink-0 place-items-center rounded-full border border-paper/30 bg-ink/40 backdrop-blur-sm transition-colors duration-300 group-hover:border-gold group-hover:bg-gold-grad group-hover:text-on-gold">
                      <Play size={20} className="translate-x-px" fill="currentColor" aria-hidden />
                    </span>
                  </span>
                </button>
              </li>
            ))}
            <li className="w-5 shrink-0 sm:w-8 lg:w-12" aria-hidden />
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ButtonLink href={site.social.facebook} external variant="outline" icon={<FacebookIcon size={18} />}>
          فيديوهات أكتر على فيسبوك
        </ButtonLink>
      </div>

      {open !== null && (
        <VideoModal
          videos={videos}
          index={open}
          onIndex={setOpen}
          onClose={() => setOpen(null)}
          footer={(v) => {
            const car = cars.find((x) => x.slug === v.car);
            return car ? (
              <div className="flex flex-wrap gap-2">
                <ButtonLink href={whatsappLink(car.message)} external icon={<WhatsAppIcon size={18} />}>
                  {car.cta}
                </ButtonLink>
                <Link href={`/cars/${car.slug}`} className={buttonClass("outline")}>
                  شوف صور العربية
                </Link>
              </div>
            ) : null;
          }}
        />
      )}
    </section>
  );
}
