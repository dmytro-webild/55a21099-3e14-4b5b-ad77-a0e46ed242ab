import BlurReveal from "@/components/kit/BlurReveal";

type TransparencyItem = {
  number: string;
  title: string;
  detail: string;
};

type WorkTransparencySectionProps = {
  number: string;
  tag: string;
  title: string;
  description: string;
  items: TransparencyItem[];
};

export default function WorkTransparencySection({
  number,
  tag,
  title,
  description,
  items,
}: WorkTransparencySectionProps) {
  return (
    <section
      data-drift="stars"
      aria-label={tag}
      className="surface-dark relative border-t border-border py-[var(--section-space)]"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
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
              className="max-w-[18ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06]"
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

        <div className="grid grid-cols-1 border-y border-border md:grid-cols-3">
          {items.map((item, index) => (
            <BlurReveal
              key={item.number}
              as="article"
              delay={index * 0.08}
              className={`flex flex-col gap-4 py-8 md:p-9 ${
                index > 0 ? "border-t border-border md:border-l md:border-t-0" : ""
              }`}
            >
              <span
                className={`text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] ${
                  index === 1 ? "text-[var(--brand-violet-ink)]" : "text-[var(--brand-accent-ink)]"
                }`}
              >
                {item.number}
              </span>
              <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                {item.title}
              </h3>
              <p className="text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                {item.detail}
              </p>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
