import { site } from "@/config/site";
import type { Car } from "@/data/types";

/** Every WhatsApp button on the site goes to the sales number in site.whatsapp. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Ready messages from the approved content file (whatsapp.*). Parts with missing data are dropped.

export const defaultMessage = `السلام عليكم، ممكن أعرف إيه العربيات المتاحة حاليًا في ${site.name}؟`;

/** A car's own message (name and colour already in it) */
export const carMessage = (car: Car) => car.message;

export function visitMessage(carLabel: string, day?: string) {
  return `السلام عليكم، حابب أعاين ${carLabel}${day ? ` يوم ${day}` : ""}. هل العربية متاحة وإيه المواعيد المناسبة؟`;
}

export function similarMessage(car: Car) {
  return `السلام عليكم، شفت إن ${car.name} (لون ${car.color}) مش متوفرة دلوقتي. هل عندكم نفس الموديل أو اختيار قريب منه؟`;
}

export function requestMessage(model: string, budget?: string) {
  return `السلام عليكم، بدوّر على ${model}${budget ? `، وميزانيتي في حدود ${budget} جنيه` : ""}. إيه الاختيارات المناسبة المتاحة عندكم؟`;
}

export const carLabel = (car: Car) => `${car.name} (${car.color})`;
