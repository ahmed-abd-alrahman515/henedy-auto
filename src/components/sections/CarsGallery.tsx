import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { site } from "@/config/site";
import { cars } from "@/data/cars";
import { CarCard } from "@/components/cars/CarCard";
import { RequestCard } from "@/components/cars/RequestCard";
import { buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Home page car grid. Sold cars are listed on /cars, not here. */
export function CarsGallery() {
  const shown = cars.filter((c) => c.status !== "sold");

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
              سيارات {site.name}
            </h2>
            <p className="mt-4 max-w-[34rem] text-lg text-paper/65">
              اختار الموديل واللون، وافتح الصور. لو عايز تعرف السعر أو تتأكد إن العربية لسه موجودة، كلّمنا من نفس الصفحة.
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
      </div>
    </section>
  );
}
