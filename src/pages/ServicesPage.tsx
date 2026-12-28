import { useEffect, useState } from "react";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import ServicesHeroSection from "@/components/sections/services/ServicesHeroSection";
import ServicesIntroSection from "@/components/sections/services/ServicesIntroSection";
import ServiceDetailSection from "@/components/sections/services/ServiceDetailSection";
import ServicesComparisonSection from "@/components/sections/services/ServicesComparisonSection";
import ProcessSection from "@/components/sections/features/ProcessSection";
import PricingSection from "@/components/sections/pricing/PricingSection";
import MonthlySupportSection from "@/components/sections/pricing/MonthlySupportSection";
import FinalCtaSection from "@/components/sections/contact/FinalCtaSection";
import { useLanguage } from "@/utils/i18n";
import { MONTHLY_SUPPORT_CONTENT } from "@/utils/monthlySupportContent";
import {
  SERVICES_PAGE_CONTENT,
  type ServiceDetailId,
} from "@/utils/servicesContent";

export default function ServicesPage() {
  const { lang, t } = useLanguage();
  const content = SERVICES_PAGE_CONTENT[lang];
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceDetailId | null>(null);

  useEffect(() => {
    document.title = content.metaTitle;
  }, [content.metaTitle]);

  const serviceOptionById = content.services.reduce(
    (acc, service) => {
      acc[service.id] = service.ctaServiceOption;
      return acc;
    },
    {} as Record<ServiceDetailId, string>,
  );

  const handleSelectOption = (option: string) => {
    const matched = content.services.find((service) => service.ctaServiceOption === option);
    if (matched) setSelectedServiceId(matched.id);
  };

  const selectedServiceOption = selectedServiceId
    ? serviceOptionById[selectedServiceId]
    : undefined;

  return (
    <div data-pattern="grid" className="relative overflow-x-clip">
      <div className="kit-pattern" aria-hidden="true" />
      <ParticleDriftStage variant="signal" />

      <div id="services-hero" data-section="services-hero">
        <ServicesHeroSection
          eyebrow={content.hero.eyebrow}
          headline={content.hero.headline}
          description={content.hero.description}
          primaryCta={content.hero.primaryCta}
          secondaryCta={content.hero.secondaryCta}
          jumpLabel={content.hero.jumpLabel}
          services={content.services}
        />
      </div>

      <div id="introduction" data-section="services-intro">
        <ServicesIntroSection
          number={content.intro.number}
          tag={content.intro.tag}
          statement={content.intro.statement}
          leftTitle={content.intro.leftTitle}
          leftBody={content.intro.leftBody}
          rightTitle={content.intro.rightTitle}
          rightBody={content.intro.rightBody}
          pillarsLabel={content.intro.pillarsLabel}
          pillars={content.intro.pillars}
        />
      </div>

      {content.services.map((service, index) => {
        const isDark = index % 2 === 0;
        const driftRole =
          index === 0 ? "stars" : index === 1 ? "model" : index === 2 ? "stars" : "galaxy";

        return (
          <div key={service.id} id={service.id} data-section={`service-${service.id}`}>
            <ServiceDetailSection
              service={service}
              surface={isDark ? "dark" : "light"}
              driftRole={driftRole}
              reverse={index % 2 === 1}
              lang={lang}
              onSelectService={handleSelectOption}
            />
          </div>
        );
      })}

      <div id="comparison" data-section="services-comparison">
        <ServicesComparisonSection
          number={content.comparison.number}
          tag={content.comparison.tag}
          title={content.comparison.title}
          description={content.comparison.description}
          dimensionLabel={content.comparison.dimensionLabel}
          viewServiceLabel={content.comparison.viewServiceLabel}
          enquireLabel={content.comparison.enquireLabel}
          columns={content.comparison.columns}
          rows={content.comparison.rows}
          ctaOptions={serviceOptionById}
          onSelectService={handleSelectOption}
        />
      </div>

      <div id="process" data-section="services-process">
        <ProcessSection
          sectionNumber={content.process.number}
          tag={content.process.tag}
          title={content.process.title}
          description={content.process.description}
          deliverablesLabel={content.process.deliverablesLabel}
          steps={content.process.steps}
        />
      </div>

      <div id="pricing" data-section="services-pricing">
        <PricingSection
          sectionNumber="07"
          surface="dark"
          tag={t.pricing.tag}
          title={t.pricing.title}
          description={t.pricing.description}
          includesLabel={t.pricing.includesLabel}
          upfrontLabel={t.pricing.upfrontLabel}
          oneTimeLabel={t.pricing.oneTimeLabel}
          monthlyLabel={t.pricing.monthlyLabel}
          recurringLabel={t.pricing.recurringLabel}
          retainerLabel={t.pricing.retainerLabel}
          tiers={t.pricing.tiers}
          exclusions={t.pricing.exclusions}
          scopeNote={t.pricing.scopeNote}
          cta={{
            title: t.pricing.cta.title,
            description: t.pricing.cta.description,
            buttonText: t.pricing.cta.buttonText,
            href: "#contact",
          }}
        />
      </div>

      <div id="monthly-support" data-section="services-monthly-support">
        <MonthlySupportSection
          sectionNumber="08"
          surface="light"
          copy={MONTHLY_SUPPORT_CONTENT[lang]}
        />
      </div>

      <div id="contact" data-section="services-contact">
        <FinalCtaSection
          sectionNumber="09"
          surface="dark"
          selectedService={selectedServiceOption}
          tag={content.cta.tag}
          title={content.cta.title}
          description={content.cta.description}
          locationLabel={content.cta.locationLabel}
          locations={content.cta.locations}
          formTitle={content.cta.formTitle}
          nameLabel={content.cta.nameLabel}
          namePlaceholder={content.cta.namePlaceholder}
          emailLabel={content.cta.emailLabel}
          emailPlaceholder={content.cta.emailPlaceholder}
          companyLabel={content.cta.companyLabel}
          companyPlaceholder={content.cta.companyPlaceholder}
          serviceLabel={content.cta.serviceLabel}
          serviceOptions={content.cta.serviceOptions}
          messageLabel={content.cta.messageLabel}
          messagePlaceholder={content.cta.messagePlaceholder}
          submitText={content.cta.submitText}
          sendingText={content.cta.sendingText}
          successText={content.cta.successText}
          errorInvalid={content.cta.errorInvalid}
          errorSend={content.cta.errorSend}
          retryText={content.cta.retryText}
        />
      </div>
    </div>
  );
}
