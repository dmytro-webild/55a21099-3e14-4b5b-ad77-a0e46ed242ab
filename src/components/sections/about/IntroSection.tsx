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
      className="relative py-[var(--section-space)] text-foreground"
    >
      <div className="kit-card mx-auto flex w-[var(--container)] flex-col gap-10 p-6 lg:gap-14 lg:p-12">
        <div className="flex flex-col gap-5">
          <BlurReveal
            as="p"
            className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[var(--brand-electric-bright)]"
          >
            {tag}
          </BlurReveal>
          <SweepText
            tag="h2"
            scrub
            text={statement}
            className="max-w-[26ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.08]"
          />
        </div>

        <div ref={ruleRef} aria-hidden="true" className="relative h-px w-full bg-border/60">
          <motion.div
            style={{ scaleX: open }}
            className="brand-rule absolute inset-y-0 left-0 w-full origin-left will-change-transform"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
          <div className="grid grid-cols-1 content-start gap-8 sm:grid-cols-2 lg:gap-10">
            <BlurReveal delay={0.05} className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-foreground">
                <span aria-hidden="true" className="text-[var(--brand-electric-bright)]">[ 01 ]</span>
                <h3 className="font-sans text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
                  {bodyLeftTitle}
                </h3>
              </div>
              <p className="text-balance text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                {bodyLeft}
              </p>
            </BlurReveal>

            <BlurReveal delay={0.14} className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-foreground">
                <span aria-hidden="true" className="text-[var(--brand-violet-soft)]">[ 02 ]</span>
                <h3 className="font-sans text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
                  {bodyRightTitle}
                </h3>
              </div>
              <p className="text-balance text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                {bodyRight}
              </p>
            </BlurReveal>
          </div>

          <BlurReveal
            delay={0.2}
            className="border border-border bg-[color-mix(in_srgb,var(--deep)_65%,transparent)] p-5 lg:p-6"
          >
            <p className="mb-4 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {architectureLabel}
            </p>
            <div className="flex flex-col">
              {nodes.map((node, index) => {
                const Icon = NODE_ICONS[index % NODE_ICONS.length];
                const isMid = index === 1;
                return (
                  <div
                    key={node.label}
                    className={`flex items-start gap-4 border-border py-4 first:pt-1 last:pb-1 ${index > 0 ? "border-t" : ""}`}
                  >
                    <div
                      className={`mt-0.5 flex size-9 shrink-0 items-center justify-center border ${
                        isMid
                          ? "border-[var(--brand-violet)]/60 bg-[var(--brand-violet)]/15 text-[var(--brand-violet-soft)]"
                          : "border-[var(--brand-electric-bright)]/45 bg-[var(--brand-electric)]/12 text-[var(--brand-electric-bright)]"
                      }`}
                    >
                      <Icon className="size-4" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-[family-name:var(--font-heading)] text-[1.0625rem] font-normal text-foreground">
                        {node.label}
                      </p>
                      <p className="mt-0.5 text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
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
