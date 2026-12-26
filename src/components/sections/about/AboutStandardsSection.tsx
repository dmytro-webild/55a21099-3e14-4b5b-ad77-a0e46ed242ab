import BlurReveal from "@/components/kit/BlurReveal";

type StandardRow = {
  number: string;
  topic: string;
  standard: string;
  outcome: string;
};

type AboutStandardsSectionProps = {
  number: string;
  tag: string;
  title: string;
  description: string;
  rows: StandardRow[];
};

export default function AboutStandardsSection({
  number,
  tag,
  title,
  description,
  rows,
}: AboutStandardsSectionProps) {
  return (
    <section
      id="standards"
      data-drift="model"
      aria-label={tag}
      className="surface-light relative scroll-mt-24 border-t border-border py-[var(--section-space)]"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-12">
          <div className="flex flex-col gap-5">
            <BlurReveal as="div" className="flex items-center gap-3">
              <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                {number}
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
            className="max-w-[30rem] text-balance text-[length:var(--text-body)] leading-[1.68] text-muted-foreground lg:justify-self-end"
          >
            {description}
          </BlurReveal>
        </div>

        <div className="border-t border-border">
          {rows.map((row, index) => (
            <BlurReveal
              key={row.number}
              delay={index * 0.06}
              className="grid grid-cols-1 gap-4 border-b border-border py-7 md:grid-cols-[4rem_minmax(0,0.65fr)_minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-baseline md:gap-8"
            >
              <span
                className={`text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] ${
                  index % 2 === 1 ? "text-[var(--brand-violet-ink)]" : "text-[var(--brand-accent-ink)]"
                }`}
              >
                {row.number}
              </span>
              <h3 className="font-[family-name:var(--font-heading)] text-[1.25rem] font-normal text-foreground">
                {row.topic}
              </h3>
              <p className="text-[length:var(--text-body)] leading-[1.62] text-muted-foreground">
                {row.standard}
              </p>
              <p className="text-[length:var(--text-small)] font-medium text-foreground md:text-right">
                {row.outcome}
              </p>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
