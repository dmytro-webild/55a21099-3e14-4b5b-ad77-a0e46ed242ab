import type { Lang } from "@/utils/i18n";

export type MonthlyPlanItem = {
  id:
    | "business-website"
    | "lead-booking-website"
    | "online-store"
    | "agent-handler";
  number: string;
  title: string;
  upfrontPrefix?: string;
  upfrontPrice: string;
  upfrontCurrency: string;
  pricePrefix?: string;
  price: string;
  period: string;
  summary: string;
  includesLabel: string;
  features: string[];
  linkText: string;
  serviceOption: string;
  accent: "blue" | "gradient" | "violet";
};

/**
 * Configurable agreement terms for monthly plans.
 * Leave any field undefined when terms are defined per client agreement
 * rather than published globally.
 */
export type MonthlyTermsConfig = {
  billingCycle?: string;
  cancellation?: string;
  serviceLimits?: string;
  responseTarget?: string;
};

export type CustomAgreementItem = {
  id: string;
  title: string;
};

export type MonthlySupportCopy = {
  navLabel: string;
  tag: string;
  badgeLabel: string;
  title: string;
  description: string;
  monthlyPaymentLabel: string;
  recurringLabel: string;
  upfrontPaymentLabel: string;
  oneTimeLabel: string;
  plans: MonthlyPlanItem[];
  exclusionsTitle: string;
  exclusionsItems: string[];
  termsTitle: string;
  termsFallbackNote: string;
  termsLabels: {
    billingCycle: string;
    cancellation: string;
    serviceLimits: string;
    responseTarget: string;
  };
  terms: MonthlyTermsConfig;
  custom: {
    tag: string;
    title: string;
    description: string;
    listLabel: string;
    items: CustomAgreementItem[];
    ctaText: string;
    serviceOption: string;
  };
};

export const MONTHLY_SERVICE_OPTION: Record<Lang, string> = {
  en: "Monthly Services & Ongoing Support",
  fr: "Services mensuels et soutien continu",
};

export const MONTHLY_SUPPORT_CONTENT: Record<Lang, MonthlySupportCopy> = {
  en: {
    navLabel: "Monthly Support",
    tag: "Monthly Retainers & Ongoing Support",
    badgeLabel: "Monthly Retainers · CAD",
    title: "Monthly Retainers & Ongoing Support",
    description:
      "Each package lists its recurring monthly retainer separately from the one-time upfront build so ongoing monitoring, updates, and support costs stay clear.",
    monthlyPaymentLabel: "Monthly",
    recurringLabel: "Recurring",
    upfrontPaymentLabel: "Upfront build",
    oneTimeLabel: "One-time",
    plans: [
      {
        id: "business-website",
        number: "01",
        title: "Business website",
        upfrontPrice: "$1,800",
        upfrontCurrency: "CAD",
        price: "$99",
        period: "CAD / month",
        summary:
          "Ongoing care and light content updates for your 5-page company website.",
        includesLabel: "Retainer includes",
        features: [
          "Monitoring",
          "Backups",
          "Security updates",
          "1 hour of edits",
        ],
        linkText: "Discuss this retainer",
        serviceOption: MONTHLY_SERVICE_OPTION.en,
        accent: "blue",
      },
      {
        id: "lead-booking-website",
        number: "02",
        title: "Lead and booking website",
        upfrontPrice: "$3,200",
        upfrontCurrency: "CAD",
        price: "$299",
        period: "CAD / month",
        summary:
          "Proactive local SEO, profile updates, and monthly reporting for lead-generating sites.",
        includesLabel: "Everything in the $99 plan, plus:",
        features: [
          "Google profile updates",
          "SEO improvements",
          "Monthly report",
          "Capped at 5 hours in total",
        ],
        linkText: "Discuss this retainer",
        serviceOption: MONTHLY_SERVICE_OPTION.en,
        accent: "gradient",
      },
      {
        id: "online-store",
        number: "03",
        title: "Online store",
        upfrontPrice: "$3,500",
        upfrontCurrency: "CAD",
        price: "$199",
        period: "CAD / month",
        summary:
          "E-commerce upkeep focused on reliable checkout flows, app updates, and catalog edits.",
        includesLabel: "Retainer includes",
        features: [
          "Monitoring",
          "Checkout tests",
          "App updates",
          "2 hours of product or content edits",
        ],
        linkText: "Discuss this retainer",
        serviceOption: MONTHLY_SERVICE_OPTION.en,
        accent: "blue",
      },
      {
        id: "agent-handler",
        number: "04",
        title: "Agent Handler",
        upfrontPrefix: "From",
        upfrontPrice: "$950",
        upfrontCurrency: "CAD",
        price: "$99",
        period: "CAD / month",
        summary:
          "Managed usage and upkeep for your bilingual French and English website AI assistant.",
        includesLabel: "Retainer includes",
        features: [
          "Up to 1,000 conversations",
          "AI usage",
          "Monitoring",
          "Small answer updates",
        ],
        linkText: "Discuss this retainer",
        serviceOption: MONTHLY_SERVICE_OPTION.en,
        accent: "violet",
      },
    ],
    exclusionsTitle: "Not included",
    exclusionsItems: [
      "Domain, hosting, Shopify fees and paid apps",
      "Logo, branding, photography and video",
      "Writing all the content from scratch: you send the information and we polish it",
      "Legal text and advice, including Quebec privacy (Law 25) compliance",
      "Ads, and any promise of a specific Google ranking",
      "More than two rounds of revisions",
      "Unused edit hours, which don't roll over; extra work is $75 an hour",
    ],
    termsTitle: "Extra work & billing terms",
    termsFallbackNote:
      "Unused edit hours do not roll over from month to month. Any additional work outside your monthly retainer is billed at $75/hour CAD. All third-party fees (domain, hosting, Shopify, paid apps) are billed directly by their providers.",
    termsLabels: {
      billingCycle: "Billing cycle",
      cancellation: "Cancellation",
      serviceLimits: "Edit hours",
      responseTarget: "Extra work",
    },
    terms: {
      serviceLimits: "Unused hours do not roll over",
      responseTarget: "$75 CAD / hour",
    },
    custom: {
      tag: "Need extra help or custom scope?",
      title: "Flexible support beyond standard packages.",
      description:
        "If you need custom software, additional pages, extra products, or ongoing development beyond your included hours, we can scope it at $75/hour or build a custom monthly agreement.",
      listLabel: "Available add-ons",
      items: [
        { id: "extra-hours", title: "Additional edit or build hours ($75/hour)" },
        { id: "additional-pages", title: "Extra website or service pages" },
        { id: "catalog-expansion", title: "Additional product uploads beyond 25" },
        { id: "custom-software-maintenance", title: "Custom software & API integrations" },
        { id: "higher-ai-volume", title: "AI conversation volume above 1,000/month" },
        { id: "ongoing-development", title: "Ongoing development and technical consulting" },
      ],
      ctaText: "Discuss a Monthly Plan",
      serviceOption: MONTHLY_SERVICE_OPTION.en,
    },
  },
  fr: {
    navLabel: "Soutien mensuel",
    tag: "Forfaits mensuels et soutien continu",
    badgeLabel: "Forfaits mensuels · CAD",
    title: "Forfaits mensuels et soutien continu",
    description:
      "Chaque forfait affiche son abonnement mensuel récurrent séparément du coût initial de conception afin de clarifier vos frais de suivi, de mises à jour et de soutien.",
    monthlyPaymentLabel: "Mensuel",
    recurringLabel: "Récurrent",
    upfrontPaymentLabel: "Conception initiale",
    oneTimeLabel: "Paiement unique",
    plans: [
      {
        id: "business-website",
        number: "01",
        title: "Site web d'entreprise",
        upfrontPrice: "1 800 $",
        upfrontCurrency: "CAD",
        price: "99 $",
        period: "CAD / mois",
        summary:
          "Suivi continu et petites mises à jour de contenu pour votre site d'entreprise jusqu'à 5 pages.",
        includesLabel: "Le suivi mensuel inclut",
        features: [
          "Surveillance",
          "Sauvegardes",
          "Mises à jour de sécurité",
          "1 heure de modifications",
        ],
        linkText: "Discuter de ce forfait",
        serviceOption: MONTHLY_SERVICE_OPTION.fr,
        accent: "blue",
      },
      {
        id: "lead-booking-website",
        number: "02",
        title: "Site de prospects et réservations",
        upfrontPrice: "3 200 $",
        upfrontCurrency: "CAD",
        price: "299 $",
        period: "CAD / mois",
        summary:
          "SEO local proactif, mises à jour du profil Google et rapport mensuel pour générer des demandes.",
        includesLabel: "Tout ce qui est dans le forfait à 99 $, plus :",
        features: [
          "Mises à jour du profil Google",
          "Améliorations SEO",
          "Rapport mensuel",
          "Jusqu'à 5 heures au total",
        ],
        linkText: "Discuter de ce forfait",
        serviceOption: MONTHLY_SERVICE_OPTION.fr,
        accent: "gradient",
      },
      {
        id: "online-store",
        number: "03",
        title: "Boutique en ligne",
        upfrontPrice: "3 500 $",
        upfrontCurrency: "CAD",
        price: "199 $",
        period: "CAD / mois",
        summary:
          "Entretien e-commerce axé sur la fiabilité du paiement, les mises à jour d'applications et le catalogue.",
        includesLabel: "Le suivi mensuel inclut",
        features: [
          "Surveillance",
          "Tests de paiement",
          "Mises à jour d'applications",
          "2 heures de modifications de produits ou de contenu",
        ],
        linkText: "Discuter de ce forfait",
        serviceOption: MONTHLY_SERVICE_OPTION.fr,
        accent: "blue",
      },
      {
        id: "agent-handler",
        number: "04",
        title: "Agent Handler",
        upfrontPrefix: "À partir de",
        upfrontPrice: "950 $",
        upfrontCurrency: "CAD",
        price: "99 $",
        period: "CAD / mois",
        summary:
          "Gestion et utilisation mensuelle pour votre assistant IA bilingue français et anglais.",
        includesLabel: "Le suivi mensuel inclut",
        features: [
          "Jusqu'à 1 000 conversations",
          "Utilisation IA",
          "Surveillance",
          "Petits ajustements de réponses",
        ],
        linkText: "Discuter de ce forfait",
        serviceOption: MONTHLY_SERVICE_OPTION.fr,
        accent: "violet",
      },
    ],
    exclusionsTitle: "Non inclus",
    exclusionsItems: [
      "Nom de domaine, hébergement, frais Shopify et applications payantes",
      "Logo, identité visuelle, photographie et vidéo",
      "Rédaction complète du contenu à partir de zéro : vous envoyez l'information et nous la peaufinons",
      "Textes et conseils juridiques, incluant la conformité à la vie privée au Québec (Loi 25)",
      "Publicités et toute promesse de positionnement précis sur Google",
      "Plus de deux rondes de révisions",
      "Heures de modifications non utilisées (non reportables); le travail supplémentaire est facturé 75 $/heure",
    ],
    termsTitle: "Travail supplémentaire et conditions",
    termsFallbackNote:
      "Les heures de modifications non utilisées ne sont pas reportables d'un mois à l'autre. Tout travail supplémentaire hors forfait est facturé 75 $/heure CAD.",
    termsLabels: {
      billingCycle: "Cycle de facturation",
      cancellation: "Annulation",
      serviceLimits: "Heures incluses",
      responseTarget: "Travail supplémentaire",
    },
    terms: {
      serviceLimits: "Heures non utilisées non reportables",
      responseTarget: "75 $ CAD / heure",
    },
    custom: {
      tag: "Besoin d'une portée sur mesure ?",
      title: "Un soutien flexible au-delà des forfaits standards.",
      description:
        "Si vous avez besoin de fonctionnalités sur mesure, de pages supplémentaires ou de développement continu au-delà de vos heures incluses, nous facturons à 75 $/heure ou selon une entente mensuelle dédiée.",
      listLabel: "Ajouts possibles",
      items: [
        { id: "extra-hours", title: "Heures supplémentaires (75 $/heure)" },
        { id: "additional-pages", title: "Pages de site ou de services additionnelles" },
        { id: "catalog-expansion", title: "Ajout de produits au-delà de 25" },
        { id: "custom-software-maintenance", title: "Logiciels sur mesure et intégrations API" },
        { id: "higher-ai-volume", title: "Volume IA au-delà de 1 000 conversations/mois" },
        { id: "ongoing-development", title: "Développement continu et conseil technique" },
      ],
      ctaText: "Discuter d'un forfait mensuel",
      serviceOption: MONTHLY_SERVICE_OPTION.fr,
    },
  },
};
