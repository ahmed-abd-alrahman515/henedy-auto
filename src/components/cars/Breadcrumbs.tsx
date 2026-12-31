import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="مسار الصفحة">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-paper/65">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronLeft size={14} aria-hidden className="text-paper/40" />}
            {it.href ? (
              <Link href={it.href} className="transition-colors hover:text-accent">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-paper">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
