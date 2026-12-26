import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";

type HeroDriftProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  tags?: string[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  scrollCue?: string;
  locationLine?: string;
  introDelay?: number;
  className?: string;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HERO_MODEL_POSES = JSON.stringify([
  { at: 0.5, ry: -20, rx: 6, rz: 0, scale: 0.92, opacity: 1 },
  { at: 0.9, ry: 12, rx: 2, rz: 0, scale: 0.86, opacity: 0 },
]);

export default function HeroDrift({
  eyebrow,
  title = "Smarter businesses start with intelligent technology.",
  description = "We help businesses move forward through premium digital experiences, intelligent automation and technology designed around the way they work.",
  tags = ["Web Experiences", "E-Commerce", "AI Automation", "Custom Software"],
  primaryButton = { text: "Start a Project", href: "/contact" },
  secondaryButton = { text: "Explore Our Services", href: "/services" },
  scrollCue,
  locationLine,
  introDelay = 0,
  className,
}: HeroDriftProps) {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Hero"
      data-drift="none"
      data-model={HERO_MODEL_POSES}
      className={`surface-dark relative min-h-[100svh] overflow-x-clip !bg-transparent ${className ?? ""}`}
    >
      {/* Subtle Electric Blue / Violet atmospheric depth behind the particle lattice */}
      <div aria-hidden="true" className="hero-atmosphere pointer-events-none absolute inset-0" />
      {/* Clean directional scrim so the headline stays razor-sharp against the particle lattice */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(96deg,color-mix(in_srgb,var(--brand-navy)_92%,transparent)_0%,color-mix(in_srgb,var(--brand-navy)_74%,transparent)_46%,color-mix(in_srgb,var(--brand-navy)_22%,transparent)_78%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[var(--brand-navy)] via-[color-mix(in_srgb,var(--brand-navy)_55%,transparent)] to-transparent"
      />

      <div className="relative mx-auto flex min-h-[100svh] w-[var(--container)] flex-col justify-between pb-10 pt-28 lg:pb-12 lg:pt-[17svh]">
        {/* Headline Zone — unmistakably dominant, with dedicated space for the 3D J mark */}
        <div className="grid grid-cols-1 items-center gap-10 pt-2 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-12 lg:pt-4">
          <div className="max-w-[54rem]">
            {eyebrow && (
              <BlurReveal
                as="div"
                delay={introDelay}
                className="mb-8 inline-flex items-center gap-3.5"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--brand-electric-bright)]"
                />
                <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#b4c0dc]">
                  {eyebrow}
                </span>
              </BlurReveal>
            )}

            <BlurReveal
              as="h1"
              words={title}
              delay={introDelay + 0.06}
              stagger={0.04}
              duration={0.95}
              blurAmount={6}
              className="max-w-[18ch] text-balance text-[length:var(--text-display)] font-normal leading-[1.03] tracking-[-0.032em] text-foreground"
            />
          </div>

          <div
            data-model-anchor
            aria-hidden="true"
            className="mx-auto h-[13rem] w-full max-w-[16rem] sm:h-[15rem] sm:max-w-[18rem] lg:mx-0 lg:ml-auto lg:h-[24rem] lg:max-w-[26rem]"
          />
        </div>

        {/* Structured Editorial Footer Rail */}
        <div className="relative mt-16 lg:mt-14">
          <div aria-hidden="true" className="relative h-px w-full bg-white/12">
            <motion.div
              initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.05, delay: introDelay + 0.25, ease: EASE }}
              className="brand-rule absolute inset-y-0 left-0 w-full origin-left"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-12 lg:pt-9">
            <div className="flex max-w-[38rem] flex-col gap-6">
              {description && (
                <BlurReveal
                  as="p"
                  delay={introDelay + 0.2}
                  y={12}
                  className="text-balance text-[length:var(--text-body-lg)] font-light leading-[1.6] text-foreground/86"
                >
                  {description}
                </BlurReveal>
              )}

              {tags.length > 0 && (
                <BlurReveal
                  delay={introDelay + 0.32}
                  y={10}
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.75rem] font-medium uppercase tracking-[var(--label-tracking)] text-[#9eaac6]"
                >
                  {tags.map((tag, i) => (
                    <div key={tag} className="flex items-center gap-5">
                      {i > 0 && (
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-px bg-white/20"
                        />
                      )}
                      <span className="whitespace-nowrap">{tag}</span>
                    </div>
                  ))}
                </BlurReveal>
              )}
            </div>

            <div className="flex flex-col items-stretch justify-end gap-3 sm:flex-row sm:items-center lg:justify-end">
              <BlurReveal
                delay={introDelay + 0.38}
                y={12}
                className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
              >
                <StarButton
                  text={primaryButton.text}
                  href={primaryButton.href}
                  className="w-full sm:w-auto"
                />
                {secondaryButton &&
                  (secondaryButton.href.startsWith("/") &&
                  !secondaryButton.href.startsWith("/#") ? (
                    <Link
                      to={secondaryButton.href}
                      className="btn-secondary w-full sm:w-auto"
                    >
                      <span className="btn-label">{secondaryButton.text}</span>
                    </Link>
                  ) : (
                    <a
                      href={secondaryButton.href}
                      className="btn-secondary w-full sm:w-auto"
                    >
                      <span className="btn-label">{secondaryButton.text}</span>
                    </a>
                  ))}
              </BlurReveal>
            </div>
          </div>

          {(scrollCue || locationLine) && (
            <BlurReveal
              delay={introDelay + 0.5}
              y={8}
              className="mt-9 hidden items-center justify-between lg:flex"
            >
              {scrollCue ? (
                <a
                  href="#about"
                  className="group inline-flex items-center gap-3.5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[#9eaac6] transition-colors hover:text-foreground"
                >
                  <span aria-hidden="true" className="relative h-7 w-px overflow-hidden bg-white/15">
                    <span className="hero-scroll-line absolute inset-0 bg-[var(--brand-electric-bright)]" />
                  </span>
                  <span>{scrollCue}</span>
                </a>
              ) : (
                <span />
              )}
              {locationLine && (
                <span className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[#9eaac6]">
                  {locationLine}
                </span>
              )}
            </BlurReveal>
          )}
        </div>
      </div>
    </section>
  );
}
