export const siteConfig = {
  name: "Cabinet Dupont & Associés",
  shortName: "Dupont & Associés",
  description:
    "Cabinet d'expertise comptable à Lyon. Comptabilité, fiscalité, audit et gestion sociale pour entreprises et indépendants. 20 ans d'expertise au service de votre réussite.",
  url: "https://www.cabinet-dupont-lyon.fr",
  address: {
    street: "45 Rue de la République",
    city: "Lyon",
    zip: "69002",
    region: "Auvergne-Rhône-Alpes",
    country: "FR",
  },
  phone: "04 72 56 34 12",
  email: "contact@cabinet-dupont-lyon.fr",
  hours: "Lun-Ven : 8h30 - 18h30",
  geo: { lat: 45.7578, lng: 4.8351 },
} as const;

export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Expertise", href: "#services" },
  { label: "L'équipe", href: "#equipe" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
] as const;

export const audiences = [
  "Créateurs d'entreprise",
  "TPE & PME",
  "Professions libérales",
  "Dirigeants",
] as const;

export interface TeamMember {
  name: string;
  slug: string;
  role: string;
  specialty: string;
  bio: string;
  fullBio: string;
  diplomas: string[];
  experience: string;
  targets: string[];
  initials: string;
  photo: string;
  founder?: boolean;
  linkedin?: string;
}

export const team: TeamMember[] = [
  {
    name: "Philippe Dupont",
    slug: "philippe-dupont",
    role: "Expert-Comptable Associé",
    specialty: "Stratégie & Développement",
    bio: "Fondateur du cabinet, Philippe conseille les dirigeants de PME depuis plus de 20 ans.",
    fullBio: "Diplômé d'expertise comptable en 2003 après un parcours à l'IAE Lyon, Philippe fonde le cabinet avec une conviction : la comptabilité doit être un outil de pilotage, pas une contrainte administrative. En 20 ans, il a accompagné plus de 300 dirigeants dans leurs choix stratégiques — création, croissance, transmission. Sa force : une écoute attentive et une capacité à traduire les chiffres en décisions concrètes. Philippe intervient personnellement sur les dossiers les plus complexes et reste l'interlocuteur privilégié des dirigeants de PME du cabinet.",
    diplomas: ["DEC (Diplôme d'Expertise Comptable)", "Master CCA — IAE Lyon", "Inscrit au Tableau de l'Ordre — Région Auvergne-Rhône-Alpes"],
    experience: "23 ans",
    targets: ["Dirigeants de PME en croissance", "Projets de transmission et cession", "Stratégie de développement et financement"],
    initials: "PD",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=1200&fit=crop",
    founder: true,
    linkedin: "https://linkedin.com",
  },
  {
    name: "Marie Laurent",
    slug: "marie-laurent",
    role: "Expert-Comptable",
    specialty: "Fiscalité des entreprises",
    bio: "Spécialiste en fiscalité, Marie optimise la stratégie fiscale de nos clients entrepreneurs.",
    fullBio: "Après un DSCG obtenu major de promotion à Lyon 3 et un stage chez un Big Four, Marie rejoint le cabinet en 2015 pour développer le pôle fiscalité. Sa maîtrise des dispositifs d'optimisation fiscale et sa veille permanente sur les évolutions réglementaires en font une référence au sein du cabinet. Marie a permis à ses clients d'économiser en moyenne 18 % sur leur charge fiscale globale. Elle accompagne aussi bien les TPE que les PME multi-établissements et intervient comme conseil lors des contrôles fiscaux.",
    diplomas: ["DEC (Diplôme d'Expertise Comptable)", "DSCG — Université Lyon 3", "Certification Examen de Conformité Fiscale (ECF)"],
    experience: "11 ans",
    targets: ["Optimisation fiscale TPE/PME", "Contrôles et contentieux fiscaux", "Fiscalité du dirigeant et arbitrage rémunération/dividendes"],
    initials: "ML",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=1200&fit=crop",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Thomas Bernard",
    slug: "thomas-bernard",
    role: "Expert-Comptable",
    specialty: "Audit & Commissariat",
    bio: "Commissaire aux comptes, Thomas accompagne les entreprises dans leurs obligations d'audit.",
    fullBio: "Thomas a débuté sa carrière chez Mazars avant de rejoindre le cabinet en 2018. Commissaire aux comptes inscrit à la CRCC de Lyon, il apporte une rigueur d'analyse héritée de ses années en audit légal. Au-delà de la certification, Thomas accompagne les dirigeants dans la structuration de leur contrôle interne et la préparation des opérations de haut de bilan. Il intervient régulièrement en due diligence lors d'acquisitions et en évaluation d'entreprises pour le compte de nos clients ou de leurs conseils.",
    diplomas: ["DEC (Diplôme d'Expertise Comptable)", "CAFCAC — Commissaire aux comptes", "Master Audit — EM Lyon"],
    experience: "14 ans",
    targets: ["Audit légal et commissariat aux comptes", "Due diligence et évaluation d'entreprise", "Structuration du contrôle interne"],
    initials: "TB",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=1200&fit=crop",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Sophie Martin",
    slug: "sophie-martin",
    role: "Expert-Comptable",
    specialty: "Comptabilité internationale",
    bio: "Experte en normes IFRS, Sophie gère les dossiers de nos clients à dimension internationale.",
    fullBio: "Bilingue français-anglais, Sophie a exercé 4 ans à Londres chez Grant Thornton UK avant de rentrer à Lyon en 2019. Elle apporte au cabinet une expertise unique en normes IFRS et en consolidation de groupes. Sophie accompagne les PME lyonnaises qui se développent à l'international : filiales étrangères, TVA intracommunautaire, prix de transfert. Sa double culture lui permet de dialoguer avec les auditeurs et partenaires étrangers de nos clients.",
    diplomas: ["DEC (Diplôme d'Expertise Comptable)", "ACCA (Association of Chartered Certified Accountants)", "Master Finance Internationale — ESSEC"],
    experience: "10 ans",
    targets: ["PME à dimension internationale", "Normes IFRS et consolidation", "TVA intracommunautaire et prix de transfert"],
    initials: "SM",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&h=1200&fit=crop",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Antoine Roche",
    slug: "antoine-roche",
    role: "Expert-Comptable",
    specialty: "Gestion de patrimoine",
    bio: "Antoine accompagne les dirigeants dans la gestion et la transmission de leur patrimoine.",
    fullBio: "Antoine a rejoint le cabinet en 2020 après 8 ans dans un family office lyonnais. Sa double compétence en expertise comptable et en gestion de patrimoine lui permet d'accompagner les dirigeants sur les sujets que les comptables classiques n'abordent pas : optimisation de la rémunération globale, préparation de la retraite, transmission d'entreprise, arbitrages immobiliers. Antoine travaille en étroite collaboration avec Philippe sur les dossiers de cession et les réorganisations patrimoniales.",
    diplomas: ["DEC (Diplôme d'Expertise Comptable)", "Certification AMF — Conseil en Gestion de Patrimoine", "Master Droit du patrimoine — Lyon 3"],
    experience: "12 ans",
    targets: ["Gestion de patrimoine du dirigeant", "Transmission et cession d'entreprise", "Optimisation de la rémunération globale"],
    initials: "AR",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&h=1200&fit=crop",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Claire Moreau",
    slug: "claire-moreau",
    role: "Responsable Administrative",
    specialty: "Relation client & coordination",
    bio: "Premier contact du cabinet, Claire coordonne la relation entre clients et collaborateurs.",
    fullBio: "Claire est le pilier organisationnel du cabinet depuis 2012. Ancienne assistante de direction dans un cabinet d'avocats d'affaires, elle apporte une exigence de service irréprochable. C'est elle qui orchestre les plannings, les échéances et les flux documentaires. Claire est aussi votre premier interlocuteur : elle connaît chaque dossier, chaque échéance, et s'assure que vous êtes orienté vers le bon expert au bon moment. Sa réactivité et sa bienveillance sont régulièrement saluées par nos clients.",
    diplomas: ["BTS Assistant de Direction", "Certification Qualité et Organisation — CNAM"],
    experience: "14 ans",
    targets: ["Coordination des dossiers clients", "Gestion des échéances et plannings", "Accueil et orientation des nouveaux clients"],
    initials: "CM",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=1200&fit=crop",
  },
  {
    name: "Émilie Faure",
    slug: "emilie-faure",
    role: "Gestionnaire de Paie",
    specialty: "Social & paie",
    bio: "Émilie gère la paie et les déclarations sociales avec rigueur et ponctualité.",
    fullBio: "Émilie a rejoint le cabinet en 2021 après 5 ans en tant que gestionnaire de paie dans un cabinet spécialisé en droit social. Elle gère aujourd'hui un portefeuille de 45 entreprises et plus de 300 bulletins mensuels. Sa rigueur et sa connaissance approfondie des conventions collectives garantissent des paies justes et des déclarations sociales irréprochables. Émilie est aussi l'interlocutrice privilégiée de nos clients sur les questions de droit du travail au quotidien : contrats, absences, ruptures.",
    diplomas: ["Licence Gestion de la Paie et du Social — IAE Lyon", "Formation continue Droit Social — Ordre des Experts-Comptables"],
    experience: "7 ans",
    targets: ["Gestion de paie multi-conventions", "Déclarations sociales et DSN", "Conseil en droit du travail courant"],
    initials: "EF",
    photo:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=800&h=1200&fit=crop",
  },
];

export interface ServiceBenefit {
  title: string;
  description: string;
  icon: string;
}

export interface SubService {
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  title: string;
  slug: string;
  benefit: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  // Page-level content
  heroDescription: string;
  benefits: ServiceBenefit[];
  subServices: SubService[];
  faqs: FAQ[];
}

export const services: Service[] = [
  {
    title: "Comptabilité",
    slug: "comptabilite",
    benefit: "Une comptabilité fiable et à jour, sans y penser.",
    description:
      "Tenue et révision comptable, bilans annuels, situations intermédiaires et tableaux de bord personnalisés.",
    icon: "calculator",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&q=80",
    features: [
      "Tenue comptable",
      "Bilans & comptes annuels",
      "Tableaux de bord",
    ],
    heroDescription:
      "Concentrez-vous sur votre activité, nous pilotons vos chiffres. Notre équipe prend en charge l'intégralité de votre comptabilité avec rigueur et réactivité, pour que vos données financières deviennent un véritable outil de décision.",
    benefits: [
      {
        title: "Conformité assurée",
        description:
          "Vos obligations comptables et fiscales sont respectées dans les délais, sans stress ni risque de pénalité.",
        icon: "shield-check",
      },
      {
        title: "Pilotage en temps réel",
        description:
          "Tableaux de bord personnalisés et situations intermédiaires pour piloter votre activité au fil de l'eau.",
        icon: "bar-chart-3",
      },
      {
        title: "Gain de temps",
        description:
          "L'externalisation de votre comptabilité vous libère un temps précieux pour développer votre entreprise.",
        icon: "clock",
      },
    ],
    subServices: [
      {
        title: "Tenue comptable complète",
        description:
          "Saisie, pointage et lettrage de l'ensemble de vos écritures comptables. Nous gérons votre comptabilité courante de A à Z.",
      },
      {
        title: "Bilans & comptes annuels",
        description:
          "Établissement du bilan, du compte de résultat et de l'annexe. Présentation détaillée de vos résultats avec recommandations.",
      },
      {
        title: "Situations intermédiaires",
        description:
          "Points d'étape trimestriels ou semestriels pour suivre l'évolution de votre activité et anticiper les décisions.",
      },
      {
        title: "Prévisionnel & budget",
        description:
          "Business plan, prévisionnel de trésorerie et budget annuel pour sécuriser vos projets de développement ou de financement.",
      },
      {
        title: "Tableaux de bord",
        description:
          "Indicateurs clés personnalisés selon votre activité : marge, trésorerie, charges, CA par client. Des données actionnables.",
      },
      {
        title: "Facturation électronique",
        description:
          "Accompagnement dans la mise en conformité avec la réforme de la facturation électronique. Choix de la plateforme et paramétrage.",
      },
    ],
    faqs: [
      {
        question:
          "Pourquoi externaliser sa comptabilité plutôt que la gérer en interne ?",
        answer:
          "L'externalisation vous garantit une expertise à jour des réglementations, une continuité de service (pas d'absence, pas de turnover) et un coût souvent inférieur à un poste à temps plein. Vous bénéficiez d'un regard extérieur objectif sur vos chiffres et de conseils stratégiques que seul un expert-comptable peut vous apporter.",
      },
      {
        question: "À quelle fréquence recevrai-je un point sur mes comptes ?",
        answer:
          "Nous nous adaptons à vos besoins. En standard, nous réalisons des situations trimestrielles avec un rendez-vous de restitution. Pour les activités à forte saisonnalité ou en phase de croissance, nous pouvons passer en mensuel.",
      },
      {
        question:
          "Quels documents dois-je vous transmettre et sous quel format ?",
        answer:
          "Factures d'achat et de vente, relevés bancaires, notes de frais. Nous acceptons les formats papier et numériques. Nous pouvons mettre en place un outil de collecte automatisé pour simplifier les échanges au maximum.",
      },
      {
        question: "Combien coûte un expert-comptable pour une TPE/PME ?",
        answer:
          "Les honoraires dépendent du volume d'écritures, de la complexité de votre activité et des prestations choisies. Nous proposons des forfaits transparents à partir de 150 €/mois pour une TPE. Un devis personnalisé est établi gratuitement lors du premier rendez-vous.",
      },
    ],
  },
  {
    title: "Fiscalité",
    slug: "fiscalite",
    benefit: "Réduisez votre charge fiscale en toute légalité.",
    description:
      "Optimisation fiscale, déclarations, conseil en restructuration et accompagnement lors de contrôles fiscaux.",
    icon: "landmark",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop&q=80",
    features: ["Optimisation fiscale", "Déclarations", "Contrôles fiscaux"],
    heroDescription:
      "Dans un environnement fiscal en constante évolution, chaque décision a un impact sur votre rentabilité. Nos experts construisent avec vous une stratégie fiscale sur mesure, conforme et optimisée, pour préserver vos marges et sécuriser votre croissance.",
    benefits: [
      {
        title: "Optimisation sur mesure",
        description:
          "Une analyse approfondie de votre situation pour identifier chaque levier d'économie fiscale applicable à votre entreprise.",
        icon: "target",
      },
      {
        title: "Sécurité juridique",
        description:
          "Toutes nos recommandations sont conformes à la législation en vigueur. Zéro risque de redressement lié à nos conseils.",
        icon: "shield-check",
      },
      {
        title: "Anticipation",
        description:
          "Nous anticipons les évolutions réglementaires et adaptons votre stratégie en amont pour éviter les mauvaises surprises.",
        icon: "trending-up",
      },
    ],
    subServices: [
      {
        title: "Déclarations fiscales",
        description:
          "Établissement et télétransmission de l'ensemble de vos déclarations : IS, IR, TVA, CVAE, CFE. Dans les délais, sans erreur.",
      },
      {
        title: "Optimisation fiscale",
        description:
          "Analyse de votre structure juridique, de votre rémunération et de vos investissements pour minimiser votre charge fiscale globale.",
      },
      {
        title: "Examen de conformité fiscale (ECF)",
        description:
          "Audit préventif de vos déclarations pour sécuriser votre position fiscale et bénéficier de la protection en cas de contrôle.",
      },
      {
        title: "Fiscalité patrimoniale",
        description:
          "Optimisation de la fiscalité personnelle du dirigeant : IFI, plus-values, transmission, arbitrage rémunération/dividendes.",
      },
      {
        title: "Crédit d'impôt recherche (CIR/CII)",
        description:
          "Identification des dépenses éligibles, montage du dossier et sécurisation de votre crédit d'impôt recherche ou innovation.",
      },
      {
        title: "Assistance contrôle fiscal",
        description:
          "Accompagnement complet en cas de vérification de comptabilité : préparation, représentation, négociation et recours.",
      },
    ],
    faqs: [
      {
        question:
          "Est-il vraiment possible de payer moins d'impôts légalement ?",
        answer:
          "Oui, la loi offre de nombreux dispositifs d'optimisation : choix du régime fiscal, arbitrage rémunération/dividendes, crédits d'impôt, amortissements, provisions... L'enjeu est de connaître et d'appliquer les bons leviers à votre situation spécifique. C'est exactement notre rôle.",
      },
      {
        question: "Que se passe-t-il en cas de contrôle fiscal ?",
        answer:
          "Nous vous assistons à chaque étape : préparation des documents, accueil du vérificateur, réponse aux demandes, négociation des éventuels redressements et rédaction des recours si nécessaire. Nos clients ne sont jamais seuls face à l'administration.",
      },
      {
        question: "Qu'est-ce que l'Examen de Conformité Fiscale (ECF) ?",
        answer:
          "L'ECF est un audit préventif réalisé par un professionnel agréé. Il vérifie la conformité de vos déclarations sur 10 points clés. En cas de contrôle ultérieur sur ces points, vous êtes dispensé de pénalités et d'intérêts de retard. C'est une assurance fiscale.",
      },
      {
        question:
          "À quel moment faut-il commencer à optimiser sa fiscalité ?",
        answer:
          "Le plus tôt possible. L'optimisation fiscale se prépare en amont : choix de structure, investissements, timing des opérations... Nous recommandons un point fiscal stratégique au moins une fois par an, idéalement en début d'exercice.",
      },
    ],
  },
  {
    title: "Audit",
    slug: "audit",
    benefit: "Des comptes certifiés qui rassurent vos partenaires.",
    description:
      "Commissariat aux comptes, audit contractuel, évaluation d'entreprises et due diligence.",
    icon: "search",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop&q=80",
    features: [
      "Commissariat aux comptes",
      "Audit contractuel",
      "Due diligence",
    ],
    heroDescription:
      "La fiabilité de vos comptes est un signal de confiance pour vos investisseurs, partenaires et acquéreurs potentiels. Nos commissaires aux comptes et auditeurs vous apportent un regard indépendant, rigoureux et constructif sur votre information financière.",
    benefits: [
      {
        title: "Fiabilité certifiée",
        description:
          "Une certification indépendante qui garantit la sincérité de vos comptes auprès de toutes vos parties prenantes.",
        icon: "badge-check",
      },
      {
        title: "Transparence renforcée",
        description:
          "Un processus d'audit structuré qui identifie les zones de risque et renforce vos procédures internes.",
        icon: "eye",
      },
      {
        title: "Aide à la décision",
        description:
          "Au-delà de la conformité, nos recommandations vous aident à améliorer la performance de votre gestion financière.",
        icon: "lightbulb",
      },
    ],
    subServices: [
      {
        title: "Commissariat aux comptes (CAC)",
        description:
          "Mission légale de certification des comptes annuels et consolidés. Respect des normes d'exercice professionnel et indépendance garantie.",
      },
      {
        title: "Audit contractuel",
        description:
          "Audit volontaire de vos états financiers ou de processus spécifiques, adapté à vos besoins de transparence et de contrôle interne.",
      },
      {
        title: "Audit d'acquisition (Due diligence)",
        description:
          "Analyse approfondie des comptes, des risques et des engagements d'une entreprise cible avant acquisition ou prise de participation.",
      },
      {
        title: "Évaluation d'entreprise",
        description:
          "Détermination de la valeur de votre entreprise selon les méthodes reconnues : DCF, comparables, actif net réévalué.",
      },
      {
        title: "Audit des procédures internes",
        description:
          "Revue de vos processus comptables et financiers pour identifier les faiblesses et renforcer votre contrôle interne.",
      },
    ],
    faqs: [
      {
        question:
          "Mon entreprise est-elle obligée d'avoir un commissaire aux comptes ?",
        answer:
          "Depuis la loi PACTE de 2019, les seuils ont été relevés. L'obligation concerne les sociétés dépassant deux des trois critères suivants : 8 M€ de CA, 4 M€ de total bilan, 50 salariés. Certaines structures (SAS avec associé personne morale, associations subventionnées) ont des règles spécifiques.",
      },
      {
        question:
          "Quelle est la différence entre un audit légal et un audit contractuel ?",
        answer:
          "L'audit légal (CAC) est une obligation réglementaire avec un cadre normé. L'audit contractuel est volontaire, commandé par l'entreprise elle-même ou un tiers (investisseur, banque), avec un périmètre défini sur mesure selon les objectifs.",
      },
      {
        question: "Combien de temps dure une mission d'audit ?",
        answer:
          "Un audit légal annuel s'étale sur 2 à 4 semaines de travail effectif, réparties sur l'exercice (audit intérimaire + audit final). Un audit d'acquisition dure généralement 2 à 6 semaines selon la taille et la complexité de la cible.",
      },
      {
        question: "L'audit peut-il être réalisé par le même cabinet que la comptabilité ?",
        answer:
          "Non, la loi impose une stricte séparation entre les missions d'expertise comptable et de commissariat aux comptes pour une même entité. C'est une garantie d'indépendance. Notre cabinet peut intervenir en audit pour les clients dont la comptabilité est tenue par un autre professionnel.",
      },
    ],
  },
  {
    title: "Social",
    slug: "social",
    benefit: "Paie et obligations sociales, conformes et à l'heure.",
    description:
      "Gestion de la paie, déclarations sociales, conseil en droit du travail et optimisation des charges.",
    icon: "users",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&h=400&fit=crop&q=80",
    features: ["Gestion de paie", "Déclarations sociales", "Droit du travail"],
    heroDescription:
      "La gestion sociale est un enjeu stratégique pour votre entreprise. Entre obligations légales, évolutions conventionnelles et attentes des salariés, nos experts sécurisent votre paie et vous conseillent pour faire de votre politique RH un levier de performance.",
    benefits: [
      {
        title: "Conformité garantie",
        description:
          "Bulletins de paie conformes, déclarations sociales dans les délais, veille permanente sur les évolutions légales et conventionnelles.",
        icon: "shield-check",
      },
      {
        title: "Gain de temps",
        description:
          "L'externalisation de la paie vous libère d'une tâche chronophage et technique pour vous concentrer sur le management de vos équipes.",
        icon: "clock",
      },
      {
        title: "Conseil RH",
        description:
          "Au-delà de la paie, nous vous conseillons sur vos embauches, ruptures, réorganisations et optimisation de la rémunération globale.",
        icon: "users",
      },
    ],
    subServices: [
      {
        title: "Gestion de la paie",
        description:
          "Établissement des bulletins de salaire, calcul des charges sociales, virements et archivage. Un processus fiable et ponctuel chaque mois.",
      },
      {
        title: "Déclarations sociales (DSN)",
        description:
          "Télétransmission de la DSN et de l'ensemble des déclarations sociales obligatoires : URSSAF, retraite, prévoyance, mutuelle.",
      },
      {
        title: "Droit du travail & conformité",
        description:
          "Rédaction de contrats de travail, avenants, procédures disciplinaires, ruptures conventionnelles. Conseil sur la convention collective applicable.",
      },
      {
        title: "Audit social",
        description:
          "Vérification de la conformité de vos pratiques RH et de votre paie. Identification des risques et plan d'action correctif.",
      },
      {
        title: "Optimisation des charges sociales",
        description:
          "Analyse de votre structure de rémunération pour optimiser le coût global : intéressement, épargne salariale, avantages en nature.",
      },
      {
        title: "Protection sociale du dirigeant",
        description:
          "Audit et optimisation de votre couverture personnelle : prévoyance, retraite, santé. Parce que le dirigeant est souvent le moins bien protégé.",
      },
    ],
    faqs: [
      {
        question: "Combien coûte l'externalisation de la paie ?",
        answer:
          "Le coût dépend du nombre de bulletins, de la convention collective et de la complexité (primes, heures supplémentaires, multi-établissements). Comptez en moyenne 25 à 45 € par bulletin. Un devis précis est établi lors du premier rendez-vous.",
      },
      {
        question:
          "Que comprend exactement votre prestation de gestion de paie ?",
        answer:
          "Tout le processus : collecte des variables, calcul et édition des bulletins, DSN, soldes de tout compte, attestations Pôle Emploi, certificats de travail. Nous gérons aussi les entrées/sorties et les absences (maladie, congés, AT).",
      },
      {
        question:
          "Je n'ai que 2-3 salariés, est-ce pertinent d'externaliser ?",
        answer:
          "Absolument. Les petites structures sont souvent celles qui prennent le plus de risques en gérant la paie en interne, car elles n'ont pas de service RH dédié. Le coût d'externalisation est modeste et la sécurité juridique est totale.",
      },
      {
        question: "Pouvez-vous m'accompagner lors d'un contrôle URSSAF ?",
        answer:
          "Oui, nous préparons le contrôle en amont (vérification des points fréquemment contrôlés), nous vous assistons pendant les opérations et nous analysons la lettre d'observations pour contester les éventuels redressements injustifiés.",
      },
    ],
  },
];

export interface KeyFigure {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export const keyFigures: KeyFigure[] = [
  {
    value: 500,
    suffix: "+",
    label: "Clients accompagnés",
    description: "Entreprises et indépendants nous font confiance",
  },
  {
    value: 20,
    suffix: " ans",
    label: "D'expertise",
    description: "Au service des entrepreneurs lyonnais",
  },
  {
    value: 98,
    suffix: "%",
    label: "Taux de fidélisation",
    description:
      "De nos clients nous renouvellent leur confiance chaque année",
  },
  {
    value: 15,
    suffix: "M€",
    label: "De bilans consolidés",
    description: "Gérés chaque année pour nos clients",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Depuis 5 ans, Dupont & Associés gère l'intégralité de notre comptabilité. On ne s'occupe de rien, tout est carré. On peut se concentrer sur notre activité.",
    name: "Marc Renaud",
    role: "Gérant",
    company: "BTP Renaud & Fils",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face",
  },
  {
    quote:
      "Marie et son équipe nous ont fait économiser plus de 40k€ en optimisation fiscale dès la première année. Un investissement qui se rentabilise immédiatement.",
    name: "Julie Castex",
    role: "Co-fondatrice",
    company: "NovaTech Solutions",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop&crop=face",
  },
  {
    quote:
      "J'ai créé mon cabinet médical il y a 3 ans. Philippe m'a accompagné de A à Z : statut juridique, comptabilité, déclarations. Un vrai partenaire, pas juste un comptable.",
    name: "Dr. Karim Benziane",
    role: "Médecin généraliste",
    company: "Cabinet médical Bellecour",
    avatar:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=128&h=128&fit=crop&crop=face",
  },
  {
    quote:
      "La gestion de la paie était un cauchemar avant Dupont & Associés. Depuis qu'ils s'en occupent, zéro erreur, zéro retard. Mes salariés sont ravis.",
    name: "Nathalie Ferrand",
    role: "Directrice",
    company: "Agence Rhône Communication",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128&h=128&fit=crop&crop=face",
  },
  {
    quote:
      "Lors de notre contrôle fiscal, Thomas et son équipe ont été d'un soutien inestimable. Résultat : aucun redressement. On recommande les yeux fermés.",
    name: "Vincent Moreau",
    role: "Gérant",
    company: "Moreau Transports",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=128&h=128&fit=crop&crop=face",
  },
  {
    quote:
      "En tant que profession libérale, j'avais besoin d'un cabinet réactif et disponible. En 4 ans, ils n'ont jamais raté une échéance. Irréprochable.",
    name: "Maître Isabelle Roux",
    role: "Avocate associée",
    company: "Cabinet Roux & Partners",
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=128&h=128&fit=crop&crop=face",
  },
];

export const heroImage =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=80";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "creer-sas-lyon-guide-complet",
    title: "Créer une SAS à Lyon : le guide complet 2026",
    excerpt:
      "Statuts, capital, immatriculation, fiscalité… Tout ce qu'il faut savoir pour créer votre SAS à Lyon en toute sérénité.",
    date: "2026-03-15",
    readingTime: "8 min",
    category: "Création d'entreprise",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=450&fit=crop&q=80",
    content: `## Pourquoi choisir la SAS pour entreprendre à Lyon ?

La SAS (Société par Actions Simplifiée) est aujourd'hui la forme juridique la plus plébiscitée par les créateurs d'entreprise en France. À Lyon, deuxième pôle économique du pays, elle représente **plus de 65 % des créations de sociétés** en 2025.

Sa souplesse statutaire, sa fiscalité avantageuse et la protection du patrimoine personnel du dirigeant en font le choix naturel pour la plupart des projets entrepreneuriaux.

## Les étapes de création d'une SAS à Lyon

### 1. Rédiger les statuts

Les statuts de votre SAS définissent les règles de fonctionnement de la société. Contrairement à la SARL, la SAS offre une **liberté quasi totale** dans la rédaction des statuts :

- Répartition des pouvoirs entre associés
- Conditions d'entrée et de sortie des actionnaires
- Modalités de prise de décision
- Droits de vote (possibilité d'actions à droits de vote multiples)

**Notre conseil :** ne copiez jamais des statuts types trouvés en ligne. Chaque projet est unique et des statuts mal rédigés peuvent coûter très cher en cas de conflit entre associés.

### 2. Déposer le capital social

Depuis la loi PACTE, le capital minimum d'une SAS est de **1 euro**. En pratique, nous recommandons un capital d'au moins 1 000 à 5 000 € pour :

- Crédibiliser votre société auprès des banques et partenaires
- Disposer d'un fonds de roulement initial
- Faciliter les premières démarches (bail commercial, ouverture de compte pro)

Le dépôt s'effectue sur un compte bancaire bloqué au nom de la société en formation. Les fonds sont libérés après l'immatriculation.

### 3. Publier une annonce légale

Vous devez publier un avis de constitution dans un **journal d'annonces légales** habilité dans le Rhône. Coût moyen : 150 à 250 €. Depuis 2020, la publication en ligne est possible sur des sites habilités.

### 4. Immatriculer la société

Depuis le 1er janvier 2023, toutes les formalités de création passent par le **guichet unique** de l'INPI (formalites.entreprises.gouv.fr). Vous y déposerez :

- Les statuts signés
- L'attestation de dépôt des fonds
- L'attestation de parution de l'annonce légale
- La déclaration de non-condamnation du président
- Le justificatif de domiciliation

**Délai moyen à Lyon :** 5 à 10 jours ouvrés pour obtenir votre extrait Kbis.

## La fiscalité de la SAS : ce que vous devez savoir

### Impôt sur les sociétés (IS)

La SAS est soumise de plein droit à l'IS :

- **15 %** sur les 42 500 premiers euros de bénéfice (taux réduit PME)
- **25 %** au-delà

### Rémunération du président

Le président de SAS est assimilé salarié. Ses cotisations sociales représentent environ **65 à 80 %** du salaire net. C'est plus élevé qu'un gérant de SARL (TNS), mais la protection sociale est meilleure (retraite, prévoyance).

### Dividendes

Les dividendes de SAS ne sont **pas soumis aux cotisations sociales** (contrairement à la SARL au-delà de 10 % du capital). Ils supportent uniquement la flat tax de 30 % (12,8 % d'IR + 17,2 % de prélèvements sociaux).

**L'arbitrage rémunération/dividendes est crucial** et dépend de votre situation personnelle. C'est l'un des premiers sujets que nous abordons avec nos clients créateurs.

## Pourquoi se faire accompagner par un expert-comptable ?

Créer une SAS implique des choix structurants dès le départ : régime fiscal, rémunération, statuts, prévisionnel bancaire. **Une erreur à la création peut coûter des milliers d'euros** en impôts ou cotisations évitables.

Un expert-comptable vous accompagne sur :

- Le choix de la forme juridique adaptée à votre projet
- La rédaction ou la relecture des statuts
- Le prévisionnel financier (indispensable si vous cherchez un financement)
- Les premières déclarations fiscales et sociales
- La mise en place de votre comptabilité

## Créer votre SAS à Lyon avec Dupont & Associés

Notre cabinet accompagne **plus de 50 créateurs d'entreprise par an** à Lyon et dans la métropole. Premier rendez-vous offert pour faire le point sur votre projet et vous orienter vers les meilleurs choix.`,
  },
  {
    slug: "reforme-facturation-electronique-2026",
    title: "Facturation électronique 2026 : ce qui change pour votre entreprise",
    excerpt:
      "Calendrier, obligations, choix de plateforme… Le point complet sur la réforme qui concerne toutes les entreprises françaises.",
    date: "2026-03-08",
    readingTime: "6 min",
    category: "Actualité fiscale",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=450&fit=crop&q=80",
    content: `## La facturation électronique devient obligatoire

La réforme de la facturation électronique est l'un des plus grands changements fiscaux de la décennie pour les entreprises françaises. Après plusieurs reports, le calendrier est désormais fixé.

## Le calendrier définitif

### Depuis le 1er septembre 2026
- **Toutes les entreprises** doivent pouvoir **recevoir** des factures électroniques
- Les **grandes entreprises et ETI** doivent **émettre** leurs factures au format électronique

### À partir du 1er septembre 2027
- Les **PME et micro-entreprises** devront également **émettre** au format électronique

## Qu'est-ce qu'une facture électronique ?

Attention, un PDF envoyé par email **n'est pas** une facture électronique au sens de la réforme. Une facture électronique doit :

- Être émise et reçue sous **format structuré** (Factur-X, UBL, CII)
- Transiter par une **plateforme de dématérialisation partenaire** (PDP) agréée ou par le portail public Chorus Pro
- Contenir des **données structurées** lisibles par machine

## Le e-reporting : l'autre obligation

En parallèle de la facturation électronique, la réforme introduit le **e-reporting** : la transmission à l'administration fiscale des données de transaction pour les opérations qui ne sont pas couvertes par la facturation électronique :

- Ventes aux particuliers (B2C)
- Transactions avec des entreprises étrangères
- Encaissements

## Comment choisir sa plateforme ?

Vous avez deux options :

### 1. Le Portail Public de Facturation (PPF)
- Gratuit
- Fonctionnalités basiques
- Adapté aux petites structures avec peu de factures

### 2. Une Plateforme de Dématérialisation Partenaire (PDP)
- Payant (abonnement mensuel)
- Fonctionnalités avancées : intégration comptable, automatisation, archivage
- Recommandé pour les entreprises ayant un volume significatif de factures

**Les principales PDP agréées :** Chorus Pro, Cegid, Sage, Yooz, Freedz, Generix.

## Les sanctions en cas de non-conformité

- **15 € par facture** non émise au format électronique (plafonné à 15 000 € par année civile)
- **250 € par transmission** manquante en e-reporting (plafonné à 15 000 € par année civile)

## Comment nous vous accompagnons

La transition vers la facturation électronique nécessite une préparation en amont :

1. **Diagnostic** de votre processus de facturation actuel
2. **Choix de la plateforme** adaptée à votre volume et vos outils existants
3. **Paramétrage** et tests avant la date butoir
4. **Formation** de vos équipes
5. **Suivi** post-déploiement

Chez Dupont & Associés, nous avons déjà accompagné plus de 200 entreprises dans cette transition. Contactez-nous pour un diagnostic gratuit.`,
  },
  {
    slug: "comment-choisir-expert-comptable-lyon",
    title: "Comment choisir son expert-comptable à Lyon ?",
    excerpt:
      "Tarifs, spécialisations, proximité, outils digitaux… Les 7 critères essentiels pour faire le bon choix.",
    date: "2026-02-20",
    readingTime: "5 min",
    category: "Conseil",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=450&fit=crop&q=80",
    content: `## Un choix stratégique pour votre entreprise

Votre expert-comptable est bien plus qu'un prestataire : c'est un **partenaire stratégique** qui vous accompagne dans les décisions clés de votre entreprise. À Lyon, avec plus de 800 cabinets référencés, le choix peut sembler difficile. Voici les critères qui comptent vraiment.

## 1. L'inscription à l'Ordre

C'est le **premier critère non négociable**. Votre expert-comptable doit être inscrit au tableau de l'Ordre des Experts-Comptables. Cette inscription garantit :

- Un diplôme reconnu (DEC)
- Une assurance responsabilité civile professionnelle
- Le respect d'un code de déontologie
- Une formation continue obligatoire

Vérifiez sur le site de l'Ordre : **annuaire.experts-comptables.org**

## 2. La spécialisation sectorielle

Tous les cabinets ne se valent pas selon votre secteur d'activité. Un expert-comptable spécialisé dans votre domaine connaît :

- Les spécificités comptables et fiscales de votre métier
- Les conventions collectives applicables
- Les ratios de rentabilité du secteur
- Les aides et dispositifs spécifiques

À Lyon, certains cabinets se spécialisent dans les professions libérales, d'autres dans les startups tech, la restauration ou le BTP.

## 3. La proximité et la disponibilité

Un cabinet lyonnais basé à la Part-Dieu ne répond pas aux mêmes besoins qu'un cabinet en Presqu'île ou à Villeurbanne. Au-delà de la localisation :

- **Quel est votre interlocuteur dédié ?** Aurez-vous accès directement à un expert-comptable diplômé ou à un collaborateur junior ?
- **Quel est le délai de réponse moyen ?** 24h ? 48h ? Une semaine ?
- **Proposent-ils des rendez-vous en visio ?**

## 4. Les outils digitaux

En 2026, un cabinet comptable doit proposer des **outils modernes** :

- Plateforme de collecte de documents (fini les classeurs de factures)
- Tableau de bord en ligne pour suivre vos indicateurs
- Application mobile
- Intégration avec votre logiciel de facturation
- Signature électronique

Un cabinet qui vous demande encore d'envoyer vos factures par courrier est un cabinet qui n'a pas pris le virage du digital.

## 5. La transparence des honoraires

Les modes de facturation varient :

- **Au forfait** : un montant fixe mensuel qui couvre un périmètre défini. C'est le modèle le plus prévisible.
- **Au temps passé** : facturation horaire. Peut réserver des surprises.
- **Mixte** : forfait de base + temps passé pour les missions exceptionnelles.

**Exigez un devis détaillé** qui précise exactement ce qui est inclus et ce qui ne l'est pas. Les principaux postes : tenue comptable, bilan, déclarations fiscales, déclarations sociales, conseil.

## 6. L'étendue des services

Votre besoin évoluera avec votre entreprise. Vérifiez que le cabinet peut vous accompagner sur :

- La comptabilité courante et le bilan
- La fiscalité et l'optimisation
- La gestion de la paie et le social
- Le juridique (modifications statutaires, PV d'AG)
- Le conseil en gestion et le prévisionnel
- L'audit (si nécessaire à terme)

Un cabinet pluridisciplinaire vous évite de multiplier les interlocuteurs.

## 7. Le relationnel et les valeurs

C'est un critère souvent négligé mais essentiel. Vous allez partager des informations confidentielles et stratégiques avec votre expert-comptable. Il faut :

- Un **feeling** lors du premier rendez-vous
- Une **pédagogie** dans les explications (un bon comptable sait vulgariser)
- Une **proactivité** dans les conseils (il doit vous alerter, pas attendre que vous posiez les questions)
- Des **valeurs partagées** sur la manière de travailler

## Le premier rendez-vous : les bonnes questions à poser

Lors de votre première rencontre, posez ces questions :

1. Qui sera mon interlocuteur au quotidien ?
2. Quels outils digitaux utilisez-vous ?
3. Quel est votre délai moyen de réponse ?
4. Combien de clients dans mon secteur accompagnez-vous ?
5. Que comprend exactement votre forfait mensuel ?
6. Comment gérez-vous la facturation électronique ?
7. Proposez-vous un accompagnement à la création / reprise ?

## Chez Dupont & Associés

Nous proposons un **premier rendez-vous offert et sans engagement** pour faire connaissance, comprendre votre activité et vous présenter notre approche. C'est le meilleur moyen de savoir si nous sommes le bon partenaire pour vous.`,
  },
];
