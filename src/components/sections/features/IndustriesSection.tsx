import {
  Briefcase,
  Building2,
  HardHat,
  HeartPulse,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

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

const ICONS: Record<string, typeof Briefcase> = {
  professional: Briefcase,
  realestate: Building2,
  restaurants: UtensilsCrossed,
  construction: HardHat,
  healthcare: HeartPulse,
  ecommerce: ShoppingBag,
};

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
      className="relative py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-8 lg:gap-10">
        <div className="kit-card flex flex-col gap-5 p-6 lg:flex-row lg:items-end lg:justify-between lg:p-10">
          <div className="flex flex-col gap-4">
            <BlurReveal
              as="p"
              className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[var(--brand-electric-bright)]"
            >
              {tag}
            </BlurReveal>
            <BlurReveal
              as="h2"
              words={title}
              delay={0.05}
              className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-normal"
            />
          </div>
          <BlurReveal
            as="p"
            delay={0.14}
            className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </BlurReveal>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {items.map((item, index) => {
            const Icon = ICONS[item.id] ?? Briefcase;
            return (
              <BlurReveal
                key={item.id}
                as="article"
                delay={(index % 3) * 0.06}
                className="kit-card group flex h-full flex-col gap-5 p-6 transition-colors duration-300 hover:border-[var(--brand-electric-bright)]/55 lg:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center border border-border bg-[color-mix(in_srgb,var(--deep)_65%,transparent)] text-[var(--brand-electric-bright)] transition-colors duration-300 group-hover:border-[var(--brand-electric-bright)]/60 group-hover:text-foreground">
                    <Icon className="size-4.5" strokeWidth={1.6} />
                  </div>
                  <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-muted-foreground">
                    {pad(index + 1)}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-balance text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <p className="mt-auto border-t border-border pt-4 text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-[var(--brand-violet-soft)]">
                  {item.focus}
                </p>
              </BlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
