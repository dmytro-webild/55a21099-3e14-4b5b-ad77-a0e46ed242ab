import { Compass, Cpu, Handshake, ShieldCheck } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

type PillarItem = {
  id: string;
  title: string;
  description: string;
};

type WhyJoauraSectionProps = {
  tag: string;
  title: string;
  description: string;
  items: PillarItem[];
};

const pad = (n: number) => String(n).padStart(2, "0");

const ICONS: Record<string, typeof Compass> = {
  strategy: Compass,
  execution: ShieldCheck,
  innovation: Cpu,
  partnership: Handshake,
};

export default function WhyJoauraSection({
  tag,
  title,
  description,
  items,
}: WhyJoauraSectionProps) {
  return (
    <section
      data-drift="galaxy"
      aria-label={tag}
      className="surface-light relative py-[var(--section-space)]"
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        {/* Anchored left editorial column */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <BlurReveal as="div" className="flex items-center gap-3">
            <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-violet-ink)]">
              03
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-border" />
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </p>
          </BlurReveal>
          <BlurReveal
            as="h2"
            words={title}
            delay={0.05}
            className="max-w-[16ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06]"
          />
          <BlurReveal
            as="p"
            delay={0.14}
            className="max-w-[26rem] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground"
          >
            {description}
          </BlurReveal>
          <div aria-hidden="true" className="brand-rule mt-2 h-px w-24 opacity-80" />
        </div>

        {/* Clean numbered manifesto list — zero repetitive boxes */}
        <div className="flex flex-col border-t border-border">
          {items.map((item, index) => {
            const Icon = ICONS[item.id] ?? Compass;
            const accentViolet = index === 1 || index === 2;

            return (
              <BlurReveal
                key={item.id}
                as="article"
                delay={index * 0.06}
                className="group relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 border-b border-border py-8 transition-colors duration-300 hover:bg-black/[0.018] sm:grid-cols-[3.5rem_auto_minmax(0,1fr)] sm:gap-7 sm:py-10 lg:px-4"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-y-100 ${
                    accentViolet ? "bg-[var(--brand-violet)]" : "bg-[var(--brand-electric)]"
                  }`}
                />
                <span className="hidden pt-1 text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-muted-foreground sm:block">
                  {pad(index + 1)}
                </span>

                <div
                  className={`flex size-11 shrink-0 items-center justify-center border transition-colors duration-300 ${
                    accentViolet
                      ? "border-[var(--brand-violet)]/35 text-[var(--brand-violet)] group-hover:border-[var(--brand-violet)] group-hover:bg-[var(--brand-violet)] group-hover:text-[var(--brand-cloud)]"
                      : "border-[var(--brand-electric)]/35 text-[var(--brand-electric)] group-hover:border-[var(--brand-electric)] group-hover:bg-[var(--brand-electric)] group-hover:text-[var(--brand-cloud)]"
                  }`}
                >
                  <Icon className="size-4.5" strokeWidth={1.6} />
                </div>

                <div className="flex flex-col gap-2.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                      {item.title}
                    </h3>
                    <span className="text-[0.6875rem] tabular-nums tracking-[0.12em] text-muted-foreground sm:hidden">
                      {pad(index + 1)}
                    </span>
                  </div>
                  <p className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.68] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </BlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
