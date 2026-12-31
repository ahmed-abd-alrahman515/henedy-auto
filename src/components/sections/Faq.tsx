import { site } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { FaqExplorer, type FaqItem } from "./FaqExplorer";

/**
 * Questions and answers from the approved content file, plus facts the owner confirmed
 * (new and used cars, street, hours). No prices, stock, warranty or financing claims.
 * Each answer shows a real photo from the showroom.
 */
const faqs: FaqItem[] = [
  {
    q: "هل كل العربيات اللي في الصور لسه متاحة؟",
    a: "التوافر بيتغيّر. اختار العربية واضغط على زر الاستفسار عشان فريق المبيعات يأكد لك إنها موجودة قبل ما تتحرك.",
    img: "/media/cars/land-cruiser/01.webp",
    alt: "تويوتا لاند كروزر بيضاء في ساحة المعرض",
  },
  {
    q: "أعرف السعر والعداد إزاي؟",
    a: "ابعت لنا من صفحة العربية على واتساب. اسمها ولونها هيظهروا في الرسالة، وتقدر تضيف أي سؤال عن السعر أو العداد أو الفئة.",
    img: "/media/cars/fortuner-black/08.webp",
    alt: "صالون تويوتا فورتشنر سوداء من جوه",
  },
  {
    q: "ينفع أعاين العربية قبل ما أقرر؟",
    a: `طبعًا. كلّمنا على ${site.phoneDisplay} واتفق معانا على ميعاد مناسب لمعاينة العربية في مدينة نصر.`,
    img: "/media/showroom/facade-day.webp",
    alt: "واجهة المعرض نهارًا وأمامها تويوتا كورولا",
  },
  {
    q: "ممكن أشوف صور أكتر؟",
    a: "ابعت لنا اسم العربية وحدّد الجزء اللي حابب تشوفه، زي الصالون أو الشنطة أو العداد، وهنشارك معاك الصور المتاحة.",
    img: "/media/cars/land-cruiser/07.webp",
    alt: "صالون تويوتا لاند كروزر من جوه",
  },
  {
    q: "هل عندكم تويوتا بس؟",
    a: "تخصصنا في تويوتا، خصوصًا لاند كروزر وفورتشنر، وعندنا اختيارات من ماركات تانية زي مرسيدس بنز حسب المتاح.",
    img: "/media/cars/mercedes-e250/01.webp",
    alt: "مرسيدس بنز E250 سوداء قدام المعرض",
  },
  {
    q: "بتبيعوا عربيات زيرو ولا مستعملة؟",
    a: `الاتنين. في ${site.name} هتلاقي عربيات جديدة (زيرو) وعربيات مستعملة. قول لنا بتدور على إيه، ونعرّفك على المتاح من النوعين.`,
    img: "/media/cars/fortuner-silver/01.webp",
    alt: "تويوتا فورتشنر فضية قدام المعرض بالليل",
  },
  ...(site.hours
    ? [{ q: "مواعيد المعرض إيه؟", a: `${site.hours}. ويفضّل تكلمنا قبل ما تيجي عشان نأكد لك إن العربية اللي عايزها موجودة.`, img: "/media/showroom/facade-night.webp", alt: "واجهة المعرض بالليل" }]
    : []),
  {
    q: "أوصل للمعرض إزاي؟",
    a: `المعرض ${site.address.street ? `على ${site.address.street} في` : "في"} مدينة نصر بالقاهرة. اضغط على «اتجاهات المعرض» عشان تفتح الطريق من مكانك على خرائط جوجل.`,
    img: "/media/showroom/facade-night.webp",
    alt: "واجهة المعرض بالليل",
  },
  {
    q: `ليه مكتوب «${site.alternateName}» على الواجهة؟`,
    a: `ده نفس المعرض. هتلاقي اسم «${site.alternateName}» على اليافطة وشعار MH على الواجهة.`,
    img: "/media/showroom/facade-day.webp",
    alt: "واجهة المعرض في مدينة نصر",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ink py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <h2 id="faq-title" className="title-metal font-display text-4xl leading-[1.3] font-bold sm:text-5xl">
            أسئلة شائعة
          </h2>
          <p className="mt-4 max-w-[34rem] text-lg text-paper/65">
            إجابات سريعة عن معرض {site.name} للسيارات في مدينة نصر: التوافر، والسعر، والمعاينة، والمكان.
          </p>
        </Reveal>
        <Reveal delay={0.08} className="mt-10">
          <FaqExplorer items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
