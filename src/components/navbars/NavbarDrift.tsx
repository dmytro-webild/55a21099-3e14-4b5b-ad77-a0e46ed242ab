"use client";

import { useRef, useState } from "react";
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
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  const renderLangSwitch = (compact = false) =>
    onLangChange ? (
      <div
        role="group"
        aria-label={langLabel}
        className={`flex items-center border border-border bg-[color-mix(in_srgb,var(--background)_70%,transparent)] ${compact ? "h-10 w-full" : "h-full"}`}
      >
        {(["en", "fr"] as const).map((code) => {
          const active = lang === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => onLangChange(code)}
              aria-pressed={active}
              className={`flex h-full cursor-pointer items-center justify-center px-2.5 text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] transition-colors duration-200 ${compact ? "flex-1" : ""} ${
                active
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {code.toUpperCase()}
            </button>
          );
        })}
      </div>
    ) : null;

  return (
    <header className={`fixed left-1/2 top-3.5 z-50 w-[var(--container)] -translate-x-1/2 ${className ?? ""}`}>
      <div
        ref={panelRef}
        className="relative border border-border bg-[color-mix(in_srgb,var(--background)_80%,transparent)] text-foreground backdrop-blur-[16px]"
      >
        <div className="flex h-[3.25rem] items-center justify-between gap-4 py-[7px] pl-4 pr-[7px]">
          <a href="#home" className="flex shrink-0 items-center gap-2.5 text-[length:var(--text-body)] focus-visible:outline-none">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={brand}
                loading="eager"
                decoding="async"
                className="h-[1.75rem] w-auto max-w-[9.5rem] object-contain"
              />
            ) : (
              <span className="font-[family-name:var(--font-heading)] text-[1.1rem] font-medium tracking-[0.08em] uppercase">
                {brand}
              </span>
            )}
          </a>

          <nav aria-label="Main" className="hidden items-center gap-6 min-[64rem]:flex xl:gap-8">
            {navItems.map((item) => (
              <a
                key={item.href + item.name}
                href={item.href}
                className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex h-full items-center gap-1.5">
            <div className="hidden h-full min-[64rem]:block">{renderLangSwitch()}</div>
            <a
              href={primaryButton.href}
              className="btn-primary hidden h-full min-h-0 gap-2 px-4 text-[length:var(--text-small)] min-[64rem]:flex"
            >
              <span>{primaryButton.text}</span>
              <span aria-hidden="true">→</span>
            </a>
            <button
              type="button"
              aria-label={open ? menuCloseLabel : menuOpenLabel}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex aspect-square h-full cursor-pointer items-center justify-center border border-border transition-colors hover:border-foreground/50 min-[64rem]:hidden"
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
            <nav aria-label="Mobile" className="flex flex-col border-t border-border px-4 pb-5 pt-2">
              {navItems.map((item) => (
                <a
                  key={item.href + item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-3.5 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-normal text-foreground transition-colors hover:text-[var(--brand-electric-bright)]"
                >
                  {item.name}
                </a>
              ))}
              {onLangChange && <div className="mt-4">{renderLangSwitch(true)}</div>}
              <a
                href={primaryButton.href}
                onClick={() => setOpen(false)}
                className="btn-primary mt-3 w-full"
              >
                <span className="btn-label">{primaryButton.text}</span>
                <span aria-hidden="true">→</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
