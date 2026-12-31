import type { Metadata, Viewport } from "next";
import { Montserrat, Noto_Kufi_Arabic, Noto_Sans_Arabic } from "next/font/google";
import { addressText, media, site } from "@/config/site";
import "./globals.css";
import { THEME_KEY, themeColor } from "@/lib/theme";
import { searchEndpoint, searchInstructions } from "@/lib/agent-content";
import { AgentTools } from "@/components/AgentTools";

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
const description = `${site.name} (${site.alternateName} - ${site.nameEn}) معرض سيارات جديدة ومستعملة على طريق شينزو آبي في مدينة نصر بالقاهرة. صور حقيقية من المعرض لعربيات تويوتا ولكزس ومرسيدس، واسأل على واتساب أو احجز ميعاد معاينة.`;
const schemaDescription = `${site.name} (${site.nameEn}) معرض سيارات جديدة (زيرو) ومستعملة في مدينة نصر بالقاهرة، متخصص في تويوتا لاند كروزر وفورتشنر ومعاه اختيارات من لكزس ومرسيدس بنز. المعاينة في المعرض بعد التواصل على واتساب أو التليفون.`;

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
    ...(site.url ? { url: "/" } : {}),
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
  // Search for Agents: where an AI agent can search the site instead of crawling it
  other: site.url
    ? {
        "agent:instructions": searchInstructions,
        "agent:endpoint": searchEndpoint(),
        "agent:method": "GET",
        "agent:documentation": "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/",
      }
    : {},
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

/**
 * The showroom (AutoDealer, which is also an Organization) and the website, linked by @id.
 * Only confirmed facts: no opening hours (opening time not confirmed), no ratings, no prices.
 */
const dealerId = site.url ? `${site.url}/#dealer` : undefined;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoDealer",
      ...(dealerId ? { "@id": dealerId } : {}),
      name: site.name,
      alternateName: site.searchNames,
      description: schemaDescription,
      telephone: site.phoneIntl,
      ...(site.url ? { url: site.url, image: `${site.url}${media.ogImage}`, logo: `${site.url}${media.logoSquare}` } : {}),
      address: {
        "@type": "PostalAddress",
        ...(site.address.street ? { streetAddress: site.address.street } : {}),
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        addressCountry: site.address.countryCode,
      },
      ...(site.mapPin ? { geo: { "@type": "GeoCoordinates", latitude: site.mapPin.lat, longitude: site.mapPin.lng } } : {}),
      ...(site.mapsUrl ? { hasMap: site.mapsUrl } : {}),
      areaServed: addressText,
      brand: [
        { "@type": "Brand", name: "Toyota" },
        { "@type": "Brand", name: "Lexus" },
        { "@type": "Brand", name: "Mercedes-Benz" },
      ],
      sameAs: [site.social.facebook, site.social.instagram, site.social.tiktok].filter(Boolean),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phoneIntl,
        contactType: "sales",
        areaServed: site.address.countryCode,
        availableLanguage: ["ar"],
      },
    },
    ...(site.url
      ? [
          {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: `${site.url}/`,
            name: site.name,
            alternateName: [site.nameEn, site.alternateName],
            inLanguage: "ar-EG",
            publisher: { "@id": dealerId },
          },
        ]
      : []),
  ],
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
        <AgentTools />
      </body>
    </html>
  );
}
