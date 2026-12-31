export type ImageKind = "exterior" | "interior" | "detail";

export interface CarImage {
  src: string;
  width: number;
  height: number;
  kind: ImageKind;
}

/**
 * available = sales confirmed it can be viewed now; unavailable = sold or not available now (listed under «غير متوفرة حاليًا»);
 * unknown = not confirmed yet (shown as "اسأل عن التوافر"). Never set available without sales.
 */
export type CarStatus = "available" | "unknown" | "unavailable";

/** Every field is optional: a field without a confirmed value is not shown. Never put 0. */
export interface CarSpecs {
  year?: number;
  condition?: "جديدة (زيرو)" | "مستعملة";
  trim?: string;
  mileageKm?: number;
  engineCc?: number;
  transmission?: string;
  drivetrain?: string;
  priceEgp?: number;
  /** Licence period as the owner wrote it, e.g. "سنتين" */
  license?: string;
  /** Service history as the owner wrote it, e.g. "صيانات توكيل" */
  service?: string;
}

export interface Car {
  /** URL of the car page: /cars/<slug> */
  slug: string;
  /** Arabic display name, also used in the WhatsApp inquiry message */
  name: string;
  brand: string;
  /** Latin model name, set large in the gallery */
  model: string;
  color: string;
  status: CarStatus;
  /** Short text from the approved content file */
  description: string;
  /** Text of the WhatsApp button */
  cta: string;
  /** Ready WhatsApp message for this car */
  message: string;
  /** Alt text of the first photo */
  coverAlt: string;
  specs: CarSpecs;
  images: CarImage[];
}

export interface Video {
  id: string;
  title: string;
  src: string;
  poster: string;
  /** width / height, e.g. 4 / 5 for the current reels, 9 / 16 for phone videos */
  aspect: number;
  /** car slug, used for the inquiry button inside the player */
  car?: string;
  /** When the file was first published on the site (ISO 8601), for VideoObject */
  uploadDate: string;
  /** Length in seconds, measured with ffprobe */
  durationSec: number;
}
