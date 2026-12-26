"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

type ContactFaqSectionProps = {
  number: string;
  tag: string;
  title: string;
  description: string;
  items: FaqItem[];
};

export default function ContactFaqSection({
  number,
  tag,
  title,
  description,
  items,
}: ContactFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      data-drift="stars"
      aria-label={tag}
      className="surface-dark relative border-t border-border py-[var(--section-space)]"
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <BlurReveal className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
              {number}
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-border" />
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </p>
          </div>
          <h2 className="max-w-[14ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06] text-foreground">
            {title}
          </h2>
          <p className="max-w-[26rem] text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
            {description}
          </p>
        </BlurReveal>

        <div className="border-t border-border">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-[var(--brand-electric-bright)]"
                >
                  <span className="font-[family-name:var(--font-heading)] text-[1.2rem] font-normal text-foreground">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center border border-white/15 text-muted-foreground"
                  >
                    {isOpen ? (
                      <Minus className="size-3.5" strokeWidth={1.7} />
                    ) : (
                      <Plus className="size-3.5" strokeWidth={1.7} />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[42rem] pb-6 text-[length:var(--text-body)] leading-[1.68] text-muted-foreground">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
