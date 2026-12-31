import { CarFront, Clock, MapPin } from "lucide-react";
import { fullAddress, site } from "@/config/site";
import { defaultMessage, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { PhotoSlider, type Slide } from "@/components/ui/PhotoSlider";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

/** Real photos taken at the showroom (owner's About folder plus the LX570 set). Shown whole, never cropped. */
const slides: Slide[] = [
  { src: "/media/cars/fortuner-2021/01.webp", alt: `تويوتا فورتشنر 2021 سوداء قدام واجهة ${site.name} وعليها شعار MH`, caption: "تويوتا فورتشنر 2021" },
  { src: "/media/cars/lexus-lx570/01.webp", alt: `لكزس LX570 رمادية قدام واجهة ${site.name}`, caption: "لكزس LX570" },
  { src: "/media/hero/land-cruiser-01.webp", alt: "تويوتا لاند كروزر بيضاء من الأمام قدام شعار MH", caption: "تويوتا لاند كروزر" },
  { src: "/media/cars/mercedes-e250/01.webp", alt: "مرسيدس بنز E250 سوداء بالليل قدام شعار MH", caption: "مرسيدس بنز E250 بالليل" },
  { src: "/media/cars/corolla/04.webp", alt: `تويوتا كورولا رمادي مزرق قدام يافطة ${site.name}`, caption: "تويوتا كورولا قدام اليافطة" },
  { src: "/media/cars/lexus-lx570/05.webp", alt: "صالون لكزس LX570 البيج من باب السواق", caption: "صالون اللكزس LX570" },
  { src: "/media/cars/fortuner-black/02.webp", alt: `تويوتا فورتشنر سوداء من الأمام بالليل قدام ${site.name}`, caption: "تويوتا فورتشنر بالليل" },
  { src: "/media/cars/fortuner-2021/03.webp", alt: "تويوتا فورتشنر 2021 سوداء من الخلف وعليها شعار SRS V6", caption: "فورتشنر 2021 من الخلف" },
  { src: "/media/hero/land-cruiser-02.webp", alt: `تويوتا لاند كروزر بيضاء بزاوية جانبية قدام ${site.name}`, caption: "لاند كروزر في ساحة المعرض" },
  { src: "/media/cars/lexus-lx570/03.webp", alt: "لكزس LX570 رمادية من الخلف بزاوية جانبية", caption: "لكزس LX570 من الخلف" },
  { src: "/media/cars/mercedes-c180/01.webp", alt: "مرسيدس بنز C180 رمادية من الخلف", caption: "مرسيدس بنز C180" },
  { src: "/media/cars/lexus-lx570/07.webp", alt: "تابلوه وشاشة لكزس LX570 والفرش البيج", caption: "تابلوه اللكزس" },
  { src: "/media/cars/land-cruiser/04.webp", alt: "شعار LAND CRUISER وعلامة 5.7 على جنب العربية البيضاء", caption: "تفاصيل اللاند كروزر 5.7" },
  { src: "/media/cars/fortuner-black/06.webp", alt: "جنط تويوتا فورتشنر سوداء بالليل", caption: "تفاصيل الفورتشنر" },
  { src: "/media/cars/fortuner-black/04.webp", alt: "الفانوس الأمامي لتويوتا فورتشنر سوداء", caption: "الفانوس الأمامي" },
  { src: "/media/cars/fortuner-black/05.webp", alt: "الفانوس الخلفي لتويوتا فورتشنر سوداء وعلامة SRS", caption: "الفانوس الخلفي" },
  { src: "/media/showroom/corolla-headlight.webp", alt: "الفانوس الأمامي لتويوتا كورولا", caption: "تفاصيل الكورولا" },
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
              لكزس ومرسيدس بنز.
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

        {/* photo slider (left in RTL): tall enough that every car shows whole */}
        <Reveal y={24} className="lg:col-span-7">
          <div className="card-lux rounded-[1.6rem] p-1.5">
            <div className="aspect-square sm:aspect-[5/4]">
              <PhotoSlider slides={slides} label={`صور من معرض ${site.name}`} sizes="(min-width: 1024px) 55vw, 100vw" fit="contain" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
