import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import SubpageHeroSection from "@/components/sections/shared/SubpageHeroSection";
import ContactEnquirySection from "@/components/sections/contact/ContactEnquirySection";
import ContactFaqSection from "@/components/sections/contact/ContactFaqSection";
import { useLanguage } from "@/utils/i18n";
import { CONTACT_PAGE_CONTENT } from "@/utils/contactContent";

export default function ContactPage() {
  const { lang } = useLanguage();
  const content = CONTACT_PAGE_CONTENT[lang];
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get("service") ?? undefined;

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

      <div id="contact-hero" data-section="contact-hero">
        <SubpageHeroSection
          eyebrow={content.hero.eyebrow}
          headline={content.hero.headline}
          description={content.hero.description}
          highlights={content.hero.highlights}
          minHeightClass="min-h-[64svh]"
        />
      </div>

      <div id="contact-enquiry" data-section="contact-enquiry">
        <ContactEnquirySection
          {...content.enquiry}
          initialService={serviceParam}
        />
      </div>

      <div id="contact-faq" data-section="contact-faq">
        <ContactFaqSection
          number={content.faq.number}
          tag={content.faq.tag}
          title={content.faq.title}
          description={content.faq.description}
          items={content.faq.items}
        />
      </div>
    </main>
  );
}
