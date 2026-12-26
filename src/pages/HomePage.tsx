import HeroDrift from "@/components/sections/hero/HeroDrift";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutLitStatement from "@/components/sections/about/AboutLitStatement";
import PricingGlassTiers from "@/components/sections/pricing/PricingGlassTiers";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="orbit"
      />

      <LoaderParticleCount
        brand="Joaura"
        label="Initializing intelligent systems"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Technology that moves your business"
          description="Joaura helps businesses evolve through technology with premium websites, e-commerce, and custom AI built into your operations."
          tags={[
            "Web Development",
            "AI Integrations",
            "Custom Software"
          ]}
          primaryButton={{
            text: "Start a project",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Custom AI & Digital Systems"
          description="We build custom AI applications, modern web platforms, and automated workflows engineered for fast-growing enterprises."
          note="Deployed in your private cloud infrastructure."
          hint="Explore the system"
          touchHint="Drag to rotate view"
          primaryButton={{
            text: "Contact our team",
            href: "#contact"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Solutions"
          title="Intelligent Technology Solutions"
          items={[
            {
              title: "AI & Business Automation",
              description: "Embed intelligent workflows into your existing business systems to automate manual operations.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/site/b510b480-18fa-4a72-97ea-85808443d3c6.webp",
              imageAlt: "A woman wearing white linen pants.",
              href: "#contact"
            },
            {
              title: "Website Design & Development",
              description: "High-performance web applications and digital platforms engineered with modern visual precision.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/site/b0107577-498f-4e30-bde7-ea2f4ff2a596.webp",
              imageAlt: "A woman wearing a long floral print maxi dress.",
              href: "#contact"
            },
            {
              title: "E-Commerce Engineering",
              description: "Scalable online store platforms designed for high conversion rates and seamless transactions.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/site/3f01f988-4825-45a9-ad7c-9df1cbb1c1e8.webp",
              imageAlt: "A grey polka dot top and matching pants set on a hanger.",
              href: "#contact"
            },
            {
              title: "Custom AI Applications",
              description: "Bespoke software solutions tailored to solve unique operational challenges for growing companies.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-energy-innovations_23-2148820171.jpg",
              imageAlt: "Man working on energy innovations",
              href: "#contact"
            }
          ]}
          linkText="Learn more"
        />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="Our Expertise"
          title="We design and engineer tailored web platforms, scalable e-commerce systems, and intelligent business automations for growing companies across Canada."
          items={[
            {
              title: "Montreal & Toronto",
              description: "Operating from Canada's main tech hubs to deliver dedicated software engineering and strategy for growing brands."
            },
            {
              title: "Tailored AI",
              description: "Custom software applications and workflow automations built specifically around your proprietary operational data."
            }
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/site/d1e7ebeb-c6fd-4990-bbf2-1ebe023f377a.webp"
          imageAlt="A woman wearing a green patterned long-sleeved top."
          imageCaption="montréal · toronto labs"
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassTiers" data-webild-section-id="PricingGlassTiers-1" data-section="pricing">
        <PricingGlassTiers
          tag="Engagements"
          title="Structured models for high-impact results"
          items={[
            {
              title: "Web Platforms",
              price: "Custom",
              period: "per project",
              description: "High-performance websites and bespoke digital platforms for modern businesses.",
              features: [
                "Custom web engineering",
                "Design system architecture",
                "Speed & SEO optimization",
                "CMS integration"
              ],
              button: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              title: "E-Commerce Tech",
              price: "Custom",
              period: "per project",
              description: "Scalable online stores engineered for optimal performance and conversion.",
              features: [
                "Headless storefront build",
                "Payment gateway setup",
                "Inventory & ERP sync",
                "Conversion optimization"
              ],
              button: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              title: "AI & Automation",
              price: "Custom",
              period: "per build",
              description: "Custom artificial intelligence tools, automated workflows, and enterprise software.",
              features: [
                "Custom AI integrations",
                "Business process automation",
                "Bespoke software build",
                "Dedicated technical partner"
              ],
              button: {
                text: "Book consultation",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Testimonials"
          title="Trusted by businesses"
          items={[
            {
              quote: "The quality of this work exceeded my expectations. A truly elegant piece for our digital strategy.",
              name: "Alex T.",
              role: "CEO",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-businessman-standing-office_23-2147899580.jpg",
              imageAlt: "Portrait of a happy businessman standing in office"
            },
            {
              quote: "I was looking for something elegant but not too formal, and Joaura was spot on.",
              name: "Sarah J.",
              role: "Founder",
              imageSrc: "https://img.b2bpic.net/free-photo/indoor-shot-attractive-caucasian-teenage-woman-with-long-dark-hair-sitting-desk-with-lots-textbooks_273609-1136.jpg",
              imageAlt: "Indoor shot of attractive Caucasian teenage woman with long dark hair sitting at desk with lots of textbooks"
            },
            {
              quote: "Highly recommend! The automation integration is just right.",
              name: "Michael C.",
              role: "Director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-unhappy-mature-bearded-accountant-working-company-office_176420-7928.jpg",
              imageAlt: "Portrait of unhappy mature bearded accountant working in company office"
            },
            {
              quote: "Exquisite quality and neat delivery. Exceeded our expectations.",
              name: "David K.",
              role: "Product Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-young-man-showing-blank-sheet-paper_1262-18517.jpg",
              imageAlt: "Happy young man showing blank sheet of paper"
            },
            {
              quote: "Perfect for our special project. The attention to detail is exquisite.",
              name: "Emily R.",
              role: "Marketing Director",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-woman-smiling_93675-133804.jpg",
              imageAlt: "Beautiful woman smiling"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Common questions"
          items={[
            {
              title: "Where are you based?",
              description: "We have offices in Montréal, QC and Toronto, ON."
            },
            {
              title: "How do we start?",
              description: "Click 'Start a project' and send us your inquiry."
            },
            {
              title: "Do you offer maintenance?",
              description: "Yes, we provide ongoing support for all our digital experiences."
            },
            {
              title: "What custom AI solutions do you build?",
              description: "We build custom workflow automation, intelligent AI assistants, predictive data models, and seamless API integrations tailored to your business processes."
            },
            {
              title: "How long does a project typically take?",
              description: "Timelines depend on scope. Web development and e-commerce platforms typically launch within 4 to 8 weeks, while enterprise AI systems follow structured milestones."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Start a project"
          namePlaceholder="Your name"
          emailPlaceholder="Work email"
          buttonText="Send inquiry"
          successText="Thank you. Our Montreal or Toronto team will respond shortly."
          errorText="Please provide a valid work email address to continue."
          sendingText="Sending..."
          sendErrorText="Unable to send. Please try again or call us."
        />
      </div>
    </>
  );
}
