import type { Lang } from "@/utils/i18n";

export type MonthlyPlanItem = {
  id: "essential-care" | "growth-care" | "intelligent-growth";
  number: string;
  title: string;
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
  plans: MonthlyPlanItem[];
  exclusionsTitle: string;
  exclusionsNote: string;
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
    tag: "Monthly Services & Ongoing Support",
    badgeLabel: "Recurring Monthly Subscriptions · CAD",
    title: "Monthly Services & Ongoing Support",
    description:
      "Separate from one-time project builds, our optional monthly subscriptions keep your website, automations, and digital systems maintained, monitored, and evolving reliably.",
    plans: [
      {
        id: "essential-care",
        number: "01",
        title: "Essential Care",
        price: "$79",
        period: "CAD / month",
        summary: "For businesses that need reliable website maintenance.",
        includesLabel: "Included",
        features: [
          "Website hosting and technical monitoring",
          "Regular backups",
          "Security and software updates",
          "Basic website maintenance",
          "Email support",
          "Uptime monitoring",
        ],
        linkText: "Discuss Essential Care",
        serviceOption: MONTHLY_SERVICE_OPTION.en,
        accent: "blue",
      },
      {
        id: "growth-care",
        number: "02",
        title: "Growth Care",
        price: "$149",
        period: "CAD / month",
        summary: "For businesses that want continued website improvements.",
        includesLabel: "Everything in Essential Care, plus:",
        features: [
          "Priority support",
          "Minor content and website updates",
          "Performance monitoring",
          "Monthly website health report",
          "Basic SEO monitoring",
          "Conversion improvement recommendations",
        ],
        linkText: "Discuss Growth Care",
        serviceOption: MONTHLY_SERVICE_OPTION.en,
        accent: "gradient",
      },
      {
        id: "intelligent-growth",
        number: "03",
        title: "Intelligent Growth",
        pricePrefix: "Starting at",
        price: "$299",
        period: "CAD / month",
        summary:
          "For businesses that want to introduce AI and automation into their operations.",
        includesLabel: "Included",
        features: [
          "AI chatbot monitoring and maintenance",
          "Automation monitoring",
          "Integration support",
          "Monthly optimization",
          "Performance reporting",
          "Ongoing technical assistance",
        ],
        linkText: "Discuss Intelligent Growth",
        serviceOption: MONTHLY_SERVICE_OPTION.en,
        accent: "violet",
      },
    ],
    exclusionsTitle: "Billed separately",
    exclusionsNote:
      "AI usage fees, third-party subscriptions, extensive development, and additional services may be billed separately depending on the agreement.",
    termsTitle: "Subscription terms & limits",
    termsFallbackNote:
      "Subscription terms, cancellation conditions, and included service limits are confirmed in your individual service agreement. Plans cover ongoing care and scoped maintenance—not unlimited development or unlimited revisions.",
    termsLabels: {
      billingCycle: "Billing cycle",
      cancellation: "Cancellation",
      serviceLimits: "Service limits",
      responseTarget: "Support window",
    },
    terms: {},
    custom: {
      tag: "Custom Monthly Agreements",
      title: "Need something more tailored?",
      description:
        "Joaura can create custom monthly agreements structured around your systems, support requirements, and operational pace for:",
      listLabel: "Available in custom agreements",
      items: [
        { id: "ecommerce-management", title: "E-commerce management" },
        { id: "advanced-ai-automation", title: "Advanced AI automation" },
        { id: "custom-software-maintenance", title: "Custom software maintenance" },
        { id: "api-backend-support", title: "API and backend support" },
        { id: "cloud-infrastructure", title: "Cloud infrastructure management" },
        { id: "ongoing-development", title: "Ongoing development and technical consulting" },
      ],
      ctaText: "Discuss a Monthly Plan",
      serviceOption: MONTHLY_SERVICE_OPTION.en,
    },
  },
  fr: {
    navLabel: "Soutien mensuel",
    tag: "Services mensuels et soutien continu",
    badgeLabel: "Abonnements mensuels récurrents · CAD",
    title: "Services mensuels et soutien continu",
    description:
      "Distincts des projets de développement ponctuels, nos abonnements mensuels optionnels maintiennent, surveillent et font évoluer votre site web, vos automatisations et vos systèmes numériques.",
    plans: [
      {
        id: "essential-care",
        number: "01",
        title: "Essential Care",
        price: "79 $",
        period: "CAD / mois",
        summary: "Pour les entreprises qui ont besoin d'une maintenance web fiable.",
        includesLabel: "Inclus",
        features: [
          "Hébergement web et surveillance technique",
          "Sauvegardes régulières",
          "Mises à jour de sécurité et logicielles",
          "Maintenance de base du site web",
          "Soutien par courriel",
          "Surveillance de la disponibilité",
        ],
        linkText: "Discuter d'Essential Care",
        serviceOption: MONTHLY_SERVICE_OPTION.fr,
        accent: "blue",
      },
      {
        id: "growth-care",
        number: "02",
        title: "Growth Care",
        price: "149 $",
        period: "CAD / mois",
        summary: "Pour les entreprises qui souhaitent améliorer leur site en continu.",
        includesLabel: "Tout ce qui est dans Essential Care, plus :",
        features: [
          "Soutien prioritaire",
          "Mises à jour mineures de contenu et du site",
          "Suivi des performances",
          "Rapport mensuel de santé du site",
          "Suivi SEO de base",
          "Recommandations d'amélioration de la conversion",
        ],
        linkText: "Discuter de Growth Care",
        serviceOption: MONTHLY_SERVICE_OPTION.fr,
        accent: "gradient",
      },
      {
        id: "intelligent-growth",
        number: "03",
        title: "Intelligent Growth",
        pricePrefix: "À partir de",
        price: "299 $",
        period: "CAD / mois",
        summary:
          "Pour les entreprises qui souhaitent intégrer l'IA et l'automatisation à leurs opérations.",
        includesLabel: "Inclus",
        features: [
          "Suivi et maintenance du chatbot IA",
          "Surveillance des automatisations",
          "Soutien aux intégrations",
          "Optimisation mensuelle",
          "Rapports de performance",
          "Assistance technique continue",
        ],
        linkText: "Discuter d'Intelligent Growth",
        serviceOption: MONTHLY_SERVICE_OPTION.fr,
        accent: "violet",
      },
    ],
    exclusionsTitle: "Facturé séparément",
    exclusionsNote:
      "Les frais d'utilisation IA, les abonnements tiers, les développements importants et les services additionnels peuvent être facturés séparément selon l'entente.",
    termsTitle: "Conditions et limites du forfait",
    termsFallbackNote:
      "Les modalités d'abonnement, les conditions d'annulation et les limites de service sont confirmées dans votre entente individuelle. Les forfaits couvrent le suivi continu et la maintenance définie, et non un développement ou des révisions illimités.",
    termsLabels: {
      billingCycle: "Cycle de facturation",
      cancellation: "Annulation",
      serviceLimits: "Limites de service",
      responseTarget: "Soutien",
    },
    terms: {},
    custom: {
      tag: "Ententes mensuelles sur mesure",
      title: "Besoin d'une formule plus adaptée ?",
      description:
        "Joaura peut établir des ententes mensuelles personnalisées selon vos systèmes, vos besoins de soutien et votre rythme opérationnel pour :",
      listLabel: "Options sur mesure",
      items: [
        { id: "ecommerce-management", title: "Gestion e-commerce" },
        { id: "advanced-ai-automation", title: "Automatisation IA avancée" },
        { id: "custom-software-maintenance", title: "Maintenance de logiciels sur mesure" },
        { id: "api-backend-support", title: "Soutien API et backend" },
        { id: "cloud-infrastructure", title: "Gestion d'infrastructure infonuagique" },
        { id: "ongoing-development", title: "Développement continu et conseil technique" },
      ],
      ctaText: "Discuter d'un forfait mensuel",
      serviceOption: MONTHLY_SERVICE_OPTION.fr,
    },
  },
};
