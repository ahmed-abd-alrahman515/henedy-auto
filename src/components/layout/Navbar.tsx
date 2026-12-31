"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/config/site";
import { defaultMessage, whatsappLink } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { socialLinks } from "@/components/ui/socialLinks";

/** alwaysSolid: inner pages have no dark hero under the header, so it never goes transparent */
export function Navbar({ alwaysSolid = false }: { alwaysSolid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = alwaysSolid || scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        solid ? "border-b border-line bg-ink/80 backdrop-blur-md" : "theme-dark border-b border-transparent bg-transparent"
      }`}
    >
      <span aria-hidden className="scroll-progress bg-gold-grad absolute inset-x-0 bottom-0 h-0.5" />
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link href="/#home" onClick={() => setOpen(false)}>
          <Logo priority />
        </Link>

        <nav aria-label="الأقسام" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.95rem] whitespace-nowrap text-paper/80 xl:gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="relative py-2 transition-colors hover:text-paper">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={whatsappLink(defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("gold", "md", "max-sm:hidden")}
          >
            <WhatsAppIcon size={18} />
            <span>واتساب</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            className="btn-onyx grid size-11 place-items-center rounded-full lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
          <div id="mobile-menu" className="drop h-[calc(100svh-4.5rem)] overflow-y-auto bg-ink lg:hidden">
            <nav aria-label="القائمة" className="flex h-full flex-col px-5 pt-6 pb-10 sm:px-8">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <li
                    key={item.href}
                    style={{ animationDelay: `${0.05 + i * 0.05}s` }}
                    className="rise border-b border-line [animation-duration:0.45s]"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-5 font-display text-2xl font-bold"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <a
                  href={whatsappLink(defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("gold", "lg", "w-full")}
                >
                  <WhatsAppIcon size={20} />
                  <span>تواصل عبر واتساب</span>
                </a>
                <a href={`tel:${site.phone}`} className={buttonClass("outline", "lg", "w-full")}>
                  <Phone size={18} />
                  <span dir="ltr">{site.phoneDisplay}</span>
                </a>
                <div className="mt-4 flex items-center justify-center gap-4 text-paper/70">
                  {socialLinks.slice(1).map(({ href, label, Icon }) =>
                    href ? (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="p-2 hover:text-accent">
                        <Icon size={22} />
                      </a>
                    ) : (
                      <span key={label} className="flex items-center gap-1.5 p-2 text-sm text-paper/45">
                        <Icon size={20} aria-hidden />
                        <span>{label} قريبًا</span>
                      </span>
                    ),
                  )}
                </div>
              </div>
            </nav>
          </div>
      )}
    </header>
  );
}
