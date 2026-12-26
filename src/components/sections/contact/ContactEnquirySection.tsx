"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Globe, MapPin } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";
import type { ContactPageCopy } from "@/utils/contactContent";

type ContactEnquirySectionProps = ContactPageCopy["enquiry"] & {
  initialService?: string;
};

export default function ContactEnquirySection({
  number,
  tag,
  inviteTitle,
  inviteBody,
  nextStepsLabel,
  nextSteps,
  locationLabel,
  locations,
  languagesLabel,
  languagesValue,
  exploreLabel,
  exploreLinks,
  formTitle,
  formSubtitle,
  nameLabel,
  namePlaceholder,
  emailLabel,
  emailPlaceholder,
  companyLabel,
  companyPlaceholder,
  serviceLabel,
  serviceOptions,
  budgetLabel,
  budgetOptionalTag,
  budgetPlaceholder,
  messageLabel,
  messagePlaceholder,
  submitText,
  sendingText,
  successTitle,
  successText,
  errorInvalid,
  errorMessage,
  errorSend,
  retryText,
  requiredNote,
  initialService,
}: ContactEnquirySectionProps) {
  const form = useSiteForm();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(
    initialService && serviceOptions.includes(initialService)
      ? initialService
      : (serviceOptions[0] ?? ""),
  );
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (initialService && serviceOptions.includes(initialService)) {
      setService(initialService);
    }
  }, [initialService, serviceOptions]);

  useEffect(() => {
    if (!serviceOptions.includes(service)) {
      setService(serviceOptions[0] ?? "");
    }
  }, [service, serviceOptions]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      event.preventDefault();
      setValidationError(errorInvalid);
      return;
    }

    if (!trimmedMessage) {
      event.preventDefault();
      setValidationError(errorMessage);
      return;
    }

    setValidationError("");
    form.onSubmit(event);
  };

  const inputClass =
    "h-12 w-full border border-border bg-white px-4 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/65 transition-colors duration-200 focus:border-[var(--brand-electric)] focus:outline-none";

  return (
    <section
      id="enquiry"
      data-drift="model"
      aria-label={tag}
      className="surface-light relative scroll-mt-24 py-[var(--section-space)]"
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-16">
        {/* Left invitation & expectation guide */}
        <div className="flex flex-col justify-between gap-10">
          <BlurReveal className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                {number}
              </span>
              <span aria-hidden="true" className="h-px w-6 bg-border" />
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {tag}
              </p>
            </div>

            <h2 className="max-w-[16ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06] text-foreground">
              {inviteTitle}
            </h2>

            <p className="max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground">
              {inviteBody}
            </p>
          </BlurReveal>

          <BlurReveal delay={0.1} className="flex flex-col gap-5">
            <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {nextStepsLabel}
            </p>
            <div className="border-t border-border">
              {nextSteps.map((item, idx) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 border-b border-border py-4.5"
                >
                  <span
                    className={`mt-1 text-[0.6875rem] font-medium tabular-nums tracking-[0.14em] ${
                      idx === 1 ? "text-[var(--brand-violet-ink)]" : "text-[var(--brand-accent-ink)]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-heading)] text-[1.1rem] font-normal text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </BlurReveal>

          <BlurReveal delay={0.16} className="grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                <MapPin className="size-3.5 text-[var(--brand-accent-ink)]" strokeWidth={1.6} />
                <span>{locationLabel}</span>
              </div>
              <p className="font-[family-name:var(--font-heading)] text-[1.0625rem] text-foreground">
                {locations}
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                <Globe className="size-3.5 text-[var(--brand-violet-ink)]" strokeWidth={1.6} />
                <span>{languagesLabel}</span>
              </div>
              <p className="font-[family-name:var(--font-heading)] text-[1.0625rem] text-foreground">
                {languagesValue}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:col-span-2">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {exploreLabel}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {exploreLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="btn-link group text-foreground"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 text-[var(--brand-accent-ink)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </BlurReveal>
        </div>

        {/* Right full enquiry form */}
        <BlurReveal
          delay={0.12}
          className="border border-border bg-[var(--brand-cloud-soft,rgba(255,255,255,0.6))] p-6 shadow-sm sm:p-9 lg:p-11"
        >
          <div className="mb-8 flex flex-col gap-1.5 border-b border-border pb-6">
            <h3 className="font-[family-name:var(--font-heading)] text-[1.5rem] font-normal text-foreground">
              {formTitle}
            </h3>
            <p className="text-[length:var(--text-small)] text-muted-foreground">
              {formSubtitle}
            </p>
          </div>

          {form.sent ? (
            <div className="flex flex-col gap-5 py-10">
              <CheckCircle2
                aria-hidden="true"
                className="size-10 text-[var(--brand-accent-ink)]"
                strokeWidth={1.5}
              />
              <h4 className="font-[family-name:var(--font-heading)] text-[1.5rem] font-normal text-foreground">
                {successTitle}
              </h4>
              <p className="max-w-[30rem] text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground">
                {successText}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5">
              {form.honeypot}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/85">
                    {nameLabel}
                  </span>
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={namePlaceholder}
                    className={inputClass}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/85">
                    {emailLabel}
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={emailPlaceholder}
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/85">
                  {companyLabel}
                </span>
                <input
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={companyPlaceholder}
                  className={inputClass}
                />
              </label>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/85">
                    {serviceLabel}
                  </span>
                  <div className="relative">
                    <select
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={`${inputClass} appearance-none pr-10`}
                    >
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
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

                <label className="grid gap-2">
                  <span className="flex items-center justify-between text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/85">
                    <span>{budgetLabel}</span>
                    <span className="font-normal text-muted-foreground">{budgetOptionalTag}</span>
                  </span>
                  <input
                    name="budget"
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder={budgetPlaceholder}
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/85">
                  {messageLabel}
                </span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={messagePlaceholder}
                  className="w-full resize-none border border-border bg-white px-4 py-3.5 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/65 transition-colors duration-200 focus:border-[var(--brand-electric)] focus:outline-none"
                />
              </label>

              {validationError && (
                <p
                  role="alert"
                  className="border-l-2 border-destructive pl-3 text-[length:var(--text-small)] text-destructive"
                >
                  {validationError}
                </p>
              )}

              {form.failed && (
                <p
                  role="alert"
                  className="border-l-2 border-destructive pl-3 text-[length:var(--text-small)] text-destructive"
                >
                  {errorSend}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[20rem] text-[0.75rem] leading-[1.5] text-muted-foreground">
                  {requiredNote}
                </p>
                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary w-full shrink-0 cursor-pointer disabled:opacity-65 sm:w-auto"
                >
                  <span>
                    {form.sending ? sendingText : form.failed ? retryText : submitText}
                  </span>
                  <ArrowRight className="size-4" strokeWidth={1.75} />
                </button>
              </div>
            </form>
          )}
        </BlurReveal>
      </div>
    </section>
  );
}
