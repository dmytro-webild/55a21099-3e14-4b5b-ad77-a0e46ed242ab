import { useEffect } from "react";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import ModelStage from "@/components/kit/ModelStage";
import JoauraMarkJ from "@/components/models/JoauraMarkJ";
import HeroDrift from "@/components/sections/hero/HeroDrift";
import IntroSection from "@/components/sections/about/IntroSection";
import ServicesSection from "@/components/sections/features/ServicesSection";
import WhyJoauraSection from "@/components/sections/about/WhyJoauraSection";
import IndustriesSection from "@/components/sections/features/IndustriesSection";
import ProcessSection from "@/components/sections/features/ProcessSection";
import SelectedWorkSection from "@/components/sections/work/SelectedWorkSection";
import PricingSection from "@/components/sections/pricing/PricingSection";
import MonthlySupportSection from "@/components/sections/pricing/MonthlySupportSection";
import FinalCtaSection from "@/components/sections/contact/FinalCtaSection";
import { LOGO_URL } from "@/components/Layout";
import { useLanguage } from "@/utils/i18n";
import { MONTHLY_SUPPORT_CONTENT } from "@/utils/monthlySupportContent";

const JOAURA_MARK = <JoauraMarkJ />;

export default function HomePage() {
  const { lang, t } = useLanguage();

  useEffect(() => {
    const title =
      lang === "fr"
        ? "Joaura | Expériences numériques et solutions intelligentes"
        : "Joaura | Digital Experiences & Intelligent Solutions";
    const description =
      lang === "fr"
        ? "Joaura est une agence numérique et IA établie à Montréal et Toronto, spécialisée en design web, commerce en ligne, automatisation IA et logiciels sur mesure."
        : "Joaura is a digital and AI technology agency based in Montréal and Toronto specializing in website design, e-commerce, AI automation, and custom software.";
    document.title = title;
    const setMeta = (selector: string, content: string) => {
      document.querySelector(selector)?.setAttribute("content", content);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
  }, [lang]);

  return (
    <div data-pattern="grid" className="relative overflow-x-clip">
      <div className="kit-pattern" aria-hidden="true" />
      <ParticleDriftStage variant="signal" />
      <ModelStage model={JOAURA_MARK} skipIntro />
      <LoaderParticleCount
        brand="Joaura"
        logoSrc={LOGO_URL}
        label={t.loaderLabel}
        introDelay={0.9}
      />

      <div id="home" data-section="hero">
        <HeroDrift
          eyebrow={t.hero.eyebrow}
          title={t.hero.headline}
          description={t.hero.description}
          tags={t.hero.tags}
          primaryButton={{ text: t.hero.primaryCta, href: "/contact" }}
          secondaryButton={{ text: t.hero.secondaryCta, href: "/services" }}
          scrollCue={t.hero.scrollCue}
          locationLine={t.hero.locationLine}
          introDelay={0.95}
        />
      </div>

      <div id="about" data-section="about">
        <IntroSection
          tag={t.intro.tag}
          statement={t.intro.statement}
          bodyLeftTitle={t.intro.bodyLeftTitle}
          bodyLeft={t.intro.bodyLeft}
          bodyRightTitle={t.intro.bodyRightTitle}
          bodyRight={t.intro.bodyRight}
          architectureLabel={t.intro.architectureLabel}
          nodes={t.intro.nodes}
        />
      </div>

      <div id="services" data-section="services">
        <ServicesSection
          tag={t.services.tag}
          title={t.services.title}
          description={t.services.description}
          items={t.services.items}
        />
      </div>

      <div id="why-joaura" data-section="why-joaura">
        <WhyJoauraSection
          tag={t.why.tag}
          title={t.why.title}
          description={t.why.description}
          items={t.why.items}
        />
      </div>

      <div id="industries" data-section="industries">
        <IndustriesSection
          tag={t.industries.tag}
          title={t.industries.title}
          description={t.industries.description}
          items={t.industries.items}
        />
      </div>

      <div id="process" data-section="process">
        <ProcessSection
          tag={t.process.tag}
          title={t.process.title}
          description={t.process.description}
          deliverablesLabel={t.process.deliverablesLabel}
          prevLabel={t.process.prevLabel}
          nextLabel={t.process.nextLabel}
          steps={t.process.steps}
        />
      </div>

      <div id="work" data-section="work">
        <SelectedWorkSection
          tag={t.work.tag}
          title={t.work.title}
          description={t.work.description}
          demoNotice={t.work.demoNotice}
          filters={t.work.filters}
          viewDetails={t.work.viewDetails}
          closeModal={t.work.closeModal}
          highlightsLabel={t.work.highlightsLabel}
          capabilitiesLabel={t.work.capabilitiesLabel}
          modalCta={t.work.modalCta}
          automationNodes={t.work.automationNodes}
          projects={t.work.projects}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingSection
          sectionNumber="07"
          tag={t.pricing.tag}
          title={t.pricing.title}
          description={t.pricing.description}
          includesLabel={t.pricing.includesLabel}
          tiers={t.pricing.tiers}
          scopeNote={t.pricing.scopeNote}
          cta={{
            title: t.pricing.cta.title,
            description: t.pricing.cta.description,
            buttonText: t.pricing.cta.buttonText,
            href: "/contact",
          }}
        />
      </div>

      <div id="monthly-support" data-section="monthly-support">
        <MonthlySupportSection
          sectionNumber="08"
          surface="dark"
          copy={MONTHLY_SUPPORT_CONTENT[lang]}
        />
      </div>

      <div id="contact" data-section="contact">
        <FinalCtaSection
          sectionNumber="09"
          surface="light"
          tag={t.cta.tag}
          title={t.cta.title}
          description={t.cta.description}
          locationLabel={t.cta.locationLabel}
          locations={t.cta.locations}
          formTitle={t.cta.formTitle}
          nameLabel={t.cta.nameLabel}
          namePlaceholder={t.cta.namePlaceholder}
          emailLabel={t.cta.emailLabel}
          emailPlaceholder={t.cta.emailPlaceholder}
          companyLabel={t.cta.companyLabel}
          companyPlaceholder={t.cta.companyPlaceholder}
          serviceLabel={t.cta.serviceLabel}
          serviceOptions={t.cta.serviceOptions}
          messageLabel={t.cta.messageLabel}
          messagePlaceholder={t.cta.messagePlaceholder}
          submitText={t.cta.submitText}
          sendingText={t.cta.sendingText}
          successText={t.cta.successText}
          errorInvalid={t.cta.errorInvalid}
          errorSend={t.cta.errorSend}
          retryText={t.cta.retryText}
        />
      </div>
    </div>
  );
}
