import { Compass, Eye, Handshake, ShieldCheck } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import type { AboutPrincipleId } from "@/utils/aboutContent";

type PrincipleItem = {
  id: AboutPrincipleId;
  number: string;
  title: string;
  description: string;
  commitment: string;
};

type AboutPrinciplesSectionProps = {
  number: string;
  tag: string;
  title: string;
  description: string;
  items: PrincipleItem[];
};

const ICONS: Record<AboutPrincipleId, typeof Compass> = {
  "problem-solving": Compass,
  quality: ShieldCheck,
  transparency: Eye,
  partnership: Handshake,
};

export default function AboutPrinciplesSection({
  number,
  tag,
  title,
  description,
  items,
}: AboutPrinciplesSectionProps) {
  return (
    <section
      id="principles"
      data-drift="stars"
      aria-label={tag}
      className="surface-dark relative scroll-mt-24 border-t border-border py-[var(--section-space)]"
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

        <div className="grid grid-cols-1 border border-border md:grid-cols-2">
          {items.map((item, index) => {
            const Icon = ICONS[item.id];
            const isViolet = index % 2 === 1;
            return (
              <BlurReveal
                key={item.id}
                as="article"
                delay={(index % 2) * 0.08}
                className={`flex h-full flex-col justify-between gap-8 p-7 lg:p-11 ${
                  index % 2 === 1 ? "md:border-l md:border-border" : ""
                } ${index >= 2 ? "border-t border-border" : index === 1 ? "border-t border-border md:border-t-0" : ""}`}
              >
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] ${
                        isViolet ? "text-[var(--brand-violet-soft)]" : "text-[var(--brand-electric-bright)]"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`flex size-10 items-center justify-center border ${
                        isViolet
                          ? "border-[var(--brand-violet-soft)]/35 text-[var(--brand-violet-soft)]"
                          : "border-[var(--brand-electric-bright)]/35 text-[var(--brand-electric-bright)]"
                      }`}
                    >
                      <Icon className="size-4.5" strokeWidth={1.6} />
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                      {item.title}
                    </h3>
                    <p className="max-w-[34rem] text-[length:var(--text-body)] leading-[1.68] text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-border pt-4">
                  <span
                    aria-hidden="true"
                    className={`size-1.5 ${
                      isViolet ? "bg-[var(--brand-violet-soft)]" : "bg-[var(--brand-electric-bright)]"
                    }`}
                  />
                  <span className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-foreground/82">
                    {item.commitment}
                  </span>
                </div>
              </BlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
