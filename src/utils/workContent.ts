import type { Lang } from "@/utils/i18n";

export type PortfolioCategory = "all" | "web" | "ecommerce" | "ai" | "software";

export type PortfolioMockupType =
  | "legal"
  | "commerce"
  | "automation"
  | "healthcare"
  | "realestate"
  | "beauty";

export type PortfolioProject = {
  id: string;
  number: string;
  category: Exclude<PortfolioCategory, "all">;
  badge: string;
  categoryLabel: string;
  sectorLabel: string;
  title: string;
  summary: string;
  context: string;
  approach: string;
  highlights: string[];
  capabilities: string[];
  image: string;
  imageAlt: string;
  mockupType: PortfolioMockupType;
  serviceQuery: string;
};

export type WorkPageCopy = {
  metaTitle: string;
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: { label: string; value: string }[];
  };
  portfolio: {
    number: string;
    tag: string;
    title: string;
    description: string;
    transparencyTitle: string;
    transparencyBody: string;
    filters: { id: PortfolioCategory; label: string }[];
    viewDetails: string;
    closeModal: string;
    contextLabel: string;
    approachLabel: string;
    highlightsLabel: string;
    capabilitiesLabel: string;
    modalDisclaimer: string;
    modalCta: string;
    projects: PortfolioProject[];
  };
  transparency: {
    number: string;
    tag: string;
    title: string;
    description: string;
    items: { number: string; title: string; detail: string }[];
  };
  closingCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

export const WORK_PAGE_CONTENT: Record<Lang, WorkPageCopy> = {
  en: {
    metaTitle: "Work — Joaura",
    hero: {
      eyebrow: "Work — Demonstration Concepts",
      headline: "Craft demonstrated through transparent concepts.",
      description:
        "Every project below is a clearly labelled fictional demonstration concept created by Joaura to illustrate our approach to interface architecture, commerce systems, AI workflows, and custom software—never misrepresented as a real client.",
      primaryCta: "Start a Project",
      secondaryCta: "Browse Concepts",
      highlights: [
        { label: "Status", value: "Demonstration Concepts Only" },
        { label: "Disciplines", value: "Web · E-Commerce · AI · Software" },
        { label: "Bilingual Standard", value: "English & French Architecture" },
      ],
    },
    portfolio: {
      number: "01",
      tag: "Concept Portfolio",
      title: "Six architectural studies across core sectors.",
      description:
        "Filter by capability and open any preview to examine the operational problem, structural approach, and system highlights behind each fictional demonstration project.",
      transparencyTitle: "Demonstration project notice",
      transparencyBody:
        "All items shown here are fictional demonstration projects designed to showcase Joaura's engineering and design standards. They do not represent real client engagements or published results.",
      filters: [
        { id: "all", label: "All Concepts" },
        { id: "web", label: "Web Development" },
        { id: "ecommerce", label: "E-Commerce" },
        { id: "ai", label: "AI & Automation" },
        { id: "software", label: "Custom Software" },
      ],
      viewDetails: "Inspect concept",
      closeModal: "Close preview",
      contextLabel: "Fictional brief",
      approachLabel: "Architectural approach",
      highlightsLabel: "Key concept highlights",
      capabilitiesLabel: "Capabilities illustrated",
      modalDisclaimer: "Fictional demonstration concept created by Joaura — not a real client project.",
      modalCta: "Discuss a similar build",
      projects: [
        {
          id: "meridian-advisory",
          number: "01",
          category: "web",
          badge: "Demonstration Project",
          categoryLabel: "Web Development",
          sectorLabel: "Professional Services",
          title: "Meridian Advisory",
          summary:
            "Editorial corporate platform and structured bilingual inquiry journey for a fictional advisory and legal practice.",
          context:
            "Designed to model how a multidisciplinary advisory firm presents nuanced practice areas without dense, intimidating walls of text or generic stock imagery.",
          approach:
            "A disciplined typographic grid separates strategic positioning from guided practice discovery, routing inquiries directly to the relevant partner group via a short qualification flow.",
          highlights: [
            "Modular bilingual content architecture (EN / FR)",
            "Guided practice-area navigation and structured intake routing",
            "High-contrast editorial design system built for readability",
          ],
          capabilities: ["React", "TypeScript", "Design System", "Bilingual CMS"],
          image: "https://img.b2bpic.net/free-photo/meeting-table-board-room-office-concept_53876-65019.jpg",
          imageAlt: "Meeting Table Board Room Office Concept",
          mockupType: "legal",
          serviceQuery: "Website Development",
        },
        {
          id: "maison-boreal",
          number: "02",
          category: "ecommerce",
          badge: "Demonstration Project",
          categoryLabel: "E-Commerce",
          sectorLabel: "E-Commerce & Retail",
          title: "Maison Boréal",
          summary:
            "Headless specialty storefront concept balancing editorial product presentation, clear specs, and fast checkout.",
          context:
            "Explores how a modern retail brand can elevate catalog storytelling while preserving dependable inventory sync and frictionless mobile purchasing.",
          approach:
            "Structured around instant variant clarity, a distraction-free slide-out cart, and clean webhook patterns connecting storefront events to warehouse or ERP tools.",
          highlights: [
            "Clean catalog filtering and clear product specification tables",
            "Low-friction cart drawer and streamlined mobile checkout UX",
            "ERP-ready inventory and order synchronization blueprint",
          ],
          capabilities: ["Headless Storefront", "API Integration", "Checkout UX", "Catalog Architecture"],
          image: "https://img.b2bpic.net/free-photo/view-essentials-pottery-studio_23-2150164936.jpg",
          imageAlt: "View of essentials in a pottery studio",
          mockupType: "commerce",
          serviceQuery: "E-Commerce",
        },
        {
          id: "cadre-field-ops",
          number: "03",
          category: "ai",
          badge: "Demonstration Project",
          categoryLabel: "AI & Automation",
          sectorLabel: "Construction & Renovation",
          title: "Cadre Field Ops",
          summary:
            "AI workflow concept transforming incoming construction RFPs and PDF plans into structured, reviewable project summaries.",
          context:
            "Models a common bottleneck for contractors who spend hours manually sorting quote attachments, scope notes, and subcontractor emails before estimating.",
          approach:
            "Pairs automated document extraction with mandatory human review gates, outputting structured task lists, trade tags, and audit-friendly status logs across office and field teams.",
          highlights: [
            "Automated PDF and email parsing with human-in-the-loop review",
            "Structured scope tagging and priority routing by trade",
            "Traceable handoff logs linking estimating and field leads",
          ],
          capabilities: ["Document AI", "Workflow Orchestration", "REST APIs", "Human Review"],
          image: "https://img.b2bpic.net/free-photo/professional-male-female-architect-looking-catalog-while-working-office_23-2148203930.jpg",
          imageAlt: "Professional male and female architect looking catalog while working at office",
          mockupType: "automation",
          serviceQuery: "AI Integration & Automation",
        },
        {
          id: "horizon-clinic-portal",
          number: "04",
          category: "software",
          badge: "Demonstration Project",
          categoryLabel: "Custom Software",
          sectorLabel: "Healthcare",
          title: "Horizon Clinic Portal",
          summary:
            "Calm bilingual patient onboarding application uniting appointment scheduling, intake forms, and team queue dashboards.",
          context:
            "Demonstrates how outpatient clinics can replace fragmented PDF forms and repetitive phone follow-ups with an accessible digital intake flow.",
          approach:
            "Built around step-by-step accessible form validation, clear status feedback for patients, and role-aware internal views that keep reception workflows organized.",
          highlights: [
            "Accessible multi-step bilingual intake and preparation flows",
            "Clear administrative queue and appointment overview dashboard",
            "Role-aware workspace architecture designed for simplicity",
          ],
          capabilities: ["Web Application", "Role-Based Views", "Form Engine", "Cloud Architecture"],
          image: "https://img.b2bpic.net/free-photo/nobody-cabinet-with-medical-equipment-checkup-visit-examination-close-up-desk-with-computer-documents-tools-consultation-empty-doctors-office-facility_482257-34811.jpg",
          imageAlt: "Nobody in cabinet with medical equipment for checkup visit and examination. Close up of desk with computer, documents an",
          mockupType: "healthcare",
          serviceQuery: "Custom Software",
        },
        {
          id: "quartier-nord-living",
          number: "05",
          category: "web",
          badge: "Demonstration Project",
          categoryLabel: "Web Development",
          sectorLabel: "Real Estate",
          title: "Quartier Nord Residences",
          summary:
            "Architectural residential development showcase featuring interactive unit availability, floor plans, and inquiry routing.",
          context:
            "Shows how developers and brokerage teams can present a multi-phase property launch cleanly without overwhelming buyers on mobile devices.",
          approach:
            "Combines crisp architectural typography with instant bedroom, floor, and phase filtering, tied directly to a structured prospect intake workflow.",
          highlights: [
            "Interactive unit availability matrix with responsive filters",
            "Bilingual launch architecture designed for multi-phase sales",
            "Direct inquiry routing structured for CRM follow-up",
          ],
          capabilities: ["Interactive UI", "Property Filtering", "CRM Integration", "Mobile-First UX"],
          image: "https://img.b2bpic.net/free-photo/closeup-shot-apartment-building-with-blue-balcony-dividers_181624-12671.jpg",
          imageAlt: "Closeup shot of an apartment building with blue balcony dividers",
          mockupType: "realestate",
          serviceQuery: "Website Development",
        },
        {
          id: "atelier-serein",
          number: "06",
          category: "ecommerce",
          badge: "Demonstration Project",
          categoryLabel: "E-Commerce",
          sectorLabel: "Beauty & Aesthetics",
          title: "Atelier Serein",
          summary:
            "Integrated booking and skincare retail concept uniting calm editorial treatments, guided selection, and online checkout.",
          context:
            "Illustrates how beauty studios and medical aesthetics brands can blend service discovery, appointment scheduling, and curated product sales under one roof.",
          approach:
            "Links clear treatment comparison pages with automated pre-visit guidance and a streamlined retail storefront tailored to mobile visitors.",
          highlights: [
            "Editorial treatment directory connected to booking journeys",
            "Curated retail storefront for skincare, kits, and gift cards",
            "Automated pre-care notes and follow-up flow blueprint",
          ],
          capabilities: ["Editorial UX", "Retail E-Commerce", "Booking Flows", "Automation"],
          image: "https://img.b2bpic.net/free-photo/minimal-beauty-products-composition_23-2148961350.jpg",
          imageAlt: "Minimal beauty products composition",
          mockupType: "beauty",
          serviceQuery: "E-Commerce",
        },
      ],
    },
    transparency: {
      number: "02",
      tag: "Transparency Standard",
      title: "Why we label every concept clearly.",
      description:
        "Honesty is foundational to how Joaura builds relationships. Real client work belongs to the organizations we serve—we never fabricate testimonials, metrics, or logos to fill a portfolio grid.",
      items: [
        {
          number: "01",
          title: "No fictional clients",
          detail:
            "Demonstration projects exist strictly to show interface quality, structural thinking, and technical architecture before you engage us.",
        },
        {
          number: "02",
          title: "Tailored discovery previews",
          detail:
            "During early conversations, we map wireframes and workflow ideas around your actual business instead of recycling a rigid template.",
        },
        {
          number: "03",
          title: "Confidentiality respected",
          detail:
            "When internal automation systems or client portals are built under NDA, architecture concepts remain private unless formally approved.",
        },
      ],
    },
    closingCta: {
      eyebrow: "Next Step",
      title: "Have a real project you would like to plan?",
      description:
        "Share your goals, operational bottlenecks, or rough timeline—we will respond with practical thoughts on structure, scope, and approach.",
      primaryCta: "Start a Conversation",
      secondaryCta: "Explore Services",
    },
  },
  fr: {
    metaTitle: "Projets — Joaura",
    hero: {
      eyebrow: "Projets — Concepts de démonstration",
      headline: "Notre savoir-faire illustré en toute transparence.",
      description:
        "Chaque réalisation présentée ici est un projet de démonstration fictif clairement identifié, créé par Joaura pour illustrer notre approche en design d'interface, e-commerce, automatisation IA et logiciels sur mesure—jamais présenté comme un vrai client.",
      primaryCta: "Démarrer un projet",
      secondaryCta: "Voir les concepts",
      highlights: [
        { label: "Statut", value: "Concepts de démonstration uniquement" },
        { label: "Expertises", value: "Web · E-Commerce · IA · Logiciels" },
        { label: "Standard bilingue", value: "Architecture français & anglais" },
      ],
    },
    portfolio: {
      number: "01",
      tag: "Portfolio de concepts",
      title: "Six études architecturales à travers nos secteurs clés.",
      description:
        "Filtrez par expertise et ouvrez chaque aperçu pour examiner le contexte opérationnel, l'approche structurelle et les points clés de chaque projet de démonstration fictif.",
      transparencyTitle: "Avis sur les projets de démonstration",
      transparencyBody:
        "Tous les projets ci-dessous sont des concepts fictifs créés pour illustrer les standards de design et d'ingénierie de Joaura. Ils ne représentent pas de mandats clients réels ni de résultats publiés.",
      filters: [
        { id: "all", label: "Tous les concepts" },
        { id: "web", label: "Développement Web" },
        { id: "ecommerce", label: "Commerce en ligne" },
        { id: "ai", label: "IA & Automatisation" },
        { id: "software", label: "Logiciels sur mesure" },
      ],
      viewDetails: "Examiner le concept",
      closeModal: "Fermer l'aperçu",
      contextLabel: "Contexte fictif",
      approachLabel: "Approche architecturale",
      highlightsLabel: "Points clés du concept",
      capabilitiesLabel: "Capacités illustrées",
      modalDisclaimer: "Projet de démonstration fictif créé par Joaura — pas un vrai projet client.",
      modalCta: "Discuter d'un projet similaire",
      projects: [
        {
          id: "meridian-advisory",
          number: "01",
          category: "web",
          badge: "Projet de démonstration",
          categoryLabel: "Développement Web",
          sectorLabel: "Services professionnels",
          title: "Meridian Advisory",
          summary:
            "Plateforme éditoriale et parcours de contact bilingue structuré pour un cabinet-conseil et juridique fictif.",
          context:
            "Conçu pour montrer comment un cabinet multidisciplinaire présente son expertise avec clarté, sans blocs de texte denses ni images génériques.",
          approach:
            "Une grille typographique rigoureuse distingue positionnement stratégique et découverte guidée des pratiques, dirigeant chaque demande vers la bonne équipe.",
          highlights: [
            "Architecture de contenu bilingue modulaire (FR / EN)",
            "Navigation guidée par domaine et qualification structurée",
            "Système éditorial à fort contraste pensé pour la lisibilité",
          ],
          capabilities: ["React", "TypeScript", "Système de design", "CMS bilingue"],
          image: "https://img.b2bpic.net/free-photo/conference-room-interior-modern-office-with-white-walls-monitor_181624-22217.jpg",
          imageAlt: "Conference room interior of a modern office with white walls and a monitor",
          mockupType: "legal",
          serviceQuery: "Développement Web",
        },
        {
          id: "maison-boreal",
          number: "02",
          category: "ecommerce",
          badge: "Projet de démonstration",
          categoryLabel: "Commerce en ligne",
          sectorLabel: "E-commerce & détail",
          title: "Maison Boréal",
          summary:
            "Concept de boutique headless alliant mise en scène éditoriale, fiches techniques claires et paiement rapide.",
          context:
            "Explore comment une marque spécialisée peut enrichir sa présentation catalogue tout en gardant un inventaire fiable et un achat mobile fluide.",
          approach:
            "Structuré autour d'une sélection claire des variantes, d'un panier épuré et d'intégrations webhooks connectant les commandes à l'ERP.",
          highlights: [
            "Filtrage fluide du catalogue et tableaux de spécifications clairs",
            "Tiroir panier minimaliste et paiement mobile sans friction",
            "Plan de synchronisation inventaire et commandes prêt pour ERP",
          ],
          capabilities: ["Boutique headless", "Intégration API", "UX paiement", "Architecture catalogue"],
          image: "https://img.b2bpic.net/free-photo/laptop-glasses-notebok-desktop-blurred-background_169016-38703.jpg",
          imageAlt: "Nature morte d'articles en céramique artisanale et outils d'atelier",
          mockupType: "commerce",
          serviceQuery: "Commerce en ligne",
        },
        {
          id: "cadre-field-ops",
          number: "03",
          category: "ai",
          badge: "Projet de démonstration",
          categoryLabel: "IA & Automatisation",
          sectorLabel: "Construction & rénovation",
          title: "Cadre Field Ops",
          summary:
            "Concept d'automatisation IA transformant appels d'offres et plans PDF en résumés structurés et vérifiables.",
          context:
            "Illustre un irritant fréquent pour les entrepreneurs qui trient manuellement courriels, pièces jointes et soumissions avant l'estimation.",
          approach:
            "Associe extraction documentaire automatisée et validation humaine obligatoire pour générer tâches, tags de métier et journaux traçables.",
          highlights: [
            "Extraction PDF et courriel avec validation humaine intégrée",
            "Classification des travaux et routage prioritaire par métier",
            "Historique clair reliant estimation et chefs de chantier",
          ],
          capabilities: ["IA documentaire", "Orchestration", "API REST", "Validation humaine"],
          image: "https://img.b2bpic.net/free-photo/architects-working-with-blueprints-discussing-city-building-3d-printed-model-architectural-mock-up-coworking-space-employees-architecture-office-real-estate-agency-workers-engineers_482257-51662.jpg",
          imageAlt: "Architects working with blueprints, discussing city building 3d printed model, architectural mock up in coworking space.",
          mockupType: "automation",
          serviceQuery: "Intégration IA & Automatisation",
        },
        {
          id: "horizon-clinic-portal",
          number: "04",
          category: "software",
          badge: "Projet de démonstration",
          categoryLabel: "Logiciels sur mesure",
          sectorLabel: "Santé",
          title: "Horizon Clinic Portal",
          summary:
            "Application d'accueil patient bilingue réunissant rendez-vous, formulaires guidés et file administrative.",
          context:
            "Démontre comment une clinique peut remplacer des formulaires dispersés et suivis téléphoniques répétitifs par un parcours numérique apaisant.",
          approach:
            "Construit autour d'une validation accessible étape par étape, de retours clairs pour les patients et de vues internes par rôles.",
          highlights: [
            "Formulaires bilingues accessibles étape par étape",
            "Tableau de bord administratif clair des rendez-vous",
            "Architecture par rôles pensée pour la simplicité",
          ],
          capabilities: ["Application web", "Vues par rôles", "Moteur de formulaires", "Architecture cloud"],
          image: "https://img.b2bpic.net/free-photo/clinic-office-with-viral-cell-display_482257-119489.jpg",
          imageAlt: "Clinic office with viral cell display",
          mockupType: "healthcare",
          serviceQuery: "Logiciels sur mesure",
        },
        {
          id: "quartier-nord-living",
          number: "05",
          category: "web",
          badge: "Projet de démonstration",
          categoryLabel: "Développement Web",
          sectorLabel: "Immobilier",
          title: "Résidences Quartier Nord",
          summary:
            "Vitrine de projet immobilier avec disponibilité interactive des unités, plans filtrables et routage prospects.",
          context:
            "Montre comment promoteurs et courtiers présentent un lancement par phases avec sobriété et clarté sur mobile.",
          approach:
            "Unit typographie architecturale et filtres instantanés par typologie, étage et phase, reliés à un formulaire qualifié CRM.",
          highlights: [
            "Matrice de disponibilités interactive et filtres fluides",
            "Architecture bilingue adaptée aux ventes par phases",
            "Routage structuré des demandes vers votre CRM",
          ],
          capabilities: ["Interface interactive", "Filtrage unités", "Intégration CRM", "UX mobile"],
          image: "https://img.b2bpic.net/free-photo/shanghai-china-march-25-pudong-district-view-from-bund-waterfront-area-march-25-2016-shanghai-china-pudong-is-district-shanghai-located-east-huangpu-river_1127-3178.jpg",
          imageAlt: "Façade d'immeuble résidentiel contemporain au crépuscule avec éclairage chaleureux",
          mockupType: "realestate",
          serviceQuery: "Développement Web",
        },
        {
          id: "atelier-serein",
          number: "06",
          category: "ecommerce",
          badge: "Projet de démonstration",
          categoryLabel: "Commerce en ligne",
          sectorLabel: "Beauté & esthétique",
          title: "Atelier Serein",
          summary:
            "Concept unifiant prise de rendez-vous éditoriale, sélection guidée de soins et boutique en ligne.",
          context:
            "Illustre comment un studio beauté ou une clinique esthétique peut réunir découverte de soins, agenda et vente retail au même endroit.",
          approach:
            "Relie des fiches soins limpides à des conseils pré-visite automatisés et à une boutique mobile minimaliste.",
          highlights: [
            "Répertoire de soins éditorial relié à la réservation",
            "Boutique retail intégrée pour produits, coffrets et cartes-cadeaux",
            "Plan de messages pré-soin et suivis post-visite automatisés",
          ],
          capabilities: ["UX éditoriale", "E-commerce retail", "Parcours réservation", "Automatisation"],
          image: "https://img.b2bpic.net/free-photo/monochrome-beauty-product-skincare_23-2151307226.jpg",
          imageAlt: "Monochrome beauty product for skincare",
          mockupType: "beauty",
          serviceQuery: "Commerce en ligne",
        },
      ],
    },
    transparency: {
      number: "02",
      tag: "Standard de transparence",
      title: "Pourquoi nous identifions chaque concept clairement.",
      description:
        "L'honnêteté est au cœur de nos relations. Les réalisations réelles appartiennent aux organisations accompagnées—nous n'inventons jamais de témoignages, de résultats chiffrés ni de logos clients.",
      items: [
        {
          number: "01",
          title: "Aucun client fictif",
          detail:
            "Les projets de démonstration servent uniquement à montrer notre niveau d'interface, de réflexion structurelle et d'architecture.",
        },
        {
          number: "02",
          title: "Aperçus sur mesure",
          detail:
            "Lors des premiers échanges, nous esquissons des maquettes et flux adaptés à votre réalité au lieu de recycler un gabarit figé.",
        },
        {
          number: "03",
          title: "Confidentialité respectée",
          detail:
            "Lorsque des automatisations ou portails internes sont conçus sous entente de confidentialité, leur architecture reste privée.",
        },
      ],
    },
    closingCta: {
      eyebrow: "Prochaine étape",
      title: "Un projet concret à structurer ensemble ?",
      description:
        "Partagez vos objectifs, vos irritants ou votre échéancier—nous vous répondrons avec des pistes claires sur la structure et l'approche.",
      primaryCta: "Entamer une conversation",
      secondaryCta: "Découvrir nos services",
    },
  },
};
