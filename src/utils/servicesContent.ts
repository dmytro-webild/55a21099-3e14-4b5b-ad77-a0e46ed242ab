import type { Lang } from "@/utils/i18n";

export type ServiceDetailId =
  | "website-design"
  | "ecommerce"
  | "ai-automation"
  | "custom-software";

export type ServiceDetailItem = {
  id: ServiceDetailId;
  number: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  explanation: string;
  problemsTitle: string;
  problems: string[];
  capabilitiesTitle: string;
  capabilities: string[];
  examplesTitle: string;
  examplesNote: string;
  examples: { label: string; description: string }[];
  ctaText: string;
  ctaServiceOption: string;
};

export type ComparisonRow = {
  id: string;
  dimension: string;
  values: Record<ServiceDetailId, string>;
};

export type ServicesPageCopy = {
  metaTitle: string;
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    jumpLabel: string;
  };
  intro: {
    number: string;
    tag: string;
    statement: string;
    leftTitle: string;
    leftBody: string;
    rightTitle: string;
    rightBody: string;
    pillarsLabel: string;
    pillars: { number: string; title: string; role: string; href: string }[];
  };
  services: ServiceDetailItem[];
  comparison: {
    number: string;
    tag: string;
    title: string;
    description: string;
    dimensionLabel: string;
    viewServiceLabel: string;
    enquireLabel: string;
    columns: { id: ServiceDetailId; number: string; title: string; shortTitle: string }[];
    rows: ComparisonRow[];
  };
  process: {
    number: string;
    tag: string;
    title: string;
    description: string;
    deliverablesLabel: string;
    steps: {
      step: string;
      title: string;
      summary: string;
      deliverables: string[];
    }[];
  };
  cta: {
    number: string;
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
};

export const SERVICES_PAGE_CONTENT: Record<Lang, ServicesPageCopy> = {
  en: {
    metaTitle: "Services — Joaura",
    hero: {
      eyebrow: "Montréal · Toronto — Services",
      headline: "Practical digital services engineered for modern businesses.",
      description:
        "From credible websites and online stores to AI automation and tailored software, we design technology around how your business operates today and where it wants to go next.",
      primaryCta: "Start a Project",
      secondaryCta: "Compare Services",
      jumpLabel: "Explore disciplines",
    },
    intro: {
      number: "01",
      tag: "Introduction",
      statement:
        "Four focused services that can stand on their own or connect into a single, dependable digital foundation.",
      leftTitle: "Clarity before code",
      leftBody:
        "Most businesses do not need more disconnected tools—they need the right digital layer applied to the right bottleneck. Every engagement begins with understanding your audience, your internal workflow, and what success looks like in practical terms.",
      rightTitle: "Built to work together",
      rightBody:
        "A website can connect seamlessly to an AI enquiry assistant. An e-commerce store can sit alongside automated operational workflows. Custom software can tie everything together cleanly when off-the-shelf platforms stop fitting.",
      pillarsLabel: "Overview of our four services",
      pillars: [
        {
          number: "01",
          title: "Website Design & Development",
          role: "Credibility, visibility & enquiries",
          href: "#website-design",
        },
        {
          number: "02",
          title: "E-commerce Development",
          role: "Shopping experience & store operations",
          href: "#ecommerce",
        },
        {
          number: "03",
          title: "AI Integration & Automation",
          role: "Chatbots, workflows & time savings",
          href: "#ai-automation",
        },
        {
          number: "04",
          title: "Custom Software & AI Applications",
          role: "Tailored systems & AI-powered tools",
          href: "#custom-software",
        },
      ],
    },
    services: [
      {
        id: "website-design",
        number: "01",
        navLabel: "Websites",
        eyebrow: "Service 01 · Digital Presence",
        title: "Website Design & Development",
        summary:
          "Premium, responsive websites designed to build credibility, attract customers and generate enquiries.",
        explanation:
          "Your website is often the first conversation a potential customer has with your business. We design and build clear, responsive websites that present your offer with confidence, adapt effortlessly across desktop and mobile, and guide visitors toward a straightforward next step.",
        problemsTitle: "Business problems it solves",
        problems: [
          "Outdated or cluttered websites that undermine trust before a conversation begins.",
          "Unclear messaging and confusing navigation that leave visitors unsure what to do next.",
          "Poor mobile layouts that create friction for customers browsing on phones.",
          "Disconnected contact flows that make capturing and routing enquiries harder than it should be.",
        ],
        capabilitiesTitle: "Key capabilities",
        capabilities: [
          "Custom responsive UI design across desktop and mobile",
          "Clear information architecture and service positioning",
          "Bilingual site structure (English & French)",
          "Structured enquiry forms and clear calls to action",
          "Content management setup for straightforward updates",
          "Clean performance-minded frontend development",
        ],
        examplesTitle: "Practical examples",
        examplesNote: "Illustrative applications",
        examples: [
          {
            label: "Professional services website",
            description:
              "A structured bilingual site explaining practice areas clearly and routing prospective client enquiries directly to the right contact.",
          },
          {
            label: "Multi-location business presence",
            description:
              "A cohesive brand website giving each location clear hours, offerings, and an effortless way for customers to reach out.",
          },
          {
            label: "Product or service launch site",
            description:
              "A focused marketing site built to introduce a new offer clearly, answer key questions, and capture early interest.",
          },
        ],
        ctaText: "Discuss a website project",
        ctaServiceOption: "Website Design & Development",
      },
      {
        id: "ecommerce",
        number: "02",
        navLabel: "E-commerce",
        eyebrow: "Service 02 · Online Retail",
        title: "E-commerce Development",
        summary:
          "Online stores designed to improve the shopping experience, simplify operations and support business growth.",
        explanation:
          "Selling online requires more than listing products. We craft organized, dependable e-commerce storefronts that make product discovery effortless for shoppers while giving your team clearer workflows for managing catalogues, orders, and day-to-day updates.",
        problemsTitle: "Business problems it solves",
        problems: [
          "Clunky browsing and confusing product pages that discourage customers from checking out.",
          "Manual order handling and disconnected updates that slow down daily fulfillment.",
          "Storefront layouts that struggle on mobile devices where many shoppers browse.",
          "Rigid templates that make organizing growing catalogues or seasonal collections difficult.",
        ],
        capabilitiesTitle: "Key capabilities",
        capabilities: [
          "Tailored storefront design and brand-aligned product pages",
          "Structured catalogue organization, categories, and variants",
          "Streamlined cart and checkout user journeys",
          "Mobile-first shopping and filtering experiences",
          "Operational workflow alignment for order management",
          "Flexible foundations designed to grow with your product line",
        ],
        examplesTitle: "Practical examples",
        examplesNote: "Illustrative applications",
        examples: [
          {
            label: "Specialty retail storefront",
            description:
              "A clean online shop highlighting product details, photography, and straightforward variant selection with a simple checkout flow.",
          },
          {
            label: "Wholesale or B2B ordering portal",
            description:
              "A structured catalogue allowing returning business buyers to browse products clearly and submit organized orders.",
          },
          {
            label: "Multi-collection brand refresh",
            description:
              "Reorganizing an expanding product catalogue into clear collections so shoppers find what they need with fewer steps.",
          },
        ],
        ctaText: "Discuss an e-commerce store",
        ctaServiceOption: "E-commerce Development",
      },
      {
        id: "ai-automation",
        number: "03",
        navLabel: "AI & Automation",
        eyebrow: "Service 03 · Operational Efficiency",
        title: "AI Integration & Automation",
        summary:
          "Practical AI solutions, chatbots and workflow automation that help businesses save time and operate more efficiently.",
        explanation:
          "AI is most valuable when it removes repetitive friction quietly behind the scenes. We identify practical opportunities to integrate chatbots, document handling, and automated workflows directly into the way your team already works—keeping human oversight clear where it matters.",
        problemsTitle: "Business problems it solves",
        problems: [
          "Hours spent answering the same routine customer questions by email or phone.",
          "Manual copy-pasting of enquiries, forms, or documents between everyday tools.",
          "Slow follow-ups caused by unstructured intake and unclear handoffs across teams.",
          "Disconnected operational steps that increase administrative overhead as volume grows.",
        ],
        capabilitiesTitle: "Key capabilities",
        capabilities: [
          "Website and customer-facing AI chatbots",
          "Automated enquiry intake, qualification, and routing",
          "Workflow automation connecting everyday business steps",
          "Internal AI assistants for routine drafting and lookup",
          "Document and information organization workflows",
          "Human-in-the-loop review points for clarity and control",
        ],
        examplesTitle: "Practical examples",
        examplesNote: "Illustrative applications",
        examples: [
          {
            label: "Customer enquiry assistant",
            description:
              "A bilingual website chatbot that answers common service questions and gathers structured project details before passing them to your team.",
          },
          {
            label: "Automated lead & request triage",
            description:
              "Incoming form submissions automatically categorized, summarized, and routed to the appropriate team member for follow-up.",
          },
          {
            label: "Document intake workflow",
            description:
              "Turning recurring email attachments or PDF submissions into organized, reviewable summaries ready for staff confirmation.",
          },
        ],
        ctaText: "Explore AI automation",
        ctaServiceOption: "AI Integration & Automation",
      },
      {
        id: "custom-software",
        number: "04",
        navLabel: "Custom Software",
        eyebrow: "Service 04 · Tailored Systems",
        title: "Custom Software & AI Applications",
        summary:
          "Tailored digital applications, backend systems and AI-powered solutions built around specific business needs.",
        explanation:
          "When spreadsheets and generic tools can no longer support your workflow cleanly, custom software fills the gap. We design and build focused digital applications, backend systems, and AI-powered tools shaped directly around your processes, users, and operational requirements.",
        problemsTitle: "Business problems it solves",
        problems: [
          "Critical business processes trapped in fragile spreadsheets or manual workarounds.",
          "Off-the-shelf software that forces teams to pay for clutter while missing what they actually need.",
          "Fragmented systems that leave staff switching between tabs to track one client or job.",
          "Difficulty giving customers or partners a clear, organized digital portal.",
        ],
        capabilitiesTitle: "Key capabilities",
        capabilities: [
          "Tailored web applications built around specific workflows",
          "Structured backend systems and data organization",
          "Client, team, and partner portal interfaces",
          "AI-powered application features suited to real tasks",
          "Role-aware dashboards and operational views",
          "Clean, maintainable architecture designed for longevity",
        ],
        examplesTitle: "Practical examples",
        examplesNote: "Illustrative applications",
        examples: [
          {
            label: "Client onboarding & status portal",
            description:
              "A dedicated workspace where clients submit required information, view updates, and access shared documents in one place.",
          },
          {
            label: "Internal operations workspace",
            description:
              "A tailored dashboard replacing scattered spreadsheets so teams can manage requests, tasks, and statuses from a single interface.",
          },
          {
            label: "AI-assisted internal tool",
            description:
              "A purpose-built application combining structured business records with AI-assisted summaries or search tailored to your team.",
          },
        ],
        ctaText: "Plan custom software",
        ctaServiceOption: "Custom Software & AI Applications",
      },
    ],
    comparison: {
      number: "05",
      tag: "Service Comparison",
      title: "Choosing the right starting point.",
      description:
        "Compare our four core services side by side to see which discipline aligns best with your immediate priorities—or how two can work together.",
      dimensionLabel: "Dimension",
      viewServiceLabel: "Details",
      enquireLabel: "Enquire",
      columns: [
        {
          id: "website-design",
          number: "01",
          title: "Website Design & Development",
          shortTitle: "Websites",
        },
        {
          id: "ecommerce",
          number: "02",
          title: "E-commerce Development",
          shortTitle: "E-commerce",
        },
        {
          id: "ai-automation",
          number: "03",
          title: "AI Integration & Automation",
          shortTitle: "AI & Automation",
        },
        {
          id: "custom-software",
          number: "04",
          title: "Custom Software & AI Applications",
          shortTitle: "Custom Software",
        },
      ],
      rows: [
        {
          id: "primary-goal",
          dimension: "Primary goal",
          values: {
            "website-design": "Build credibility, attract customers, and generate enquiries.",
            ecommerce: "Improve the shopping experience and support online sales operations.",
            "ai-automation": "Save time and run repetitive workflows more efficiently.",
            "custom-software": "Replace manual workarounds with a system shaped around your business.",
          },
        },
        {
          id: "best-for",
          dimension: "Best suited for",
          values: {
            "website-design": "Businesses launching, refreshing, or elevating their online presence.",
            ecommerce: "Brands selling products or managing structured online catalogues.",
            "ai-automation": "Teams slowed down by routine questions, intake, or manual tasks.",
            "custom-software": "Organizations whose needs go beyond off-the-shelf software.",
          },
        },
        {
          id: "core-focus",
          dimension: "What is built",
          values: {
            "website-design": "Responsive pages, clear messaging hierarchy, and enquiry journeys.",
            ecommerce: "Online storefronts, product catalogues, and streamlined checkout flows.",
            "ai-automation": "Chatbots, practical AI solutions, and connected workflow automation.",
            "custom-software": "Tailored applications, backend systems, and AI-powered tools.",
          },
        },
        {
          id: "ai-role",
          dimension: "Role of AI",
          values: {
            "website-design": "Optional add-on for smarter enquiry capture or visitor guidance.",
            ecommerce: "Optional add-on for shopper assistance and operational support.",
            "ai-automation": "Core focus—chatbots, triage, and practical workflow assistance.",
            "custom-software": "Embedded directly into bespoke application workflows where useful.",
          },
        },
        {
          id: "pairs-with",
          dimension: "Works well with",
          values: {
            "website-design": "AI enquiry chatbots and automated lead routing.",
            ecommerce: "Automated customer support and order follow-up workflows.",
            "ai-automation": "Existing websites, online stores, or internal team tools.",
            "custom-software": "Public websites or automation pipelines feeding live data.",
          },
        },
      ],
    },
    process: {
      number: "06",
      tag: "Our Process",
      title: "A disciplined path from idea to impact.",
      description:
        "Whether you choose a single service or a combined roadmap, five structured phases keep every decision transparent and every milestone clear.",
      deliverablesLabel: "Key outcomes",
      steps: [
        {
          step: "01",
          title: "Discover",
          summary:
            "We listen first—reviewing your current digital presence, tools, workflows, and goals to pinpoint where technology adds the clearest value.",
          deliverables: [
            "Discovery conversation",
            "Current workflow & tool review",
            "Priority opportunity summary",
          ],
        },
        {
          step: "02",
          title: "Strategize",
          summary:
            "We turn findings into a focused plan covering structure, user journeys, bilingual needs, and phased milestones before development begins.",
          deliverables: [
            "Scope & information architecture",
            "Solution approach outline",
            "Clear milestone roadmap",
          ],
        },
        {
          step: "03",
          title: "Build",
          summary:
            "Design and implementation progress in transparent cycles with shared previews so you can review and refine real work along the way.",
          deliverables: [
            "Interface design & layout",
            "Development & workflow setup",
            "Shared preview reviews",
          ],
        },
        {
          step: "04",
          title: "Launch",
          summary:
            "Before going live, every experience is reviewed across desktop and mobile, followed by straightforward guidance so your team feels confident.",
          deliverables: [
            "Cross-device review & checks",
            "Coordinated go-live",
            "Team handoff & documentation",
          ],
        },
        {
          step: "05",
          title: "Improve",
          summary:
            "After launch, we stay available to refine based on real feedback, expand practical automations, and support your evolving needs.",
          deliverables: [
            "Thoughtful refinements",
            "Workflow expansion",
            "Ongoing support options",
          ],
        },
      ],
    },
    cta: {
      number: "07",
      tag: "Project Enquiry",
      title: "Not sure which service fits best? Let's talk.",
      description:
        "Share a brief outline of your goals or the challenges slowing your team down. We will respond with practical thoughts on the right approach and next steps.",
      locationLabel: "Operating across Canada",
      locations: "Montréal, QC · Toronto, ON",
      formTitle: "Start your project enquiry",
      nameLabel: "Full name",
      namePlaceholder: "Your name",
      emailLabel: "Work email",
      emailPlaceholder: "",
      companyLabel: "Company (optional)",
      companyPlaceholder: "Company name",
      serviceLabel: "Service of interest",
      serviceOptions: [
        "Website Design & Development",
        "E-commerce Development",
        "AI Integration & Automation",
        "Custom Software & AI Applications",
        "Monthly Services & Ongoing Support",
        "Not sure yet — let's discuss",
      ],
      messageLabel: "Project overview",
      messagePlaceholder:
        "Tell us what you are planning, the problem you want to solve, or your ideal timeline...",
      submitText: "Send Project Enquiry",
      sendingText: "Sending...",
      successText:
        "Thank you. Your enquiry has been received and our team will follow up with next steps.",
      errorInvalid: "Please enter your name and a valid email address.",
      errorSend: "Unable to send right now. Please try again on the published site.",
      retryText: "Try again",
    },
  },
  fr: {
    metaTitle: "Services — Joaura",
    hero: {
      eyebrow: "Montréal · Toronto — Services",
      headline: "Des services numériques concrets conçus pour les entreprises modernes.",
      description:
        "Des sites web crédibles et boutiques en ligne à l'automatisation IA et aux logiciels sur mesure, nous concevons une technologie adaptée à votre façon de travailler.",
      primaryCta: "Démarrer un projet",
      secondaryCta: "Comparer les services",
      jumpLabel: "Explorer nos expertises",
    },
    intro: {
      number: "01",
      tag: "Introduction",
      statement:
        "Quatre services ciblés qui peuvent fonctionner seuls ou s'unir au sein d'une base numérique cohérente et fiable.",
      leftTitle: "La clarté avant le code",
      leftBody:
        "La plupart des entreprises n'ont pas besoin d'outils dispersés supplémentaires—elles ont besoin de la bonne solution appliquée au bon enjeu. Chaque mandat débute par la compréhension de vos clients, de vos processus internes et de vos priorités.",
      rightTitle: "Pensés pour fonctionner ensemble",
      rightBody:
        "Un site web peut s'intégrer naturellement à un assistant IA de prise de contact. Une boutique en ligne peut s'appuyer sur des flux automatisés. Un logiciel sur mesure réunit le tout lorsque les outils standards montrent leurs limites.",
      pillarsLabel: "Aperçu de nos quatre services",
      pillars: [
        {
          number: "01",
          title: "Conception et développement web",
          role: "Crédibilité, visibilité et demandes",
          href: "#website-design",
        },
        {
          number: "02",
          title: "Développement e-commerce",
          role: "Expérience d'achat et opérations",
          href: "#ecommerce",
        },
        {
          number: "03",
          title: "Intégration IA et automatisation",
          role: "Assistants, flux et gain de temps",
          href: "#ai-automation",
        },
        {
          number: "04",
          title: "Logiciels sur mesure et applications IA",
          role: "Systèmes dédiés et outils IA",
          href: "#custom-software",
        },
      ],
    },
    services: [
      {
        id: "website-design",
        number: "01",
        navLabel: "Sites web",
        eyebrow: "Service 01 · Présence numérique",
        title: "Conception et développement web",
        summary:
          "Des sites web haut de gamme et adaptatifs conçus pour bâtir votre crédibilité, attirer des clients et générer des demandes.",
        explanation:
          "Votre site web est souvent le premier échange entre un client potentiel et votre entreprise. Nous concevons et développons des sites clairs et adaptatifs qui présentent votre offre avec assurance, s'affichent avec fluidité sur ordinateur et mobile, et guident naturellement les visiteurs vers l'action.",
        problemsTitle: "Enjeux d'affaires résolus",
        problems: [
          "Sites datés ou chargés qui freinent la confiance avant même un premier contact.",
          "Messages flous et navigation confuse qui laissent les visiteurs sans prochaine étape claire.",
          "Expériences mobiles difficiles pour les clients qui consultent depuis leur téléphone.",
          "Formulaires dispersés qui compliquent la collecte et le suivi des nouvelles demandes.",
        ],
        capabilitiesTitle: "Capacités clés",
        capabilities: [
          "Design d'interface adaptatif sur ordinateur et mobile",
          "Architecture de contenu claire et positionnement structuré",
          "Structure bilingue intégrée (français et anglais)",
          "Formulaires de demande clairs et appels à l'action ciblés",
          "Gestion de contenu pensée pour des mises à jour simples",
          "Développement frontend soigné et rapide",
        ],
        examplesTitle: "Exemples pratiques",
        examplesNote: "Applications illustratives",
        examples: [
          {
            label: "Site de services professionnels",
            description:
              "Une plateforme bilingue structurée présentant clairement les domaines d'expertise et dirigeant les demandes vers le bon interlocuteur.",
          },
          {
            label: "Présence multi-établissements",
            description:
              "Un site unifié offrant à chaque succursale des horaires, services et moyens de contact faciles à consulter.",
          },
          {
            label: "Site de lancement d'offre",
            description:
              "Une vitrine ciblée conçue pour présenter clairement un nouveau service, répondre aux questions clés et recueillir les demandes.",
          },
        ],
        ctaText: "Discuter d'un site web",
        ctaServiceOption: "Conception et développement web",
      },
      {
        id: "ecommerce",
        number: "02",
        navLabel: "E-commerce",
        eyebrow: "Service 02 · Commerce en ligne",
        title: "Développement e-commerce",
        summary:
          "Des boutiques en ligne conçues pour améliorer l'expérience d'achat, simplifier les opérations et soutenir la croissance.",
        explanation:
          "Vendre en ligne ne se résume pas à afficher des produits. Nous créons des boutiques organisées et fiables qui facilitent la découverte pour vos acheteurs tout en simplifiant la gestion quotidienne du catalogue, des commandes et des mises à jour.",
        problemsTitle: "Enjeux d'affaires résolus",
        problems: [
          "Navigation laborieuse et fiches produits confuses qui freinent le passage en caisse.",
          "Traitement manuel des commandes et suivis dispersés qui ralentissent l'équipe.",
          "Interfaces peu adaptées au magasinage sur téléphone intelligent.",
          "Gabarits rigides qui compliquent l'évolution d'un catalogue en croissance.",
        ],
        capabilitiesTitle: "Capacités clés",
        capabilities: [
          "Boutiques sur mesure alignées avec votre image de marque",
          "Organisation claire du catalogue, des catégories et des variantes",
          "Parcours panier et paiement fluides et compréhensibles",
          "Expérience d'achat et de filtrage adaptée au mobile",
          "Alignement opérationnel pour simplifier le suivi des commandes",
          "Base évolutive pensée pour accompagner votre gamme de produits",
        ],
        examplesTitle: "Exemples pratiques",
        examplesNote: "Applications illustratives",
        examples: [
          {
            label: "Boutique de détail spécialisée",
            description:
              "Un magasin en ligne épuré mettant en valeur les fiches produits, les variantes et un parcours de paiement simple.",
          },
          {
            label: "Portail de commande B2B",
            description:
              "Un catalogue structuré permettant aux clients d'affaires récurrents de consulter l'offre et de soumettre des commandes claires.",
          },
          {
            label: "Refonte de catalogue multi-collections",
            description:
              "Réorganisation d'une gamme grandissante en collections intuitives pour permettre aux acheteurs de trouver plus vite.",
          },
        ],
        ctaText: "Discuter d'un projet e-commerce",
        ctaServiceOption: "Développement e-commerce",
      },
      {
        id: "ai-automation",
        number: "03",
        navLabel: "IA & Automatisation",
        eyebrow: "Service 03 · Efficacité opérationnelle",
        title: "Intégration IA et automatisation",
        summary:
          "Des solutions IA pratiques, chatbots et automatisations de flux pour gagner du temps et opérer plus efficacement.",
        explanation:
          "L'IA apporte le plus de valeur lorsqu'elle élimine discrètement les tâches répétitives. Nous intégrons des chatbots, des aides documentaires et des flux automatisés directement dans vos façons de faire actuelles, tout en conservant une validation humaine claire.",
        problemsTitle: "Enjeux d'affaires résolus",
        problems: [
          "Temps consacré à répondre encore aux mêmes questions fréquentes par courriel ou téléphone.",
          "Ressaisie manuelle de demandes, formulaires ou documents entre vos outils quotidiens.",
          "Délais de suivi liés à une prise en charge peu structurée entre les membres de l'équipe.",
          "Étapes administratives répétitives qui pèsent davantage à mesure que le volume augmente.",
        ],
        capabilitiesTitle: "Capacités clés",
        capabilities: [
          "Chatbots IA pour sites web et service client",
          "Prise en charge, qualification et routage automatisés des demandes",
          "Automatisation de flux reliant vos étapes opérationnelles courantes",
          "Assistants IA internes pour la rédaction et la recherche courante",
          "Flux d'organisation et de synthèse documentaire",
          "Points de validation humaine pour garder le contrôle",
        ],
        examplesTitle: "Exemples pratiques",
        examplesNote: "Applications illustratives",
        examples: [
          {
            label: "Assistant de demandes clients",
            description:
              "Un chatbot bilingue qui répond aux questions fréquentes et recueille des renseignements structurés avant de transmettre à l'équipe.",
          },
          {
            label: "Tri automatisé des prospects",
            description:
              "Les demandes entrantes sont automatiquement classées, résumées et dirigées vers le bon responsable.",
          },
          {
            label: "Traitement de dossiers et PDF",
            description:
              "Transformation de pièces jointes récurrentes en résumés organisés prêts pour une vérification rapide par votre équipe.",
          },
        ],
        ctaText: "Explorer l'automatisation IA",
        ctaServiceOption: "Intégration IA et automatisation",
      },
      {
        id: "custom-software",
        number: "04",
        navLabel: "Logiciels sur mesure",
        eyebrow: "Service 04 · Systèmes dédiés",
        title: "Logiciels sur mesure et applications IA",
        summary:
          "Des applications numériques, systèmes backend et solutions propulsées par l'IA conçus autour de vos besoins précis.",
        explanation:
          "Lorsque les tableurs et logiciels génériques ne suffisent plus à soutenir vos opérations, une application dédiée prend le relais. Nous concevons des applications web, des systèmes backend et des outils IA façonnés autour de vos processus et de vos utilisateurs.",
        problemsTitle: "Enjeux d'affaires résolus",
        problems: [
          "Processus essentiels dispersés dans des fichiers tableurs fragiles ou des contournements manuels.",
          "Outils standards encombrés de fonctions inutiles tout en manquant de ce qui compte vraiment.",
          "Systèmes morcelés obligeant l'équipe à jongler entre plusieurs fenêtres pour suivre un dossier.",
          "Absence d'un portail clair et organisé pour vos clients ou partenaires.",
        ],
        capabilitiesTitle: "Capacités clés",
        capabilities: [
          "Applications web conçues sur mesure autour de vos flux",
          "Systèmes backend structurés et organisation des données",
          "Portails dédiés pour clients, équipes et partenaires",
          "Fonctionnalités IA adaptées à vos usages réels",
          "Tableaux de bord et vues selon les rôles",
          "Architecture claire et maintenable dans le temps",
        ],
        examplesTitle: "Exemples pratiques",
        examplesNote: "Applications illustratives",
        examples: [
          {
            label: "Portail d'accueil et suivi client",
            description:
              "Un espace dédié permettant aux clients de transmettre leurs informations, suivre l'avancement et retrouver leurs documents.",
          },
          {
            label: "Espace opérationnel interne",
            description:
              "Un tableau de bord sur mesure remplaçant les fichiers dispersés pour suivre demandes, tâches et statuts en un seul endroit.",
          },
          {
            label: "Outil interne assisté par IA",
            description:
              "Une application dédiée combinant vos données structurées à des synthèses ou recherches assistées par IA.",
          },
        ],
        ctaText: "Planifier un logiciel sur mesure",
        ctaServiceOption: "Logiciels sur mesure et applications IA",
      },
    ],
    comparison: {
      number: "05",
      tag: "Comparaison des services",
      title: "Choisir le bon point de départ.",
      description:
        "Comparez nos quatre services côte à côte pour identifier la discipline qui répond le mieux à vos priorités—ou comment les combiner.",
      dimensionLabel: "Critère",
      viewServiceLabel: "Détails",
      enquireLabel: "Demander",
      columns: [
        {
          id: "website-design",
          number: "01",
          title: "Conception et développement web",
          shortTitle: "Sites web",
        },
        {
          id: "ecommerce",
          number: "02",
          title: "Développement e-commerce",
          shortTitle: "E-commerce",
        },
        {
          id: "ai-automation",
          number: "03",
          title: "Intégration IA et automatisation",
          shortTitle: "IA & Automatisation",
        },
        {
          id: "custom-software",
          number: "04",
          title: "Logiciels sur mesure et applications IA",
          shortTitle: "Logiciels sur mesure",
        },
      ],
      rows: [
        {
          id: "primary-goal",
          dimension: "Objectif principal",
          values: {
            "website-design": "Bâtir la crédibilité, attirer des clients et générer des demandes.",
            ecommerce: "Améliorer l'expérience d'achat et soutenir les opérations en ligne.",
            "ai-automation": "Gagner du temps et exécuter les flux répétitifs plus efficacement.",
            "custom-software": "Remplacer les contournements manuels par un outil adapté à vos besoins.",
          },
        },
        {
          id: "best-for",
          dimension: "Idéal pour",
          values: {
            "website-design": "Entreprises lançant ou modernisant leur présence en ligne.",
            ecommerce: "Marques vendant des produits ou gérant un catalogue en ligne.",
            "ai-automation": "Équipes freinées par les questions fréquentes ou tâches répétitives.",
            "custom-software": "Organisations dont les besoins dépassent les logiciels standards.",
          },
        },
        {
          id: "core-focus",
          dimension: "Ce qui est bâti",
          values: {
            "website-design": "Pages adaptatives, message clair et parcours de demande.",
            ecommerce: "Boutiques en ligne, catalogues et parcours de paiement fluides.",
            "ai-automation": "Chatbots, solutions IA pratiques et flux automatisés.",
            "custom-software": "Applications dédiées, systèmes backend et outils IA.",
          },
        },
        {
          id: "ai-role",
          dimension: "Rôle de l'IA",
          values: {
            "website-design": "Ajout optionnel pour guider les visiteurs et qualifier les demandes.",
            ecommerce: "Ajout optionnel pour assister les acheteurs et le suivi interne.",
            "ai-automation": "Cœur du service : chatbots, tri et automatisation concrète.",
            "custom-software": "Intégrée directement aux flux de votre application selon le besoin.",
          },
        },
        {
          id: "pairs-with",
          dimension: "Se combine bien avec",
          values: {
            "website-design": "Chatbots de prise de contact et routage automatisé.",
            ecommerce: "Support client automatisé et suivis de commandes.",
            "ai-automation": "Sites web, boutiques en ligne ou outils internes existants.",
            "custom-software": "Sites publics ou flux automatisés alimentant vos données.",
          },
        },
      ],
    },
    process: {
      number: "06",
      tag: "Notre processus",
      title: "Un parcours structuré, de l'idée à l'impact.",
      description:
        "Que vous reteniez un seul service ou une approche combinée, cinq étapes claires assurent transparence et cohérence.",
      deliverablesLabel: "Résultats clés",
      steps: [
        {
          step: "01",
          title: "Découvrir",
          summary:
            "Nous écoutons d'abord : revue de votre présence actuelle, de vos outils, de vos flux et de vos objectifs pour cibler l'essentiel.",
          deliverables: [
            "Rencontre de découverte",
            "Revue des flux et outils actuels",
            "Synthèse des priorités",
          ],
        },
        {
          step: "02",
          title: "Stratégier",
          summary:
            "Nous traduisons ces constats en un plan clair couvrant la structure, les parcours, le bilinguisme et les jalons de réalisation.",
          deliverables: [
            "Portée et architecture",
            "Orientation de la solution",
            "Feuille de route claire",
          ],
        },
        {
          step: "03",
          title: "Construire",
          summary:
            "Design et développement avancent par cycles transparents avec des aperçus partagés pour valider chaque étape concrètement.",
          deliverables: [
            "Design d'interface et mise en page",
            "Développement et configuration",
            "Revues d'aperçus partagés",
          ],
        },
        {
          step: "04",
          title: "Lancer",
          summary:
            "Avant la mise en ligne, tout est vérifié sur ordinateur et mobile, puis remis avec des repères clairs pour votre équipe.",
          deliverables: [
            "Vérifications multi-appareils",
            "Mise en ligne coordonnée",
            "Transfert et documentation",
          ],
        },
        {
          step: "05",
          title: "Améliorer",
          summary:
            "Après le lancement, nous restons disponibles pour affiner selon les retours réels, étendre les automatisations et soutenir l'évolution.",
          deliverables: [
            "Ajustements ciblés",
            "Extension des automatisations",
            "Options de soutien continu",
          ],
        },
      ],
    },
    cta: {
      number: "07",
      tag: "Demande de projet",
      title: "Incertain du meilleur service pour vous ? Parlons-en.",
      description:
        "Décrivez brièvement vos objectifs ou les irritants qui ralentissent votre équipe. Nous vous répondrons avec des pistes concrètes et les prochaines étapes.",
      locationLabel: "Présence au Canada",
      locations: "Montréal, QC · Toronto, ON",
      formTitle: "Démarrer une demande de projet",
      nameLabel: "Nom complet",
      namePlaceholder: "Votre nom",
      emailLabel: "Courriel professionnel",
      emailPlaceholder: "",
      companyLabel: "Entreprise (optionnel)",
      companyPlaceholder: "Nom de l'entreprise",
      serviceLabel: "Service souhaité",
      serviceOptions: [
        "Conception et développement web",
        "Développement e-commerce",
        "Intégration IA et automatisation",
        "Logiciels sur mesure et applications IA",
        "Services mensuels et soutien continu",
        "À définir ensemble",
      ],
      messageLabel: "Aperçu du projet",
      messagePlaceholder:
        "Présentez brièvement votre projet, le défi à résoudre ou votre échéancier souhaité...",
      submitText: "Envoyer la demande",
      sendingText: "Envoi en cours...",
      successText:
        "Merci. Votre demande a bien été reçue et notre équipe vous répondra prochainement.",
      errorInvalid: "Veuillez saisir votre nom et une adresse courriel valide.",
      errorSend: "Impossible d'envoyer pour le moment. Veuillez réessayer sur le site publié.",
      retryText: "Réessayer",
    },
  },
};
