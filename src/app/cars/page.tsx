import type { Metadata } from "next";
import { media, site } from "@/config/site";
import { cars } from "@/data/cars";
import { Breadcrumbs } from "@/components/cars/Breadcrumbs";
import { CarCard } from "@/components/cars/CarCard";
import { RequestCard } from "@/components/cars/RequestCard";

const title = `سيارات للبيع في مدينة نصر: تويوتا ولكزس ومرسيدس | ${site.name}`;
const description = `كل العربيات المعروضة في ${site.name} (${site.nameEn}) بمدينة نصر: تويوتا لاند كروزر وفورتشنر وكورولا ولكزس LX570 ومرسيدس بنز. لكل عربية صفحة بصورها، واسأل عن السعر والتوافر على واتساب.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: site.url ? { canonical: "/cars" } : undefined,
  openGraph: {
    type: "website",
    locale: "ar_EG",
    ...(site.url ? { url: "/cars" } : {}),
    siteName: site.name,
    title,
    description,
    images: [{ url: media.ogImage, width: 1200, height: 630, alt: `سيارات معرض ${site.name} في مدينة نصر` }],
  },
  twitter: { card: "summary_large_image", title, description, images: [media.ogImage] },
};

export default function CarsPage() {
  const onShow = cars.filter((c) => c.status !== "unavailable");
  const sold = cars.filter((c) => c.status === "unavailable");

  return (
    <>
      <section aria-labelledby="cars-page-title" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(55%_60%_at_50%_0%,rgb(201_154_68/0.16),transparent_70%)]"
        />
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Breadcrumbs path="/cars" items={[{ href: "/", label: "الرئيسية" }, { label: "السيارات" }]} />
          <h1 id="cars-page-title" className="title-metal mt-10 font-display text-4xl leading-[1.25] font-bold sm:text-6xl">
            سيارات {site.name}
          </h1>
          <p className="mt-5 max-w-[40rem] text-lg leading-[1.9] text-paper/70">
            عربيات جديدة ومستعملة في المعرض بمدينة نصر. افتح صفحة أي عربية عشان تشوف صورها، أو ابعت لنا على واتساب تتأكد إنها لسه
            موجودة.
          </p>

          <h2 className="sr-only">العربيات المعروضة</h2>
          <ul className="mt-12 grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {onShow.map((car, i) => (
              <li key={car.slug} className="flex">
                <CarCard car={car} priority={i < 2} />
              </li>
            ))}
            <li className="flex md:col-span-2 xl:col-span-3">
              <RequestCard />
            </li>
          </ul>
        </div>
      </section>

      {sold.length > 0 && (
        <section aria-labelledby="sold-title" className="border-t border-line bg-coal py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <h2 id="sold-title" className="title-metal font-display text-3xl font-bold sm:text-4xl">
              عربيات غير متوفرة حاليًا
            </h2>
            <p className="mt-4 max-w-[36rem] text-lg text-paper/65">عربيات اتباعت أو مش متاحة دلوقتي. لو بتدور على نفس الموديل، اسألنا عن أقرب اختيار متاح.</p>
            <ul className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
              {sold.map((car) => (
                <li key={car.slug} className="flex">
                  <CarCard car={car} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
