export type AudienceProfile = 'b2b' | 'b2c';

export type BookingMotifId =
  | 'consultation'
  | 'cadrage'
  | 'formation'
  | 'mentorat';

export interface ServiceItem {
  id: string;
  anchorId?: string;
  number: string;
  category: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverableLabel: string;
  deliverables: string[];
  b2bFocus: string;
  b2cFocus: string;
  typicalDuration: string;
  recommendedMotif: BookingMotifId;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  domain: string;
  status: 'Opérationnel' | 'Prototype fonctionnel' | 'En développement';
  statusTone: 'primary' | 'tertiary' | 'neutral';
  summary: string;
  tags: string;
  context: string;
  challenge: string;
  solution: string;
  architecture: string[];
  outcomes: string[];
  mockupImage?: string;
  mockupAlt?: string;
}

export interface MethodologyStep {
  step: number;
  iconName: 'search' | 'design' | 'code' | 'school';
  title: string;
  description: string;
}

export interface BookingMotif {
  id: BookingMotifId;
  label: string;
  duration: string;
  description: string;
  audienceHint: AudienceProfile | 'both';
}

export const AUDIENCE_PROFILES: Record<
  AudienceProfile,
  {
    id: AudienceProfile;
    kicker: string;
    title: string;
    desktopDesc: string;
    mobileDesc: string;
    exploreLabel: string;
    bannerLead: string;
    bannerBody: string;
    bannerCta: string;
    defaultMotif: BookingMotifId;
  }
> = {
  b2b: {
    id: 'b2b',
    kicker: 'Organisations · B2B',
    title: 'Je représente une organisation',
    desktopDesc:
      'Entreprises, PME, ONG, institutions, incubateurs et établissements : diagnostic numérique, conception d’applications, UX/UI et formation d’équipes.',
    mobileDesc:
      'Consulting, solutions digitales, UX/UI et formation d’équipes.',
    exploreLabel: 'Explorer les offres B2B',
    bannerLead: 'Parcours Organisation :',
    bannerBody:
      'Cadrage stratégique, conception de plateformes métier, audit UX/UI et renforcement des capacités de vos équipes.',
    bannerCta: 'Planifier un cadrage →',
    defaultMotif: 'cadrage',
  },
  b2c: {
    id: 'b2c',
    kicker: 'Entrepreneurs & Particuliers · B2C',
    title: 'Je suis entrepreneur ou particulier',
    desktopDesc:
      'Porteurs de projets, étudiants et professionnels : transformer une idée en MVP, se former au développement ou UX/UI et bénéficier d’un mentorat.',
    mobileDesc: 'Conception de MVP, formation tech et mentorat individuel.',
    exploreLabel: 'Explorer les offres B2C',
    bannerLead: 'Parcours Entrepreneur & Particulier :',
    bannerBody:
      'Transformation d’idée en MVP, formation pratique Android/Web/UX et mentorat individuel.',
    bannerCta: 'Réserver un mentorat →',
    defaultMotif: 'mentorat',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'consulting',
    number: '01',
    category: 'Stratégie',
    title: 'Consulting et conseil numérique',
    shortDescription:
      'Diagnostic numérique, cadrage de projets, stratégie produit et accompagnement à la transformation digitale.',
    fullDescription:
      'Audit de votre maturité digitale, structuration des processus métier et formalisation d’une feuille de route technologique réaliste et rentable.',
    deliverableLabel: 'Livrables : Feuille de route, cahier de cadrage',
    deliverables: [
      'Audit de l’existant et cartographie des processus',
      'Cahier de cadrage fonctionnel et technique',
      'Feuille de route produit priorisée (MVP vers V2)',
      'Recommandations d’architecture et de budget',
    ],
    b2bFocus:
      'Idéal pour les PME, ONG et directions souhaitant digitaliser leurs opérations sans dérive budgétaire.',
    b2cFocus:
      'Structuration de votre idée entrepreneuriale avant d’investir dans le développement.',
    typicalDuration: '1 à 3 semaines',
    recommendedMotif: 'consultation',
  },
  {
    id: 'product-design',
    number: '02',
    category: 'Design',
    title: 'Product Design et UX/UI',
    shortDescription:
      'Recherche utilisateur, architecture de l’information, user flows, wireframes, prototypage et audit UX/UI.',
    fullDescription:
      'Conception centrée utilisateur pour transformer des besoins complexes en interfaces claires, accessibles et prêtes pour le développement.',
    deliverableLabel: 'Livrables : Prototypes interactifs, design system',
    deliverables: [
      'Entretiens utilisateurs et parcours clés (User Flows)',
      'Wireframes basse et haute fidélité',
      'Prototypes interactifs testables sur mobile et desktop',
      'Design system documenté et kit de composants',
    ],
    b2bFocus:
      'Audit ergonomique d’outils existants et refonte d’interfaces métier pour améliorer l’adoption.',
    b2cFocus:
      'Maquettage complet de votre application pour convaincre partenaires, utilisateurs ou investisseurs.',
    typicalDuration: '2 à 4 semaines',
    recommendedMotif: 'cadrage',
  },
  {
    id: 'engineering',
    number: '03',
    category: 'Ingénierie',
    title: 'Conception & développement',
    shortDescription:
      'Applications Android et web, Full-Stack, intégration Firebase, Supabase et intelligence artificielle, MVP.',
    fullDescription:
      'Développement rigoureux de produits numériques fiables, évolutifs et maintenables, de l’application mobile Android au portail web Full-Stack.',
    deliverableLabel: 'Livrables : Application déployée, code documenté',
    deliverables: [
      'Applications web React/TypeScript et mobiles Android',
      'Backends temps réel sur Firebase ou Supabase / PostgreSQL',
      'Intégration de briques d’intelligence artificielle ciblées',
      'Mise en production, tests et documentation technique',
    ],
    b2bFocus:
      'Plateformes internes, portails clients et applications terrain adaptées aux réalités de connectivité.',
    b2cFocus:
      'Construction rapide d’un MVP fonctionnel prêt à accueillir vos premiers utilisateurs.',
    typicalDuration: '4 à 8 semaines',
    recommendedMotif: 'cadrage',
  },
  {
    id: 'training',
    anchorId: 'formation',
    number: '04',
    category: 'Pédagogie',
    title: 'Formation professionnelle',
    shortDescription:
      'Développement Android & web, UX/UI, conception produit et initiation aux outils d’IA pour entreprises et particuliers.',
    fullDescription:
      'Programmes pratiques orientés projets réels pour rendre vos équipes ou apprenants immédiatement autonomes sur les outils modernes.',
    deliverableLabel: 'Formats : Intra-entreprise, ateliers, individuel',
    deliverables: [
      'Parcours sur mesure Android (Kotlin/Compose) & Web moderne',
      'Ateliers Product Design, Figma et recherche utilisateur',
      'Adoption concrète de l’IA générative dans les métiers',
      'Évaluation des acquis et supports pédagogiques durables',
    ],
    b2bFocus:
      'Montée en compétences d’équipes techniques, chefs de projet ou collaborateurs en entreprise.',
    b2cFocus:
      'Sessions pratiques intensives pour professionnels en reconversion et étudiants avancés.',
    typicalDuration: '2 jours à 6 semaines',
    recommendedMotif: 'formation',
  },
  {
    id: 'mentoring',
    number: '05',
    category: 'Accompagnement',
    title: 'Mentorat et suivi individuel',
    shortDescription:
      'Accompagnement de porteurs de projets, mentorat technique, suivi de jeunes développeurs et orientation métiers.',
    fullDescription:
      'Séances individuelles structurées pour débloquer vos choix techniques, revoir votre code ou votre architecture produit et accélérer votre progression.',
    deliverableLabel: 'Format : Sessions structurées sur objectifs',
    deliverables: [
      'Revue d’architecture, de code et de maquettes UX/UI',
      'Plan de progression personnalisé sur 4 à 12 semaines',
      'Préparation technique et positionnement professionnel',
      'Suivi asynchrone entre les sessions de travail',
    ],
    b2bFocus:
      'Coaching ponctuel de développeurs juniors ou de référents produit nouvellement nommés.',
    b2cFocus:
      'Accompagnement direct pour franchir un cap technique ou lancer votre premier produit.',
    typicalDuration: 'Sessions hebdomadaires ou ponctuelles',
    recommendedMotif: 'mentorat',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'gouasso',
    title: 'Gouasso',
    domain: 'Éducation & Services',
    status: 'Opérationnel',
    statusTone: 'primary',
    summary:
      'Soutien scolaire et suivi pédagogique structuré. Solution numérique dédiée à la mise en relation avec les meilleurs encadreurs et au suivi des cours à domicile.',
    tags: 'Android · iOS · UX/UI · Produit',
    mockupImage: '/assets/aistudio/1792699679337_8d80072b.jfif',
    mockupAlt: 'Maquette mobile Android et iOS de l’application Gouasso — Espace Encadreur',
    context:
      'En Côte d’Ivoire, les familles peinent à identifier des répétiteurs qualifiés et à suivre régulièrement la progression scolaire à domicile.',
    challenge:
      'Structurer la confiance entre parents et enseignants tout en offrant un suivi simple des séances et des acquis depuis un smartphone.',
    solution:
      'Conception complète de l’expérience utilisateur, du modèle de mise en relation qualifiée et des tableaux de suivi des séances pédagogiques.',
    architecture: [
      'Parcours utilisateurs parents, répétiteurs et coordination',
      'Design system mobile-first adapté aux usages locaux',
      'Architecture de suivi des séances et comptes-rendus',
    ],
    outcomes: [
      'Parcours de mise en relation formalisé de bout en bout',
      'Interface claire réduisant la friction d’inscription sur mobile',
      'Socle produit validé pour l’exploitation terrain',
    ],
  },
  {
    id: 'cvmentor-ai',
    title: 'CvMentor AI',
    domain: 'Intelligence Artificielle',
    status: 'Prototype fonctionnel',
    statusTone: 'tertiary',
    summary:
      'Solution d’intelligence artificielle dédiée à la création et à l’amélioration de CV adaptés aux exigences du marché.',
    tags: 'Produit IA · Full-Stack',
    context:
      'De nombreux candidats qualifiés peinent à structurer leurs réalisations selon les standards attendus par les recruteurs et les systèmes ATS.',
    challenge:
      'Proposer une aide rédactionnelle guidée par l’IA qui reste fidèle au parcours réel du candidat sans produire de textes génériques.',
    solution:
      'Développement d’un prototype Full-Stack intégrant analyse de poste, reformulation ciblée par compétences et export structuré.',
    architecture: [
      'Application web réactive et éditeur structuré par sections',
      'Orchestration de prompts spécialisés orientés résultats',
      'Prévisualisation en temps réel et mise en page sobre',
    ],
    outcomes: [
      'Génération et amélioration guidée de CV en quelques minutes',
      'Validation des flux d’analyse d’offres et de matching',
      'Architecture prête pour l’ouverture bêta',
    ],
  },
  {
    id: 'missa-paro',
    title: 'Missa Paro',
    domain: 'Communauté & Plateforme',
    status: 'En développement',
    statusTone: 'neutral',
    summary:
      'Plateforme numérique destinée aux paroisses et aux fidèles pour centraliser l’information, les services et la vie communautaire.',
    tags: 'Mobile · Plateforme',
    context:
      'Les annonces paroissiales, horaires de célébrations et demandes de services reposent encore majoritairement sur l’affichage physique ou des boucles de messagerie dispersées.',
    challenge:
      'Offrir un outil accessible à des publics très variés tout en simplifiant la publication d’informations par les secrétariats paroissiaux.',
    solution:
      'Cadrage produit et conception d’une plateforme mobile et web dédiée à l’agenda paroissial, aux annonces et aux services aux fidèles.',
    architecture: [
      'Application mobile Android orientée lecture hors ligne',
      'Espace d’administration simplifié pour les secrétariats',
      'Gestion des horaires, annonces et notifications ciblées',
    ],
    outcomes: [
      'Architecture fonctionnelle et maquettes interactives finalisées',
      'Développement progressif des modules cœur',
      'Tests d’ergonomie en cours avec des utilisateurs pilotes',
    ],
  },
  {
    id: 'yereci',
    title: 'Yereci',
    domain: 'Plateforme Métier',
    status: 'En développement',
    statusTone: 'neutral',
    summary:
      'Outil numérique de coordination opérationnelle et de suivi des activités terrain conçu pour fiabiliser la collecte et la restitution de données.',
    tags: 'Cadrage · UX/UI · Mobile & Web',
    context:
      'Les structures gérant des opérations distribuées rencontrent des pertes d’information entre les interventions terrain et le pilotage central.',
    challenge:
      'Remplacer les remontées manuelles hétérogènes par un workflow mobile structuré utilisable même en mobilité réduite.',
    solution:
      'Conception de l’architecture produit, modélisation des formulaires terrain et interface de synthèse pour les responsables opérationnels.',
    architecture: [
      'Collecte structurée avec validation immédiate à la saisie',
      'Synchronisation cloud fiable dès retour de connectivité',
      'Tableau de synthèse opérationnelle pour la prise de décision',
    ],
    outcomes: [
      'Périmètre MVP et architecture de données validés',
      'Prototypage haute fidélité des écrans terrain',
      'Itérations en cours sur les premiers modules métier',
    ],
  },
];

export const INTERVENTIONS_HIGHLIGHTS = [
  'Cadrage et conception d’applications mobiles et web pour PME et porteurs de projets en Côte d’Ivoire',
  'Audits UX/UI, prototypage rapide et refonte de parcours clients B2B & B2C',
  'Animation d’ateliers pratiques en développement Android, web moderne et usages professionnels de l’IA',
];

export const CERTIFICATIONS_LIST = [
  {
    title: 'Product Design & UX/UI Engineering',
    detail: 'Recherche utilisateur, architecture d’information et design systems',
  },
  {
    title: 'Développement Mobile Android & Full-Stack Web',
    detail: 'Kotlin, React/TypeScript, architectures cloud Firebase & Supabase',
  },
  {
    title: 'Intégration d’Intelligence Artificielle Appliquée',
    detail: 'Conception de workflows IA et accompagnement à l’adoption métier',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: 1,
    iconName: 'search',
    title: '1. Diagnostic & cadrage',
    description:
      'Compréhension des contraintes métier, des utilisateurs et définition claire du périmètre MVP.',
  },
  {
    step: 2,
    iconName: 'design',
    title: '2. Architecture & UX/UI',
    description:
      'Parcours utilisateurs, maquettes haute fidélité et validation rapide avant développement.',
  },
  {
    step: 3,
    iconName: 'code',
    title: '3. Développement & intégration',
    description:
      'Développement Android/web modulaire, services Firebase/Supabase et briques IA fiables.',
  },
  {
    step: 4,
    iconName: 'school',
    title: '4. Déploiement & transfert',
    description:
      'Mise en production, formation des équipes et accompagnement vers l’autonomie technique.',
  },
];

export const BOOKING_MOTIFS: BookingMotif[] = [
  {
    id: 'consultation',
    label: 'Consultation initiale',
    duration: '30 min',
    description: 'Premier échange pour clarifier votre besoin et identifier la meilleure approche.',
    audienceHint: 'both',
  },
  {
    id: 'cadrage',
    label: 'Cadrage produit & UX/UI',
    duration: '45 min',
    description: 'Analyse de votre projet d’application, périmètre MVP, délais et architecture.',
    audienceHint: 'b2b',
  },
  {
    id: 'formation',
    label: 'Formation & ateliers',
    duration: '45 min',
    description: 'Programme sur mesure pour vos équipes ou parcours individuel Android, Web, UX ou IA.',
    audienceHint: 'both',
  },
  {
    id: 'mentorat',
    label: 'Mentorat technique',
    duration: '30 min',
    description: 'Session individuelle de revue technique, déblocage projet ou orientation métier.',
    audienceHint: 'b2c',
  },
];

export const TIME_SLOTS = ['09:00', '10:30', '14:00', '16:00'] as const;

export const CONTACT_INFO = {
  email: 'attesmarco@gmail.com',
  whatsappDisplay: '+225 0160506559',
  whatsappHref: 'https://wa.me/225016050659',
  linkedinHref: 'https://www.linkedin.com',
  githubHref: 'https://github.com',
  location: 'Abidjan, Côte d’Ivoire',
};
