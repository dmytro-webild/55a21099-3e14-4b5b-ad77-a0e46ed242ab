import type { Lang } from "@/utils/i18n";

export type ContactPageCopy = {
  metaTitle: string;
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    highlights: { label: string; value: string }[];
  };
  enquiry: {
    number: string;
    tag: string;
    inviteTitle: string;
    inviteBody: string;
    nextStepsLabel: string;
    nextSteps: { step: string; title: string; detail: string }[];
    locationLabel: string;
    locations: string;
    languagesLabel: string;
    languagesValue: string;
    exploreLabel: string;
    exploreLinks: { label: string; href: string }[];
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    serviceLabel: string;
    serviceOptions: string[];
    budgetLabel: string;
    budgetOptionalTag: string;
    budgetPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitText: string;
    sendingText: string;
    successTitle: string;
    successText: string;
    errorInvalid: string;
    errorMessage: string;
    errorSend: string;
    retryText: string;
    requiredNote: string;
  };
  faq: {
    number: string;
    tag: string;
    title: string;
    description: string;
    items: { id: string; question: string; answer: string }[];
  };
};

export const CONTACT_PAGE_CONTENT: Record<Lang, ContactPageCopy> = {
  en: {
    metaTitle: "Contact — Joaura",
    hero: {
      eyebrow: "Contact — Start a Conversation",
      headline: "Let us talk about what you are building next.",
      description:
        "Whether you have a detailed brief or an early operational question, share a few lines about your goals. We will follow up with thoughtful perspective on approach and next steps.",
      highlights: [
        { label: "Regions", value: "Montréal, QC · Toronto, ON" },
        { label: "Languages", value: "English & French" },
        { label: "First Step", value: "No-Obligation Discovery Conversation" },
      ],
    },
    enquiry: {
      number: "01",
      tag: "Project Enquiry",
      inviteTitle: "Clear conversations lead to better systems.",
      inviteBody:
        "Tell us where your digital presence feels outdated, which workflows slow your team down, or what new platform you want to launch. You do not need a complete technical spec to reach out.",
      nextStepsLabel: "What happens after you send",
      nextSteps: [
        {
          step: "01",
          title: "Careful review",
          detail: "We read your enquiry closely to understand your sector, goals, and constraints.",
        },
        {
          step: "02",
          title: "Initial conversation",
          detail: "If there is a strong fit, we schedule a focused call to unpack priorities together.",
        },
        {
          step: "03",
          title: "Clear direction",
          detail: "You receive a practical outline covering recommended scope, approach, and next milestones.",
        },
      ],
      locationLabel: "Operating across Canada",
      locations: "Montréal, QC · Toronto, ON",
      languagesLabel: "Working languages",
      languagesValue: "English · Français",
      exploreLabel: "Explore before writing",
      exploreLinks: [
        { label: "Services", href: "/services" },
        { label: "Industries", href: "/industries" },
        { label: "Demonstration Work", href: "/work" },
      ],
      formTitle: "Send a project enquiry",
      formSubtitle: "All fields marked with * are required.",
      nameLabel: "Name *",
      namePlaceholder: "Your full name",
      emailLabel: "Business email *",
      emailPlaceholder: "",
      companyLabel: "Company",
      companyPlaceholder: "Company or organization",
      serviceLabel: "Service of interest",
      serviceOptions: [
        "Website Development",
        "E-Commerce",
        "AI Integration & Automation",
        "Custom Software",
        "Monthly Services & Ongoing Support",
        "Not sure yet — let's discuss",
      ],
      budgetLabel: "Project budget",
      budgetOptionalTag: "Optional",
      budgetPlaceholder: "Share an approximate range if you have one",
      messageLabel: "Project description *",
      messagePlaceholder:
        "Share your goals, key challenges, target timeline, or any context that would help us prepare...",
      submitText: "Send Enquiry",
      sendingText: "Sending enquiry...",
      successTitle: "Enquiry received",
      successText:
        "Thank you for starting the conversation. Your message has been received and Joaura will follow up with next steps.",
      errorInvalid: "Please enter your name and a valid business email address.",
      errorMessage: "Please include a brief description of your project so we can respond usefully.",
      errorSend: "Unable to send right now. Please try again on the published site.",
      retryText: "Try again",
      requiredNote: "Your details are used solely to respond to this enquiry.",
    },
    faq: {
      number: "02",
      tag: "Before We Connect",
      title: "A few helpful answers.",
      description:
        "Short context on how initial conversations work and what to expect when reaching out.",
      items: [
        {
          id: "early-stage",
          question: "What if I am not sure which service or budget fits yet?",
          answer:
            "That is completely fine. Select “Not sure yet” in the form and describe the outcome or challenge you want to solve. We will help clarify practical options during an initial conversation.",
        },
        {
          id: "bilingual",
          question: "Do you work in both English and French?",
          answer:
            "Yes. We collaborate, document, and build bilingual digital experiences natively in both English and French for organizations across Montréal, Toronto, and beyond.",
        },
        {
          id: "sectors",
          question: "Do you only work with the industries listed on your site?",
          answer:
            "No. Those seven sectors represent common areas where digital platforms and AI workflows deliver strong leverage, and our discovery-first process adapts readily to specialized industries.",
        },
        {
          id: "how-start",
          question: "How does a typical project begin?",
          answer:
            "Every mandate begins with discovery—reviewing your existing tools, customer journeys, and internal workflows before shaping a clear roadmap covering architecture, milestones, and deliverables.",
        },
      ],
    },
  },
  fr: {
    metaTitle: "Contact — Joaura",
    hero: {
      eyebrow: "Contact — Entamer la conversation",
      headline: "Parlons de ce que vous souhaitez bâtir.",
      description:
        "Que vous ayez un cahier des charges précis ou une première question opérationnelle, décrivez brièvement vos objectifs. Nous vous répondrons avec des pistes claires sur l'approche et la suite.",
      highlights: [
        { label: "Régions", value: "Montréal, QC · Toronto, ON" },
        { label: "Langues", value: "Français & anglais" },
        { label: "Première étape", value: "Échange exploratoire sans engagement" },
      ],
    },
    enquiry: {
      number: "01",
      tag: "Demande de projet",
      inviteTitle: "Les conversations claires mènent à de meilleurs systèmes.",
      inviteBody:
        "Expliquez-nous ce que vous souhaitez moderniser, quels flux ralentissent votre équipe ou quelle plateforme vous envisagez. Aucun devis technique complet n'est nécessaire pour nous écrire.",
      nextStepsLabel: "La suite après votre envoi",
      nextSteps: [
        {
          step: "01",
          title: "Lecture attentive",
          detail: "Nous analysons votre message pour comprendre votre secteur, vos enjeux et vos contraintes.",
        },
        {
          step: "02",
          title: "Premier échange",
          detail: "Si le besoin correspond à notre expertise, nous planifions un appel ciblé pour approfondir vos priorités.",
        },
        {
          step: "03",
          title: "Orientation claire",
          detail: "Vous recevez une piste concrète couvrant la portée recommandée, l'approche et les prochaines étapes.",
        },
      ],
      locationLabel: "Présence au Canada",
      locations: "Montréal, QC · Toronto, ON",
      languagesLabel: "Langues de travail",
      languagesValue: "Français · English",
      exploreLabel: "Explorer avant d'écrire",
      exploreLinks: [
        { label: "Services", href: "/services" },
        { label: "Secteurs", href: "/industries" },
        { label: "Concepts de démo", href: "/work" },
      ],
      formTitle: "Envoyer une demande",
      formSubtitle: "Les champs suivis de * sont requis.",
      nameLabel: "Nom *",
      namePlaceholder: "Votre nom complet",
      emailLabel: "Courriel professionnel *",
      emailPlaceholder: "",
      companyLabel: "Entreprise",
      companyPlaceholder: "Nom de votre organisation",
      serviceLabel: "Service recherché",
      serviceOptions: [
        "Développement Web",
        "Commerce en ligne",
        "Intégration IA & Automatisation",
        "Logiciels sur mesure",
        "Services mensuels et soutien continu",
        "À définir ensemble",
      ],
      budgetLabel: "Budget du projet",
      budgetOptionalTag: "Optionnel",
      budgetPlaceholder: "Indiquez une fourchette approximative si vous en avez une",
      messageLabel: "Description du projet *",
      messagePlaceholder:
        "Décrivez vos objectifs, principaux défis, échéancier souhaité ou tout contexte utile...",
      submitText: "Envoyer la demande",
      sendingText: "Envoi en cours...",
      successTitle: "Demande reçue",
      successText:
        "Merci d'avoir entamé la discussion. Votre message a bien été transmis et Joaura vous répondra avec les prochaines étapes.",
      errorInvalid: "Veuillez saisir votre nom et une adresse courriel professionnelle valide.",
      errorMessage: "Veuillez ajouter une brève description de votre projet afin que nous puissions vous répondre utilement.",
      errorSend: "Impossible d'envoyer pour le moment. Veuillez réessayer sur le site publié.",
      retryText: "Réessayer",
      requiredNote: "Vos coordonnées servent uniquement à répondre à cette demande.",
    },
    faq: {
      number: "02",
      tag: "Avant de nous écrire",
      title: "Quelques réponses utiles.",
      description:
        "L'essentiel sur le déroulement des premiers échanges et ce à quoi vous attendre.",
      items: [
        {
          id: "early-stage",
          question: "Et si je ne sais pas encore quel service ou budget choisir ?",
          answer:
            "C'est tout à fait normal. Sélectionnez « À définir ensemble » et décrivez le défi ou l'objectif visé. Nous clarifierons les options pratiques lors d'un premier échange.",
        },
        {
          id: "bilingual",
          question: "Travaillez-vous en français et en anglais ?",
          answer:
            "Oui. Nous collaborons, documentons et concevons des expériences numériques nativement bilingues en français et en anglais pour des organisations à Montréal, Toronto et ailleurs.",
        },
        {
          id: "sectors",
          question: "Travaillez-vous uniquement avec les secteurs présentés sur le site ?",
          answer:
            "Non. Ces sept secteurs illustrent des domaines où le numérique et l'IA offrent des gains concrets, mais notre démarche s'adapte facilement à d'autres industries spécialisées.",
        },
        {
          id: "how-start",
          question: "Comment débute un projet habituellement ?",
          answer:
            "Chaque mandat commence par une phase de découverte : revue de vos outils actuels, parcours clients et flux internes avant de définir une feuille de route claire.",
        },
      ],
    },
  },
};
