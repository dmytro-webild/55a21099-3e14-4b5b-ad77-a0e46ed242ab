"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import useMenuDialog from "@/components/kit/useMenuDialog";

export type NavItem = { name: string; href: string };

type NavbarDriftProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  primaryButton?: { text: string; href: string };
  lang?: "en" | "fr";
  onLangChange?: (lang: "en" | "fr") => void;
  menuOpenLabel?: string;
  menuCloseLabel?: string;
  langLabel?: string;
  className?: string;
};

export default function NavbarDrift({
  brand = "Joaura",
  logoSrc,
  navItems = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Industries", href: "#industries" },
    { name: "Work", href: "#work" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  primaryButton = { text: "Let's Talk", href: "#contact" },
  lang = "en",
  onLangChange,
  menuOpenLabel = "Open menu",
  menuCloseLabel = "Close menu",
  langLabel = "Select language",
  className,
}: NavbarDriftProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const renderLangSwitch = (compact = false) =>
    onLangChange ? (
      <div
        role="group"
        aria-label={langLabel}
        className={`flex items-center border border-white/14 bg-white/[0.03] ${compact ? "h-11 w-full" : "h-9"}`}
      >
        {(["en", "fr"] as const).map((code) => {
          const active = lang === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => onLangChange(code)}
              aria-pressed={active}
              className={`flex h-full cursor-pointer items-center justify-center px-3 text-[0.6875rem] font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${compact ? "flex-1" : ""} ${
                active
                  ? "bg-[var(--brand-cloud)] text-[var(--brand-navy)]"
                  : "text-[#9eaac6] hover:text-[var(--brand-cloud)]"
              }`}
            >
              {code.toUpperCase()}
            </button>
          );
        })}
      </div>
    ) : null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[var(--ease-out)] ${
        scrolled || open
          ? "border-b border-white/12 bg-[color-mix(in_srgb,var(--brand-navy-deep)_92%,transparent)] backdrop-blur-xl"
          : "border-b border-white/[0.06] bg-[color-mix(in_srgb,var(--brand-navy)_48%,transparent)] backdrop-blur-md"
      } ${className ?? ""}`}
    >
      <div ref={panelRef} className="mx-auto w-[var(--container)]">
        <div className="flex h-[4.5rem] items-center justify-between gap-6">
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 text-[var(--brand-cloud)] focus-visible:outline-none"
          >
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={brand}
                loading="eager"
                decoding="async"
                className="h-[1.75rem] w-auto max-w-[9.5rem] object-contain"
              />
            ) : (
              <span className="font-[family-name:var(--font-heading)] text-[1.125rem] font-medium uppercase tracking-[0.12em]">
                {brand}
              </span>
            )}
          </a>

          <nav aria-label="Main" className="hidden items-center gap-7 min-[64rem]:flex xl:gap-9">
            {navItems.map((item) => (
              <a
                key={item.href + item.name}
                href={item.href}
                className="group relative whitespace-nowrap py-1 text-[0.8125rem] font-normal tracking-[0.02em] text-[#a9b4cf] transition-colors duration-200 hover:text-[var(--brand-cloud)] focus-visible:text-[var(--brand-cloud)] focus-visible:outline-none"
              >
                {item.name}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[var(--brand-electric-bright)] transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden min-[64rem]:block">{renderLangSwitch()}</div>
            <a
              href={primaryButton.href}
              className="group hidden h-9 items-center gap-2 bg-[var(--brand-electric)] px-4 text-[0.8125rem] font-medium text-[var(--brand-cloud)] transition-all duration-200 hover:bg-[#1d4ed8] focus-visible:outline-none min-[64rem]:inline-flex"
            >
              <span>{primaryButton.text}</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </a>
            <button
              type="button"
              aria-label={open ? menuCloseLabel : menuOpenLabel}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex size-10 cursor-pointer items-center justify-center border border-white/15 text-[var(--brand-cloud)] transition-colors hover:border-white/40 min-[64rem]:hidden"
            >
              <div
                aria-hidden="true"
                className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3.5px]"}`}
              />
              <div
                aria-hidden="true"
                className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3.5px]"}`}
              />
            </button>
          </div>
        </div>

        <div
          className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] min-[64rem]:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          inert={!open}
        >
          <div className="overflow-hidden">
            <nav aria-label="Mobile" className="flex flex-col border-t border-white/10 pb-6 pt-2">
              {navItems.map((item, i) => (
                <a
                  key={item.href + item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-white/10 py-4 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-normal text-[var(--brand-cloud)] transition-colors hover:text-[var(--brand-electric-bright)]"
                >
                  <span>{item.name}</span>
                  <span className="font-sans text-[0.6875rem] tabular-nums tracking-[0.14em] text-[#8d9ab8]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>
              ))}
              {onLangChange && <div className="mt-5">{renderLangSwitch(true)}</div>}
              <a
                href={primaryButton.href}
                onClick={() => setOpen(false)}
                className="btn-primary mt-3 w-full"
              >
                <span className="btn-label">{primaryButton.text}</span>
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
