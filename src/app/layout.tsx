import type { Metadata, Viewport } from "next";
import { Montserrat, Noto_Kufi_Arabic, Noto_Sans_Arabic } from "next/font/google";
import { addressText, media, site } from "@/config/site";
import "./globals.css";
import { THEME_KEY, themeColor } from "@/lib/theme";

const kufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["700"],
  variable: "--font-kufi",
  display: "swap",
});
const noto = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400"],
  variable: "--font-noto",
  display: "swap",
  preload: false,
});
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-montserrat",
  display: "swap",
  preload: false,
});

const title = `${site.name} | معرض سيارات في مدينة نصر - ${site.nameEn}`;
const description = `${site.name} (${site.alternateName} - ${site.nameEn}) معرض سيارات في مدينة نصر بالقاهرة. صور وفيديوهات حقيقية لعربيات تويوتا ومرسيدس من المعرض، واسأل على واتساب أو احجز ميعاد معاينة.`;
/** JSON-LD text, unchanged until schema edits are approved */
const schemaDescription = `${site.name} (${site.nameEn}) معرض سيارات في مدينة نصر بالقاهرة. شوف صور وفيديوهات السيارات المعروضة، وتواصل معنا على واتساب أو زورنا في المعرض للمعاينة.`;

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title,
  description,
  applicationName: site.name,
  keywords: [
    site.name,
    "هنيدي اوتو",
    site.alternateName,
    "ابو هنيدي اوتو",
    site.nameEn,
    "Abu Heneidy Auto",
    "معرض سيارات مدينة نصر",
    "معرض عربيات مدينة نصر",
    "معارض السيارات في مدينة نصر",
    "معرض سيارات القاهرة",
    "عربيات للبيع مدينة نصر",
    "car showroom Nasr City",
    "car dealer Nasr City Cairo",
    "Heneidy Auto Nasr City",
  ],
  alternates: site.url ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: site.name,
    title,
    description,
    images: [{ url: media.ogImage, width: 1200, height: 630, alt: `${site.name} (${site.nameEn}) معرض سيارات في مدينة نصر` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [media.ogImage],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  name: site.name,
  alternateName: [site.alternateName, site.nameEn],
  description: schemaDescription,
  telephone: site.phoneIntl,
  ...(site.url ? { url: site.url, image: `${site.url}${media.ogImage}`, logo: `${site.url}${media.logo}` } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  },
  ...(site.mapsUrl ? { hasMap: site.mapsUrl } : {}),
  areaServed: addressText,
  // Pinned to the values approved before 2026-12-31. The new Facebook/Instagram links,
  // street and hours go into the schema only after the owner approves schema edits.
  sameAs: ["https://www.facebook.com/profile.php?id=100086495135816"],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phoneIntl,
    contactType: "sales",
    availableLanguage: ["ar"],
  },
};

/** Runs before first paint: applies the saved theme (default dark) so there is no flash. */
const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"){document.documentElement.dataset.theme="light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","${themeColor.light}")}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${kufi.variable} ${noto.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-ink text-paper antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
