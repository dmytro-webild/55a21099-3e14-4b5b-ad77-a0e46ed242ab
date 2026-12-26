"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, MapPin } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

type FinalCtaSectionProps = {
  sectionNumber?: string;
  surface?: "light" | "dark";
  selectedService?: string;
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
  sectionNumber = "07",
  surface = "light",
  selectedService,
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
  const [serviceValue, setServiceValue] = useState(selectedService ?? serviceOptions[0] ?? "");

  useEffect(() => {
    if (selectedService && serviceOptions.includes(selectedService)) {
      setServiceValue(selectedService);
    }
  }, [selectedService, serviceOptions]);

  useEffect(() => {
    setServiceValue((prev) =>
      serviceOptions.includes(prev) ? prev : (serviceOptions[0] ?? ""),
    );
  }, [serviceOptions]);

  const isDark = surface === "dark";
  const fieldClass = `h-12 w-full border border-input px-4 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/60 transition-colors duration-200 focus:border-[var(--brand-electric)] focus:outline-none ${
    isDark ? "bg-white/[0.04]" : "bg-white"
  }`;
  const optionClass = isDark
    ? "bg-[var(--brand-navy-surface)] text-[var(--brand-cloud)]"
    : "";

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
      className={`${isDark ? "surface-dark border-t border-border" : "surface-light"} relative py-[var(--section-space)]`}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
        <div className="flex flex-col justify-between gap-12">
          <div className="flex flex-col gap-6">
            <BlurReveal as="div" className="flex items-center gap-3">
              <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                {sectionNumber}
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
              className="max-w-[14ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.04]"
            />
            <BlurReveal
              as="p"
              delay={0.14}
              className="max-w-[28rem] text-balance text-[length:var(--text-body-lg)] leading-[1.66] text-muted-foreground"
            >
              {description}
            </BlurReveal>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-7">
            <div aria-hidden="true" className="brand-rule mb-2 h-px w-24 opacity-80" />
            <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {locationLabel}
            </p>
            <div className="flex items-center gap-2.5 text-[length:var(--text-body)] font-medium text-foreground">
              <MapPin className="size-4 text-[var(--brand-accent-ink)]" strokeWidth={1.7} />
              <span>{locations}</span>
            </div>
          </div>
        </div>

        <div className="lg:border-l lg:border-border lg:pl-16">
          <h3 className="mb-8 text-[length:var(--text-h3)] font-normal text-foreground">
            {formTitle}
          </h3>

          {form.sent ? (
            <div
              role="status"
              className={`flex flex-col items-start gap-4 border border-[var(--brand-electric)]/35 p-7 ${
                isDark ? "bg-[var(--brand-electric)]/12" : "bg-[var(--brand-electric)]/[0.06]"
              }`}
            >
              <CheckCircle2 className="size-6 text-[var(--brand-accent-ink)]" strokeWidth={1.7} />
              <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-foreground">
                {successText}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
              {form.honeypot}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {nameLabel}
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder={namePlaceholder}
                    onChange={() => {
                      if (validationError) setValidationError("");
                    }}
                    className={fieldClass}
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {emailLabel}
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder={emailPlaceholder}
                    onChange={() => {
                      if (validationError) setValidationError("");
                    }}
                    className={fieldClass}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {companyLabel}
                  </span>
                  <input
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder={companyPlaceholder}
                    className={fieldClass}
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {serviceLabel}
                  </span>
                  <div className="relative">
                    <select
                      name="service"
                      value={serviceValue}
                      onChange={(e) => setServiceValue(e.target.value)}
                      className={`${fieldClass} appearance-none pr-10`}
                    >
                      {serviceOptions.map((option) => (
                        <option key={option} value={option} className={optionClass}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                      strokeWidth={1.7}
                    />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  {messageLabel}
                </span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder={messagePlaceholder}
                  className={`w-full resize-none border border-input p-4 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/60 transition-colors duration-200 focus:border-[var(--brand-electric)] focus:outline-none ${
                    isDark ? "bg-white/[0.04]" : "bg-white"
                  }`}
                />
              </label>

              {validationError && (
                <p role="alert" className="text-[length:var(--text-small)] font-medium text-destructive">
                  {validationError}
                </p>
              )}

              {form.failed && !retryMode && (
                <div className="flex flex-wrap items-center justify-between gap-3 border border-destructive/30 bg-destructive/[0.06] px-4 py-3 text-[length:var(--text-small)] text-destructive">
                  <span>{errorSend}</span>
                  <button
                    type="button"
                    onClick={() => setRetryMode(true)}
                    className="cursor-pointer font-medium underline underline-offset-4"
                  >
                    {retryText}
                  </button>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary group w-full disabled:opacity-60 sm:w-auto"
                >
                  <span>{form.sending ? sendingText : submitText}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
