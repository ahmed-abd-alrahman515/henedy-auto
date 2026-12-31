import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { site } from "@/config/site";
import { cars } from "@/data/cars";
import { CarCard } from "@/components/cars/CarCard";
import { RequestCard } from "@/components/cars/RequestCard";
import { buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Home page car grids: cars on show now (confirmed ones first), then cars not available now. */
export function CarsGallery() {
  const rank = { available: 0, unknown: 1, unavailable: 2 } as const;
  const shown = cars.filter((c) => c.status !== "unavailable").sort((a, b) => rank[a.status] - rank[b.status]);
  const unavailable = cars.filter((c) => c.status === "unavailable");

  return (
    <section id="cars" aria-labelledby="cars-title" className="relative overflow-hidden bg-coal py-24 sm:py-32">
      <span
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(201_154_68/0.12),transparent)]"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 id="cars-title" className="title-metal font-display text-4xl leading-[1.3] font-bold sm:text-5xl">
              سيارات متوفرة الآن
            </h2>
            <p className="mt-4 max-w-[34rem] text-lg text-paper/65">
              عربيات {site.name} المعروضة دلوقتي. اختار الموديل واللون وافتح الصور، ولو عايز تعرف السعر أو تحجز معاينة كلّمنا من نفس الصفحة.
            </p>
          </Reveal>
          <Link href="/cars" className={buttonClass("outline", "md", "self-start md:self-auto")}>
            <span>كل العربيات</span>
            <ArrowUpLeft size={17} aria-hidden />
          </Link>
        </div>

        <ul className="mt-12 grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((car, i) => (
            <li key={car.slug} className="flex">
              <Reveal delay={(i % 3) * 0.06} className="flex w-full">
                <CarCard car={car} />
              </Reveal>
            </li>
          ))}
          <li className="flex md:col-span-2 xl:col-span-3">
            <Reveal delay={0.12} className="flex w-full">
              <RequestCard />
            </Reveal>
          </li>
        </ul>

        {unavailable.length > 0 && (
          <div className="mt-20 border-t border-line pt-14 sm:mt-24">
            <Reveal>
              <h2 id="unavailable-title" className="title-metal font-display text-3xl leading-[1.3] font-bold sm:text-4xl">
                عربيات غير متوفرة حاليًا
              </h2>
              <p className="mt-4 max-w-[36rem] text-lg text-paper/65">
                اتباعت أو مش متاحة دلوقتي. لو بتدور على نفس الموديل، ابعت لنا ونشوف لك أقرب اختيار.
              </p>
            </Reveal>
            <ul aria-labelledby="unavailable-title" className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
              {unavailable.map((car, i) => (
                <li key={car.slug} className="flex">
                  <Reveal delay={(i % 3) * 0.06} className="flex w-full">
                    <CarCard car={car} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
