import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

type ClosingCtaBandProps = {
  sectionNumber?: string;
  surface?: "light" | "dark";
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
};

const isInternalRoute = (href: string) => href.startsWith("/") && !href.startsWith("/#");

export default function ClosingCtaBand({
  sectionNumber,
  surface = "light",
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: ClosingCtaBandProps) {
  const isDark = surface === "dark";

  return (
    <section
      aria-label={eyebrow}
      data-drift={isDark ? "stars" : "model"}
      className={`${isDark ? "surface-dark border-t border-border" : "surface-light border-t border-border"} relative py-[var(--section-space)]`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-5">
            <BlurReveal as="div" className="flex items-center gap-3">
              {sectionNumber && (
                <>
                  <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                    {sectionNumber}
                  </span>
                  <span aria-hidden="true" className="h-px w-6 bg-border" />
                </>
              )}
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {eyebrow}
              </p>
            </BlurReveal>

            <BlurReveal
              as="h2"
              words={title}
              delay={0.05}
              className="max-w-[18ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06]"
            />

            <BlurReveal
              as="p"
              delay={0.14}
              className="max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground"
            >
              {description}
            </BlurReveal>
          </div>

          <BlurReveal
            delay={0.2}
            className="flex flex-col gap-3 sm:flex-row sm:items-center lg:justify-end"
          >
            {isInternalRoute(primaryCta.href) ? (
              <Link to={primaryCta.href} className="btn-primary group w-full sm:w-auto">
                <span>{primaryCta.text}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            ) : (
              <a href={primaryCta.href} className="btn-primary group w-full sm:w-auto">
                <span>{primaryCta.text}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
            )}

            {secondaryCta &&
              (isInternalRoute(secondaryCta.href) ? (
                <Link to={secondaryCta.href} className="btn-secondary w-full sm:w-auto">
                  <span className="btn-label">{secondaryCta.text}</span>
                </Link>
              ) : (
                <a href={secondaryCta.href} className="btn-secondary w-full sm:w-auto">
                  <span className="btn-label">{secondaryCta.text}</span>
                </a>
              ))}
          </BlurReveal>
        </div>

        <div aria-hidden="true" className="brand-rule mt-14 h-px w-full opacity-70 lg:mt-16" />
      </div>
    </section>
  );
}
