import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarCheck, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { fullAddress, maps, site } from "@/config/site";
import { carBySlug, cars } from "@/data/cars";
import type { Car, CarSpecs } from "@/data/types";
import { videos } from "@/data/videos";
import { similarMessage, whatsappLink } from "@/lib/whatsapp";
import { Breadcrumbs } from "@/components/cars/Breadcrumbs";
import { CarCard, StatusBadge } from "@/components/cars/CarCard";
import { CarGallery } from "@/components/cars/CarGallery";
import { CarVideo } from "@/components/cars/CarVideo";
import { ContactForm } from "@/components/sections/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

type Params = { slug: string };

// The whole page depends on the car, so it renders per car instead of sharing one shell.
// Every car is prerendered at build time by generateStaticParams.
export const instant = false;

export function generateStaticParams(): Params[] {
  return cars.map((c) => ({ slug: c.slug }));
}

const num = new Intl.NumberFormat("ar-EG");

/** Only confirmed fields are listed; a missing field is not shown and never shown as 0. */
const specRows = (s: CarSpecs, color: string) =>
  [
    s.year && { label: "سنة الموديل", value: String(s.year) },
    s.condition && { label: "الحالة", value: s.condition },
    s.trim && { label: "الفئة", value: s.trim },
    s.mileageKm && { label: "العداد", value: `${num.format(s.mileageKm)} كم` },
    s.engineCc && { label: "سعة المحرك", value: `${num.format(s.engineCc)} سي سي` },
    s.transmission && { label: "ناقل الحركة", value: s.transmission },
    s.drivetrain && { label: "نوع الدفع", value: s.drivetrain },
    { label: "اللون", value: color },
    s.priceEgp && { label: "السعر", value: `${num.format(s.priceEgp)} جنيه` },
  ].filter(Boolean) as { label: string; value: string }[];

const pageTitle = (car: Car) =>
  `${car.name} ${car.color}${car.specs.year ? ` ${car.specs.year}` : ""} في مدينة نصر | ${site.name}`;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const car = carBySlug(slug);
  if (!car) return {};
  const title = pageTitle(car);
  const description = `${car.name} ${car.color} في معرض ${site.name} (${site.nameEn}) بمدينة نصر، القاهرة. ${car.images.length > 1 ? `${car.images.length} صور حقيقية` : "صور حقيقية"} من المعرض. اسأل عن السعر والتوافر واحجز ميعاد معاينة على واتساب.`;
  const image = { url: `/media/cars/${car.slug}/og.jpg`, width: 1200, height: 630, alt: car.coverAlt };
  return {
    title,
    description,
    alternates: site.url ? { canonical: `/cars/${car.slug}` } : undefined,
    openGraph: { type: "website", locale: "ar_EG", ...(site.url ? { url: `/cars/${car.slug}` } : {}), siteName: site.name, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function CarPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const car = carBySlug(slug);
  if (!car) notFound();

  const sold = car.status === "sold";
  const rows = specRows(car.specs, car.color);
  const video = videos.find((v) => v.car === car.slug);
  const others = cars.filter((c) => c.slug !== car.slug && c.status !== "sold").slice(0, 3);

  return (
    <article>
      {/* heading: the model name set large behind, as in the showroom's posts */}
      <header className="relative isolate overflow-hidden pt-28 pb-10 sm:pt-32">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(55%_60%_at_50%_0%,rgb(201_154_68/0.16),transparent_70%)]"
        />
        <p
          aria-hidden
          dir="ltr"
          className="model-outline pointer-events-none absolute inset-x-0 top-20 -z-10 mx-auto max-w-[1440px] overflow-hidden px-5 text-right font-latin text-(length:--mf) leading-none font-bold tracking-tight whitespace-nowrap opacity-60 select-none sm:px-8 lg:px-12"
          // fit the name to the width: ~0.72em per Montserrat Bold capital
          style={{ "--mf": `min(12rem, calc((min(100vw, 1440px) - 4rem) / ${(car.model.length * 0.72).toFixed(2)}))` } as React.CSSProperties}
        >
          {car.model}
        </p>

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Breadcrumbs path={`/cars/${car.slug}`} items={[{ href: "/", label: "الرئيسية" }, { href: "/cars", label: "السيارات" }, { label: `${car.name} ${car.color}` }]} />

          <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <StatusBadge status={car.status} />
              <h1 className="title-metal mt-5 font-display text-4xl leading-[1.25] font-bold sm:text-6xl">
                {car.name} <span className="block text-3xl sm:text-4xl">{car.color}</span>
              </h1>
              <p className="mt-6 max-w-[38rem] text-lg leading-[1.9] text-paper/75">
                {sold ? "العربية دي اتباعت. لو بتدور على نفس الموديل، اسألنا عن أقرب اختيار متاح." : car.description}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <ButtonLink href={whatsappLink(sold ? similarMessage(car) : car.message)} external size="lg" icon={<WhatsAppIcon size={20} />}>
                {sold ? "اسأل عن عربية مشابهة" : car.cta}
              </ButtonLink>
              {!sold && (
                <ButtonLink href="#book" variant="outline" size="lg" icon={<CalendarCheck size={19} />}>
                  احجز ميعاد معاينة
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </header>

      <section aria-label={`صور ${car.name} ${car.color}`} className="pb-20">
        <CarGallery car={car} />
      </section>

      <div className="gold-rule" aria-hidden />

      {/* details and the visit */}
      <section aria-labelledby="details-title" className="bg-coal py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className={video ? "lg:col-span-7" : "lg:col-span-12"}>
            <h2 id="details-title" className="title-metal font-display text-3xl font-bold sm:text-4xl">
              بيانات العربية
            </h2>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 sm:[&>div:last-child:nth-child(odd)]:col-span-2">
              {rows.map((r) => (
                <div key={r.label} className="bg-ink p-5">
                  <dt className="text-sm text-paper/65">{r.label}</dt>
                  <dd className="mt-1 font-display text-lg font-bold">{r.value}</dd>
                </div>
              ))}
            </dl>
            {rows.length < 4 && (
              <p className="mt-5 max-w-[40rem] leading-relaxed text-paper/70">
                سنة الموديل والفئة والعداد والسعر بتتأكد من فريق المبيعات قبل ما نعرضها. اضغط واتساب، والرسالة هيكون فيها اسم العربية ولونها،
                وتقدر تضيف أي سؤال.
              </p>
            )}

            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-accent" aria-hidden />
                <span>
                  <span className="block text-sm text-paper/65">مكان المعاينة</span>
                  {fullAddress}
                </span>
              </li>
              {site.hours && (
                <li className="flex items-start gap-3">
                  <Clock size={18} className="mt-1 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="block text-sm text-paper/65">مواعيد العمل</span>
                    {site.hours}
                  </span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-accent" aria-hidden />
                <span>
                  <span className="block text-sm text-paper/65">المبيعات</span>
                  <a href={`tel:${site.phone}`} dir="ltr" className="font-latin font-bold hover:text-accent">
                    {site.phoneDisplay}
                  </a>
                </span>
              </li>
            </ul>
            {maps && (
              <ButtonLink href={maps.directions} external variant="outline" icon={<Navigation size={17} />} className="mt-8">
                اتجاهات المعرض
              </ButtonLink>
            )}
          </div>

          {video && (
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[26rem] lg:me-0">
                <CarVideo video={video} />
              </div>
            </div>
          )}
        </div>
      </section>

      {!sold && (
        <section id="book" aria-labelledby="book-title" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-5">
              <h2 id="book-title" className="title-metal font-display text-3xl leading-[1.3] font-bold sm:text-4xl">
                من أول صورة لحد المعاينة
              </h2>
              <ol className="mt-8 space-y-6">
                {[
                  "افتح صور العربية اللي لفتت نظرك، وشوف التفاصيل اللي تهمك.",
                  "اضغط على زر الاستفسار. هتلاقي اسم العربية ولونها في رسالة واتساب جاهزة.",
                  "اتفق مع فريق المبيعات على ميعاد، وتعالى شوف العربية بنفسك في المعرض.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-4">
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-accent/50 font-latin font-bold text-accent">
                      {i + 1}
                    </span>
                    <p className="pt-1.5 leading-relaxed text-paper/75">{t}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="card-lux overflow-hidden rounded-3xl lg:col-span-7">
              <ContactForm defaultTopic="visit" defaultCar={car.slug} title="احجز ميعاد معاينة" />
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section aria-labelledby="more-title" className="border-t border-line bg-coal py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <h2 id="more-title" className="title-metal font-display text-3xl font-bold sm:text-4xl">
              عربيات تانية في المعرض
            </h2>
            <ul className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
              {others.map((c) => (
                <li key={c.slug} className="flex">
                  <CarCard car={c} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
