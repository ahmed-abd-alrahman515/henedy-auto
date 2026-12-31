import { MapPin } from "lucide-react";
import { addressText, site } from "@/config/site";
import { cars } from "@/data/cars";
import { defaultMessage, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { HeroCarousel, HeroControls, type HeroSlide } from "./HeroCarousel";

/** Newest arrivals first (Fortuner 2021, LX570), the Land Cruiser set, then the cover of every other car on show */
const featured = ["fortuner-2021", "lexus-lx570"];
const slides: HeroSlide[] = [
  { src: "/media/cars/fortuner-2021/01.webp", alt: `تويوتا فورتشنر 2021 سوداء قدام واجهة ${site.name}`, pos: "58% 50%" },
  { src: "/media/cars/lexus-lx570/01.webp", alt: `لكزس LX570 رمادية قدام واجهة ${site.name}`, pos: "55% 50%" },
  {
    src: "/media/hero/land-cruiser-01.webp",
    alt: `تويوتا لاند كروزر بيضاء قدام معرض ${site.name}`,
    pos: "62% 50%",
  },
  {
    src: "/media/hero/land-cruiser-02.webp",
    alt: "تويوتا لاند كروزر بيضاء من الأمام قدام شعار MH",
    pos: "56% 50%",
  },
  {
    src: "/media/hero/land-cruiser-03.webp",
    alt: "تويوتا لاند كروزر بيضاء من الخلف بزاوية جانبية",
    pos: "55% 50%",
  },
  {
    src: "/media/hero/land-cruiser-04.webp",
    alt: "تويوتا لاند كروزر بيضاء من الخلف، الجنب الشمال",
    pos: "42% 50%",
  },
  {
    src: "/media/hero/land-cruiser-05.webp",
    alt: "تويوتا لاند كروزر GXR بيضاء من الخلف",
    pos: "50% 50%",
  },
  { src: "/media/cars/fortuner-2021/03.webp", alt: "تويوتا فورتشنر 2021 سوداء من الخلف وقت الغروب", pos: "50% 50%" },
  { src: "/media/cars/lexus-lx570/03.webp", alt: "لكزس LX570 رمادية من الخلف بزاوية جانبية", pos: "55% 50%" },
  ...cars
    .filter((car) => !featured.includes(car.slug) && car.status !== "unavailable")
    .map((car) => ({ src: car.images[0].src, alt: car.coverAlt })),
];

export function Hero() {
  return (
    <section
      id="home"
      aria-label="الرئيسية"
      className="theme-dark relative isolate h-[100svh] min-h-[600px] overflow-hidden bg-ink"
    >
      <HeroCarousel slides={slides}>
        {/* legibility: bottom fade + a soft wash on the text side (right, RTL) */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/40 to-ink/10 md:via-ink/35 md:to-ink/30"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-ink/85 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 hidden bg-linear-to-l from-ink/75 via-ink/10 to-transparent md:block"
        />

        <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-14 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
          <div className="max-w-[40rem]">
            <span
              aria-hidden
              className="draw mb-7 block h-px w-24 bg-gold-grad"
              style={{ animationDelay: "0.15s" }}
            />
            <h1
              className="rise title-metal font-display text-[2.6rem] leading-[1.25] font-bold text-balance sm:text-6xl lg:text-[4.6rem] lg:leading-[1.15]"
              style={{ animationDelay: "0.2s" }}
            >
              اختيارك يبدأ من {site.name}
            </h1>
            <p
              className="rise mt-5 max-w-[34rem] text-lg leading-relaxed text-paper/80 sm:text-xl"
              style={{ animationDelay: "0.4s" }}
            >
              اكتشف سياراتنا عن قرب، وتواصل معنا لاختيار السيارة المناسبة لك.
            </p>
            <div
              className="rise mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "0.55s" }}
            >
              <ButtonLink
                href={whatsappLink(defaultMessage)}
                external
                size="lg"
                icon={<WhatsAppIcon size={20} />}
              >
                تواصل عبر واتساب
              </ButtonLink>
              <ButtonLink
                href="#cars"
                variant="outline"
                size="lg"
                className="backdrop-blur-sm"
              >
                استكشف السيارات
              </ButtonLink>
            </div>
          </div>

          <div
            className="rise mt-12 flex items-center justify-between border-t border-paper/15 pt-5 text-sm text-paper/65"
            style={{ animationDelay: "0.8s" }}
          >
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-gold" aria-hidden />
              {addressText}
            </span>
            <HeroControls />
          </div>
        </div>
      </HeroCarousel>
    </section>
  );
}
