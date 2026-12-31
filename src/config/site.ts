/**
 * Central place for the showroom's details. Edit here, not in components.
 * Values set to null are hidden on the site until a real value is provided.
 */
export const site = {
  name: "هنيدي أوتو",
  nameEn: "Heneidy Auto",
  /** Name on the showroom sign and in the brand guide */
  alternateName: "أبو هنيدي أوتو",
  /** Spellings people use for the brand (Arabic and Latin), for schema alternateName only */
  searchNames: ["أبو هنيدي أوتو", "هنيدي اوتو", "ابو هنيدي اوتو", "Heneidy Auto", "Henedy Auto", "Abu Heneidy Auto"],
  /** Production domain, e.g. https://heneidyauto.com — set NEXT_PUBLIC_SITE_URL */
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || null,

  phone: "01016364393",
  phoneDisplay: "010 1636 4393",
  phoneIntl: "+201016364393",
  whatsapp: "201016364393",

  address: {
    locality: "مدينة نصر",
    region: "القاهرة",
    country: "مصر",
    countryCode: "EG",
    /** Street / nearest landmark, confirmed by the owner (2026-12-31) */
    street: "طريق شينزو آبي" as string | null,
  },

  /** Opening hours as the owner gave them. Opening time to be confirmed. */
  hours: "كل يوم، من الصبح لحد 12 بالليل" as string | null,

  /** Confirmed: the showroom sells both new and used cars */
  sells: ["سيارات جديدة (زيرو)", "سيارات مستعملة"] as readonly string[],

  /**
   * Answers the owner will send later. null = not mentioned anywhere on the site.
   * Do not fill these with guesses.
   */
  pending: {
    foundedYear: null as number | null,
    tradeIn: null as boolean | null,
    carsOnRequest: null as boolean | null,
    preSaleInspection: null as boolean | null,
  },

  /** Google Maps share link to the showroom pin (from the owner). null = not set yet */
  mapsUrl: "https://maps.app.goo.gl/ayyPRyWhijRSGi5VA" as string | null,
  /** The same pin as coordinates, for the embedded map and the directions link. null = map hidden */
  mapPin: { lat: 30.0367818, lng: 31.3562678 } as { lat: number; lng: number } | null,

  social: {
    facebook: "https://www.facebook.com/heneidyauto",
    instagram: "https://www.instagram.com/heneidyauto/" as string | null,
    /** TikTok profile URL. null = icon shown as "قريبًا", not a link */
    tiktok: null as string | null,
  },
} as const;

/**
 * Media used outside the car gallery and video list. When replacing a file,
 * give it a NEW file name and update it here (browsers cache /media files).
 */
export const media = {
  logo: "/media/logos/mh-mark.png",
  /** Brand-guide version for light backgrounds (black M) */
  logoLight: "/media/logos/mh-mark-light.png",
  /** Logo for Google (schema.org logo): full mark on black, readable on Google's white background */
  logoSquare: "/media/logos/mh-logo-square.png",
  hero: {
    videoLandscape: "/media/videos/hero-desktop.mp4",
    videoPortrait: "/media/videos/hero-mobile.mp4",
    posterLandscape: { src: "/media/posters/hero-desktop.webp", width: 1600, height: 900 },
    posterPortrait: { src: "/media/posters/hero-mobile.webp", width: 720, height: 900 },
  },
  showroom: {
    day: "/media/showroom/facade-day.webp",
    night: "/media/showroom/facade-night.webp",
    sign: "/media/showroom/mh-sign.webp",
  },
  ogImage: "/og.jpg",
} as const;

/** Links start with "/" so they also work from the car pages */
export const nav = [
  { href: "/#home", label: "الرئيسية" },
  { href: "/#about", label: "عن المعرض" },
  { href: "/#cars", label: "السيارات" },
  { href: "/#videos", label: "الفيديوهات" },
  { href: "/#faq", label: "أسئلة شائعة" },
  { href: "/#contact", label: "تواصل معنا" },
] as const;

export const addressText = `${site.address.locality}، ${site.address.region}، ${site.address.country}`;
/** Street + area, for display */
export const fullAddress = [site.address.street, site.address.locality, site.address.region].filter(Boolean).join("، ");

/** Embedded map and turn-by-turn directions, built from site.mapPin */
export const maps = site.mapPin
  ? {
      embed: `https://www.google.com/maps?q=${site.mapPin.lat},${site.mapPin.lng}&z=16&hl=ar&output=embed`,
      directions: `https://www.google.com/maps/dir/?api=1&destination=${site.mapPin.lat},${site.mapPin.lng}`,
    }
  : null;
