import type { Lang } from "@/utils/i18n";

export type AboutPrincipleId =
  | "problem-solving"
  | "quality"
  | "transparency"
  | "partnership";

export type AboutPageCopy = {
  metaTitle: string;
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: { label: string; value: string }[];
  };
  mission: {
    number: string;
    tag: string;
    statement: string;
    leftTitle: string;
    leftBody: string;
    rightTitle: string;
    rightBody: string;
    layersLabel: string;
    layers: { label: string; detail: string }[];
  };
  principles: {
    number: string;
    tag: string;
    title: string;
    description: string;
    items: {
      id: AboutPrincipleId;
      number: string;
      title: string;
      description: string;
      commitment: string;
    }[];
  };
  standards: {
    number: string;
    tag: string;
    title: string;
    description: string;
    rows: {
      number: string;
      topic: string;
      standard: string;
      outcome: string;
    }[];
  };
  presence: {
    number: string;
    tag: string;
    title: string;
    description: string;
    citiesLabel: string;
    cities: { name: string; detail: string }[];
    languageLabel: string;
    languageDetail: string;
    ctaText: string;
  };
  closingCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

export const ABOUT_PAGE_CONTENT: Record<Lang, AboutPageCopy> = {
  en: {
    metaTitle: "About — Joaura",
    hero: {
      eyebrow: "About — Mission & Principles",
      headline: "Helping businesses move forward through digital experiences and intelligent technology.",
      description:
        "Joaura exists to bridge thoughtful design, dependable engineering, and practical AI—building clear digital foundations that help organizations operate with greater confidence and less friction.",
      primaryCta: "Start a Conversation",
      secondaryCta: "See How We Work",
      highlights: [
        { label: "Focus", value: "Digital Platforms & Applied AI" },
        { label: "Approach", value: "Clarity, Craft & Transparency" },
        { label: "Presence", value: "Montréal, QC · Toronto, ON" },
      ],
    },
    mission: {
      number: "01",
      tag: "Our Mission",
      statement:
        "Technology should simplify how people serve customers and run operations—never add unnecessary complexity behind a polished screen.",
      leftTitle: "Digital experiences built with intent",
      leftBody:
        "From marketing platforms and e-commerce storefronts to bespoke client portals, we focus on calm hierarchy, strong accessibility, fast performance, and maintainable architecture that represents your business clearly.",
      rightTitle: "Intelligent technology with real utility",
      rightBody:
        "We adopt AI and automation thoughtfully—targeting repetitive administrative work, intake bottlenecks, and fragmented systems where reliable workflows make daily operations noticeably smoother.",
      layersLabel: "What guides every engagement",
      layers: [
        {
          label: "Thoughtful Problem-Solving",
          detail: "Understand the real workflow before choosing any tool or framework.",
        },
        {
          label: "Quality Execution",
          detail: "Clean interfaces, resilient engineering, and attention to every edge case.",
        },
        {
          label: "Long-Term Stewardship",
          detail: "Clear documentation and systems designed to evolve with your team.",
        },
      ],
    },
    principles: {
      number: "02",
      tag: "Core Principles",
      title: "Four commitments that shape every project.",
      description:
        "We measure our work by how clearly it communicates, how reliably it runs, and how comfortably your team can rely on it after launch.",
      items: [
        {
          id: "problem-solving",
          number: "01",
          title: "Thoughtful Problem-Solving",
          description:
            "Before designing a single screen or writing code, we take time to map goals, constraints, and daily team habits. Technology only creates leverage when it addresses the right bottleneck.",
          commitment: "Questions before assumptions",
        },
        {
          id: "quality",
          number: "02",
          title: "Quality Execution",
          description:
            "From typographic balance and mobile responsiveness to clean TypeScript architecture and accessibility, craft is treated as a standard rather than a finishing polish.",
          commitment: "Built carefully end to end",
        },
        {
          id: "transparency",
          number: "03",
          title: "Radical Transparency",
          description:
            "We communicate scope, trade-offs, demonstration concepts, and timelines plainly—no buzzwords, no inflated promises, and no hidden complexity when decisions matter.",
          commitment: "Honest scope & clear previews",
        },
        {
          id: "partnership",
          number: "04",
          title: "Long-Term Partnerships",
          description:
            "Good digital systems grow alongside the business. We document decisions, keep codebases maintainable, and stay available as your priorities and workflows expand.",
          commitment: "Support beyond launch day",
        },
      ],
    },
    standards: {
      number: "03",
      tag: "How We Operate",
      title: "What working with Joaura looks like in practice.",
      description:
        "Simple working habits keep projects predictable, collaborative, and focused on outcomes your team can actually use.",
      rows: [
        {
          number: "01",
          topic: "Clear framing",
          standard:
            "Every mandate begins with a concise outline of goals, deliverables, and what sits outside scope.",
          outcome: "Aligned expectations from kickoff",
        },
        {
          number: "02",
          topic: "Early visibility",
          standard:
            "Interactive previews are shared iteratively so your team reacts to real interfaces rather than static documents.",
          outcome: "Fewer late surprises",
        },
        {
          number: "03",
          topic: "Pragmatic technology",
          standard:
            "We recommend established, maintainable tools—and introduce AI only where reliability and value are clear.",
          outcome: "Lower long-term maintenance drag",
        },
        {
          number: "04",
          topic: "Clean handoff",
          standard:
            "Documentation, bilingual structure, and straightforward walkthroughs ensure your team owns its platform confidently.",
          outcome: "Ready for day-to-day operations",
        },
      ],
    },
    presence: {
      number: "04",
      tag: "Where We Work",
      title: "Rooted in Montréal and Toronto, built for bilingual clarity.",
      description:
        "We collaborate with organizations across Canada in both English and French—delivering digital experiences and workflows structured natively for bilingual audiences.",
      citiesLabel: "Core regions",
      cities: [
        {
          name: "Montréal, QC",
          detail: "French-first and bilingual digital architecture tailored for Québec and national teams.",
        },
        {
          name: "Toronto, ON",
          detail: "Web platforms, e-commerce systems, and AI workflow automation for growing businesses.",
        },
      ],
      languageLabel: "Working languages",
      languageDetail: "Full project collaboration, documentation, and interface systems in English and French.",
      ctaText: "Start a conversation with us",
    },
    closingCta: {
      eyebrow: "Let's Build Thoughtfully",
      title: "Looking for a clear-headed technology partner?",
      description:
        "Whether you are rethinking your web presence, evaluating AI automation, or planning a custom tool, we would be glad to hear what you are working toward.",
      primaryCta: "Contact Joaura",
      secondaryCta: "View Demonstration Work",
    },
  },
  fr: {
    metaTitle: "À propos — Joaura",
    hero: {
      eyebrow: "À propos — Mission & principes",
      headline: "Faire avancer les entreprises grâce au numérique et à la technologie intelligente.",
      description:
        "Joaura réunit design réfléchi, ingénierie fiable et IA pratique pour bâtir des fondations numériques claires qui aident les organisations à évoluer avec assurance et fluidité.",
      primaryCta: "Entamer une conversation",
      secondaryCta: "Notre façon de travailler",
      highlights: [
        { label: "Spécialisation", value: "Plateformes numériques & IA appliquée" },
        { label: "Approche", value: "Clarté, rigueur & transparence" },
        { label: "Présence", value: "Montréal, QC · Toronto, ON" },
      ],
    },
    mission: {
      number: "01",
      tag: "Notre mission",
      statement:
        "La technologie doit simplifier la relation client et les opérations quotidiennes—jamais ajouter de complexité derrière une belle interface.",
      leftTitle: "Des expériences numériques réfléchies",
      leftBody:
        "Sites web, boutiques en ligne ou portails clients sur mesure : nous privilégions hiérarchie claire, accessibilité, rapidité et architecture maintenable pour représenter votre entreprise avec justesse.",
      rightTitle: "Une technologie intelligente vraiment utile",
      rightBody:
        "Nous intégrons l'IA et l'automatisation avec discernement, en ciblant les tâches administratives répétitives, l'accueil client et les systèmes fragmentés où la fiabilité fait toute la différence.",
      layersLabel: "Ce qui guide chaque mandat",
      layers: [
        {
          label: "Résolution réfléchie",
          detail: "Comprendre le fonctionnement réel avant de choisir un outil ou une architecture.",
        },
        {
          label: "Exécution de qualité",
          detail: "Interfaces soignées, ingénierie robuste et souci du moindre détail.",
        },
        {
          label: "Accompagnement durable",
          detail: "Documentation claire et systèmes pensés pour grandir avec votre équipe.",
        },
      ],
    },
    principles: {
      number: "02",
      tag: "Principes directeurs",
      title: "Quatre engagements qui guident chaque projet.",
      description:
        "Nous évaluons notre travail à sa clarté, à sa fiabilité opérationnelle et à la facilité avec laquelle votre équipe s'en sert après le lancement.",
      items: [
        {
          id: "problem-solving",
          number: "01",
          title: "Résolution réfléchie",
          description:
            "Avant de dessiner un écran ou d'écrire une ligne de code, nous prenons le temps de comprendre objectifs, contraintes et habitudes de travail afin de cibler les bons leviers.",
          commitment: "Comprendre avant d'agir",
        },
        {
          id: "quality",
          number: "02",
          title: "Exécution de qualité",
          description:
            "Équilibre typographique, fluidité mobile, propreté technique et accessibilité sont traités comme des standards dès le premier jour—jamais comme une finition tardive.",
          commitment: "Rigueur de bout en bout",
        },
        {
          id: "transparency",
          number: "03",
          title: "Transparence totale",
          description:
            "Nous exposons la portée, les compromis, les concepts de démonstration et les échéances avec franchise—sans jargon inutile ni promesses irréalistes.",
          commitment: "Portée honnête & aperçus clairs",
        },
        {
          id: "partnership",
          number: "04",
          title: "Partenariats durables",
          description:
            "Un bon outil évolue avec l'entreprise. Nous documentons nos choix, gardons le code maintenable et restons disponibles à mesure que vos besoins progressent.",
          commitment: "Présence au-delà du lancement",
        },
      ],
    },
    standards: {
      number: "03",
      tag: "Fonctionnement",
      title: "À quoi ressemble une collaboration avec Joaura.",
      description:
        "Des habitudes simples gardent chaque projet prévisible, fluide et centré sur des livrables réellement utiles.",
      rows: [
        {
          number: "01",
          topic: "Cadrage limpide",
          standard:
            "Chaque mandat débute par une synthèse claire des objectifs, livrables et éléments hors portée.",
          outcome: "Attentes alignées dès le départ",
        },
        {
          number: "02",
          topic: "Visibilité continue",
          standard:
            "Des aperçus interactifs sont partagés tôt et régulièrement pour réagir à des interfaces concrètes.",
          outcome: "Moins de surprises en fin de projet",
        },
        {
          number: "03",
          topic: "Choix pragmatiques",
          standard:
            "Nous privilégions des technologies éprouvées et n'introduisons l'IA que là où son utilité et sa fiabilité sont claires.",
          outcome: "Maintenance allégée à long terme",
        },
        {
          number: "04",
          topic: "Transfert soigné",
          standard:
            "Documentation, structure bilingue et accompagnement permettent à votre équipe d'utiliser la plateforme sereinement.",
          outcome: "Autonomie dès la mise en ligne",
        },
      ],
    },
    presence: {
      number: "04",
      tag: "Ancrage",
      title: "Présents à Montréal et Toronto, pensés pour le bilinguisme.",
      description:
        "Nous collaborons avec des organisations partout au Canada en français et en anglais—avec des expériences numériques conçues nativement pour deux langues.",
      citiesLabel: "Régions principales",
      cities: [
        {
          name: "Montréal, QC",
          detail: "Architecture numérique francophone et bilingue pensée pour le Québec et le marché canadien.",
        },
        {
          name: "Toronto, ON",
          detail: "Plateformes web, commerce en ligne et automatisation IA pour entreprises en croissance.",
        },
      ],
      languageLabel: "Langues de travail",
      languageDetail: "Collaboration complète, documentation et interfaces conçues en français et en anglais.",
      ctaText: "Entamer la discussion",
    },
    closingCta: {
      eyebrow: "Construire avec clarté",
      title: "À la recherche d'un partenaire technologique rigoureux ?",
      description:
        "Que vous souhaitiez repenser votre présence web, explorer l'automatisation IA ou créer un outil sur mesure, parlons de vos objectifs.",
      primaryCta: "Contacter Joaura",
      secondaryCta: "Voir les concepts de démo",
    },
  },
};
