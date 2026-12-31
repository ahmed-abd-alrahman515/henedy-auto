"use client";

import { AlertCircle, ShieldCheck } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/config/site";
import { cars } from "@/data/cars";
import { carLabel, requestMessage, visitMessage, whatsappLink } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

const topics = [
  { id: "car", label: "استفسار عن عربية" },
  { id: "visit", label: "ميعاد معاينة" },
  { id: "request", label: "اطلب عربية" },
  { id: "other", label: "سؤال تاني" },
] as const;
export type Topic = (typeof topics)[number]["id"];

type Field = "name" | "message" | "car" | "day" | "model" | "budget";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

/** Fields each topic asks for, in order. Name is optional everywhere. */
const fieldsFor: Record<Topic, Field[]> = {
  car: ["message", "name"],
  visit: ["car", "day", "name"],
  request: ["model", "budget", "name"],
  other: ["message", "name"],
};

const MAX_MESSAGE = 800;
const OTHER_CAR = "other";

function validate(v: Values, topic: Topic): Errors {
  const e: Errors = {};
  const need = fieldsFor[topic];
  if (v.name.trim().length > 60) e.name = "الاسم أطول من 60 حرف.";
  if (need.includes("message")) {
    const m = v.message.trim();
    if (!m) e.message = "اكتب سؤالك.";
    else if (m.length < 6) e.message = "اكتب سؤالك بتفصيل أكتر شوية.";
    else if (m.length > MAX_MESSAGE) e.message = `الرسالة أطول من ${MAX_MESSAGE} حرف.`;
  }
  if (need.includes("car") && !v.car) e.car = "اختار العربية اللي عايز تعاينها.";
  if (need.includes("day") && !v.day) e.day = "اختار اليوم اللي يناسبك.";
  if (need.includes("model") && v.model.trim().length < 2) e.model = "اكتب الموديل اللي بتدور عليه.";
  if (need.includes("budget") && v.budget && !/^[\d٠-٩,.\s]+$/.test(v.budget.trim())) e.budget = "اكتب الميزانية بالأرقام بس.";
  return e;
}

const dayText = (iso: string) =>
  new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${iso}T12:00:00`));

function buildMessage(v: Values, topic: Topic) {
  let body: string;
  if (topic === "visit") {
    const car = cars.find((c) => c.slug === v.car);
    body = visitMessage(car ? carLabel(car) : "عربية من المعروضة عندكم", dayText(v.day));
  } else if (topic === "request") {
    body = requestMessage(v.model.trim(), v.budget.trim() || undefined);
  } else {
    body = `السلام عليكم،\n${v.message.trim()}`;
  }
  const name = v.name.trim();
  return [body, name ? `الاسم: ${name}` : "", `(من موقع ${site.name})`].filter(Boolean).join("\n");
}

const control =
  "w-full rounded-xl border bg-coal px-4 text-base text-paper transition-[border-color,box-shadow] duration-200 placeholder:text-paper/60 focus:outline-none focus-visible:outline-none focus:ring-4";

type Props = {
  /** Topic selected on load */
  defaultTopic?: Topic;
  /** Car slug preselected for a viewing */
  defaultCar?: string;
  title?: string;
  /** Home page: /#request and /#visit pick that topic and scroll to the form */
  listenHash?: boolean;
};

/** Short form: pick a topic, fill one or two fields, and WhatsApp opens with the message ready. */
export function ContactForm({ defaultTopic = "car", defaultCar = "", title = "جهّز رسالتك على واتساب", listenHash = false }: Props) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [topic, setTopic] = useState<Topic>(defaultTopic);
  const [values, setValues] = useState<Values>({ name: "", message: "", car: defaultCar, day: "", model: "", budget: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [opened, setOpened] = useState<string | null>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date();
    setToday(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }, []);

  useEffect(() => {
    if (!listenHash) return;
    const onHash = () => {
      const h = window.location.hash.slice(1);
      if (h !== "request" && h !== "visit") return;
      setTopic(h);
      setErrors({});
      setSubmitted(false);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      form.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      window.setTimeout(() => form.current?.querySelector<HTMLElement>("[data-first]")?.focus({ preventScroll: true }), reduce ? 0 : 600);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [listenHash]);

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [f]: e.target.value };
    setValues(next);
    if (submitted) setErrors(validate(next, topic));
    setOpened(null);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(values, topic);
    setErrors(errs);
    setSubmitted(true);
    const first = fieldsFor[topic].find((f) => errs[f]);
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    const link = whatsappLink(buildMessage(values, topic));
    // opened synchronously inside the submit handler so popup blockers allow it
    window.open(link, "_blank", "noopener,noreferrer");
    setOpened(link);
  };

  const cls = (f: Field) =>
    `${control} ${errors[f] ? "border-danger focus:ring-danger/15" : "border-line hover:border-paper/25 focus:border-accent focus:ring-gold/15"}`;

  const props = (f: Field, first: boolean) => ({
    id: `${id}-${f}`,
    name: f,
    value: values[f],
    onChange: set(f),
    "data-first": first || undefined,
    "aria-invalid": !!errors[f],
    "aria-describedby": errors[f] ? `${id}-${f}-err` : undefined,
  });

  const label = (f: Field, text: string, optional = false) => (
    <label htmlFor={`${id}-${f}`} className="mb-2 block text-sm font-medium text-paper/80">
      {text}
      {optional && <span className="ms-1.5 font-normal text-paper/60">(اختياري)</span>}
    </label>
  );

  const err = (f: Field) =>
    errors[f] ? (
      <p id={`${id}-${f}-err`} className="mt-2 flex items-start gap-1.5 text-sm text-danger">
        <AlertCircle size={15} className="mt-1 shrink-0" aria-hidden />
        {errors[f]}
      </p>
    ) : null;

  const render = (f: Field, i: number) => {
    const first = i === 0;
    let el: React.ReactNode;
    switch (f) {
      case "message":
        el = (
          <>
            {label(f, "حابب تعرف إيه؟")}
            <textarea
              {...props(f, first)}
              rows={3}
              maxLength={MAX_MESSAGE}
              placeholder={topic === "car" ? "مثلاً، هل الفورتشنر السوداء متاحة للمعاينة بكرة؟" : "اكتب سؤالك هنا…"}
              className={`${cls(f)} resize-none py-3 leading-relaxed`}
            />
          </>
        );
        break;
      case "car":
        el = (
          <>
            {label(f, "العربية")}
            <select {...props(f, first)} className={`${cls(f)} h-12`}>
              <option value="">اختار العربية</option>
              {cars
                .filter((c) => c.status !== "unavailable")
                .map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {carLabel(c)}
                  </option>
                ))}
              <option value={OTHER_CAR}>عربية تانية من المعرض</option>
            </select>
          </>
        );
        break;
      case "day":
        el = (
          <>
            {label(f, "اليوم المناسب ليك")}
            <input {...props(f, first)} type="date" min={today || undefined} className={`${cls(f)} h-12`} />
          </>
        );
        break;
      case "model":
        el = (
          <>
            {label(f, "العربية اللي بتدور عليها")}
            <input {...props(f, first)} type="text" maxLength={80} placeholder="مثلاً: تويوتا فورتشنر 2020" className={`${cls(f)} h-12`} />
          </>
        );
        break;
      case "budget":
        el = (
          <>
            {label(f, "الميزانية بالجنيه", true)}
            <input {...props(f, first)} type="text" inputMode="numeric" maxLength={20} placeholder="مثلاً: 1,500,000" className={`${cls(f)} h-12`} />
          </>
        );
        break;
      case "name":
        el = (
          <>
            {label(f, "اسمك", true)}
            <input {...props(f, first)} type="text" autoComplete="name" maxLength={80} placeholder="اسمك" className={`${cls(f)} h-12`} />
          </>
        );
        break;
    }
    return (
      <div key={f} className={f === "name" || f === "message" ? "@md:col-span-2" : ""}>
        {el}
        {err(f)}
      </div>
    );
  };

  return (
    <form
      ref={form}
      id="contact-form"
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={`${id}-title`}
      className="@container flex h-full scroll-mt-28 flex-col p-6 sm:p-8"
    >
      <h3 id={`${id}-title`} className="font-display text-2xl font-bold">
        {title}
      </h3>
      <p className="mt-1.5 text-paper/65">راجع الرسالة واضغط إرسال في واتساب. فريق المبيعات هيأكد معاك.</p>

      <fieldset className="mt-6">
        <legend className="sr-only">بتسأل عن إيه؟</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <label
              key={t.id}
              className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm text-paper/80 transition-colors select-none hover:border-paper/30 has-checked:border-transparent has-checked:bg-gold-grad has-checked:text-on-gold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input
                type="radio"
                name="topic"
                value={t.id}
                checked={topic === t.id}
                onChange={() => {
                  setTopic(t.id);
                  setErrors(submitted ? validate(values, t.id) : {});
                  setOpened(null);
                }}
                className="sr-only"
              />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4 @md:grid-cols-2">{fieldsFor[topic].map(render)}</div>

      <button type="submit" className={buttonClass("gold", "lg", "mt-6 w-full")}>
        <WhatsAppIcon size={20} />
        <span>افتح الرسالة في واتساب</span>
      </button>

      <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-paper/65">
        <ShieldCheck size={14} className="shrink-0 text-accent" aria-hidden />
        الموقع مش بيحفظ بياناتك. الرسالة بتتبعت من واتساب بتاعك.
      </p>

      <p role="status" aria-live="polite" className="mt-2 text-center text-sm text-paper/75">
        {opened && (
          <>
            واتساب ما فتحش؟{" "}
            <a href={opened} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
              افتحه من هنا
            </a>{" "}
            أو اتصل بالمبيعات على{" "}
            <a href={`tel:${site.phone}`} dir="ltr" className="text-accent underline underline-offset-4">
              {site.phoneDisplay}
            </a>
          </>
        )}
      </p>
    </form>
  );
}
