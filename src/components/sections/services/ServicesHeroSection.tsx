import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import type { ServiceDetailItem } from "@/utils/servicesContent";

type ServicesHeroSectionProps = {
  eyebrow: string;
  headline: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  jumpLabel: string;
  services: Pick<ServiceDetailItem, "id" | "number" | "title" | "navLabel">[];
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ServicesHeroSection({
  eyebrow,
  headline,
  description,
  primaryCta,
  secondaryCta,
  jumpLabel,
  services,
}: ServicesHeroSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={eyebrow}
      data-drift="hero"
      className="surface-dark relative min-h-[82svh] overflow-x-clip !bg-transparent"
    >
      {/* Directional scrim matching HeroDrift so headlines stay crisp over particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(96deg,color-mix(in_srgb,var(--brand-navy)_94%,transparent)_0%,color-mix(in_srgb,var(--brand-navy)_78%,transparent)_48%,color-mix(in_srgb,var(--brand-navy)_28%,transparent)_80%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--brand-navy)] via-[color-mix(in_srgb,var(--brand-navy)_55%,transparent)] to-transparent"
      />

      <div className="relative mx-auto flex min-h-[82svh] w-[var(--container)] flex-col justify-between pb-12 pt-32 lg:pb-14 lg:pt-[17svh]">
        <div className="max-w-[56rem]">
          <BlurReveal as="div" delay={0.04} className="mb-7 inline-flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[var(--brand-electric-bright)]"
            />
            <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#b4c0dc]">
              {eyebrow}
            </span>
          </BlurReveal>

          <BlurReveal
            as="h1"
            words={headline}
            delay={0.08}
            stagger={0.035}
            duration={0.9}
            blurAmount={6}
            className="max-w-[17ch] text-balance text-[length:var(--text-display)] font-normal leading-[1.02] tracking-[-0.032em] text-foreground"
          />

          <div className="mt-9 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <BlurReveal
              as="p"
              delay={0.22}
              y={12}
              className="max-w-[39rem] text-balance text-[length:var(--text-body-lg)] font-light leading-[1.64] text-foreground/86"
            >
              {description}
            </BlurReveal>

            <BlurReveal
              delay={0.3}
              y={12}
              className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <StarButton text={primaryCta} href="#contact" className="w-full sm:w-auto" />
              <a
                href="#comparison"
                className="btn-secondary w-full bg-white/[0.02] sm:w-auto"
              >
                <span className="btn-label">{secondaryCta}</span>
              </a>
            </BlurReveal>
          </div>
        </div>

        {/* Service quick-jump architectural rail */}
        <div className="relative mt-14 lg:mt-16">
          <div aria-hidden="true" className="relative h-px w-full bg-white/12">
            <motion.div
              initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.25, ease: EASE }}
              className="brand-rule absolute inset-y-0 left-0 w-full origin-left"
            />
          </div>

          <BlurReveal delay={0.36} y={10} className="pt-6">
            <p className="mb-4 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[#9eaac6]">
              {jumpLabel}
            </p>
            <div className="grid grid-cols-1 gap-x-6 gap-y-0 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0 lg:border-t-0">
              {services.map((service, index) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className={`group flex items-center justify-between gap-4 border-b border-white/10 py-4 text-left transition-colors duration-200 hover:bg-white/[0.025] lg:border-b-0 lg:py-3 lg:pr-6 ${
                    index > 0 ? "lg:border-l lg:border-white/12 lg:pl-6" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block text-[0.6875rem] font-medium tabular-nums tracking-[0.14em] text-[var(--brand-electric-bright)]">
                      {service.number}
                    </span>
                    <span className="mt-1 block truncate font-[family-name:var(--font-heading)] text-[1.0625rem] font-normal text-foreground transition-colors group-hover:text-[var(--brand-electric-bright)]">
                      {service.navLabel}
                    </span>
                  </div>
                  <ArrowDownRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#9eaac6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[var(--brand-electric-bright)]"
                    strokeWidth={1.6}
                  />
                </a>
              ))}
            </div>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
