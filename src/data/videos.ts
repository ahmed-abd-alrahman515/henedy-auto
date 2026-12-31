import type { Video } from "./types";

/**
 * Video showcase. To use real videos: drop the MP4 files in public/media/videos,
 * a poster (first frame, WebP) in public/media/posters, and edit this list.
 * Set `aspect` to 9 / 16 for vertical phone videos.
 */
export const videos: Video[] = [
  { id: "land-cruiser", title: "تويوتا لاند كروزر عن قرب", src: "/media/videos/reel-land-cruiser.mp4", poster: "/media/posters/reel-land-cruiser.webp", aspect: 4 / 5, car: "land-cruiser" },
  { id: "mercedes-e250", title: "جولة مع مرسيدس بنز E250", src: "/media/videos/reel-mercedes-e250.mp4", poster: "/media/posters/reel-mercedes-e250.webp", aspect: 4 / 5, car: "mercedes-e250" },
  { id: "fortuner-black", title: "فورتشنر باللون الأسود", src: "/media/videos/reel-fortuner-black.mp4", poster: "/media/posters/reel-fortuner-black.webp", aspect: 4 / 5, car: "fortuner-black" },
  { id: "fortuner-silver", title: "فورتشنر باللون الفضي", src: "/media/videos/reel-fortuner-silver.mp4", poster: "/media/posters/reel-fortuner-silver.webp", aspect: 4 / 5, car: "fortuner-silver" },
  { id: "corolla", title: "نظرة على تويوتا كورولا", src: "/media/videos/reel-corolla.mp4", poster: "/media/posters/reel-corolla.webp", aspect: 4 / 5, car: "corolla" },
];
