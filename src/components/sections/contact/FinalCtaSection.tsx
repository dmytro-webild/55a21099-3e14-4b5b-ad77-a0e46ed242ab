"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MapPin } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

type FinalCtaSectionProps = {
  tag: string;
  title: string;
  description: string;
  locationLabel: string;
  locations: string;
  formTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  serviceLabel: string;
  serviceOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  sendingText: string;
  successText: string;
  errorInvalid: string;
  errorSend: string;
  retryText: string;
};

export default function FinalCtaSection({
  tag,
  title,
  description,
  locationLabel,
  locations,
  formTitle,
  nameLabel,
  namePlaceholder,
  emailLabel,
  emailPlaceholder,
  companyLabel,
  companyPlaceholder,
  serviceLabel,
  serviceOptions,
  messageLabel,
  messagePlaceholder,
  submitText,
  sendingText,
  successText,
  errorInvalid,
  errorSend,
  retryText,
}: FinalCtaSectionProps) {
  const form = useSiteForm();
  const [validationError, setValidationError] = useState("");
  const [retryMode, setRetryMode] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      event.preventDefault();
      setValidationError(errorInvalid);
      return;
    }
    setValidationError("");
    setRetryMode(false);
    form.onSubmit(event);
  };

  return (
    <section
      data-drift="hero"
      aria-label={tag}
      className="relative py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)] border border-border bg-[color-mix(in_srgb,var(--background)_84%,transparent)] backdrop-blur-[18px]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="relative flex flex-col justify-between gap-10 border-b border-border p-6 lg:border-b-0 lg:border-r lg:p-12">
            <div className="flex flex-col gap-5">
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
                className="max-w-[14ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.04]"
              />
              <BlurReveal
                as="p"
                delay={0.14}
                className="max-w-[28rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
              >
                {description}
              </BlurReveal>
            </div>

            <div className="flex flex-col gap-3 border-t border-border pt-6">
              <div aria-hidden="true" className="brand-rule mb-2 h-px w-24 opacity-80" />
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {locationLabel}
              </p>
              <div className="flex items-center gap-2 text-[length:var(--text-body)] text-foreground">
                <MapPin className="size-4 text-[var(--brand-electric-bright)]" strokeWidth={1.6} />
                <span>{locations}</span>
              </div>
            </div>
          </div>

          <div className="p-6 lg:p-12">
            <h3 className="mb-6 text-[length:var(--text-h3)] font-normal text-foreground">
              {formTitle}
            </h3>

            {form.sent ? (
              <div
                role="status"
                className="flex flex-col items-start gap-4 border border-[var(--brand-electric-bright)]/45 bg-[var(--brand-electric)]/10 p-6"
              >
                <CheckCircle2 className="size-6 text-[var(--brand-electric-bright)]" strokeWidth={1.6} />
                <p className="text-[length:var(--text-body-lg)] leading-[1.55] text-foreground">
                  {successText}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {form.honeypot}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                      {nameLabel}
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={namePlaceholder}
                      className="h-11 w-full border border-input bg-[color-mix(in_srgb,var(--deep)_65%,transparent)] px-3.5 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/65 focus:border-[var(--brand-electric-bright)] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                      {emailLabel}
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder={emailPlaceholder}
                      className="h-11 w-full border border-input bg-[color-mix(in_srgb,var(--deep)_65%,transparent)] px-3.5 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/65 focus:border-[var(--brand-electric-bright)] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                      {companyLabel}
                    </span>
                    <input
                      type="text"
                      name="company"
                      placeholder={companyPlaceholder}
                      className="h-11 w-full border border-input bg-[color-mix(in_srgb,var(--deep)_65%,transparent)] px-3.5 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/65 focus:border-[var(--brand-electric-bright)] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                      {serviceLabel}
                    </span>
                    <select
                      name="service"
                      defaultValue={serviceOptions[0]}
                      className="h-11 w-full border border-input bg-[var(--brand-navy-deep)] px-3.5 text-[length:var(--text-body)] text-foreground focus:border-[var(--brand-electric-bright)] focus:outline-none"
                    >
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                    {messageLabel}
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder={messagePlaceholder}
                    className="w-full resize-none border border-input bg-[color-mix(in_srgb,var(--deep)_65%,transparent)] p-3.5 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/65 focus:border-[var(--brand-electric-bright)] focus:outline-none"
                  />
                </label>

                {validationError && (
                  <p role="alert" className="text-[length:var(--text-small)] text-destructive">
                    {validationError}
                  </p>
                )}

                {form.failed && !retryMode && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border border-destructive/40 bg-destructive/10 px-4 py-3 text-[length:var(--text-small)] text-destructive">
                    <span>{errorSend}</span>
                    <button
                      type="button"
                      onClick={() => setRetryMode(true)}
                      className="underline underline-offset-4"
                    >
                      {retryText}
                    </button>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary w-full sm:w-auto disabled:opacity-60"
                  >
                    <span>{form.sending ? sendingText : submitText}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
