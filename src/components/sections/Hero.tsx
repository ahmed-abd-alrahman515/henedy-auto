import { getImageProps } from "next/image";
import { MapPin } from "lucide-react";
import { addressText, media, site } from "@/config/site";
import { defaultMessage, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { HeroVideo } from "./HeroVideo";

const posterAlt = `سيارات معروضة أمام واجهة معرض ${site.name} ليلًا في مدينة نصر`;

export function Hero() {
  const common = { alt: posterAlt, sizes: "100vw", quality: 75 };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, ...media.hero.posterLandscape });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, ...media.hero.posterPortrait });

  return (
    <section id="home" aria-label="الرئيسية" className="theme-dark relative isolate h-[100svh] min-h-[600px] overflow-hidden bg-ink">
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcSet={desktop} />
        <img
          {...rest}
          srcSet={mobile}
          alt={posterAlt}
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      </picture>
      <HeroVideo
        desktop={media.hero.videoLandscape}
        mobile={media.hero.videoPortrait}
        className="absolute inset-0 -z-10 size-full object-cover"
      />

      {/* legibility: bottom fade + a soft wash on the text side (right, RTL) */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-ink/40 md:via-ink/35 md:to-ink/30" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-ink/85 to-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-linear-to-l from-ink/75 via-ink/10 to-transparent md:block" />

      <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-14 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="max-w-[40rem]">
          <span aria-hidden className="draw mb-7 block h-px w-24 bg-gold-grad" style={{ animationDelay: "0.15s" }} />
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
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.55s" }}>
            <ButtonLink href={whatsappLink(defaultMessage)} external size="lg" icon={<WhatsAppIcon size={20} />}>
              تواصل عبر واتساب
            </ButtonLink>
            <ButtonLink href="#cars" variant="outline" size="lg" className="backdrop-blur-sm">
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
          <a href="#about" className="hidden items-center gap-3 transition-colors hover:text-paper lg:flex">
            عن المعرض
            <span aria-hidden className="relative block h-9 w-px overflow-hidden bg-paper/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-gold-light" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
