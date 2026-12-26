import type { ServiceDetailId } from "@/utils/servicesContent";

type ServiceShowcaseVisualProps = {
  id: ServiceDetailId;
  surface: "dark" | "light";
  lang: "en" | "fr";
};

export default function ServiceShowcaseVisual({
  id,
  surface,
  lang,
}: ServiceShowcaseVisualProps) {
  const frameBorder =
    surface === "dark" ? "border-white/12" : "border-[rgba(7,11,24,0.14)]";

  if (id === "website-design") {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden border ${frameBorder} bg-[var(--brand-navy-deep)] p-5 sm:p-7`}
      >
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-white/25" />
            <span className="size-2 rounded-full bg-white/25" />
            <span className="size-2 rounded-full bg-[var(--brand-electric-bright)]" />
          </div>
          <div className="flex items-center gap-3 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-[#9eaac6]">
            <span>{lang === "fr" ? "Bureau" : "Desktop"}</span>
            <span className="h-2.5 w-px bg-white/20" />
            <span>EN / FR</span>
          </div>
        </div>

        <div className="relative grid grid-cols-[1.5fr_1fr] gap-5 pb-4 sm:gap-6">
          {/* Desktop wireframe preview */}
          <div className="flex flex-col justify-between border border-white/12 bg-white/[0.025] p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="h-2 w-14 bg-white/80" />
              <div className="flex gap-2">
                <div className="h-1.5 w-7 bg-white/25" />
                <div className="h-1.5 w-7 bg-white/25" />
                <div className="h-1.5 w-7 bg-white/25" />
              </div>
            </div>

            <div className="my-5 flex flex-col gap-2.5">
              <div className="h-1.5 w-16 bg-[var(--brand-electric-bright)]" />
              <div className="h-3.5 w-11/12 bg-white/88" />
              <div className="h-3.5 w-3/4 bg-white/75" />
              <div className="mt-1.5 h-1.5 w-full bg-white/20" />
              <div className="h-1.5 w-4/5 bg-white/15" />
            </div>

            <div className="flex items-center gap-2.5">
              <div className="h-6 w-24 bg-[var(--brand-electric)]" />
              <div className="h-6 w-16 border border-white/25" />
            </div>
          </div>

          {/* Mobile responsive frame */}
          <div className="flex flex-col justify-between border border-[var(--brand-electric-bright)]/45 bg-[var(--brand-navy)] p-3.5 sm:p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="h-1.5 w-9 bg-white/80" />
              <div className="flex flex-col gap-1">
                <span className="h-px w-3 bg-white/60" />
                <span className="h-px w-3 bg-white/60" />
              </div>
            </div>

            <div className="my-3.5 flex flex-col gap-2">
              <div className="h-2.5 w-full bg-white/85" />
              <div className="h-2.5 w-2/3 bg-white/65" />
              <div className="mt-1 h-12 w-full border border-white/10 bg-[linear-gradient(145deg,rgba(37,99,235,0.22),rgba(124,58,237,0.12))]" />
            </div>

            <div className="h-5 w-full bg-[var(--brand-electric)]/90" />
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-[0.625rem] uppercase tracking-[0.12em] text-[#9eaac6]">
          <div className="flex items-center gap-2">
            <span className="size-1.5 bg-[var(--brand-electric-bright)]" />
            <span>{lang === "fr" ? "Adaptatif" : "Responsive"}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-1.5 bg-[var(--brand-violet-soft)]" />
            <span>{lang === "fr" ? "Hiérarchie" : "Hierarchy"}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-1.5 bg-white/70" />
            <span>{lang === "fr" ? "Contacts" : "Enquiries"}</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "ecommerce") {
    const items = lang === "fr"
      ? ["Catalogue", "Fiche", "Panier"]
      : ["Catalogue", "Product", "Checkout"];

    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden border ${frameBorder} bg-[var(--brand-navy-deep)] p-5 sm:p-7`}
      >
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="size-2 bg-[var(--brand-violet-soft)]" />
            <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-white/80">
              {lang === "fr" ? "Parcours boutique" : "Storefront Flow"}
            </span>
          </div>
          <span className="text-[0.625rem] uppercase tracking-[0.14em] text-[#9eaac6]">
            {lang === "fr" ? "Mobile · Web" : "Mobile · Web"}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3.5 sm:gap-4">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between border p-3 ${
                idx === 1
                  ? "border-[var(--brand-violet-soft)]/55 bg-[var(--brand-violet)]/[0.09]"
                  : idx === 2
                    ? "border-[var(--brand-electric-bright)]/45 bg-[var(--brand-electric)]/[0.07]"
                    : "border-white/12 bg-white/[0.02]"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[0.5625rem] uppercase tracking-[0.12em] text-[#9eaac6]">
                  {`0${idx + 1}`}
                </span>
                <span className="text-[0.5625rem] uppercase tracking-[0.1em] text-white/70">
                  {items[idx]}
                </span>
              </div>

              {idx === 0 && (
                <div className="grid grid-cols-2 gap-1.5">
                  {[0, 1, 2, 3].map((cell) => (
                    <div
                      key={cell}
                      className={`h-10 border ${
                        cell === 1
                          ? "border-[var(--brand-electric-bright)]/45 bg-[var(--brand-electric)]/15"
                          : "border-white/10 bg-white/[0.04]"
                      }`}
                    />
                  ))}
                </div>
              )}

              {idx === 1 && (
                <div className="flex flex-col gap-2">
                  <div className="h-12 w-full bg-[linear-gradient(155deg,rgba(124,58,237,0.34),rgba(7,11,24,0.85))]" />
                  <div className="flex gap-1.5">
                    <span className="size-3 border border-white/40 bg-white/15" />
                    <span className="size-3 border border-[var(--brand-violet-soft)] bg-[var(--brand-violet)]/40" />
                    <span className="size-3 border border-white/20 bg-white/5" />
                  </div>
                  <div className="h-1.5 w-3/4 bg-white/45" />
                </div>
              )}

              {idx === 2 && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                    <div className="h-1.5 w-8 bg-white/40" />
                    <div className="h-1.5 w-5 bg-white/70" />
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                    <div className="h-1.5 w-10 bg-white/30" />
                    <div className="h-1.5 w-4 bg-white/55" />
                  </div>
                  <div className="mt-2 h-6 w-full bg-[var(--brand-electric)]" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <div className="flex items-center gap-2.5 text-[0.625rem] uppercase tracking-[0.12em] text-[#9eaac6]">
            <span className="h-px w-5 bg-[var(--brand-violet-soft)]" />
            <span>{lang === "fr" ? "Gestion de catalogue simplifiée" : "Structured catalogue & order flow"}</span>
          </div>
          <span className="size-2 rounded-full bg-[var(--brand-electric-bright)]" />
        </div>
      </div>
    );
  }

  if (id === "ai-automation") {
    const stages = lang === "fr"
      ? [
          { code: "01", title: "Entrée", sub: "Questions · PDF · Formulaires", tone: "border-white/20 bg-white/[0.03]" },
          { code: "02", title: "Couche IA", sub: "Chatbot · Tri · Synthèse", tone: "border-[var(--brand-violet-soft)]/60 bg-[var(--brand-violet)]/14" },
          { code: "03", title: "Action", sub: "Validation · Routage · Suivi", tone: "border-[var(--brand-electric-bright)]/60 bg-[var(--brand-electric)]/14" },
        ]
      : [
          { code: "01", title: "Intake", sub: "Questions · PDFs · Forms", tone: "border-white/20 bg-white/[0.03]" },
          { code: "02", title: "AI Layer", sub: "Chatbot · Triage · Summary", tone: "border-[var(--brand-violet-soft)]/60 bg-[var(--brand-violet)]/14" },
          { code: "03", title: "Action", sub: "Review · Routing · Follow-up", tone: "border-[var(--brand-electric-bright)]/60 bg-[var(--brand-electric)]/14" },
        ];

    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden border ${frameBorder} bg-[var(--brand-navy-deep)] p-5 sm:p-7`}
      >
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-[var(--brand-electric-bright)]" />
            <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-white/80">
              {lang === "fr" ? "Flux automatisé supervisé" : "Human-in-the-loop Workflow"}
            </span>
          </div>
          <span className="text-[0.625rem] uppercase tracking-[0.14em] text-[var(--brand-violet-soft)]">
            {lang === "fr" ? "En continu" : "Active Flow"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:gap-2">
          {stages.map((stage, i) => (
            <div key={stage.code} className="contents">
              {i > 0 && (
                <div className="hidden items-center sm:flex">
                  <div className="h-px w-4 bg-white/25" />
                  <span className="size-1.5 rounded-full bg-[var(--brand-electric-bright)]" />
                  <div className="h-px w-4 bg-white/25" />
                </div>
              )}
              <div className={`flex flex-col justify-between gap-5 border p-4 ${stage.tone}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[0.625rem] font-medium tabular-nums tracking-[0.14em] text-[#9eaac6]">
                    {stage.code}
                  </span>
                  <span
                    className={`size-1.5 rounded-full ${
                      i === 1
                        ? "bg-[var(--brand-violet-soft)]"
                        : i === 2
                          ? "bg-[var(--brand-electric-bright)]"
                          : "bg-white/60"
                    }`}
                  />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-heading)] text-[1rem] font-normal text-white">
                    {stage.title}
                  </p>
                  <p className="mt-1 text-[0.6875rem] leading-[1.45] text-[#9eaac6]">
                    {stage.sub}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between text-[0.625rem] uppercase tracking-[0.12em] text-[#9eaac6]">
            <span>{lang === "fr" ? "Assistant de conversation" : "Conversation assistant"}</span>
            <span className="text-white/70">EN · FR</span>
          </div>
          <div className="grid grid-cols-[1.2fr_1fr] gap-2.5">
            <div className="h-6 border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
              <div className="h-1.5 w-3/4 bg-white/30" />
            </div>
            <div className="h-6 border border-[var(--brand-electric-bright)]/40 bg-[var(--brand-electric)]/15 px-2.5 py-1.5">
              <div className="h-1.5 w-2/3 bg-[var(--brand-electric-bright)]/85" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden border ${frameBorder} bg-[var(--brand-navy-deep)] p-5 sm:p-7`}
    >
      <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="size-2 bg-[var(--brand-electric-bright)]" />
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-white/80">
            {lang === "fr" ? "Application sur mesure" : "Tailored Application Workspace"}
          </span>
        </div>
        <span className="text-[0.625rem] uppercase tracking-[0.14em] text-[#9eaac6]">
          {lang === "fr" ? "Portail · Backend · IA" : "Portal · Backend · AI"}
        </span>
      </div>

      <div className="grid grid-cols-[5.5rem_1fr] gap-3.5 sm:grid-cols-[7rem_1fr] sm:gap-4">
        <div className="flex flex-col gap-2.5 border border-white/12 bg-white/[0.02] p-3">
          <div className="mb-1 h-2 w-10 bg-white/75" />
          <div className="h-5 border border-[var(--brand-electric-bright)]/45 bg-[var(--brand-electric)]/18" />
          <div className="h-4 bg-white/[0.06]" />
          <div className="h-4 bg-white/[0.04]" />
          <div className="h-4 bg-white/[0.04]" />
          <div className="mt-auto border-t border-white/10 pt-2.5">
            <div className="h-2 w-10 bg-[var(--brand-violet-soft)]/70" />
          </div>
        </div>

        <div className="flex flex-col gap-3.5">
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((cell) => (
              <div
                key={cell}
                className={`border p-2.5 ${
                  cell === 1
                    ? "border-[var(--brand-violet-soft)]/45 bg-[var(--brand-violet)]/10"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div className="h-1.5 w-8 bg-white/30" />
                <div className="mt-2.5 h-3 w-10 bg-white/75" />
              </div>
            ))}
          </div>

          <div className="flex flex-col border border-white/12 bg-white/[0.02]">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className={`flex items-center justify-between gap-3 px-3 py-2.5 ${
                  row > 0 ? "border-t border-white/10" : ""
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`size-1.5 rounded-full ${
                      row === 1
                        ? "bg-[var(--brand-violet-soft)]"
                        : "bg-[var(--brand-electric-bright)]"
                    }`}
                  />
                  <div
                    className={`h-1.5 bg-white/45 ${
                      row === 0 ? "w-20" : row === 1 ? "w-16" : "w-24"
                    }`}
                  />
                </div>
                <div className="h-1.5 w-10 bg-white/18" />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border border-[var(--brand-electric-bright)]/35 bg-[var(--brand-electric)]/[0.08] px-3 py-2.5 text-[0.625rem] uppercase tracking-[0.12em] text-white/80">
            <span>{lang === "fr" ? "Module IA intégré" : "Integrated AI module"}</span>
            <span className="h-1.5 w-8 bg-[var(--brand-electric-bright)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
