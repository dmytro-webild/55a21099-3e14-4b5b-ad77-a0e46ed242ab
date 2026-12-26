import { ArrowRight, ArrowUpRight } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import ServiceShowcaseVisual from "@/components/sections/services/ServiceShowcaseVisual";
import type { ServiceDetailItem } from "@/utils/servicesContent";

type ServiceDetailSectionProps = {
  service: ServiceDetailItem;
  surface: "dark" | "light";
  driftRole: "stars" | "model" | "galaxy";
  reverse?: boolean;
  lang: "en" | "fr";
  onSelectService?: (option: string) => void;
};

export default function ServiceDetailSection({
  service,
  surface,
  driftRole,
  reverse = false,
  lang,
  onSelectService,
}: ServiceDetailSectionProps) {
  const isDark = surface === "dark";
  const accentText =
    service.number === "02" || service.number === "04"
      ? "text-[var(--brand-violet-ink)]"
      : "text-[var(--brand-accent-ink)]";
  const accentDot =
    service.number === "02" || service.number === "04"
      ? "bg-[var(--brand-violet-ink)]"
      : "bg-[var(--brand-accent-ink)]";

  return (
    <section
      data-drift={driftRole}
      aria-label={service.title}
      className={`${isDark ? "surface-dark border-t border-border" : "surface-light"} relative py-[var(--section-space)]`}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
        {/* Header Row + Visual Showcase */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div className={`flex flex-col gap-6 ${reverse ? "lg:order-2" : ""}`}>
            <BlurReveal as="div" className="flex items-center gap-3">
              <span
                className={`text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] ${accentText}`}
              >
                {service.number}
              </span>
              <span aria-hidden="true" className="h-px w-6 bg-border" />
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {service.eyebrow}
              </p>
            </BlurReveal>

            <BlurReveal
              as="h2"
              words={service.title}
              delay={0.04}
              className="max-w-[16ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06]"
            />

            <BlurReveal
              as="p"
              delay={0.1}
              className="max-w-[38rem] text-balance text-[length:var(--text-body-lg)] font-normal leading-[1.6] text-foreground"
            >
              {service.summary}
            </BlurReveal>

            <BlurReveal
              as="p"
              delay={0.14}
              className="max-w-[38rem] text-[length:var(--text-body)] leading-[1.7] text-muted-foreground"
            >
              {service.explanation}
            </BlurReveal>

            <BlurReveal delay={0.18} className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="#contact"
                onClick={() => onSelectService?.(service.ctaServiceOption)}
                className="btn-primary group"
              >
                <span className="btn-label">{service.ctaText}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
              <a
                href="#comparison"
                className="btn-link text-muted-foreground"
              >
                <span>{lang === "fr" ? "Comparer les services" : "Compare services"}</span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.6} />
              </a>
            </BlurReveal>
          </div>

          <BlurReveal
            delay={0.12}
            className={reverse ? "lg:order-1" : ""}
          >
            <ServiceShowcaseVisual id={service.id} surface={surface} lang={lang} />
          </BlurReveal>
        </div>

        <div aria-hidden="true" className="brand-rule h-px w-full opacity-55" />

        {/* Structured Details: Problems Solved + Key Capabilities */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
          <BlurReveal delay={0.06} className="flex flex-col gap-5">
            <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
              {service.problemsTitle}
            </h3>
            <ul className="flex flex-col border-t border-border">
              {service.problems.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-3.5 border-b border-border py-4 text-[length:var(--text-body)] leading-[1.6] text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2.5 h-px w-4 shrink-0 ${accentDot}`}
                  />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </BlurReveal>

          <BlurReveal delay={0.12} className="flex flex-col gap-5 lg:border-l lg:border-border lg:pl-14">
            <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
              {service.capabilitiesTitle}
            </h3>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-0 border-t border-border sm:grid-cols-2">
              {service.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 border-b border-border py-4 text-[length:var(--text-small)] leading-[1.58] text-foreground/88"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2 size-1.5 shrink-0 ${accentDot}`}
                  />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </BlurReveal>
        </div>

        {/* Practical Examples Rail */}
        <BlurReveal delay={0.1} className="flex flex-col gap-6 pt-2">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-4">
            <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
              {service.examplesTitle}
            </h3>
            <span className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
              {service.examplesNote}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0">
            {service.examples.map((example, index) => (
              <div
                key={example.label}
                className={`flex flex-col gap-3 ${
                  index > 0 ? "md:border-l md:border-border md:pl-8" : ""
                } ${index < service.examples.length - 1 ? "md:pr-8" : ""}`}
              >
                <span
                  className={`text-[0.6875rem] font-medium tabular-nums tracking-[0.14em] ${accentText}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-normal leading-[1.2] text-foreground">
                  {example.label}
                </h4>
                <p className="text-[length:var(--text-small)] leading-[1.65] text-muted-foreground">
                  {example.description}
                </p>
              </div>
            ))}
          </div>
        </BlurReveal>
      </div>
    </section>
  );
}
