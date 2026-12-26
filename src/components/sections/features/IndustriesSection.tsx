import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

const INDUSTRY_ANCHOR: Record<string, string> = {
  professional: "professional-services",
  realestate: "real-estate",
  restaurants: "restaurants",
  construction: "construction-renovation",
  healthcare: "healthcare",
  ecommerce: "ecommerce",
};

type IndustryItem = {
  id: string;
  title: string;
  description: string;
  focus: string;
};

type IndustriesSectionProps = {
  tag: string;
  title: string;
  description: string;
  items: IndustryItem[];
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function IndustriesSection({
  tag,
  title,
  description,
  items,
}: IndustriesSectionProps) {
  return (
    <section
      data-drift="stars"
      aria-label={tag}
      className="surface-dark relative border-t border-border py-[var(--section-space)]"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
          <div className="flex flex-col gap-5">
            <BlurReveal as="div" className="flex items-center gap-3">
              <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                04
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
              className="max-w-[19ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06]"
            />
          </div>
          <BlurReveal
            as="p"
            delay={0.14}
            className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.68] text-muted-foreground lg:justify-self-end"
          >
            {description}
          </BlurReveal>
        </div>

        {/* Editorial sector ledger — replaces repetitive icon card grid */}
        <div className="flex flex-col border-t border-border">
          {items.map((item, index) => (
            <BlurReveal
              key={item.id}
              as="article"
              delay={Math.min(index * 0.04, 0.24)}
              className="group relative border-b border-border transition-colors duration-300 hover:bg-white/[0.025]"
            >
              <Link
                to={
                  INDUSTRY_ANCHOR[item.id]
                    ? `/industries#${INDUSTRY_ANCHOR[item.id]}`
                    : "/industries"
                }
                className="grid grid-cols-1 items-baseline gap-3 py-7 md:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1.5fr)_minmax(0,0.9fr)_auto] md:items-center md:gap-6 md:py-8 lg:px-4"
              >
                <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-muted-foreground transition-colors duration-200 group-hover:text-[var(--brand-accent-ink)]">
                  {pad(index + 1)}
                </span>

                <h3 className="text-[length:var(--text-h3)] font-normal text-foreground transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1">
                  {item.title}
                </h3>

                <p className="text-balance text-[length:var(--text-small)] leading-[1.62] text-muted-foreground">
                  {item.description}
                </p>

                <span className="pt-1 text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-[var(--brand-violet-soft)] md:pt-0 md:text-right">
                  {item.focus}
                </span>

                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden size-4 text-muted-foreground transition-all duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand-accent-ink)] md:block"
                  strokeWidth={1.6}
                />
              </Link>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
