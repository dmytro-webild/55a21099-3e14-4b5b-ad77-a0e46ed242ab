import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

type FooterLink = { text: string; href: string };

const isRouteHref = (href: string) => href.startsWith("/");

type FooterDriftProps = {
  brand?: string;
  logoSrc?: string;
  note?: string;
  columns?: { title: string; links: FooterLink[] }[];
  contactColumn?: {
    title: string;
    montreal: string;
    toronto: string;
    languages?: string;
    ctaLink?: FooterLink;
    socialLabel?: string;
    socials?: FooterLink[];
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
    <footer
      aria-label="Footer"
      className={`surface-dark relative border-t border-white/10 !bg-[var(--brand-navy-deep)] pt-16 pb-10 lg:pt-20 lg:pb-12 ${className ?? ""}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.85fr_1fr_1.15fr] lg:gap-10">
          <div className="flex flex-col gap-6">
            <Link to="/" className="inline-flex w-fit items-center gap-2.5 text-foreground">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={brand}
                  loading="lazy"
                  decoding="async"
                  className="h-[2rem] w-auto max-w-[13rem] object-contain"
                />
              ) : (
                <span className="font-[family-name:var(--font-heading)] text-[1.25rem] font-medium uppercase tracking-[0.12em]">
                  {brand}
                </span>
              )}
            </Link>
            {note && (
              <p className="max-w-[23rem] text-balance text-[length:var(--text-small)] leading-[1.65] text-muted-foreground">
                {note}
              </p>
            )}
            <div aria-hidden="true" className="brand-rule h-px w-28 opacity-80" />
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-5 font-sans text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                {col.title}
              </h3>
              <ul className="grid gap-3 text-[length:var(--text-small)] text-muted-foreground">
                {col.links.map((link) => (
                  <li key={link.text}>
                    {isRouteHref(link.href) ? (
                      <Link
                        to={link.href}
                        className="transition-colors duration-200 hover:text-[var(--brand-electric-bright)]"
                      >
                        {link.text}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="transition-colors duration-200 hover:text-[var(--brand-electric-bright)]"
                      >
                        {link.text}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {contactColumn && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="mb-5 font-sans text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                  {contactColumn.title}
                </h3>
                <ul className="grid gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
                  <li>{contactColumn.montreal}</li>
                  <li>{contactColumn.toronto}</li>
                  {contactColumn.languages && <li>{contactColumn.languages}</li>}
                </ul>
              </div>
              {contactColumn.ctaLink && (
                <div>
                  <Link
                    to={contactColumn.ctaLink.href}
                    className="inline-flex items-center gap-1.5 border border-white/16 px-4 py-2 text-[0.8125rem] font-medium text-foreground transition-colors duration-200 hover:border-[var(--brand-electric-bright)] hover:text-[var(--brand-electric-bright)]"
                  >
                    <span>{contactColumn.ctaLink.text}</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.6} />
                  </Link>
                </div>
              )}
              {contactColumn.socials && contactColumn.socials.length > 0 && (
                <div>
                  {contactColumn.socialLabel && (
                    <p className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {contactColumn.socialLabel}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {contactColumn.socials.map((social) =>
                      isRouteHref(social.href) ? (
                        <Link
                          key={social.text}
                          to={social.href}
                          className="inline-flex items-center gap-1.5 border border-white/14 px-3 py-1.5 text-[0.75rem] text-muted-foreground transition-colors duration-200 hover:border-[var(--brand-electric-bright)] hover:text-foreground"
                        >
                          <span>{social.text}</span>
                          <ArrowUpRight className="size-3" strokeWidth={1.6} />
                        </Link>
                      ) : (
                        <a
                          key={social.text}
                          href={social.href}
                          className="inline-flex items-center gap-1.5 border border-white/14 px-3 py-1.5 text-[0.75rem] text-muted-foreground transition-colors duration-200 hover:border-[var(--brand-electric-bright)] hover:text-foreground"
                        >
                          <span>{social.text}</span>
                          <ArrowUpRight className="size-3" strokeWidth={1.6} />
                        </a>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-[0.75rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{copyright}</p>
          {legal.length > 0 && (
            <div className="flex flex-wrap items-center gap-6">
              {legal.map((item) =>
                isRouteHref(item.href) ? (
                  <Link
                    key={item.text}
                    to={item.href}
                    className="transition-colors duration-200 hover:text-foreground"
                  >
                    {item.text}
                  </Link>
                ) : (
                  <a
                    key={item.text}
                    href={item.href}
                    className="transition-colors duration-200 hover:text-foreground"
                  >
                    {item.text}
                  </a>
                ),
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
