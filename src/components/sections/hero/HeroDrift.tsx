import { ArrowDown } from "lucide-react";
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
  introDelay?: number;
  className?: string;
};

export default function HeroDrift({
  eyebrow,
  title = "Smarter businesses start with intelligent technology.",
  description = "We help businesses move forward through premium digital experiences, intelligent automation and technology designed around the way they work.",
  tags = ["Web Experiences", "E-Commerce", "AI Automation", "Custom Software"],
  primaryButton = { text: "Start a Project", href: "#contact" },
  secondaryButton = { text: "Explore Our Services", href: "#services" },
  scrollCue,
  introDelay = 0,
  className,
}: HeroDriftProps) {
  return (
    <section
      aria-label="Hero"
      data-drift="hero"
      className={`relative min-h-[100svh] overflow-x-clip ${className ?? ""}`}
    >
      {/* Subtle readability gradient so the headline stays crisp over the glowing particle stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_25%_42%,color-mix(in_srgb,var(--background)_88%,transparent)_0%,color-mix(in_srgb,var(--background)_52%,transparent)_52%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background/90 via-background/40 to-transparent"
      />

      <div className="relative mx-auto flex min-h-[100svh] w-[var(--container)] flex-col justify-between pb-10 pt-28 lg:pb-12 lg:pt-[15svh]">
        <div className="max-w-[54rem]">
          {eyebrow && (
            <BlurReveal
              as="div"
              delay={introDelay}
              className="mb-6 inline-flex items-center gap-3 border border-border bg-[color-mix(in_srgb,var(--background)_75%,transparent)] px-3.5 py-2 backdrop-blur-[12px]"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[var(--brand-electric-bright)] shadow-[0_0_10px_var(--brand-electric-bright)]"
              />
              <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {eyebrow}
              </span>
            </BlurReveal>
          )}

          <BlurReveal
            as="h1"
            words={title}
            delay={introDelay + 0.05}
            stagger={0.045}
            className="max-w-[16.5ch] text-balance text-[length:var(--text-display)] font-normal leading-[1.03] tracking-[-0.03em] text-foreground [text-shadow:0_4px_32px_rgba(7,11,24,0.65)]"
          />
        </div>

        <div className="relative mt-16 lg:mt-12">
          <div aria-hidden="true" className="brand-rule h-px w-full opacity-80" />

          <div className="flex flex-col gap-7 pt-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pt-8">
            <div className="flex max-w-[38rem] flex-col gap-5">
              {description && (
                <BlurReveal
                  as="p"
                  delay={introDelay + 0.18}
                  className="text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-foreground/88 [text-shadow:0_2px_18px_rgba(7,11,24,0.85)]"
                >
                  {description}
                </BlurReveal>
              )}

              {tags.length > 0 && (
                <BlurReveal
                  delay={introDelay + 0.28}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground"
                >
                  {tags.map((tag, i) => (
                    <div key={tag} className="flex items-center gap-4">
                      {i > 0 && (
                        <span
                          aria-hidden="true"
                          className="size-1 rounded-full bg-[var(--brand-violet-soft)]/70"
                        />
                      )}
                      <span className="whitespace-nowrap">{tag}</span>
                    </div>
                  ))}
                </BlurReveal>
              )}
            </div>

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:shrink-0">
              <BlurReveal
                delay={introDelay + 0.34}
                className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center"
              >
                <StarButton text={primaryButton.text} href={primaryButton.href} className="w-full sm:w-auto" />
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary w-full sm:w-auto">
                    <span className="btn-label">{secondaryButton.text}</span>
                  </a>
                )}
              </BlurReveal>
            </div>
          </div>

          {scrollCue && (
            <BlurReveal
              delay={introDelay + 0.45}
              className="mt-8 hidden items-center gap-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground lg:flex"
            >
              <a href="#about" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
                <ArrowDown className="size-3.5 text-[var(--brand-electric-bright)]" strokeWidth={1.6} />
                <span>{scrollCue}</span>
              </a>
            </BlurReveal>
          )}
        </div>
      </div>
    </section>
  );
}
