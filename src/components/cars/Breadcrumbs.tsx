import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { site } from "@/config/site";

/** Visible breadcrumb trail plus matching BreadcrumbList JSON-LD (once the domain is set). */
export function Breadcrumbs({ items, path }: { items: { href?: string; label: string }[]; path: string }) {
  const jsonLd = site.url && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      item: `${site.url}${it.href ?? path}`,
    })),
  };

  return (
    <nav aria-label="مسار الصفحة">
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      )}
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
