import { ArrowUpRight } from "lucide-react";

type FooterLink = { text: string; href: string };

type FooterDriftProps = {
  brand?: string;
  logoSrc?: string;
  note?: string;
  columns?: { title: string; links: FooterLink[] }[];
  contactColumn?: {
    title: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    montreal: string;
    toronto: string;
    socialLabel: string;
    socials: FooterLink[];
  };
  legal?: FooterLink[];
  copyright?: string;
  className?: string;
};

export default function FooterDrift({
  brand = "JOAURA",
  logoSrc,
  note = "Digital experiences, intelligent automation, and custom software engineered for growing businesses in Montréal and Toronto.",
  columns = [],
  contactColumn,
  legal = [],
  copyright = "© 2026 Joaura. All rights reserved.",
  className,
}: FooterDriftProps) {
  return (
    <footer aria-label="Footer" className={`relative pb-[var(--gutter)] pt-4 ${className ?? ""}`}>
      <div className="mx-auto w-[var(--container)] border border-border bg-[color-mix(in_srgb,var(--background)_88%,transparent)] p-6 backdrop-blur-[16px] lg:p-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.85fr_1fr_1.15fr]">
          <div className="flex flex-col gap-5">
            <a href="#home" className="inline-flex w-fit items-center gap-2.5 text-[length:var(--text-body)]">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={brand}
                  loading="lazy"
                  decoding="async"
                  className="h-[2rem] w-auto max-w-[13rem] object-contain"
                />
              ) : (
                <span className="font-[family-name:var(--font-heading)] text-[1.25rem] font-medium uppercase tracking-[0.08em]">
                  {brand}
                </span>
              )}
            </a>
            {note && (
              <p className="max-w-[22rem] text-balance text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                {note}
              </p>
            )}
            <div aria-hidden="true" className="brand-rule mt-1 h-px w-28 opacity-80" />
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 font-sans text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-foreground">
                {col.title}
              </h3>
              <ul className="grid gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
                {col.links.map((link) => (
                  <li key={link.text}>
                    <a
                      href={link.href}
                      className="transition-colors duration-200 hover:text-[var(--brand-electric-bright)]"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {contactColumn && (
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="mb-4 font-sans text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-foreground">
                  {contactColumn.title}
                </h3>
                <ul className="grid gap-2 text-[length:var(--text-small)] text-muted-foreground">
                  <li>{contactColumn.emailPlaceholder}</li>
                  <li>{contactColumn.phonePlaceholder}</li>
                  <li>{contactColumn.montreal}</li>
                  <li>{contactColumn.toronto}</li>
                </ul>
              </div>
              <div>
                <p className="mb-2.5 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {contactColumn.socialLabel}
                </p>
                <div className="flex flex-wrap gap-3">
                  {contactColumn.socials.map((social) => (
                    <a
                      key={social.text}
                      href={social.href}
                      className="inline-flex items-center gap-1 border border-border px-2.5 py-1 text-[length:var(--text-label)] text-muted-foreground transition-colors hover:border-[var(--brand-electric-bright)] hover:text-foreground"
                    >
                      <span>{social.text}</span>
                      <ArrowUpRight className="size-3" strokeWidth={1.6} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-[length:var(--text-label)] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{copyright}</p>
          {legal.length > 0 && (
            <div className="flex flex-wrap items-center gap-5">
              {legal.map((item) => (
                <a key={item.text} href={item.href} className="transition-colors hover:text-foreground">
                  {item.text}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
