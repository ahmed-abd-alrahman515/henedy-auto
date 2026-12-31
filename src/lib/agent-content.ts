/**
 * Plain-text versions of the public pages for AI agents and answer engines:
 * Markdown (served on `Accept: text/markdown`) and /llms.txt.
 * Built only from src/config and src/data, so it never says more than the HTML pages do.
 */
import { fullAddress, maps, site } from "@/config/site";
import { carBySlug, cars } from "@/data/cars";
import { faqs } from "@/data/faq";
import type { Car } from "@/data/types";
import { videos } from "@/data/videos";
import { whatsappLink } from "@/lib/whatsapp";

const base = () => site.url ?? "";
const abs = (path: string) => `${base()}${path}`;

const statusText: Record<Car["status"], string> = {
  available: "متاحة",
  unavailable: "غير متوفرة حاليًا",
  unknown: "التوافر بيتأكد على واتساب قبل الزيارة",
};

/** "LAND CRUISER" -> "Land Cruiser", "E250" stays "E250" */
const latinModel = (car: Car) =>
  car.model
    .split(" ")
    .map((w) => (/\d/.test(w) ? w : w.charAt(0) + w.slice(1).toLowerCase()))
    .join(" ");

export const carLatinName = (car: Car) => `${car.brand} ${latinModel(car)}`;

const contactBlock = () =>
  [
    "## التواصل والمعاينة",
    "",
    `- العنوان: ${fullAddress}`,
    ...(site.hours ? [`- مواعيد العمل: ${site.hours}`] : []),
    `- التليفون وواتساب: ${site.phoneDisplay} (${site.phoneIntl})`,
    `- واتساب: https://wa.me/${site.whatsapp}`,
    ...(site.mapsUrl ? [`- الخريطة: ${site.mapsUrl}`] : []),
    ...(maps ? [`- الاتجاهات: ${maps.directions}`] : []),
    `- فيسبوك: ${site.social.facebook}`,
    ...(site.social.instagram ? [`- إنستجرام: ${site.social.instagram}`] : []),
    "",
    "اتصل أو ابعت على واتساب قبل ما تيجي، علشان نأكد لك إن العربية موجودة ونتفق على ميعاد المعاينة.",
  ].join("\n");

const carLine = (c: Car) => `- [${c.name} ${c.color} (${carLatinName(c)})](${abs(`/cars/${c.slug}`)}): ${statusText[c.status]}`;

export function homeMarkdown(): string {
  return [
    `# ${site.name} (${site.nameEn})`,
    "",
    `> ${site.name} معرض سيارات في ${site.address.locality}، ${site.address.region}، بيبيع ${site.sells.join(" و")}. متخصص في تويوتا، خصوصًا لاند كروزر وفورتشنر، ومعاه اختيارات من لكزس ومرسيدس بنز.`,
    "",
    `أسماء تانية للمعرض: ${site.searchNames.join("، ")}. الاسم المكتوب على اليافطة «${site.alternateName}» وعليها شعار MH.`,
    "",
    "## العربيات المعروضة",
    "",
    ...cars.filter((c) => c.status !== "unavailable").map(carLine),
    "",
    `كل العربيات: ${abs("/cars")}`,
    "",
    "البيانات اللي اتأكدت من المعرض منشورة في صفحة كل عربية، والسعر بيتأكد من فريق المبيعات على واتساب.",
    "",
    contactBlock(),
    "",
    "## أسئلة شائعة",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ].join("\n");
}

export function carsMarkdown(): string {
  const onShow = cars.filter((c) => c.status !== "unavailable");
  const sold = cars.filter((c) => c.status === "unavailable");
  return [
    `# سيارات ${site.name} في ${site.address.locality}`,
    "",
    `> عربيات جديدة ومستعملة في معرض ${site.name} (${site.nameEn}). لكل عربية صفحة فيها صورها الحقيقية من المعرض.`,
    "",
    "## المعروضة",
    "",
    ...onShow.map(carLine),
    ...(sold.length ? ["", "## غير متوفرة حاليًا", "", ...sold.map(carLine)] : []),
    "",
    contactBlock(),
  ].join("\n");
}

const num = new Intl.NumberFormat("ar-EG");

export function carMarkdown(slug: string): string | null {
  const car = carBySlug(slug);
  if (!car) return null;
  const s = car.specs;
  const video = videos.find((v) => v.car === car.slug);
  const specs = [
    s.year && `- سنة الموديل: ${s.year}`,
    s.condition && `- الحالة: ${s.condition}`,
    s.trim && `- الفئة: ${s.trim}`,
    s.mileageKm && `- العداد: ${num.format(s.mileageKm)} كم`,
    s.engineCc && `- سعة المحرك: ${num.format(s.engineCc)} سي سي`,
    s.transmission && `- ناقل الحركة: ${s.transmission}`,
    s.drivetrain && `- نوع الدفع: ${s.drivetrain}`,
    s.license && `- الرخصة: ${s.license}`,
    s.service && `- الصيانة: ${s.service}`,
    `- اللون: ${car.color}`,
    s.priceEgp && `- السعر: ${num.format(s.priceEgp)} جنيه`,
  ].filter(Boolean);
  return [
    `# ${car.name} ${car.color} (${carLatinName(car)})`,
    "",
    `> في معرض ${site.name}، ${fullAddress}. الحالة: ${statusText[car.status]}.`,
    "",
    car.status === "unavailable" ? "العربية دي مش متوفرة دلوقتي. اسأل على واتساب عن أقرب اختيار متاح." : car.description,
    "",
    "## البيانات المؤكدة",
    "",
    ...specs,
    ...(specs.length < 4 ? ["", "سنة الموديل والفئة والعداد والسعر بيتأكدوا من فريق المبيعات قبل ما يتنشروا."] : []),
    "",
    `## الصور (${car.images.length} صورة حقيقية من المعرض)`,
    "",
    ...car.images.map((img, i) => `- ${i === 0 ? car.coverAlt : `${car.name} ${car.color}، صورة ${i + 1}`}: ${abs(img.src)}`),
    ...(video ? ["", `## فيديو`, "", `- ${video.title}: ${abs(video.src)}`] : []),
    "",
    `## اسأل عن العربية دي`,
    "",
    `- رسالة واتساب جاهزة: ${whatsappLink(car.message)}`,
    `- صفحة العربية: ${abs(`/cars/${car.slug}`)}`,
    "",
    contactBlock(),
  ].join("\n");
}

/** /llms.txt, following https://llmstxt.org: title, summary, then link lists */
export function llmsTxt(): string {
  const md = (path: string) => abs(path === "/" ? "/index.md" : `${path}.md`);
  return [
    `# ${site.name} (${site.nameEn})`,
    "",
    `> معرض سيارات في ${fullAddress}، مصر. بيبيع ${site.sells.join(" و")}، متخصص في تويوتا (لاند كروزر، فورتشنر، كورولا) ومعاه لكزس ومرسيدس بنز. Car showroom in Nasr City, Cairo, Egypt, selling new and used cars, specialising in Toyota with Lexus and Mercedes-Benz options.`,
    "",
    `التليفون وواتساب: ${site.phoneIntl}. الأسعار والتوافر بيتأكدوا على واتساب، والموقع مش بينشر أسعار أو تقييمات غير مؤكدة.`,
    "",
    "Every page is also available as Markdown: request it with the header `Accept: text/markdown`, or open the .md links below.",
    "",
    "## الصفحات",
    "",
    `- [الرئيسية](${abs("/")}): عن المعرض، العربيات، الفيديوهات، أسئلة شائعة، التواصل ([Markdown](${md("/")}))`,
    `- [كل العربيات](${abs("/cars")}): قايمة العربيات المعروضة ([Markdown](${md("/cars")}))`,
    "",
    "## العربيات",
    "",
    ...cars.map(
      (c) => `- [${c.name} ${c.color} (${carLatinName(c)})](${abs(`/cars/${c.slug}`)}): ${statusText[c.status]} ([Markdown](${md(`/cars/${c.slug}`)}))`,
    ),
    "",
    "## Optional",
    "",
    `- [Sitemap](${abs("/sitemap.xml")})`,
    `- [MCP server](${abs("/mcp")}): read-only tools search_site, list_cars, get_page (Streamable HTTP, card: ${abs("/mcp/server-card")})`,
    `- [Facebook](${site.social.facebook})`,
    ...(site.social.instagram ? [`- [Instagram](${site.social.instagram})`] : []),
    "",
  ].join("\n");
}

/** Honest text for a reel: says it is made from the showroom's real photos */
export const videoDescription = (title: string, car?: Car) =>
  `فيديو قصير معمول من صور حقيقية${car ? ` لـ${car.name} ${car.color}` : ""} في معرض ${site.name} بمدينة نصر. ${title}.`;

/* ---------- Search for Agents: GET /.well-known/search?q= ---------- */

/** text is shown to the agent; keys are extra match words (other spellings, English) and never shown */
type Doc = { title: string; url: string; text: string; keys: string };

/** Arabic-aware folding: no diacritics/tatweel, one form of alef, ya and ta marbuta */
const fold = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");

function documents(): Doc[] {
  return [
    {
      title: `${site.name} (${site.nameEn})`,
      url: abs("/"),
      text: `${site.name} معرض سيارات في ${site.address.locality}، ${site.address.region}، بيبيع ${site.sells.join(" و")}. متخصص في تويوتا، خصوصًا لاند كروزر وفورتشنر، ومعاه اختيارات من لكزس ومرسيدس بنز.`,
      keys: `${site.searchNames.join(" ")} عربيات معرض عربيات car showroom dealer Nasr City Cairo Toyota Lexus Mercedes used new`,
    },
    {
      title: "التواصل والمعاينة",
      url: abs("/#contact"),
      text: [
        `العنوان: ${fullAddress}.`,
        site.hours ? `مواعيد العمل: ${site.hours}.` : "",
        `التليفون وواتساب: ${site.phoneDisplay} (${site.phoneIntl}).`,
        "اتصل أو ابعت على واتساب قبل الزيارة علشان نأكد لك توافر العربية.",
      ]
        .filter(Boolean)
        .join(" "),
      keys: `${site.phone} رقم تليفون موبايل عنوان لوكيشن مكان خريطة اتجاهات مواعيد فاتح phone number address location map directions hours whatsapp`,
    },
    ...cars.map((c) => ({
      title: `${c.name} ${c.color} (${carLatinName(c)})`,
      url: abs(`/cars/${c.slug}`),
      text: `${statusText[c.status]}. ${c.description}`,
      keys: `${c.name} ${c.color} ${carLatinName(c)} ${c.model} ${c.brand} ${c.brand === "Lexus" ? "ليكزس لكسز" : ""} ${c.specs.year ?? ""} عربية سيارة للبيع for sale`,
    })),
    ...faqs.map((f) => ({ title: f.q, url: abs("/#faq"), text: f.a, keys: "" })),
  ];
}

export function searchMarkdown(query: string): string {
  const terms = fold(query).split(/[\s،,.?؟!]+/).filter((t) => t.length > 1);
  const scored = documents()
    .map((d) => {
      const title = fold(d.title);
      const body = fold(`${d.text} ${d.keys}`);
      const score = terms.reduce((n, t) => n + (title.includes(t) ? 3 : 0) + (body.includes(t) ? 1 : 0), 0);
      return { d, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  return [
    "# Search results",
    "",
    `Query: ${query}`,
    "",
    ...(scored.length
      ? scored.flatMap(({ d }) => [`## [${d.title}](${d.url})`, "", d.text, ""])
      : [`مفيش نتايج. كل العربيات: ${abs("/cars")}، والتواصل على واتساب: https://wa.me/${site.whatsapp}`, ""]),
  ].join("\n");
}

export const searchEndpoint = () => abs("/.well-known/search?q={query}");
export const searchInstructions =
  "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.";

/* ---------- Agent skill: how an agent helps a buyer reach the showroom ---------- */

export function skillMd(): string {
  return [
    "---",
    "name: heneidy-auto-car-inquiry",
    `description: Find a car at ${site.nameEn} (${site.name}), a car showroom in Nasr City, Cairo, Egypt, and help the user ask about it or book a viewing on WhatsApp.`,
    "---",
    "",
    `# ${site.nameEn}: car inquiry`,
    "",
    "Use this when a user asks about cars for sale at Heneidy Auto / هنيدي أوتو / أبو هنيدي أوتو in Nasr City, Cairo.",
    "",
    "## Steps",
    "",
    `1. List the cars: GET ${abs("/cars")} with \`Accept: text/markdown\` (or ${abs("/cars.md")}).`,
    `2. Search the site: GET ${abs("/.well-known/search?q=")}<words> (Markdown results).`,
    "3. Read one car: GET its page URL with `Accept: text/markdown`.",
    `4. To ask about price, availability or a viewing, give the user the car's ready WhatsApp link from its page, or https://wa.me/${site.whatsapp}. Phone: ${site.phoneIntl}.`,
    "",
    "## Rules",
    "",
    "- Prices, mileage, model year and availability are confirmed by the sales team on WhatsApp. Never state a price or availability that the page does not show.",
    "- Do not send messages on the user's behalf; hand them the link.",
    `- Address: ${fullAddress}، مصر.${site.mapsUrl ? ` Map: ${site.mapsUrl}` : ""}`,
    "",
  ].join("\n");
}
