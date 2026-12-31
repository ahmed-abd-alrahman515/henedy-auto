import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, Images } from "lucide-react";
import type { Car, CarStatus } from "@/data/types";
import { similarMessage, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export const statusLabel: Record<CarStatus, string> = {
  available: "متاحة للمعاينة",
  unknown: "اسأل عن التوافر",
  unavailable: "غير متوفرة حاليًا",
};

export function StatusBadge({ status, className = "" }: { status: CarStatus; className?: string }) {
  const tone =
    status === "available"
      ? "bg-gold-grad text-on-gold"
      : status === "unavailable"
        ? "bg-paper text-ink"
        : "border border-paper/25 bg-ink/55 text-paper backdrop-blur-md";
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold ${tone} ${className}`}>
      {status === "available" && <span aria-hidden className="size-1.5 rounded-full bg-on-gold" />}
      {statusLabel[status]}
    </span>
  );
}

export const carHref = (car: Car) => `/cars/${car.slug}`;

/** A car in a grid: photo and name open the car page, the WhatsApp button sends its ready message. */
export function CarCard({ car, priority = false }: { car: Car; priority?: boolean }) {
  const cover = car.images[0];
  const sold = car.status === "unavailable";

  return (
    <article className="card-lux group flex w-full flex-col overflow-hidden rounded-3xl shadow-[0_30px_60px_-40px_rgb(0_0_0/0.7)]">
      <Link
        href={carHref(car)}
        tabIndex={-1}
        aria-hidden
        className="theme-dark @container relative block aspect-[4/3] overflow-hidden bg-coal"
      >
        <Image
          src={cover.src}
          alt=""
          fill
          preload={priority}
          loading={priority ? "eager" : undefined}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw"
          className={`object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-[1.05] ${sold ? "grayscale-[0.7]" : ""}`}
        />
        <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink via-ink/15 to-transparent" />
        <span
          aria-hidden
          dir="ltr"
          className="model-outline absolute bottom-2 left-4 font-latin text-(length:--mf) leading-none font-bold tracking-tight whitespace-nowrap"
          // fit the name inside the card: ~0.72em per Montserrat Bold capital
          style={{ "--mf": `min(3.6rem, calc((100cqw - 2rem) / ${(car.model.length * 0.72).toFixed(2)}))` } as React.CSSProperties}
        >
          {car.model}
        </span>
        <StatusBadge status={car.status} className="absolute top-4 right-4" />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ink/55 px-3 py-1.5 text-xs text-paper/90 backdrop-blur-md">
          <Images size={13} aria-hidden />
          {car.images.length}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold">
          <Link href={carHref(car)} className="transition-colors hover:text-accent">
            {car.name} <span className="text-paper/65">{car.color}</span>
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-paper/70">
          {sold ? "العربية دي مش متوفرة دلوقتي. لو بتدور على نفس الموديل، اسألنا عن أقرب اختيار متاح." : car.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-1 sm:mt-auto">
          <ButtonLink
            href={whatsappLink(sold ? similarMessage(car) : car.message)}
            external
            icon={<WhatsAppIcon size={18} />}
            className="min-w-max flex-1"
          >
            {sold ? "اسأل عن عربية مشابهة" : "واتساب"}
          </ButtonLink>
          <Link href={carHref(car)} className={buttonClass("outline", "md", "min-w-max flex-1")}>
            <span>الصور والتفاصيل</span>
            <ArrowUpLeft size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
