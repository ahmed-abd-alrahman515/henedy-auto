import { CarFront, Clock, MapPin } from "lucide-react";
import { fullAddress, media, site } from "@/config/site";
import { defaultMessage, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { PhotoSlider, type Slide } from "@/components/ui/PhotoSlider";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

/** Real photos taken at the showroom */
const slides: Slide[] = [
  { src: media.showroom.day, alt: `واجهة معرض ${site.name} في مدينة نصر وأمامها تويوتا كورولا`, caption: "واجهة المعرض في مدينة نصر" },
  { src: "/media/cars/land-cruiser/01.webp", alt: "تويوتا لاند كروزر بيضاء قدام المعرض", caption: "تويوتا لاند كروزر في ساحة المعرض" },
  { src: media.showroom.night, alt: `واجهة معرض ${site.name} بالليل وأمامها تويوتا فورتشنر فضية`, caption: "المعرض بالليل" },
  { src: "/media/cars/mercedes-e250/01.webp", alt: "مرسيدس بنز E250 سوداء قدام شعار MH", caption: "مرسيدس بنز E250" },
  { src: "/media/cars/fortuner-black/01.webp", alt: "تويوتا فورتشنر سوداء قدام يافطة المعرض بالليل", caption: "تويوتا فورتشنر" },
  { src: media.showroom.sign, alt: `شعار MH على واجهة معرض ${site.name}`, caption: "شعار MH على الواجهة" },
];

export function About() {
  const facts = [
    { icon: CarFront, text: site.sells.join(" و") },
    { icon: MapPin, text: fullAddress },
    ...(site.hours ? [{ icon: Clock, text: site.hours }] : []),
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-ink py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* text (right in RTL) */}
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="about-title" className="title-metal font-display text-4xl leading-[1.3] font-bold sm:text-5xl">
              عن {site.name}
            </h2>
            <p className="mt-6 text-xl leading-[1.8] text-paper/90">
              {site.name} ({site.nameEn}) معرض سيارات في مدينة نصر. متخصصين في تويوتا، خصوصًا لاند كروزر وفورتشنر، ومعانا اختيارات من
              مرسيدس بنز.
            </p>
            <p className="mt-4 leading-[1.9] text-paper/65">
              أول سؤال بنسأله: هتستخدم العربية في إيه؟ مشاوير المدينة ولا سفر مع العيلة؟ إجابتك بتساعدنا نرشّح لك الأنسب.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="mt-8 space-y-3 border-t border-line pt-7">
              {facts.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-paper/80">
                  <Icon size={18} className="shrink-0 text-accent" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-8 flex flex-wrap gap-3">
              {/* plain <a>: the form listens for the native hashchange */}
              <a href="#request" className={buttonClass("gold")}>
                ساعدني أختار
              </a>
              <ButtonLink href={whatsappLink(defaultMessage)} external variant="outline" icon={<WhatsAppIcon size={18} />}>
                واتساب
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* photo slider (left in RTL): short enough that the section fits one screen */}
        <Reveal y={24} className="lg:col-span-7">
          <div className="card-lux rounded-[1.6rem] p-1.5">
            <div className="aspect-[4/3] sm:aspect-[16/10]">
              <PhotoSlider slides={slides} label={`صور من معرض ${site.name}`} sizes="(min-width: 1024px) 55vw, 100vw" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
