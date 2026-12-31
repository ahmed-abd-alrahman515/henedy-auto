import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { cars } from "@/data/cars";
import { videos } from "@/data/videos";
import { videoDescription } from "@/lib/agent-content";

/** Home, the car list and every car page, once NEXT_PUBLIC_SITE_URL is set; empty until the domain is known. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/cars`, changeFrequency: "weekly", priority: 0.9 },
    ...cars.map((c) => ({
      url: `${site.url}/cars/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      // the car's real photos, for Google Images
      images: c.images.map((img) => `${site.url}${img.src}`),
      videos: videos
        .filter((v) => v.car === c.slug)
        .map((v) => ({
          title: v.title,
          description: videoDescription(v.title, c),
          thumbnail_loc: `${site.url}${v.poster}`,
          content_loc: `${site.url}${v.src}`,
          duration: Math.round(v.durationSec),
          publication_date: v.uploadDate,
          family_friendly: "yes" as const,
        })),
    })),
  ];
}
