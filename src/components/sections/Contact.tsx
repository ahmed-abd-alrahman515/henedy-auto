import Image from "next/image";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { fullAddress, maps, media, site } from "@/config/site";
import { defaultMessage, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { ContactForm } from "./ContactForm";

const askLocation = `السلام عليكم، ممكن لوكيشن معرض ${site.name} على الخريطة؟`;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-coal py-24 sm:py-32">
      {/* a low gold light behind the panel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(60%_60%_at_50%_0%,rgb(201_154_68/0.16),transparent_70%)]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <h2 id="contact-title" className="title-metal font-display text-4xl leading-[1.3] font-bold sm:text-5xl">
              تواصل معنا
            </h2>
            <p className="mt-4 max-w-[32rem] text-lg text-paper/65">
              كلّمنا قبل ما تتحرك عشان نأكد لك توافر العربية ونتفق على ميعاد المعاينة في معرض {site.name}.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="flex flex-wrap gap-2">
              <ButtonLink href={whatsappLink(defaultMessage)} external icon={<WhatsAppIcon size={18} />}>
                واتساب
              </ButtonLink>
              <ButtonLink href={`tel:${site.phone}`} variant="outline" icon={<Phone size={17} />}>
                اتصل بالمبيعات
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {[
              { icon: MapPin, term: "العنوان", value: fullAddress },
              ...(site.hours ? [{ icon: Clock, term: "مواعيد العمل", value: site.hours }] : []),
              { icon: Phone, term: "المبيعات وواتساب", value: site.phoneDisplay, href: `tel:${site.phone}` },
            ].map(({ icon: Icon, term, value, href }) => (
              <div key={term} className="relative bg-coal p-5 ps-20 sm:p-6 sm:ps-21">
                <dt className="text-sm text-paper/65">
                  <span
                    aria-hidden
                    className="absolute start-5 top-5 grid size-11 place-items-center rounded-full border border-accent/40 text-accent sm:start-6 sm:top-6"
                  >
                    <Icon size={18} />
                  </span>
                  {term}
                </dt>
                <dd className="mt-1 font-display text-lg leading-snug font-bold">
                  {href ? (
                    <a href={href} dir="ltr" className="font-latin tracking-wide hover:text-accent">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.12} className="mt-6">
          {/* one panel: the form beside the map */}
          <div className="card-lux grid overflow-hidden rounded-3xl shadow-[0_50px_120px_-60px_rgb(0_0_0/0.8)] lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ContactForm listenHash />
            </div>
            <div className="flex flex-col border-line max-lg:border-t lg:col-span-7 lg:border-s">
              {maps ? <ShowroomMap /> : <SignPhoto />}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** The showroom pin on Google Maps, with a bar that says what the pin is and how to get there. */
function ShowroomMap() {
  return (
    <>
      <div className="relative min-h-[300px] flex-1 bg-coal-2 sm:min-h-[360px]">
        <iframe
          src={maps!.embed}
          title={`موقع معرض ${site.name} على خريطة Google`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="map-frame absolute inset-0 size-full border-0"
        />
      </div>
      <div className="@container border-t border-line p-4 sm:p-5">
        <div className="flex flex-col gap-4 @xl:flex-row @xl:items-center @xl:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={media.showroom.sign}
                alt={`شعار MH على واجهة معرض ${site.name}`}
                fill
                sizes="56px"
                className="object-cover object-[50%_20%]"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-lg leading-snug font-bold">معرض {site.name}</p>
              <p className="text-sm text-paper/65">هتلاقي شعار MH على الواجهة واسم «{site.alternateName}» على اليافطة.</p>
            </div>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2 @xl:flex">
            <ButtonLink href={maps!.directions} external icon={<Navigation size={17} />}>
              اتجاهات المعرض
            </ButtonLink>
            {site.mapsUrl && (
              <ButtonLink href={site.mapsUrl} external variant="outline">
                افتح الخريطة
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

/** Fallback while there is no map pin: the sign on the facade, and a WhatsApp ask for the location. */
function SignPhoto() {
  return (
    <figure className="relative flex flex-1 flex-col">
      <div className="relative min-h-[300px] flex-1 overflow-hidden">
        <Image
          src={media.showroom.sign}
          alt={`شعار MH على واجهة معرض ${site.name} وأمامه مرسيدس E250 سوداء`}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover object-[50%_22%]"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-4 border-t border-line p-4 text-sm text-muted sm:p-5">
        دوّر على شعار MH على الواجهة.
        <ButtonLink href={whatsappLink(askLocation)} external variant="outline" icon={<Navigation size={17} />}>
          اطلب لوكيشن المعرض
        </ButtonLink>
      </figcaption>
    </figure>
  );
}
