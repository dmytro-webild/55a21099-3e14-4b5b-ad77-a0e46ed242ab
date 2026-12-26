import { useEffect } from "react";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import SubpageHeroSection from "@/components/sections/shared/SubpageHeroSection";
import ClosingCtaBand from "@/components/sections/shared/ClosingCtaBand";
import WorkPortfolioSection from "@/components/sections/work/WorkPortfolioSection";
import WorkTransparencySection from "@/components/sections/work/WorkTransparencySection";
import { useLanguage } from "@/utils/i18n";
import { WORK_PAGE_CONTENT } from "@/utils/workContent";

export default function WorkPage() {
  const { lang } = useLanguage();
  const content = WORK_PAGE_CONTENT[lang];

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

      <div id="work-hero" data-section="work-hero">
        <SubpageHeroSection
          eyebrow={content.hero.eyebrow}
          headline={content.hero.headline}
          description={content.hero.description}
          primaryCta={{ text: content.hero.primaryCta, href: "/contact" }}
          secondaryCta={{ text: content.hero.secondaryCta, href: "#concepts" }}
          highlights={content.hero.highlights}
          minHeightClass="min-h-[76svh]"
        />
      </div>

      <div id="work-portfolio" data-section="work-portfolio">
        <WorkPortfolioSection
          number={content.portfolio.number}
          tag={content.portfolio.tag}
          title={content.portfolio.title}
          description={content.portfolio.description}
          transparencyTitle={content.portfolio.transparencyTitle}
          transparencyBody={content.portfolio.transparencyBody}
          filters={content.portfolio.filters}
          viewDetails={content.portfolio.viewDetails}
          closeModal={content.portfolio.closeModal}
          contextLabel={content.portfolio.contextLabel}
          approachLabel={content.portfolio.approachLabel}
          highlightsLabel={content.portfolio.highlightsLabel}
          capabilitiesLabel={content.portfolio.capabilitiesLabel}
          modalDisclaimer={content.portfolio.modalDisclaimer}
          modalCta={content.portfolio.modalCta}
          projects={content.portfolio.projects}
        />
      </div>

      <div id="work-transparency" data-section="work-transparency">
        <WorkTransparencySection
          number={content.transparency.number}
          tag={content.transparency.tag}
          title={content.transparency.title}
          description={content.transparency.description}
          items={content.transparency.items}
        />
      </div>

      <div id="work-cta" data-section="work-cta">
        <ClosingCtaBand
          surface="light"
          eyebrow={content.closingCta.eyebrow}
          title={content.closingCta.title}
          description={content.closingCta.description}
          primaryCta={{ text: content.closingCta.primaryCta, href: "/contact" }}
          secondaryCta={{ text: content.closingCta.secondaryCta, href: "/services" }}
        />
      </div>
    </main>
  );
}
