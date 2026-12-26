import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Layers, Sparkles, Terminal } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import SweepText from "@/components/kit/SweepText";

type NodeItem = { label: string; detail: string };

type IntroSectionProps = {
  tag: string;
  statement: string;
  bodyLeftTitle: string;
  bodyLeft: string;
  bodyRightTitle: string;
  bodyRight: string;
  architectureLabel: string;
  nodes: NodeItem[];
};

const NODE_ICONS = [Layers, Sparkles, Terminal];

export default function IntroSection({
  tag,
  statement,
  bodyLeftTitle,
  bodyLeft,
  bodyRightTitle,
  bodyRight,
  architectureLabel,
  nodes,
}: IntroSectionProps) {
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
          <BlurReveal
            as="div"
            className="flex items-center gap-3 self-start pt-2 lg:pt-3"
          >
            <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
              01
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

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] lg:gap-16">
          <div className="grid grid-cols-1 content-start gap-10 sm:grid-cols-2 lg:gap-12">
            <BlurReveal delay={0.05} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-[var(--brand-electric)]" />
                <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                  {bodyLeftTitle}
                </h3>
              </div>
              <p className="text-[length:var(--text-body-lg)] font-normal leading-[1.68] text-muted-foreground">
                {bodyLeft}
              </p>
            </BlurReveal>

            <BlurReveal delay={0.14} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-[var(--brand-violet)]" />
                <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                  {bodyRightTitle}
                </h3>
              </div>
              <p className="text-[length:var(--text-body-lg)] font-normal leading-[1.68] text-muted-foreground">
                {bodyRight}
              </p>
            </BlurReveal>
          </div>

          <BlurReveal delay={0.2} className="flex flex-col lg:border-l lg:border-border lg:pl-12">
            <p className="mb-6 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {architectureLabel}
            </p>
            <div className="flex flex-col border-t border-border">
              {nodes.map((node, index) => {
                const Icon = NODE_ICONS[index % NODE_ICONS.length];
                const isMid = index === 1;
                return (
                  <div
                    key={node.label}
                    className="group -mx-3 flex items-start gap-4 border-b border-border px-3 py-5 transition-colors duration-200 hover:bg-black/[0.022]"
                  >
                    <div
                      className={`mt-0.5 flex size-9 shrink-0 items-center justify-center border transition-colors duration-200 ${
                        isMid
                          ? "border-[var(--brand-violet)]/35 text-[var(--brand-violet)] group-hover:border-[var(--brand-violet)] group-hover:bg-[var(--brand-violet)] group-hover:text-[var(--brand-cloud)]"
                          : "border-[var(--brand-electric)]/35 text-[var(--brand-electric)] group-hover:border-[var(--brand-electric)] group-hover:bg-[var(--brand-electric)] group-hover:text-[var(--brand-cloud)]"
                      }`}
                    >
                      <Icon className="size-4" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-[family-name:var(--font-heading)] text-[1.125rem] font-normal text-foreground">
                          {node.label}
                        </p>
                        <span className="text-[0.6875rem] tabular-nums tracking-[0.12em] text-muted-foreground">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-1 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                        {node.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
