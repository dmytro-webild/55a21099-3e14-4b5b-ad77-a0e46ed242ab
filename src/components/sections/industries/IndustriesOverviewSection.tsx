import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SweepText from "@/components/kit/SweepText";

type FrameworkStep = {
  step: string;
  label: string;
  detail: string;
};

type IndustriesOverviewSectionProps = {
  number: string;
  tag: string;
  statement: string;
  leftTitle: string;
  leftBody: string;
  rightTitle: string;
  rightBody: string;
  frameworkLabel: string;
  framework: FrameworkStep[];
};

export default function IndustriesOverviewSection({
  number,
  tag,
  statement,
  leftTitle,
  leftBody,
  rightTitle,
  rightBody,
  frameworkLabel,
  framework,
}: IndustriesOverviewSectionProps) {
  const reduce = useReducedMotion();
  const ruleRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ruleRef,
    offset: ["start end", "start 0.55"],
  });
  const open = useTransform(scrollYProgress, (v) => (reduce ? 1 : Math.min(1, Math.max(0, v))));

  return (
    <section
      data-drift="model"
      aria-label={tag}
      className="surface-light relative py-[var(--section-space)]"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.28fr)_minmax(0,1fr)] lg:gap-12">
          <BlurReveal as="div" className="flex items-center gap-3 self-start pt-2 lg:pt-3">
            <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
              {number}
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-border" />
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </p>
          </BlurReveal>

          <SweepText
            tag="h2"
            scrub
            text={statement}
            className="max-w-[24ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.09] tracking-[-0.028em]"
          />
        </div>

        <div ref={ruleRef} aria-hidden="true" className="relative h-px w-full bg-border">
          <motion.div
            style={{ scaleX: open }}
            className="brand-rule absolute inset-y-0 left-0 w-full origin-left will-change-transform"
          />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <div className="grid grid-cols-1 content-start gap-10 sm:grid-cols-2 lg:gap-12">
            <BlurReveal delay={0.05} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 bg-[var(--brand-electric)]" />
                <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                  {leftTitle}
                </h3>
              </div>
              <p className="text-[length:var(--text-body-lg)] font-normal leading-[1.68] text-muted-foreground">
                {leftBody}
              </p>
            </BlurReveal>

            <BlurReveal delay={0.14} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 bg-[var(--brand-violet)]" />
                <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                  {rightTitle}
                </h3>
              </div>
              <p className="text-[length:var(--text-body-lg)] font-normal leading-[1.68] text-muted-foreground">
                {rightBody}
              </p>
            </BlurReveal>
          </div>

          <BlurReveal delay={0.2} className="flex flex-col lg:border-l lg:border-border lg:pl-12">
            <p className="mb-5 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {frameworkLabel}
            </p>
            <div className="flex flex-col border-t border-border">
              {framework.map((item, index) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 border-b border-border py-4.5"
                >
                  <span
                    className={`mt-1 text-[0.6875rem] font-medium tabular-nums tracking-[0.14em] ${
                      index === 1
                        ? "text-[var(--brand-violet-ink)]"
                        : "text-[var(--brand-accent-ink)]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-heading)] text-[1.125rem] font-normal text-foreground">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
