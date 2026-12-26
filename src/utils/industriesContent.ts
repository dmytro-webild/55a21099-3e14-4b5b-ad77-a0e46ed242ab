import type { Lang } from "@/utils/i18n";

export type IndustrySectorId =
  | "professional-services"
  | "real-estate"
  | "restaurants"
  | "construction-renovation"
  | "healthcare"
  | "beauty"
  | "ecommerce";

export type IndustryDetailItem = {
  id: IndustrySectorId;
  number: string;
  navLabel: string;
  title: string;
  tagline: string;
  overview: string;
  digitalTitle: string;
  digitalOpportunities: string[];
  aiTitle: string;
  aiOpportunities: string[];
  recommendedServices: string[];
  ctaText: string;
  ctaServiceKey: string;
};

export type IndustriesPageCopy = {
  metaTitle: string;
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    railLabel: string;
  };
  intro: {
    number: string;
    tag: string;
    statement: string;
    leftTitle: string;
    leftBody: string;
    rightTitle: string;
    rightBody: string;
    frameworkLabel: string;
    framework: { step: string; label: string; detail: string }[];
  };
  jumpBarLabel: string;
  servicesLabel: string;
  sectors: IndustryDetailItem[];
  closingCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

export const INDUSTRIES_PAGE_CONTENT: Record<Lang, IndustriesPageCopy> = {
  en: {
    metaTitle: "Industries — Joaura",
    hero: {
      eyebrow: "Industries — Digital & AI Opportunities",
      headline: "Technology shaped around how your sector works.",
      description:
        "Every industry runs on distinct customer expectations, compliance realities, and daily workflows. Explore how Joaura pairs digital platforms with practical AI automation across seven core sectors.",
      primaryCta: "Discuss Your Industry",
      secondaryCta: "Explore Services",
      railLabel: "Jump to sector",
    },
    intro: {
      number: "01",
      tag: "Sector Approach",
      statement:
        "Templates rarely fit real operations. We design digital experiences and intelligent workflows around the bottlenecks your team actually faces.",
      leftTitle: "Digital foundation first",
      leftBody:
        "Clear positioning, accessible bilingual interfaces, fast mobile performance, and structured intake paths give your customers an effortless first impression while organizing incoming demand.",
      rightTitle: "Practical AI layered cleanly",
      rightBody:
        "Once data flows smoothly, targeted AI automation removes repetitive triage, document formatting, scheduling follow-ups, and internal search friction—always with human oversight where judgment matters.",
      frameworkLabel: "How we map opportunities",
      framework: [
        {
          step: "01",
          label: "Customer Touchpoints",
          detail: "Websites, booking journeys, catalogs, and self-service portals",
        },
        {
          step: "02",
          label: "Intelligent Workflows",
          detail: "Document extraction, routing, drafting assistance, and follow-up automation",
        },
        {
          step: "03",
          label: "Connected Operations",
          detail: "CRM, ERP, scheduling, and custom internal tools speaking the same language",
        },
      ],
    },
    jumpBarLabel: "Sectors",
    servicesLabel: "Typical capabilities",
    sectors: [
      {
        id: "professional-services",
        number: "01",
        navLabel: "Professional Services",
        title: "Professional Services",
        tagline: "Advisory, legal, accounting, and consulting firms",
        overview:
          "Trust starts before the first call. Firms need authoritative, calm digital platforms that clarify complex expertise while replacing scattered email intake with structured client workflows.",
        digitalTitle: "Digital opportunities",
        digitalOpportunities: [
          "Editorial bilingual websites (EN / FR) structured by practice area and industry expertise",
          "Guided inquiry and consultation booking journeys that qualify fit before meetings",
          "Secure client portals for document exchange, milestone visibility, and onboarding checklists",
          "Searchable insight hubs and case frameworks that build organic credibility",
        ],
        aiTitle: "AI & automation opportunities",
        aiOpportunities: [
          "Internal knowledge search across briefs, templates, and prior deliverables",
          "Automated intake triage that categorizes inquiries and drafts initial follow-up summaries",
          "Document extraction and structuring for proposals, agreements, and onboarding forms",
          "CRM synchronization that keeps partner notes, deadlines, and next steps aligned",
        ],
        recommendedServices: ["Website Development", "Client Portals", "AI Knowledge Search"],
        ctaText: "Discuss a professional services project",
        ctaServiceKey: "Website Development",
      },
      {
        id: "real-estate",
        number: "02",
        navLabel: "Real Estate",
        title: "Real Estate",
        tagline: "Brokerages, developers, leasing, and property management teams",
        overview:
          "Property decisions rely on clarity, visual confidence, and responsive follow-up. Well-built platforms help teams present developments distinctly and convert inquiries without manual spreadsheet chasing.",
        digitalTitle: "Digital opportunities",
        digitalOpportunities: [
          "Interactive development and listing showcases with clear floor plan, neighborhood, and availability filtering",
          "Dedicated landing architectures tailored to multi-phase launches and investor relations",
          "Bilingual tenant, buyer, and owner portals for requests, documents, and status updates",
          "Fast mobile browsing experiences engineered for on-the-go discovery",
        ],
        aiTitle: "AI & automation opportunities",
        aiOpportunities: [
          "Automated lead qualification and instant routing to the right broker or leasing agent",
          "Instant response assistants handling common questions on unit availability, parking, and visits",
          "Smart document parsing for lease agreements, maintenance requests, and vendor invoices",
          "Automated viewing reminders and post-visit follow-up sequences connected to your CRM",
        ],
        recommendedServices: ["Property Platforms", "Lead Routing Automation", "Custom Portals"],
        ctaText: "Discuss a real estate project",
        ctaServiceKey: "Custom Software",
      },
      {
        id: "restaurants",
        number: "03",
        navLabel: "Restaurants",
        title: "Restaurants",
        tagline: "Independent restaurants, hospitality groups, and multi-location brands",
        overview:
          "Guests check menus, hours, and reservations from their phones in seconds. Strong digital experiences remove friction from dining decisions while simplifying daily coordination across locations.",
        digitalTitle: "Digital opportunities",
        digitalOpportunities: [
          "Fast, mobile-first hospitality sites featuring clear bilingual menus, dietary notes, and location pages",
          "Seamless reservation, private event, and catering inquiry flows integrated with existing tools",
          "Direct online ordering and gift card experiences that protect brand control and margins",
          "Simple multi-location CMS controls so managers can update seasonal menus in minutes",
        ],
        aiTitle: "AI & automation opportunities",
        aiOpportunities: [
          "Automated handling of common guest questions around hours, allergies, parking, and group bookings",
          "Structured catering and private dining quote workflows from first inquiry to confirmation",
          "Feedback and review theme summarization to highlight operational patterns across locations",
          "Supplier invoice extraction and inventory alert routing to reduce back-office admin",
        ],
        recommendedServices: ["Hospitality Websites", "Ordering & Booking Flows", "AI Guest Assistants"],
        ctaText: "Discuss a hospitality project",
        ctaServiceKey: "Website Development",
      },
      {
        id: "construction-renovation",
        number: "04",
        navLabel: "Construction & Renovation",
        title: "Construction & Renovation",
        tagline: "General contractors, builders, architectural trades, and renovation firms",
        overview:
          "Homeowners and commercial partners look for dependability and organized communication. Digital tools help firms showcase workmanship clearly and turn incoming RFPs and quote requests into clean project records.",
        digitalTitle: "Digital opportunities",
        digitalOpportunities: [
          "Credible project portfolio platforms highlighting scope, craft, and before/after transformations",
          "Structured quote request forms capturing project type, site location, timeline, and attachments",
          "Client project hubs for progress updates, change orders, drawings, and material approvals",
          "Service-area SEO architecture designed to attract qualified residential and commercial leads",
        ],
        aiTitle: "AI & automation opportunities",
        aiOpportunities: [
          "RFP and PDF plan intake parsing that extracts scope items into clean reviewable summaries",
          "Automated quote follow-ups and pre-qualification routing by trade, region, or project size",
          "Field-to-office note structuring turning quick voice or text updates into daily logs",
          "Subcontractor compliance document reminders and centralized tracking workflows",
        ],
        recommendedServices: ["Quote Intake Systems", "Document AI", "Custom Software"],
        ctaText: "Discuss a construction project",
        ctaServiceKey: "AI Integration & Automation",
      },
      {
        id: "healthcare",
        number: "05",
        navLabel: "Healthcare",
        title: "Healthcare",
        tagline: "Clinics, dental practices, wellness centers, and specialized care teams",
        overview:
          "Patients often arrive stressed or searching for quick reassurance. Calm, accessible digital experiences paired with thoughtful administrative automation let staff spend less time on repetitive coordination and more on care.",
        digitalTitle: "Digital opportunities",
        digitalOpportunities: [
          "WCAG-conscious, bilingual websites organized around clear treatments, practitioners, and preparation steps",
          "Streamlined online appointment booking and multi-step patient intake experiences",
          "Accessible mobile navigation designed for clarity across all age groups and devices",
          "Structured referral pathways for partner clinics and specialists",
        ],
        aiTitle: "AI & automation opportunities",
        aiOpportunities: [
          "Automated appointment reminders, confirmation tracking, and pre-visit preparation checklists",
          "Non-clinical administrative assistants answering common questions on hours, location, and insurance policies",
          "Intelligent routing of incoming patient messages and referral documents to the right desk",
          "Automated summarization of operational scheduling patterns to reduce bottlenecks",
        ],
        recommendedServices: ["Accessible Web UX", "Patient Intake Portals", "Admin Automation"],
        ctaText: "Discuss a healthcare project",
        ctaServiceKey: "Custom Software",
      },
      {
        id: "beauty",
        number: "06",
        navLabel: "Beauty Businesses",
        title: "Beauty Businesses",
        tagline: "Salons, medical aesthetics studios, spas, and skincare brands",
        overview:
          "Visual refinement and effortless booking drive loyalty in beauty and personal care. A cohesive digital ecosystem ties together brand presentation, service discovery, appointment booking, and product sales.",
        digitalTitle: "Digital opportunities",
        digitalOpportunities: [
          "Elevated editorial websites that present treatments, specialists, pricing clarity, and studio atmosphere",
          "Frictionless booking journeys connected cleanly to your salon or clinic scheduling platform",
          "Integrated retail storefronts for curated skincare, memberships, and gift cards",
          "Mobile-first social landing flows that turn profile visitors directly into booked visits",
        ],
        aiTitle: "AI & automation opportunities",
        aiOpportunities: [
          "Guided treatment finder flows helping visitors choose the right service before booking",
          "Automated pre-care instructions, post-treatment check-ins, and timely rebooking reminders",
          "Smart FAQ assistants handling cancellation policies, preparation notes, and studio logistics",
          "Client preference tagging and repeat-visit workflow automation connected to your POS",
        ],
        recommendedServices: ["Editorial Websites", "Retail E-Commerce", "Booking Automation"],
        ctaText: "Discuss a beauty business project",
        ctaServiceKey: "E-Commerce",
      },
      {
        id: "ecommerce",
        number: "07",
        navLabel: "E-Commerce",
        title: "E-Commerce Companies",
        tagline: "Direct-to-consumer brands, specialty retailers, and B2B distributors",
        overview:
          "Growing online stores quickly outgrow rigid templates and disconnected apps. Purpose-built commerce architecture keeps discovery crisp, checkout fast, and fulfillment synchronized behind the scenes.",
        digitalTitle: "Digital opportunities",
        digitalOpportunities: [
          "Custom headless or tailored storefronts built for speed, editorial storytelling, and clean variant navigation",
          "Low-friction cart, checkout, subscription, and bilingual merchandising experiences",
          "B2B ordering portals with tiered pricing, quick reorder lists, and account-level invoicing",
          "Structured product taxonomy and technical SEO built to scale across growing catalogs",
        ],
        aiTitle: "AI & automation opportunities",
        aiOpportunities: [
          "Smart catalog search and guided product discovery tailored to buyer intent",
          "AI-assisted product attribute enrichment and bilingual copy consistency workflows",
          "Automated order exception routing, returns triage, and customer support draft responses",
          "Real-time ERP, warehouse, and inventory alert automation across sales channels",
        ],
        recommendedServices: ["Headless Storefronts", "ERP & Inventory Sync", "AI Search & Ops"],
        ctaText: "Discuss an e-commerce project",
        ctaServiceKey: "E-Commerce",
      },
    ],
    closingCta: {
      eyebrow: "Your Sector",
      title: "Do not see your exact industry listed?",
      description:
        "Our process starts by understanding how your team actually works. Whether you operate in logistics, education, hospitality, or a specialized niche, let us explore the highest-impact digital and AI opportunities together.",
      primaryCta: "Start a Conversation",
      secondaryCta: "View Demonstration Work",
    },
  },
  fr: {
    metaTitle: "Secteurs — Joaura",
    hero: {
      eyebrow: "Secteurs — Opportunités numériques & IA",
      headline: "Une technologie adaptée à la réalité de votre secteur.",
      description:
        "Chaque industrie obéit à ses propres attentes clients, réalités opérationnelles et flux quotidiens. Découvrez comment Joaura associe plateformes numériques et automatisation IA pratique dans sept secteurs clés.",
      primaryCta: "Discuter de votre secteur",
      secondaryCta: "Découvrir nos services",
      railLabel: "Accéder à un secteur",
    },
    intro: {
      number: "01",
      tag: "Approche sectorielle",
      statement:
        "Les modèles génériques répondent rarement aux vraies opérations. Nous concevons des expériences numériques et des flux intelligents autour des irritants réels de votre équipe.",
      leftTitle: "Une fondation numérique solide",
      leftBody:
        "Positionnement clair, interfaces bilingues accessibles, performance mobile et parcours d'accueil structurés offrent une première impression irréprochable tout en organisant la demande entrante.",
      rightTitle: "L'IA pratique, intégrée avec mesure",
      rightBody:
        "Lorsque vos données circulent bien, des automatisations ciblées réduisent le tri répétitif, la saisie documentaire, les rappels de rendez-vous et la recherche interne—avec validation humaine là où le jugement compte.",
      frameworkLabel: "Comment nous ciblons les opportunités",
      framework: [
        {
          step: "01",
          label: "Points de contact clients",
          detail: "Sites web, réservations, catalogues et portails en libre-service",
        },
        {
          step: "02",
          label: "Flux intelligents",
          detail: "Extraction documentaire, routage, aide à la rédaction et suivis automatisés",
        },
        {
          step: "03",
          label: "Opérations connectées",
          detail: "CRM, ERP, agendas et outils internes sur mesure parfaitement synchronisés",
        },
      ],
    },
    jumpBarLabel: "Secteurs",
    servicesLabel: "Capacités typiques",
    sectors: [
      {
        id: "professional-services",
        number: "01",
        navLabel: "Services professionnels",
        title: "Services professionnels",
        tagline: "Cabinets-conseils, juridiques, comptables et d'expertise",
        overview:
          "La confiance s'installe avant le premier appel. Les cabinets ont besoin de plateformes éditoriales calmes et structurées qui clarifient leur expertise tout en remplaçant les demandes dispersées par un accueil client organisé.",
        digitalTitle: "Opportunités numériques",
        digitalOpportunities: [
          "Sites éditoriaux bilingues (FR / EN) structurés par domaine de pratique et expertise",
          "Parcours guidés de demande et de prise de rendez-vous pour qualifier le besoin en amont",
          "Portails clients sécurisés pour l'échange documentaire, le suivi et l'intégration",
          "Centres de publications et cadres d'expertise renforçant la crédibilité organique",
        ],
        aiTitle: "Opportunités IA & automatisation",
        aiOpportunities: [
          "Recherche interne intelligente dans vos modèles, mémoires et livrables antérieurs",
          "Tri automatisé des demandes entrantes et synthèse préalable pour vos associés",
          "Extraction et structuration documentaire pour propositions, contrats et formulaires",
          "Synchronisation CRM maintenant notes, échéances et prochaines étapes à jour",
        ],
        recommendedServices: ["Développement Web", "Portails clients", "Recherche IA interne"],
        ctaText: "Discuter d'un projet services professionnels",
        ctaServiceKey: "Développement Web",
      },
      {
        id: "real-estate",
        number: "02",
        navLabel: "Immobilier",
        title: "Immobilier",
        tagline: "Courtiers, promoteurs, équipes de location et gestion immobilière",
        overview:
          "En immobilier, la clarté visuelle et la rapidité de suivi font toute la différence. Des plateformes bien pensées présentent chaque projet avec distinction et convertissent les demandes sans suivi manuel dans des tableurs.",
        digitalTitle: "Opportunités numériques",
        digitalOpportunities: [
          "Vitrines interactives de projets et propriétés avec filtrage clair des plans et disponibilités",
          "Architecture de pages dédiée aux lancements par phases et relations investisseurs",
          "Portails bilingues pour acheteurs, locataires et propriétaires (requêtes, documents, suivis)",
          "Navigation mobile fluide pensée pour la découverte sur le terrain",
        ],
        aiTitle: "Opportunités IA & automatisation",
        aiOpportunities: [
          "Qualification automatisée des prospects et attribution instantanée au bon courtier",
          "Assistants de réponse aux questions fréquentes sur les unités, le stationnement et les visites",
          "Analyse intelligente des baux, demandes d'entretien et factures fournisseurs",
          "Rappels de visite et séquences de suivi post-visite connectés à votre CRM",
        ],
        recommendedServices: ["Plateformes immobilières", "Routage prospects", "Portails sur mesure"],
        ctaText: "Discuter d'un projet immobilier",
        ctaServiceKey: "Logiciels sur mesure",
      },
      {
        id: "restaurants",
        number: "03",
        navLabel: "Restauration",
        title: "Restauration",
        tagline: "Restaurants indépendants, groupes hôteliers et marques multi-succursales",
        overview:
          "Les clients consultent menus, horaires et réservations sur mobile en quelques secondes. Une expérience soignée fluidifie leur décision tout en simplifiant la coordination quotidienne entre succursales.",
        digitalTitle: "Opportunités numériques",
        digitalOpportunities: [
          "Sites rapides orientés mobile avec menus bilingues clairs, allergènes et pages par succursale",
          "Parcours fluides de réservation, événements privés et demandes traiteur connectés à vos outils",
          "Expériences de commande directe et cartes-cadeaux préservant votre identité de marque",
          "Gestion de contenu simple permettant d'actualiser les menus saisonniers en quelques minutes",
        ],
        aiTitle: "Opportunités IA & automatisation",
        aiOpportunities: [
          "Réponses automatisées aux questions courantes (horaires, allergies, stationnement, groupes)",
          "Workflow structuré pour les devis traiteur et salles privées, de la demande à la confirmation",
          "Synthèse thématique des avis clients pour repérer les tendances opérationnelles",
          "Extraction des factures fournisseurs et alertes d'inventaire pour alléger l'administratif",
        ],
        recommendedServices: ["Sites restauration", "Réservation & commande", "Assistants clients IA"],
        ctaText: "Discuter d'un projet restauration",
        ctaServiceKey: "Développement Web",
      },
      {
        id: "construction-renovation",
        number: "04",
        navLabel: "Construction & rénovation",
        title: "Construction & rénovation",
        tagline: "Entrepreneurs généraux, constructeurs, corps de métier et rénovation",
        overview:
          "Propriétaires et partenaires commerciaux recherchent fiabilité et rigueur. Les bons outils numériques mettent en valeur votre savoir-faire et transforment les appels d'offres entrants en dossiers structurés.",
        digitalTitle: "Opportunités numériques",
        digitalOpportunities: [
          "Portfolios de projets crédibles présentant l'ampleur des travaux et les transformations",
          "Formulaires de soumission structurés recueillant type de projet, lieu, échéancier et plans",
          "Portails clients pour suivis d'avancement, ordres de changement, plans et approbations",
          "Architecture SEO locale attirant des demandes résidentielles et commerciales qualifiées",
        ],
        aiTitle: "Opportunités IA & automatisation",
        aiOpportunities: [
          "Extraction de plans et appels d'offres PDF en résumés de portée clairs et vérifiables",
          "Suivis automatisés de soumissions et routage selon le métier, la région ou la taille du projet",
          "Structuration des notes chantier-bureau transformant vos comptes rendus en journaux quotidiens",
          "Rappels de conformité documentaire pour sous-traitants et suivi centralisé",
        ],
        recommendedServices: ["Collecte de soumissions", "IA documentaire", "Logiciels sur mesure"],
        ctaText: "Discuter d'un projet construction",
        ctaServiceKey: "Intégration IA & Automatisation",
      },
      {
        id: "healthcare",
        number: "05",
        navLabel: "Santé",
        title: "Santé",
        tagline: "Cliniques, centres dentaires, bien-être et équipes de soins spécialisées",
        overview:
          "Les patients arrivent souvent avec un besoin de clarté rapide. Des expériences numériques apaisantes et accessibles alliées à une automatisation administrative ciblée permettent à l'équipe de se concentrer sur l'accompagnement.",
        digitalTitle: "Opportunités numériques",
        digitalOpportunities: [
          "Sites bilingues accessibles (WCAG) organisés par soins, professionnels et étapes de préparation",
          "Prise de rendez-vous simplifiée et formulaires d'accueil patient étape par étape",
          "Navigation mobile lisible conçue pour tous les âges et appareils",
          "Parcours de référence clairs pour cliniques partenaires et spécialistes",
        ],
        aiTitle: "Opportunités IA & automatisation",
        aiOpportunities: [
          "Rappels automatisés de rendez-vous, suivi des confirmations et fiches de préparation pré-visite",
          "Assistants non cliniques répondant aux questions d'horaires, d'accès et de politiques d'assurance",
          "Routage intelligent des messages patients et documents de référence vers le bon service",
          "Analyse synthétique des flux de rendez-vous pour réduire les goulots d'étranglement",
        ],
        recommendedServices: ["UX accessible", "Portails d'accueil patient", "Automatisation admin"],
        ctaText: "Discuter d'un projet santé",
        ctaServiceKey: "Logiciels sur mesure",
      },
      {
        id: "beauty",
        number: "06",
        navLabel: "Beauté & soins",
        title: "Entreprises de beauté",
        tagline: "Salons, cliniques d'esthétique médicale, spas et marques de soins",
        overview:
          "Le raffinement visuel et la simplicité de réservation fidélisent la clientèle en beauté et soins personnels. Un écosystème cohérent relie image de marque, découverte des services, prise de rendez-vous et vente de produits.",
        digitalTitle: "Opportunités numériques",
        digitalOpportunities: [
          "Sites éditoriaux élégants mettant en valeur soins, spécialistes, tarifs clairs et ambiance du lieu",
          "Parcours de réservation fluide connecté directement à votre outil de gestion d'agenda",
          "Boutiques retail intégrées pour soins recommandés, abonnements et cartes-cadeaux",
          "Pages mobiles optimisées convertissant les visiteurs sociaux en rendez-vous confirmés",
        ],
        aiTitle: "Opportunités IA & automatisation",
        aiOpportunities: [
          "Parcours interactif d'orientation aidant chaque client à choisir le soin adapté",
          "Instructions pré-soin, suivis post-traitement et rappels de renouvellement automatisés",
          "Assistants FAQ gérant politiques d'annulation, préparations et logistique de visite",
          "Organisation des préférences clients et relances automatisées connectées à votre caisse",
        ],
        recommendedServices: ["Sites éditoriaux", "E-commerce retail", "Automatisation rendez-vous"],
        ctaText: "Discuter d'un projet beauté",
        ctaServiceKey: "Commerce en ligne",
      },
      {
        id: "ecommerce",
        number: "07",
        navLabel: "Commerce en ligne",
        title: "Entreprises e-commerce",
        tagline: "Marques DTC, détaillants spécialisés et distributeurs B2B",
        overview:
          "Une boutique en croissance dépasse rapidement les gabarits rigides et les applications isolées. Une architecture dédiée maintient une découverte fluide, un paiement rapide et une logistique parfaitement synchronisée.",
        digitalTitle: "Opportunités numériques",
        digitalOpportunities: [
          "Boutiques headless ou sur mesure rapides, éditoriales et claires sur chaque variante produit",
          "Parcours panier, paiement, abonnements et mise en marché bilingue à faible friction",
          "Portails de commande B2B avec tarifs différenciés, réassorts rapides et facturation par compte",
          "Taxonomie catalogue et SEO technique conçus pour évoluer avec de larges inventaires",
        ],
        aiTitle: "Opportunités IA & automatisation",
        aiOpportunities: [
          "Recherche catalogue intelligente et découverte guidée adaptée à l'intention d'achat",
          "Enrichissement assisté des fiches produits et cohérence éditoriale FR / EN",
          "Gestion automatisée des exceptions de commande, retours et brouillons de réponse support",
          "Synchronisation ERP, entrepôts et alertes d'inventaire en temps réel multi-canaux",
        ],
        recommendedServices: ["Boutiques headless", "Sync ERP & inventaire", "Recherche & ops IA"],
        ctaText: "Discuter d'un projet e-commerce",
        ctaServiceKey: "Commerce en ligne",
      },
    ],
    closingCta: {
      eyebrow: "Votre secteur",
      title: "Votre industrie ne figure pas exactement ici ?",
      description:
        "Notre démarche commence toujours par comprendre votre fonctionnement réel. Que vous évoluiez en logistique, éducation, hôtellerie ou dans un domaine spécialisé, identifions ensemble vos leviers numériques et IA les plus pertinents.",
      primaryCta: "Entamer une conversation",
      secondaryCta: "Voir les concepts de démo",
    },
  },
};
