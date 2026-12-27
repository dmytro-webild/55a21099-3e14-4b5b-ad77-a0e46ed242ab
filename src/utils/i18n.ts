import { createContext, useContext } from "react";

export type Lang = "en" | "fr";

type ServiceItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  linkText: string;
};

type PillarItem = {
  id: string;
  title: string;
  description: string;
};

type IndustryItem = {
  id: string;
  title: string;
  description: string;
  focus: string;
};

type ProcessStep = {
  step: string;
  title: string;
  summary: string;
  deliverables: string[];
};

export type WorkCategory = "all" | "web" | "ecommerce" | "ai" | "software";

export type WorkProject = {
  id: string;
  number: string;
  category: Exclude<WorkCategory, "all">;
  badge: string;
  categoryLabel: string;
  sector: string;
  title: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  serviceQuery: string;
  mockupType: "legal" | "commerce" | "automation" | "healthcare";
};

export type PricingTierCopy = {
  id: string;
  title: string;
  pricePrefix?: string;
  price: string;
  currency?: string;
  description: string;
  features: string[];
  linkText: string;
  serviceOption: string;
};

export type RecurringServiceCopy = {
  id: string;
  title: string;
  description: string;
};

export type SiteCopy = {
  loaderLabel: string;
  nav: {
    home: string;
    services: string;
    industries: string;
    work: string;
    about: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    langLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    tags: string[];
    scrollCue: string;
    locationLine: string;
  };
  intro: {
    tag: string;
    statement: string;
    bodyLeftTitle: string;
    bodyLeft: string;
    bodyRightTitle: string;
    bodyRight: string;
    architectureLabel: string;
    nodes: { label: string; detail: string }[];
  };
  services: {
    tag: string;
    title: string;
    description: string;
    items: ServiceItem[];
  };
  why: {
    tag: string;
    title: string;
    description: string;
    items: PillarItem[];
  };
  industries: {
    tag: string;
    title: string;
    description: string;
    items: IndustryItem[];
  };
  process: {
    tag: string;
    title: string;
    description: string;
    deliverablesLabel: string;
    prevLabel: string;
    nextLabel: string;
    steps: ProcessStep[];
  };
  work: {
    tag: string;
    title: string;
    description: string;
    demoNotice: string;
    filters: { id: WorkCategory; label: string }[];
    viewDetails: string;
    closeModal: string;
    challengeLabel: string;
    approachLabel: string;
    highlightsLabel: string;
    capabilitiesLabel: string;
    modalDisclaimer: string;
    modalCta: string;
    automationNodes: [string, string, string];
    projects: WorkProject[];
  };
  pricing: {
    navLabel: string;
    tag: string;
    title: string;
    description: string;
    includesLabel: string;
    tiers: PricingTierCopy[];
    scopeNote: string;
    recurring: {
      tag: string;
      title: string;
      description: string;
      planLabel: string;
      items: RecurringServiceCopy[];
    };
    cta: {
      title: string;
      description: string;
      buttonText: string;
    };
  };
  cta: {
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
  footer: {
    note: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    montreal: string;
    toronto: string;
    ctaText: string;
    languages: string;
    copyright: string;
  };
};

export const SITE_CONTENT: Record<Lang, SiteCopy> = {
  en: {
    loaderLabel: "Preparing intelligent systems",
    nav: {
      home: "Home",
      services: "Services",
      industries: "Industries",
      work: "Work",
      about: "About",
      contact: "Contact",
      cta: "Let's Talk",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      langLabel: "Select language",
    },
    hero: {
      eyebrow: "Montréal · Toronto — Digital & AI Technology Agency",
      headline: "Smarter businesses start with intelligent technology.",
      description:
        "We help businesses move forward through premium digital experiences, intelligent automation and technology designed around the way they work.",
      primaryCta: "Start a Project",
      secondaryCta: "Explore Our Services",
      tags: ["Web Experiences", "E-Commerce", "AI Automation", "Custom Software"],
      scrollCue: "Scroll to explore",
      locationLine: "Montréal · Toronto",
    },
    intro: {
      tag: "Introduction",
      statement:
        "Joaura partners with ambitious businesses to design digital experiences and intelligent systems that simplify operations and support lasting growth.",
      bodyLeftTitle: "Built around how you work",
      bodyLeft:
        "Technology should adapt to your team—not force awkward workarounds. We combine product design, disciplined engineering, and practical AI to create platforms that feel effortless to use and straightforward to maintain.",
      bodyRightTitle: "A long-term technology partner",
      bodyRight:
        "We work closely with small and medium-sized businesses, startups, and established organizations—guiding each project from early discovery through launch and continuous refinement.",
      architectureLabel: "Integrated capability model",
      nodes: [
        { label: "Experience Layer", detail: "Web platforms, design systems & storefronts" },
        { label: "Intelligence Layer", detail: "Applied AI workflows & smart integrations" },
        { label: "Operations Layer", detail: "Custom software, portals & connected APIs" },
      ],
    },
    services: {
      tag: "Services",
      title: "Four disciplines engineered to work together.",
      description:
        "Whether you need a flagship digital presence or an internal automation system, every engagement is designed for clarity, performance, and longevity.",
      items: [
        {
          id: "web",
          title: "Website Development",
          subtitle: "Digital Platforms & Brand Systems",
          description:
            "Fast, accessible, and thoughtfully designed websites that communicate your value clearly and turn visitors into qualified conversations.",
          capabilities: ["Design systems & UI engineering", "Bilingual content architecture", "Performance & technical SEO", "CMS & headless publishing"],
          linkText: "Discuss a website project",
        },
        {
          id: "ecommerce",
          title: "E-Commerce",
          subtitle: "Storefronts Built for Reliability",
          description:
            "Scalable online stores shaped around smooth discovery, frictionless checkout, and dependable connections to the tools powering your inventory.",
          capabilities: ["Custom storefront experiences", "Checkout & payment flows", "Inventory & ERP synchronization", "Catalog structure & scaling"],
          linkText: "Discuss an e-commerce build",
        },
        {
          id: "ai",
          title: "AI Integration & Automation",
          subtitle: "Practical Workflows & Applied AI",
          description:
            "Intelligent automation embedded directly into your existing processes to reduce repetitive manual tasks and surface clearer information.",
          capabilities: ["Internal AI assistants & search", "Document & intake automation", "CRM & operational workflows", "API orchestration & guardrails"],
          linkText: "Explore AI automation",
        },
        {
          id: "software",
          title: "Custom Software",
          subtitle: "Tailored Tools & Client Portals",
          description:
            "Purpose-built web applications and internal systems engineered to solve specific operational challenges that off-the-shelf software leaves behind.",
          capabilities: ["Bespoke operational dashboards", "Client & partner portals", "System migrations & APIs", "Maintainable cloud architecture"],
          linkText: "Plan custom software",
        },
      ],
    },
    why: {
      tag: "Why Joaura",
      title: "Clarity in strategy. Precision in execution.",
      description:
        "We operate as a focused technology partner—pairing modern engineering standards with pragmatic business thinking.",
      items: [
        {
          id: "strategy",
          title: "Thoughtful Strategy",
          description:
            "Every project starts by understanding your goals, bottlenecks, and customers so technology serves a clear operational purpose from day one.",
        },
        {
          id: "execution",
          title: "Premium Execution",
          description:
            "Clean typography, deliberate spacing, strong performance, and well-structured codebases crafted to represent your brand with confidence.",
        },
        {
          id: "innovation",
          title: "Practical Innovation",
          description:
            "We apply AI and modern automation where they create real leverage—eliminating noise, avoiding gimmicks, and prioritizing reliability.",
        },
        {
          id: "partnership",
          title: "Long-Term Partnership",
          description:
            "We communicate transparently, document thoroughly, and remain available after launch so your digital systems evolve smoothly with your business.",
        },
      ],
    },
    industries: {
      tag: "Industries",
      title: "Tailored technology across core sectors.",
      description:
        "Different industries run on different rhythms. We design interfaces and automated workflows that reflect the realities of each team.",
      items: [
        {
          id: "professional",
          title: "Professional Services",
          description: "Clear digital positioning, bilingual web platforms, and structured client intake for advisory, legal, and consulting firms.",
          focus: "Client portals · Intake workflows",
        },
        {
          id: "realestate",
          title: "Real Estate",
          description: "Refined property showcases, lead routing automation, and custom tools for brokerages, developers, and management teams.",
          focus: "Property platforms · Lead routing",
        },
        {
          id: "restaurants",
          title: "Restaurants",
          description: "Modern hospitality websites, reservation and ordering flows, and streamlined operational tools for single or multi-location brands.",
          focus: "Digital menus · Ordering flows",
        },
        {
          id: "construction",
          title: "Construction",
          description: "Credible project showcases, quote intake systems, and field-to-office workflow automation that reduce administrative friction.",
          focus: "Quote automation · Project hubs",
        },
        {
          id: "healthcare",
          title: "Healthcare",
          description: "Calm, accessible patient experiences, structured appointment journeys, and supportive administrative automation.",
          focus: "Accessible UX · Patient intake",
        },
        {
          id: "ecommerce",
          title: "E-Commerce",
          description: "Custom storefronts, connected inventory systems, and streamlined post-purchase operations built for growing retail brands.",
          focus: "Headless stores · ERP sync",
        },
      ],
    },
    process: {
      tag: "Our Process",
      title: "A disciplined path from idea to impact.",
      description:
        "Five structured phases keep decisions transparent, timelines predictable, and quality consistent from kickoff through continuous improvement.",
      deliverablesLabel: "Key outcomes",
      prevLabel: "Previous step",
      nextLabel: "Next step",
      steps: [
        {
          step: "01",
          title: "Discover",
          summary:
            "We listen first—auditing your current digital footprint, tools, workflows, and goals to uncover where technology can create the clearest improvement.",
          deliverables: ["Stakeholder discovery sessions", "Workflow & tool audit", "Opportunity mapping"],
        },
        {
          step: "02",
          title: "Strategize",
          summary:
            "We translate findings into a clear roadmap covering architecture, user journeys, bilingual content structure, and phased delivery milestones.",
          deliverables: ["Information architecture", "Technical stack specification", "Milestone roadmap"],
        },
        {
          step: "03",
          title: "Build",
          summary:
            "Design and engineering advance in focused cycles with shared previews so you can review real progress early and often.",
          deliverables: ["Interactive UI & design system", "Full-stack & AI implementation", "Iterative preview reviews"],
        },
        {
          step: "04",
          title: "Launch",
          summary:
            "Before going live, every experience is checked for speed, accessibility, security, and edge cases—followed by clean onboarding for your team.",
          deliverables: ["QA & performance optimization", "Controlled deployment", "Documentation & handoff"],
        },
        {
          step: "05",
          title: "Improve",
          summary:
            "Launch marks the start of momentum. We refine based on real feedback, expand automations carefully, and keep your platform dependable.",
          deliverables: ["Ongoing enhancements", "Workflow expansion", "Technical support"],
        },
      ],
    },
    work: {
      tag: "Selected Work",
      title: "Four concept case studies built to show our craft.",
      description:
        "Because client engagements are often confidential or custom-scoped, these clearly labeled demonstration concepts show how Joaura approaches interface design, architecture, commerce, and intelligent automation.",
      demoNotice: "Demonstration concepts only — fictional sample projects showcasing our craft, not real client engagements.",
      filters: [
        { id: "all", label: "All Concepts" },
        { id: "web", label: "Web Development" },
        { id: "ecommerce", label: "E-Commerce" },
        { id: "ai", label: "AI & Automation" },
        { id: "software", label: "Custom Software" },
      ],
      viewDetails: "View case study",
      closeModal: "Close preview",
      challengeLabel: "The challenge",
      approachLabel: "Our approach",
      highlightsLabel: "Key deliverables",
      capabilitiesLabel: "Capabilities shown",
      modalDisclaimer: "Sample demonstration concept created by Joaura — not a real client project.",
      modalCta: "Discuss a similar project",
      automationNodes: ["RFP / PDF", "AI Extract", "Team Review"],
      projects: [
        {
          id: "vellum-legal",
          number: "01",
          category: "web",
          badge: "Demonstration Concept",
          categoryLabel: "Web Development",
          sector: "Professional Services",
          title: "Meridian Advisory",
          summary:
            "Editorial corporate website and guided bilingual intake flow designed for a multidisciplinary advisory and legal practice.",
          overview:
            "A demonstration case study exploring how a consulting or legal firm can communicate complex expertise with calm hierarchy, crisp typography, and streamlined client intake—without cluttered layouts or generic templates.",
          challenge:
            "Advisory firms often bury practice areas under dense walls of text and confusing navigation, causing prospective clients to abandon inquiries before reaching the right partner.",
          approach:
            "We structured a modular bilingual design system pairing restrained editorial typography with guided practice-area discovery and a short qualification flow routed directly to the right team.",
          highlights: [
            "Modular bilingual content architecture (EN / FR)",
            "Guided practice-area navigation and smart inquiry routing",
            "Accessible, high-contrast editorial typography system",
          ],
          stack: ["React", "TypeScript", "Design System", "Bilingual CMS"],
          image: "photo://modern minimalist architectural glass office boardroom moody lighting",
          imageAlt: "Architectural glass office boardroom interior representing the Meridian Advisory web platform concept",
          serviceQuery: "Website Development",
          mockupType: "legal",
        },
        {
          id: "nordic-commerce",
          number: "02",
          category: "ecommerce",
          badge: "Demonstration Concept",
          categoryLabel: "E-Commerce",
          sector: "Specialty Retail",
          title: "Maison Boréal",
          summary:
            "Headless specialty storefront uniting editorial product storytelling, structured specifications, and frictionless mobile checkout.",
          overview:
            "A demonstration storefront illustrating how modern retail brands can pair refined visual presentation with resilient e-commerce engineering, reliable inventory sync patterns, and fast mobile purchasing.",
          challenge:
            "Specialty retailers frequently struggle to balance rich brand photography with quick variant comparison, clear stock visibility, and fast checkout on mobile devices.",
          approach:
            "We designed a clean headless architecture centered on instant catalog filtering, distraction-free slide-out cart UX, and webhook-ready synchronization between storefront, inventory, and fulfillment.",
          highlights: [
            "Structured catalog filtering and crystal-clear variant specs",
            "Minimal cart drawer and low-friction mobile checkout flow",
            "ERP-ready order and inventory webhook architecture",
          ],
          stack: ["Headless Storefront", "API Integration", "Checkout UX", "Analytics-Ready"],
          image: "photo://minimalist ceramic homeware editorial studio dark stone surface",
          imageAlt: "Minimalist ceramic homeware arranged on dark stone representing the Maison Boréal e-commerce concept",
          serviceQuery: "E-Commerce",
          mockupType: "commerce",
        },
        {
          id: "atelier-chantier",
          number: "03",
          category: "ai",
          badge: "Demonstration Concept",
          categoryLabel: "AI & Automation",
          sector: "Construction & Field Ops",
          title: "Cadre Field Ops",
          summary:
            "AI-assisted document workflow converting incoming construction RFPs, plans, and emails into structured, reviewable briefs.",
          overview:
            "A demonstration automation concept showing how project-based and construction teams can eliminate repetitive manual triage by turning unstructured PDFs and quote emails into organized, auditable project summaries.",
          challenge:
            "Estimating and operations teams lose hours sorting scattered quote attachments, subcontractor emails, and revised scope PDFs before meaningful work even begins.",
          approach:
            "We modeled a document extraction pipeline with mandatory human-in-the-loop review gates, automatically tagging trades, priorities, and missing specs while preserving a clean audit trail.",
          highlights: [
            "Automated PDF and email extraction with human review gates",
            "Structured task creation and priority routing by trade",
            "Audit-friendly status log connecting office and field teams",
          ],
          stack: ["Document AI", "Workflow Orchestration", "REST APIs", "Human Review"],
          image: "photo://architect reviewing architectural blueprints studio desk modern lighting",
          imageAlt: "Architectural blueprints and project plans on a modern desk representing the Cadre Field Ops AI workflow concept",
          serviceQuery: "AI Integration & Automation",
          mockupType: "automation",
        },
        {
          id: "clinique-horizon",
          number: "04",
          category: "software",
          badge: "Demonstration Concept",
          categoryLabel: "Custom Software",
          sector: "Healthcare Operations",
          title: "Horizon Clinic Portal",
          summary:
            "Calm bilingual patient onboarding platform unifying appointment scheduling, multi-step intake forms, and staff queue dashboards.",
          overview:
            "A demonstration web application showing how outpatient clinics and wellness practices can replace fragmented spreadsheets and repetitive phone follow-ups with an intuitive, accessible digital intake experience.",
          challenge:
            "Clinic staff manage high daily volume across disconnected forms, manual reminders, and spreadsheets—creating delays for both reception teams and arriving patients.",
          approach:
            "We architected a role-aware web portal featuring accessible step-by-step bilingual patient forms, clear visit preparation checklists, and a calm real-time queue view for front-desk coordinators.",
          highlights: [
            "Accessible multi-step bilingual intake and preparation flows",
            "Clear administrative queue and appointment overview dashboard",
            "Role-aware workspace architecture built for simplicity",
          ],
          stack: ["Web Application", "Role-Based Views", "Form Engine", "Cloud-Ready"],
          image: "photo://calm minimalist modern medical clinic reception interior architecture",
          imageAlt: "Calm minimalist modern clinic interior representing the Horizon Clinic Portal software concept",
          serviceQuery: "Custom Software",
          mockupType: "healthcare",
        },
      ],
    },
    pricing: {
      navLabel: "Pricing",
      tag: "Pricing",
      title: "Transparent investment aligned with lasting value.",
      description:
        "Clear starting points in CAD designed for businesses seeking thoughtful strategy, disciplined engineering, and dependable execution.",
      includesLabel: "Key deliverables",
      tiers: [
        {
          id: "website-development",
          title: "Website Development",
          pricePrefix: "Starting at",
          price: "$1,500",
          currency: "CAD",
          description:
            "A refined, fast digital foundation tailored to communicate your brand clearly and convert visitors.",
          features: [
            "Custom website design",
            "Responsive development",
            "Essential SEO setup",
            "Contact form integration",
            "Launch support",
          ],
          linkText: "Inquire about websites",
          serviceOption: "Website Development",
        },
        {
          id: "ecommerce-development",
          title: "E-commerce Development",
          pricePrefix: "Starting at",
          price: "$3,000",
          currency: "CAD",
          description:
            "A dependable online store crafted for seamless browsing, straightforward management, and confident checkout.",
          features: [
            "Custom online store",
            "Product and collection setup",
            "Payment integration",
            "Responsive shopping experience",
            "Essential SEO setup",
          ],
          linkText: "Inquire about e-commerce",
          serviceOption: "E-Commerce",
        },
        {
          id: "ai-integration-automation",
          title: "AI Integration & Automation",
          pricePrefix: "Starting at",
          price: "$750",
          currency: "CAD",
          description:
            "Practical AI and workflow automation integrated directly into the tools your team already relies on.",
          features: [
            "AI-powered business solutions",
            "Chatbot integration",
            "Workflow automation",
            "Business process improvements",
            "Integration with relevant tools",
          ],
          linkText: "Inquire about AI solutions",
          serviceOption: "AI Integration & Automation",
        },
        {
          id: "custom-software-ai-applications",
          title: "Custom Software & AI Applications",
          price: "Custom pricing",
          description:
            "End-to-end digital platforms and intelligent applications architected around your operational requirements.",
          features: [
            "Tailored application development",
            "Backend and API development",
            "AI-powered functionality",
            "Cloud deployment",
            "Ongoing technical support",
          ],
          linkText: "Discuss custom software",
          serviceOption: "Custom Software",
        },
      ],
      scopeNote:
        "All prices are listed in CAD. Final pricing depends on project complexity, scope, and specific requirements.",
      recurring: {
        tag: "Optional Recurring Services",
        title: "Ongoing care after launch.",
        description:
          "Keep your website, infrastructure, and intelligent workflows reliable and evolving alongside your business.",
        planLabel: "Custom monthly plans",
        items: [
          {
            id: "website-maintenance",
            title: "Website maintenance and support",
            description:
              "Regular updates, content adjustments, performance checks, and responsive technical assistance.",
          },
          {
            id: "hosting-management",
            title: "Hosting and technical management",
            description:
              "Reliable deployment oversight, security monitoring, backups, and infrastructure upkeep.",
          },
          {
            id: "ai-monitoring",
            title: "AI system monitoring and optimization",
            description:
              "Ongoing evaluation, prompt and model refinement, and quality tuning for deployed AI features.",
          },
          {
            id: "automation-maintenance",
            title: "Automation maintenance",
            description:
              "API health checks, workflow troubleshooting, and updates as your connected tools evolve.",
          },
        ],
      },
      cta: {
        title: "Need a tailored proposal for your project?",
        description:
          "Share your goals and scope, and we will prepare a clear, transparent quote in CAD aligned with what your business needs.",
        buttonText: "Request a Custom Quote",
      },
    },
    cta: {
      tag: "Final Step",
      title: "Ready to discuss your next project?",
      description:
        "Tell us what you are building or where your operations feel slowed down. We will respond with clear thoughts on approach and next steps.",
      locationLabel: "Operating across Canada",
      locations: "Montréal, QC · Toronto, ON",
      formTitle: "Start a conversation",
      nameLabel: "Full name",
      namePlaceholder: "Your name",
      emailLabel: "Work email",
      emailPlaceholder: "",
      companyLabel: "Company (optional)",
      companyPlaceholder: "Company name",
      serviceLabel: "Area of focus",
      serviceOptions: [
        "Website Development",
        "E-Commerce",
        "AI Integration & Automation",
        "Custom Software",
        "Monthly Services & Ongoing Support",
        "Not sure yet — let's discuss",
      ],
      messageLabel: "Project overview",
      messagePlaceholder: "Share a brief outline of your goals or timeline...",
      submitText: "Send Inquiry",
      sendingText: "Sending...",
      successText: "Thank you. Your inquiry has been received and our team will follow up shortly.",
      errorInvalid: "Please enter your name and a valid email address.",
      errorSend: "Unable to send right now. Please try again on the published site.",
      retryText: "Try again",
    },
    footer: {
      note: "Digital experiences, intelligent automation, and custom software engineered for growing businesses in Montréal and Toronto.",
      navTitle: "Navigation",
      servicesTitle: "Services",
      contactTitle: "Contact",
      montreal: "Montréal, QC",
      toronto: "Toronto, ON",
      ctaText: "Start a conversation",
      languages: "English · Français",
      copyright: "© 2026 Joaura. All rights reserved.",
    },
  },
  fr: {
    loaderLabel: "Préparation des systèmes intelligents",
    nav: {
      home: "Accueil",
      services: "Services",
      industries: "Secteurs",
      work: "Projets",
      about: "À propos",
      contact: "Contact",
      cta: "Parlons-en",
      menuOpen: "Ouvrir le menu",
      menuClose: "Fermer le menu",
      langLabel: "Choisir la langue",
    },
    hero: {
      eyebrow: "Montréal · Toronto — Agence numérique et IA",
      headline: "Des entreprises plus performantes grâce à une technologie intelligente.",
      description:
        "Nous aidons les entreprises à avancer grâce à des expériences numériques haut de gamme, à l'automatisation intelligente et à une technologie conçue autour de leur façon de travailler.",
      primaryCta: "Démarrer un projet",
      secondaryCta: "Découvrir nos services",
      tags: ["Expériences Web", "Commerce en ligne", "Automatisation IA", "Logiciels sur mesure"],
      scrollCue: "Défiler pour explorer",
      locationLine: "Montréal · Toronto",
    },
    intro: {
      tag: "Introduction",
      statement:
        "Joaura accompagne les entreprises ambitieuses dans la conception d'expériences numériques et de systèmes intelligents qui simplifient les opérations et soutiennent une croissance durable.",
      bodyLeftTitle: "Conçu selon votre réalité",
      bodyLeft:
        "La technologie doit s'adapter à votre équipe—jamais l'inverse. Nous combinons design produit, ingénierie rigoureuse et IA pratique pour créer des plateformes intuitives et faciles à faire évoluer.",
      bodyRightTitle: "Un partenaire technologique durable",
      bodyRight:
        "Depuis Montréal et Toronto, nous collaborons étroitement avec les PME, startups et organisations établies, de la découverte initiale jusqu'au lancement et à l'amélioration continue.",
      architectureLabel: "Modèle de capacités intégré",
      nodes: [
        { label: "Couche Expérience", detail: "Sites web, systèmes de design et boutiques en ligne" },
        { label: "Couche Intelligence", detail: "Flux IA appliqués et intégrations intelligentes" },
        { label: "Couche Opérations", detail: "Logiciels sur mesure, portails et API connectées" },
      ],
    },
    services: {
      tag: "Services",
      title: "Quatre expertises pensées pour fonctionner ensemble.",
      description:
        "Qu'il s'agisse d'une vitrine numérique de référence ou d'un système d'automatisation interne, chaque mandat vise la clarté, la performance et la pérennité.",
      items: [
        {
          id: "web",
          title: "Développement Web",
          subtitle: "Plateformes numériques et systèmes de marque",
          description:
            "Des sites rapides, accessibles et conçus avec soin pour présenter clairement votre valeur et transformer les visiteurs en conversations qualifiées.",
          capabilities: ["Systèmes de design et UI", "Architecture bilingue EN / FR", "Performance et SEO technique", "CMS et gestion de contenu"],
          linkText: "Discuter d'un site web",
        },
        {
          id: "ecommerce",
          title: "Commerce en ligne",
          subtitle: "Boutiques conçues pour la fiabilité",
          description:
            "Des plateformes e-commerce évolutives axées sur une navigation fluide, un paiement sans friction et des intégrations fiables avec votre inventaire.",
          capabilities: ["Expériences boutique sur mesure", "Parcours de paiement fluides", "Synchronisation inventaire et ERP", "Structure de catalogue évolutive"],
          linkText: "Discuter d'un projet e-commerce",
        },
        {
          id: "ai",
          title: "Intégration IA & Automatisation",
          subtitle: "Flux pratiques et IA appliquée",
          description:
            "Des automatisations intelligentes intégrées directement dans vos outils existants pour réduire les tâches répétitives et clarifier l'information.",
          capabilities: ["Assistants IA internes et recherche", "Traitement documentaire", "Workflows CRM et opérations", "Orchestration API et garde-fous"],
          linkText: "Explorer l'automatisation IA",
        },
        {
          id: "software",
          title: "Logiciels sur mesure",
          subtitle: "Outils dédiés et portails clients",
          description:
            "Des applications web et systèmes internes bâtis précisément autour de vos défis opérationnels lorsque les solutions standards ne suffisent plus.",
          capabilities: ["Tableaux de bord opérationnels", "Portails clients et partenaires", "Migrations système et API", "Architecture cloud maintenable"],
          linkText: "Planifier un logiciel",
        },
      ],
    },
    why: {
      tag: "Pourquoi Joaura",
      title: "Clarté stratégique. Précision d'exécution.",
      description:
        "Nous agissons comme un partenaire technologique engagé—alliant rigueur d'ingénierie moderne et compréhension concrète des enjeux d'affaires.",
      items: [
        {
          id: "strategy",
          title: "Stratégie réfléchie",
          description:
            "Chaque projet débute par une compréhension précise de vos objectifs, de vos irritants et de vos clients afin que la technologie serve un but clair.",
        },
        {
          id: "execution",
          title: "Exécution haut de gamme",
          description:
            "Typographie soignée, rythme équilibré, rapidité et architecture propre pensées pour refléter votre marque avec assurance.",
        },
        {
          id: "innovation",
          title: "Innovation pratique",
          description:
            "Nous intégrons l'IA et l'automatisation là où elles apportent une réelle valeur opérationnelle, sans effets de mode ni complexité inutile.",
        },
        {
          id: "partnership",
          title: "Partenariat durable",
          description:
            "Communication transparente, documentation claire et accompagnement après lancement pour que vos outils évoluent au rythme de votre entreprise.",
        },
      ],
    },
    industries: {
      tag: "Secteurs",
      title: "Une technologie adaptée aux réalités de chaque secteur.",
      description:
        "Chaque industrie a ses propres exigences. Nous concevons des interfaces et des automatisations fidèles à la réalité de vos équipes.",
      items: [
        {
          id: "professional",
          title: "Services professionnels",
          description: "Positionnement numérique clair, plateformes bilingues et accueil client structuré pour cabinets-conseils, juridiques et comptables.",
          focus: "Portails clients · Prise en charge",
        },
        {
          id: "realestate",
          title: "Immobilier",
          description: "Vitrines de projets soignées, automatisation du suivi des prospects et outils dédiés pour courtiers, promoteurs et gestionnaires.",
          focus: "Plateformes projets · Suivi prospects",
        },
        {
          id: "restaurants",
          title: "Restauration",
          description: "Sites modernes, parcours de réservation et de commande, et outils opérationnels simplifiés pour établissements et groupes.",
          focus: "Menus numériques · Commandes",
        },
        {
          id: "construction",
          title: "Construction",
          description: "Présentation structurée de réalisations, collecte de soumissions et automatisation chantier-bureau pour réduire l'administratif.",
          focus: "Soumissions · Suivi de projets",
        },
        {
          id: "healthcare",
          title: "Santé",
          description: "Expériences patients calmes et accessibles, prise de rendez-vous structurée et automatisation administrative de soutien.",
          focus: "UX accessible · Accueil patient",
        },
        {
          id: "ecommerce",
          title: "Commerce en ligne",
          description: "Boutiques personnalisées, inventaire connecté et opérations après-vente fluidifiées pour marques en croissance.",
          focus: "Boutiques headless · Sync ERP",
        },
      ],
    },
    process: {
      tag: "Notre processus",
      title: "Un parcours structuré, de l'idée à l'impact.",
      description:
        "Cinq étapes claires assurent des décisions transparentes, un rythme maîtrisé et une qualité constante du cadrage à l'évolution.",
      deliverablesLabel: "Livrables clés",
      prevLabel: "Étape précédente",
      nextLabel: "Étape suivante",
      steps: [
        {
          step: "01",
          title: "Découvrir",
          summary:
            "Nous commençons par écouter : audit de votre écosystème actuel, de vos flux et de vos objectifs pour cibler les améliorations prioritaires.",
          deliverables: ["Ateliers de découverte", "Audit des outils et processus", "Cartographie des opportunités"],
        },
        {
          step: "02",
          title: "Planifier",
          summary:
            "Nous structurons une feuille de route précise couvrant l'architecture, les parcours utilisateurs, la structure bilingue et les jalons.",
          deliverables: ["Architecture de l'information", "Spécifications techniques", "Feuille de route par phases"],
        },
        {
          step: "03",
          title: "Construire",
          summary:
            "Design et développement avancent par itérations courtes avec des aperçus concrets pour valider chaque avancée rapidement.",
          deliverables: ["Interface & système de design", "Développement & intégrations IA", "Revues d'aperçus régulières"],
        },
        {
          step: "04",
          title: "Lancer",
          summary:
            "Avant la mise en ligne, chaque détail est vérifié en matière de vitesse, d'accessibilité et de sécurité, suivi d'une prise en main fluide.",
          deliverables: ["Tests QA & optimisation", "Déploiement maîtrisé", "Documentation & transfert"],
        },
        {
          step: "05",
          title: "Améliorer",
          summary:
            "Le lancement lance la dynamique. Nous affinons selon l'usage réel, élargissons les automatisations et assurons la fiabilité continue.",
          deliverables: ["Optimisations continues", "Extension des workflows", "Soutien technique"],
        },
      ],
    },
    work: {
      tag: "Projets sélectionnés",
      title: "Quatre études de cas conceptuelles illustrant notre savoir-faire.",
      description:
        "Parce que chaque mandat est confidentiel ou conçu sur mesure, ces concepts de démonstration clairement identifiés montrent comment Joaura aborde le design d'interface, l'architecture, le commerce en ligne et l'automatisation IA.",
      demoNotice: "Concepts de démonstration uniquement — projets fictifs illustrant notre approche, et non des mandats clients réels.",
      filters: [
        { id: "all", label: "Tous les concepts" },
        { id: "web", label: "Développement Web" },
        { id: "ecommerce", label: "Commerce en ligne" },
        { id: "ai", label: "IA & Automatisation" },
        { id: "software", label: "Logiciels sur mesure" },
      ],
      viewDetails: "Voir l'étude de cas",
      closeModal: "Fermer l'aperçu",
      challengeLabel: "Le défi",
      approachLabel: "Notre approche",
      highlightsLabel: "Livrables clés",
      capabilitiesLabel: "Capacités illustrées",
      modalDisclaimer: "Concept de démonstration fictif créé par Joaura — pas un vrai projet client.",
      modalCta: "Discuter d'un projet similaire",
      automationNodes: ["Appel d'offres", "Extraction IA", "Révision"],
      projects: [
        {
          id: "vellum-legal",
          number: "01",
          category: "web",
          badge: "Concept de démonstration",
          categoryLabel: "Développement Web",
          sector: "Services professionnels",
          title: "Meridian Advisory",
          summary:
            "Site corporatif éditorial et parcours de contact bilingue guidé pour un cabinet-conseil et juridique multidisciplinaire.",
          overview:
            "Une étude de cas conceptuelle démontrant comment un cabinet-conseil ou juridique peut présenter une expertise complexe avec hiérarchie, sobriété typographique et qualification fluide des demandes.",
          challenge:
            "Les cabinets-conseils enfouissent souvent leurs domaines de pratique sous de longs textes denses et une navigation confuse, freinant les demandes qualifiées.",
          approach:
            "Nous avons structuré un système éditorial bilingue modulaire alliant typographie rigoureuse, navigation guidée par pratique et qualification rapide orientée vers la bonne équipe.",
          highlights: [
            "Architecture de contenu bilingue modulaire (FR / EN)",
            "Navigation guidée par domaine et routage intelligent",
            "Système typographique éditorial accessible et contrasté",
          ],
          stack: ["React", "TypeScript", "Système de design", "CMS bilingue"],
          image: "photo://modern minimalist architectural glass office boardroom moody lighting",
          imageAlt: "Salle de conférence architecturale vitrée illustrant le concept web Meridian Advisory",
          serviceQuery: "Développement Web",
          mockupType: "legal",
        },
        {
          id: "nordic-commerce",
          number: "02",
          category: "ecommerce",
          badge: "Concept de démonstration",
          categoryLabel: "Commerce en ligne",
          sector: "Détail spécialisé",
          title: "Maison Boréal",
          summary:
            "Boutique headless unissant mise en scène éditoriale, fiches techniques structurées et paiement mobile sans friction.",
          overview:
            "Un concept e-commerce illustrant comment une marque de détail spécialisée peut marier direction artistique soignée, architecture technique robuste, synchronisation d'inventaire et fluidité mobile.",
          challenge:
            "Les marques spécialisées peinent souvent à concilier photographie éditoriale riche, comparaison rapide des variantes et paiement fluide sur téléphone.",
          approach:
            "Nous avons imaginé une architecture headless axée sur le filtrage instantané, un panier latéral minimaliste et des webhooks prêts pour la synchronisation ERP et logistique.",
          highlights: [
            "Filtrage de catalogue et gestion claire des variantes",
            "Panier épuré et paiement mobile à faible friction",
            "Architecture prête pour la synchronisation ERP",
          ],
          stack: ["Boutique headless", "Intégration API", "UX paiement", "Évolutif"],
          image: "photo://minimalist ceramic homeware editorial studio dark stone surface",
          imageAlt: "Objets en céramique minimalistes sur pierre sombre illustrant le concept e-commerce Maison Boréal",
          serviceQuery: "Commerce en ligne",
          mockupType: "commerce",
        },
        {
          id: "atelier-chantier",
          number: "03",
          category: "ai",
          badge: "Concept de démonstration",
          categoryLabel: "IA & Automatisation",
          sector: "Construction & chantier",
          title: "Cadre Field Ops",
          summary:
            "Flux documentaire assisté par IA transformant appels d'offres, plans PDF et courriels en résumés structurés et vérifiables.",
          overview:
            "Un concept d'automatisation explorant comment les équipes de construction peuvent éliminer le tri manuel répétitif en convertissant courriels et PDF en résumés de projet clairs et traçables.",
          challenge:
            "Les équipes d'estimation et d'opérations perdent un temps précieux à classer manuellement soumissions, plans révisés et courriels de sous-traitants.",
          approach:
            "Nous avons modélisé un pipeline d'extraction documentaire avec validation humaine obligatoire, classant automatiquement métiers, priorités et éléments manquants.",
          highlights: [
            "Extraction PDF et courriel avec validation humaine intégrée",
            "Création structurée de tâches et priorisation par métier",
            "Journal de statut traçable entre bureau et chantier",
          ],
          stack: ["IA documentaire", "Orchestration", "API REST", "Validation humaine"],
          image: "photo://architect reviewing architectural blueprints studio desk modern lighting",
          imageAlt: "Plans architecturaux sur un bureau moderne illustrant le concept IA Cadre Field Ops",
          serviceQuery: "Intégration IA & Automatisation",
          mockupType: "automation",
        },
        {
          id: "clinique-horizon",
          number: "04",
          category: "software",
          badge: "Concept de démonstration",
          categoryLabel: "Logiciels sur mesure",
          sector: "Opérations de santé",
          title: "Horizon Clinic Portal",
          summary:
            "Portail d'accueil patient bilingue combinant prise de rendez-vous, formulaires guidés et tableau de suivi pour l'équipe.",
          overview:
            "Une application web de démonstration illustrant comment une clinique peut remplacer des fichiers dispersés et suivis téléphoniques par un parcours numérique calme et accessible.",
          challenge:
            "Le personnel clinique gère un volume élevé via des formulaires isolés, rappels manuels et chiffriers—ralentissant l'accueil comme l'expérience patient.",
          approach:
            "Nous avons conçu un portail structuré par rôles offrant des formulaires bilingues étape par étape, des consignes pré-visite claires et une file d'attente administrative limpide.",
          highlights: [
            "Formulaires bilingues accessibles étape par étape",
            "Tableau administratif clair des rendez-vous et suivis",
            "Architecture par rôles pensée pour la simplicité",
          ],
          stack: ["Application web", "Vues par rôles", "Moteur de formulaires", "Cloud"],
          image: "photo://calm minimalist modern medical clinic reception interior architecture",
          imageAlt: "Accueil de clinique moderne et épuré illustrant le concept logiciel Horizon Clinic Portal",
          serviceQuery: "Logiciels sur mesure",
          mockupType: "healthcare",
        },
      ],
    },
    pricing: {
      navLabel: "Tarifs",
      tag: "Tarification",
      title: "Un investissement transparent, pensé pour la valeur durable.",
      description:
        "Des repères clairs en CAD pour les entreprises qui recherchent une stratégie réfléchie, une ingénierie rigoureuse et une exécution fiable.",
      includesLabel: "Livrables inclus",
      tiers: [
        {
          id: "website-development",
          title: "Développement Web",
          pricePrefix: "À partir de",
          price: "1 500 $",
          currency: "CAD",
          description:
            "Une base numérique rapide et soignée pour présenter clairement votre marque et convertir vos visiteurs.",
          features: [
            "Design de site web sur mesure",
            "Développement responsive",
            "Configuration SEO essentielle",
            "Intégration de formulaire de contact",
            "Accompagnement au lancement",
          ],
          linkText: "Discuter d'un site web",
          serviceOption: "Développement Web",
        },
        {
          id: "ecommerce-development",
          title: "Développement E-commerce",
          pricePrefix: "À partir de",
          price: "3 000 $",
          currency: "CAD",
          description:
            "Une boutique en ligne fiable, conçue pour une navigation fluide, une gestion simple et un paiement serein.",
          features: [
            "Boutique en ligne sur mesure",
            "Configuration des produits et collections",
            "Intégration des paiements",
            "Expérience d'achat responsive",
            "Configuration SEO essentielle",
          ],
          linkText: "Discuter d'un projet e-commerce",
          serviceOption: "Commerce en ligne",
        },
        {
          id: "ai-integration-automation",
          title: "Intégration IA & Automatisation",
          pricePrefix: "À partir de",
          price: "750 $",
          currency: "CAD",
          description:
            "Des solutions IA et des automatisations pratiques intégrées directement aux outils que votre équipe utilise déjà.",
          features: [
            "Solutions d'affaires propulsées par l'IA",
            "Intégration de chatbot",
            "Automatisation des workflows",
            "Amélioration des processus d'affaires",
            "Intégration avec vos outils existants",
          ],
          linkText: "Discuter de solutions IA",
          serviceOption: "Intégration IA & Automatisation",
        },
        {
          id: "custom-software-ai-applications",
          title: "Logiciels sur mesure & Applications IA",
          price: "Sur mesure",
          description:
            "Des plateformes numériques et applications intelligentes conçues de bout en bout autour de vos exigences opérationnelles.",
          features: [
            "Développement d'applications sur mesure",
            "Développement backend et API",
            "Fonctionnalités propulsées par l'IA",
            "Déploiement infonuagique",
            "Soutien technique continu",
          ],
          linkText: "Discuter d'un logiciel sur mesure",
          serviceOption: "Logiciels sur mesure",
        },
      ],
      scopeNote:
        "Tous les prix sont affichés en CAD. Le tarif final dépend de la complexité, de la portée et des exigences spécifiques du projet.",
      recurring: {
        tag: "Services récurrents optionnels",
        title: "Un suivi continu après le lancement.",
        description:
          "Assurez la fiabilité et l'évolution de votre site web, de votre infrastructure et de vos automatisations intelligentes.",
        planLabel: "Forfaits mensuels sur mesure",
        items: [
          {
            id: "website-maintenance",
            title: "Maintenance et soutien de site web",
            description:
              "Mises à jour régulières, ajustements de contenu, suivi des performances et assistance technique réactive.",
          },
          {
            id: "hosting-management",
            title: "Hébergement et gestion technique",
            description:
              "Supervision fiable du déploiement, surveillance de sécurité, sauvegardes et gestion de l'infrastructure.",
          },
          {
            id: "ai-monitoring",
            title: "Suivi et optimisation des systèmes IA",
            description:
              "Évaluation continue, affinement des modèles et ajustement qualité des fonctionnalités IA déployées.",
          },
          {
            id: "automation-maintenance",
            title: "Maintenance des automatisations",
            description:
              "Vérification des API, résolution d'incidents et adaptations au fil de l'évolution de vos outils connectés.",
          },
        ],
      },
      cta: {
        title: "Besoin d'une proposition adaptée à votre projet ?",
        description:
          "Présentez-nous vos objectifs et votre portée afin de recevoir un devis clair et transparent en CAD.",
        buttonText: "Demander un devis sur mesure",
      },
    },
    cta: {
      tag: "Dernière étape",
      title: "Prêt à discuter de votre prochain projet ?",
      description:
        "Présentez-nous ce que vous souhaitez bâtir ou optimiser. Nous vous répondrons avec des pistes concrètes et les prochaines étapes.",
      locationLabel: "Présence au Canada",
      locations: "Montréal, QC · Toronto, ON",
      formTitle: "Entamer la discussion",
      nameLabel: "Nom complet",
      namePlaceholder: "Votre nom",
      emailLabel: "Courriel professionnel",
      emailPlaceholder: "",
      companyLabel: "Entreprise (optionnel)",
      companyPlaceholder: "Nom de l'entreprise",
      serviceLabel: "Domaine souhaité",
      serviceOptions: [
        "Développement Web",
        "Commerce en ligne",
        "Intégration IA & Automatisation",
        "Logiciels sur mesure",
        "Services mensuels et soutien continu",
        "À définir ensemble",
      ],
      messageLabel: "Aperçu du projet",
      messagePlaceholder: "Décrivez brièvement vos objectifs ou votre échéancier...",
      submitText: "Envoyer la demande",
      sendingText: "Envoi en cours...",
      successText: "Merci. Votre demande a bien été reçue et notre équipe vous répondra prochainement.",
      errorInvalid: "Veuillez saisir votre nom et une adresse courriel valide.",
      errorSend: "Impossible d'envoyer pour le moment. Veuillez réessayer sur le site publié.",
      retryText: "Réessayer",
    },
    footer: {
      note: "Expériences numériques, automatisation intelligente et logiciels sur mesure pour les entreprises en croissance à Montréal et Toronto.",
      navTitle: "Navigation",
      servicesTitle: "Services",
      contactTitle: "Contact",
      montreal: "Montréal, QC",
      toronto: "Toronto, ON",
      ctaText: "Entamer la discussion",
      languages: "Français · English",
      copyright: "© 2026 Joaura. Tous droits réservés.",
    },
  },
};

export type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: SiteCopy;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
