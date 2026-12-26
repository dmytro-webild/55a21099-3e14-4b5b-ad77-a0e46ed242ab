import { useEffect } from "react";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import SubpageHeroSection from "@/components/sections/shared/SubpageHeroSection";
import ClosingCtaBand from "@/components/sections/shared/ClosingCtaBand";
import AboutMissionSection from "@/components/sections/about/AboutMissionSection";
import AboutPrinciplesSection from "@/components/sections/about/AboutPrinciplesSection";
import AboutStandardsSection from "@/components/sections/about/AboutStandardsSection";
import AboutPresenceSection from "@/components/sections/about/AboutPresenceSection";
import { useLanguage } from "@/utils/i18n";
import { ABOUT_PAGE_CONTENT } from "@/utils/aboutContent";

export default function AboutPage() {
  const { lang } = useLanguage();
  const content = ABOUT_PAGE_CONTENT[lang];

  useEffect(() => {
    const prevTitle = document.title;
    document.title = content.metaTitle;
    return () => {
      document.title = prevTitle;
    };
  }, [content.metaTitle]);

  return (
    <main data-pattern="grid" className="relative overflow-x-clip">
      <div className="kit-pattern" aria-hidden="true" />
      <ParticleDriftStage variant="signal" />

      <div id="about-hero" data-section="about-hero">
        <SubpageHeroSection
          eyebrow={content.hero.eyebrow}
          headline={content.hero.headline}
          description={content.hero.description}
          primaryCta={{ text: content.hero.primaryCta, href: "/contact" }}
          secondaryCta={{ text: content.hero.secondaryCta, href: "#standards" }}
          highlights={content.hero.highlights}
          minHeightClass="min-h-[76svh]"
        />
      </div>

      <div id="about-mission" data-section="about-mission">
        <AboutMissionSection
          number={content.mission.number}
          tag={content.mission.tag}
          statement={content.mission.statement}
          leftTitle={content.mission.leftTitle}
          leftBody={content.mission.leftBody}
          rightTitle={content.mission.rightTitle}
          rightBody={content.mission.rightBody}
          layersLabel={content.mission.layersLabel}
          layers={content.mission.layers}
        />
      </div>

      <div id="about-principles" data-section="about-principles">
        <AboutPrinciplesSection
          number={content.principles.number}
          tag={content.principles.tag}
          title={content.principles.title}
          description={content.principles.description}
          items={content.principles.items}
        />
      </div>

      <div id="about-standards" data-section="about-standards">
        <AboutStandardsSection
          number={content.standards.number}
          tag={content.standards.tag}
          title={content.standards.title}
          description={content.standards.description}
          rows={content.standards.rows}
        />
      </div>

      <div id="about-presence" data-section="about-presence">
        <AboutPresenceSection
          number={content.presence.number}
          tag={content.presence.tag}
          title={content.presence.title}
          description={content.presence.description}
          citiesLabel={content.presence.citiesLabel}
          cities={content.presence.cities}
          languageLabel={content.presence.languageLabel}
          languageDetail={content.presence.languageDetail}
          ctaText={content.presence.ctaText}
        />
      </div>

      <div id="about-cta" data-section="about-cta">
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
