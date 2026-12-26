import { useEffect } from "react";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import SubpageHeroSection from "@/components/sections/shared/SubpageHeroSection";
import ClosingCtaBand from "@/components/sections/shared/ClosingCtaBand";
import IndustriesOverviewSection from "@/components/sections/industries/IndustriesOverviewSection";
import IndustryDetailBand from "@/components/sections/industries/IndustryDetailBand";
import { useLanguage } from "@/utils/i18n";
import { INDUSTRIES_PAGE_CONTENT } from "@/utils/industriesContent";

export default function IndustriesPage() {
  const { lang } = useLanguage();
  const content = INDUSTRIES_PAGE_CONTENT[lang];

  useEffect(() => {
    const prevTitle = document.title;
    document.title = content.metaTitle;
    return () => {
      document.title = prevTitle;
    };
  }, [content.metaTitle]);

  const railItems = content.sectors.map((sector) => ({
    number: sector.number,
    label: sector.navLabel,
    href: `#${sector.id}`,
  }));

  return (
    <main data-pattern="grid" className="relative overflow-x-clip">
      <div className="kit-pattern" aria-hidden="true" />
      <ParticleDriftStage variant="signal" />

      <div id="industries-hero" data-section="industries-hero">
        <SubpageHeroSection
          eyebrow={content.hero.eyebrow}
          headline={content.hero.headline}
          description={content.hero.description}
          primaryCta={{ text: content.hero.primaryCta, href: "/contact" }}
          secondaryCta={{ text: content.hero.secondaryCta, href: "/services" }}
          railLabel={content.hero.railLabel}
          railItems={railItems}
          minHeightClass="min-h-[82svh]"
        />
      </div>

      <div id="industries-overview" data-section="industries-overview">
        <IndustriesOverviewSection
          number={content.intro.number}
          tag={content.intro.tag}
          statement={content.intro.statement}
          leftTitle={content.intro.leftTitle}
          leftBody={content.intro.leftBody}
          rightTitle={content.intro.rightTitle}
          rightBody={content.intro.rightBody}
          frameworkLabel={content.intro.frameworkLabel}
          framework={content.intro.framework}
        />
      </div>

      {content.sectors.map((sector, index) => (
        <IndustryDetailBand
          key={sector.id}
          sector={sector}
          surface={index % 2 === 0 ? "dark" : "light"}
          servicesLabel={content.servicesLabel}
        />
      ))}

      <div id="industries-cta" data-section="industries-cta">
        <ClosingCtaBand
          surface="light"
          eyebrow={content.closingCta.eyebrow}
          title={content.closingCta.title}
          description={content.closingCta.description}
          primaryCta={{ text: content.closingCta.primaryCta, href: "/contact" }}
          secondaryCta={{ text: content.closingCta.secondaryCta, href: "/work" }}
        />
      </div>
    </main>
  );
}
