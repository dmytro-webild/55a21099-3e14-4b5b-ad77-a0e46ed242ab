import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { Link } from "react-router-dom";
import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";

export type HeroJumpItem = {
  number: string;
  label: string;
  href: string;
};

type SubpageHeroSectionProps = {
  eyebrow: string;
  headline: string;
  description: string;
  primaryCta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  railLabel?: string;
  railItems?: HeroJumpItem[];
  highlights?: { label: string; value: string }[];
  minHeightClass?: string;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const isInternalRoute = (href: string) => href.startsWith("/") && !href.startsWith("/#");

export default function SubpageHeroSection({
  eyebrow,
  headline,
  description,
  primaryCta,
  secondaryCta,
  railLabel,
  railItems,
  highlights,
  minHeightClass = "min-h-[72svh]",
}: SubpageHeroSectionProps) {
  const reduce = useReducedMotion();
  const hasRail = Boolean((railItems && railItems.length > 0) || (highlights && highlights.length > 0));

  return (
    <section
      aria-label={eyebrow}
      data-drift="hero"
      className={`surface-dark relative overflow-x-clip !bg-transparent ${minHeightClass}`}
    >
      {/* Directional scrim matching HeroDrift and ServicesHeroSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(96deg,color-mix(in_srgb,var(--brand-navy)_94%,transparent)_0%,color-mix(in_srgb,var(--brand-navy)_80%,transparent)_48%,color-mix(in_srgb,var(--brand-navy)_30%,transparent)_80%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--brand-navy)] via-[color-mix(in_srgb,var(--brand-navy)_55%,transparent)] to-transparent"
      />

      <div
        className={`relative mx-auto flex w-[var(--container)] flex-col justify-between pb-12 pt-32 lg:pb-14 lg:pt-[16svh] ${minHeightClass}`}
      >
        <div className="max-w-[58rem]">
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
            stagger={0.032}
            duration={0.9}
            blurAmount={6}
            className="max-w-[18ch] text-balance text-[length:var(--text-display)] font-normal leading-[1.02] tracking-[-0.032em] text-foreground"
          />

          <div className="mt-9 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <BlurReveal
              as="p"
              delay={0.22}
              y={12}
              className="max-w-[40rem] text-balance text-[length:var(--text-body-lg)] font-light leading-[1.64] text-foreground/86"
            >
              {description}
            </BlurReveal>

            {(primaryCta || secondaryCta) && (
              <BlurReveal
                delay={0.3}
                y={12}
                className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
              >
                {primaryCta && (
                  <StarButton
                    text={primaryCta.text}
                    href={primaryCta.href}
                    className="w-full sm:w-auto"
                  />
                )}
                {secondaryCta &&
                  (isInternalRoute(secondaryCta.href) ? (
                    <Link
                      to={secondaryCta.href}
                      className="btn-secondary w-full bg-white/[0.02] sm:w-auto"
                    >
                      <span className="btn-label">{secondaryCta.text}</span>
                    </Link>
                  ) : (
                    <a
                      href={secondaryCta.href}
                      className="btn-secondary w-full bg-white/[0.02] sm:w-auto"
                    >
                      <span className="btn-label">{secondaryCta.text}</span>
                    </a>
                  ))}
              </BlurReveal>
            )}
          </div>
        </div>

        {hasRail && (
          <div className="relative mt-14 lg:mt-16">
            <div aria-hidden="true" className="relative h-px w-full bg-white/12">
              <motion.div
                initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.25, ease: EASE }}
                className="brand-rule absolute inset-y-0 left-0 w-full origin-left"
              />
            </div>

            {railItems && railItems.length > 0 && (
              <BlurReveal delay={0.36} y={10} className="pt-6">
                {railLabel && (
                  <p className="mb-4 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[#9eaac6]">
                    {railLabel}
                  </p>
                )}
                <div className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:border-t-0">
                  {railItems.map((item, index) => (
                    <a
                      key={item.href + item.label}
                      href={item.href}
                      className={`group flex items-center justify-between gap-4 border-b border-white/10 py-3.5 text-left transition-colors duration-200 hover:bg-white/[0.025] lg:py-3 lg:pr-6 ${
                        index % 4 !== 0 ? "lg:border-l lg:border-white/12 lg:pl-6" : ""
                      } ${index < 4 && railItems.length > 4 ? "lg:border-b lg:border-white/10" : "lg:border-b-0"}`}
                    >
                      <div className="min-w-0">
                        <span className="block text-[0.6875rem] font-medium tabular-nums tracking-[0.14em] text-[var(--brand-electric-bright)]">
                          {item.number}
                        </span>
                        <span className="mt-0.5 block truncate font-[family-name:var(--font-heading)] text-[1rem] font-normal text-foreground transition-colors group-hover:text-[var(--brand-electric-bright)]">
                          {item.label}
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
            )}

            {highlights && highlights.length > 0 && (
              <BlurReveal delay={0.36} y={10} className="pt-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-0">
                  {highlights.map((item, index) => (
                    <div
                      key={item.label}
                      className={`${
                        index > 0 ? "lg:border-l lg:border-white/12 lg:pl-8" : ""
                      } lg:pr-8`}
                    >
                      <p className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[#9eaac6]">
                        {item.label}
                      </p>
                      <p className="mt-1.5 font-[family-name:var(--font-heading)] text-[1.125rem] font-normal text-foreground">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </BlurReveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
