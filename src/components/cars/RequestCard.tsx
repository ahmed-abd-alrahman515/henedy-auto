import { Search } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

/** Full-width band after a car grid: the visitor tells sales what car and budget they want. */
export function RequestCard() {
  return (
    <article className="card-lux relative isolate flex w-full flex-col gap-6 overflow-hidden rounded-3xl p-7 sm:p-9 md:flex-row md:items-center md:justify-between">
      <span
        aria-hidden
        className="absolute -top-32 right-1/4 -z-10 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(201_154_68/0.2),transparent)]"
      />
      <div className="flex items-start gap-5">
        <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-gold-grad text-on-gold">
          <Search size={24} />
        </span>
        <div>
          <h3 className="font-display text-2xl leading-snug font-bold">مش لاقي الموديل اللي في بالك؟</h3>
          <p className="mt-2 max-w-[38rem] text-[0.95rem] leading-relaxed text-paper/70">
            ابعت لنا الموديل اللي بتدور عليه والميزانية التقريبية، ونعرّفك على أقرب الاختيارات المتاحة عندنا.
          </p>
        </div>
      </div>
      {/* plain <a> on purpose: the form listens for the native hashchange, which client-side Link navigation does not fire */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/#request" className={buttonClass("gold", "lg", "shrink-0 max-md:w-full")}>
        قول لنا بتدور على إيه
      </a>
    </article>
  );
}
