import { ChevronLeft, ChevronRight } from "lucide-react";

/** RTL arrows: "previous" points right, "next" points left. */
export function CarouselArrows({
  onPrev,
  onNext,
  canPrev,
  canNext,
  label,
  className = "",
  tone = "dark",
}: {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  label: string;
  className?: string;
  tone?: "dark" | "glass";
}) {
  const btn =
    tone === "glass"
      ? "grid size-12 place-items-center rounded-full bg-ink/55 text-paper backdrop-blur-md transition-colors hover:bg-gold-grad hover:text-on-gold disabled:pointer-events-none disabled:opacity-0"
      : "btn-onyx grid size-12 place-items-center rounded-full transition-colors hover:border-gold hover:bg-gold-grad hover:text-on-gold disabled:pointer-events-none disabled:opacity-30";
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button type="button" onClick={onPrev} disabled={!canPrev} aria-label={`${label} السابقة`} className={btn}>
        <ChevronRight size={20} />
      </button>
      <button type="button" onClick={onNext} disabled={!canNext} aria-label={`${label} التالية`} className={btn}>
        <ChevronLeft size={20} />
      </button>
    </div>
  );
}
