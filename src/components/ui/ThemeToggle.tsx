"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { THEME_KEY, themeColor } from "@/lib/theme";

function setThemeColor(theme: keyof typeof themeColor) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor[theme]);
}

/**
 * Switches <html data-theme>. The icons are swapped by CSS (.when-dark / .when-light),
 * so the server markup never depends on the stored choice.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  // the head script may run before <meta name="theme-color"> exists
  useEffect(() => setThemeColor(document.documentElement.dataset.theme === "light" ? "light" : "dark"), []);

  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    setThemeColor(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`btn-onyx grid size-11 place-items-center rounded-full transition-colors hover:text-gold-light ${className}`}
    >
      <span className="when-dark">
        <Sun size={19} aria-hidden />
        <span className="sr-only">التبديل للوضع الفاتح</span>
      </span>
      <span className="when-light">
        <Moon size={19} aria-hidden />
        <span className="sr-only">التبديل للوضع الداكن</span>
      </span>
    </button>
  );
}
