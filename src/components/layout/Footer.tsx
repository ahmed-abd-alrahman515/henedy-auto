import { cacheLife } from "next/cache";
import Link from "next/link";
import { fullAddress, nav, site } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { socialLinks as social } from "@/components/ui/socialLinks";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink pb-28 lg:pb-0">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr] lg:px-12">
        <div>
          <Link href="/#home" className="inline-block">
            <Logo size={52} />
          </Link>
          <p className="mt-5 max-w-[22rem] text-sm leading-relaxed text-paper/65">
            {site.name} معرض سيارات في مدينة نصر، متخصص في تويوتا وموديلات مختارة من ماركات أخرى، جديدة ومستعملة.{" "}
            <span lang="en" dir="ltr" className="mt-2 block">
              {site.nameEn} is a car showroom in Nasr City, Cairo, specialising in Toyota Land Cruiser and Fortuner models, with
              a selection of other makes.
            </span>
          </p>
        </div>

        <nav aria-label="روابط الفوتر">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-paper/70">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/cars" className="transition-colors hover:text-accent">
                كل العربيات
              </Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-4 text-sm">
          <a href={`tel:${site.phone}`} dir="ltr" className="block font-latin text-lg font-bold tracking-wide text-paper hover:text-accent">
            {site.phoneDisplay}
          </a>
          <p className="text-paper/65">{fullAddress}</p>
          {site.hours && <p className="text-paper/65">{site.hours}</p>}
          <ul className="flex items-center gap-2">
            {social.map(({ href, label, Icon }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-gold hover:bg-gold-grad hover:text-on-gold"
                  >
                    <Icon size={18} />
                  </a>
                ) : (
                  <span
                    title={`${label}: قريبًا`}
                    className="relative grid size-11 cursor-default place-items-center rounded-full border border-paper/10 text-paper/40"
                  >
                    <Icon size={18} />
                    <span aria-hidden className="absolute -bottom-2 rounded-full bg-gold-grad px-1.5 text-[0.6rem] leading-4 font-bold text-on-gold">
                      قريبًا
                    </span>
                    <span className="sr-only">{label}: قريبًا</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-[1440px] px-5 py-6 text-xs text-paper/60 sm:px-8 lg:px-12">
          © <CurrentYear /> {site.name}. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
