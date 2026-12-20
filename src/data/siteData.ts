export const SITE_INFO = {
  brandName: 'ETS LEFEVRE',
  legalName: 'ETS LEFEVRE',
  subtitle: 'Artisan couvreur · charpentier · zingueur',
  directorName: 'Jessie Lefevre',
  slogan:
    'Travaux de toiture, zinguerie, charpente, isolation et ravalement à Herblay-sur-Seine et en Île-de-France. Devis gratuit et accompagnement de proximité.',
  phoneDisplay: '01 85 53 77 84',
  phoneHref: 'tel:+33185537784',
  email: 'couvreurlefevre@gmail.com',
  emailHref: 'mailto:couvreurlefevre@gmail.com',
  website: 'artisan-couvreur-herblay.fr',
  websiteHref: 'https://artisan-couvreur-herblay.fr',
  streetAddress: '4 rue Alfred de Musset',
  postalCode: '95220',
  city: 'Herblay-sur-Seine',
  department: "Val-d'Oise (95)",
  region: "Val-d'Oise (95) · Yvelines (78) · Île-de-France",
  secondaryAddressNote: 'Autre adresse mentionnée sur le site actuel : 8 rue Jean-Baptiste Cartry, 95640 Marines (statut à confirmer).',
  hoursShort: 'Lun – Sam : 08h00 – 20h00',
  hoursDetail: 'Du lundi au samedi de 08h00 à 20h00 · Fermé le dimanche',
  ratingValue: '4,8',
  ratingNumeric: 4.8,
  reviewCount: 51,
  annuaireRatingValue: '4,8',
  annuaireReviewRange: '42 à 46 avis',
  siren: '939 997 136',
  siret: '939 997 136 00014',
  legalForm: 'SASU (société par actions simplifiée unipersonnelle)',
  createdAt: '14 janvier 2025',
  rcs: 'Pontoise (RNE/RCS : 17 février 2025)',
  ape: '43.91B · Travaux de couverture par éléments',
  addressNote: 'Siège : 4 rue Alfred de Musset, 95220 Herblay-sur-Seine · Déplacement annoncé sous 48 h.',
};

export const IMAGES = {
  heroRoof: '/src/assets/images/lefevre_hero_herblay_1797760487408.jpg',
  tileRoof: '/src/assets/images/lefevre_renovation_tuiles_1797760505447.jpg',
  zinguerie: '/src/assets/images/lefevre_couverture_zinguerie_1797760489767.jpg',
  charpente: '/src/assets/images/lefevre_charpente_bois_1797760488635.jpg',
  isolation: '/src/assets/images/lefevre_isolation_toiture_1797760488901.jpg',
  facade: '/src/assets/images/lefevre_ravalement_facade_1797760488783.jpg',
  industrielle: '/src/assets/images/lefevre_toiture_industrielle_1797760489802.jpg',
};

export interface ServiceItem {
  id: string;
  index: string;
  category: 'couverture' | 'facade';
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  idealFor: string;
  estimatedDelay: string;
}

export const ROOFING_SERVICES: ServiceItem[] = [
  {
    id: 'couverture-toiture',
    index: '01',
    category: 'couverture',
    title: 'Couverture et toiture',
    shortTitle: 'Couverture & toiture',
    tagline: 'Entretien, nettoyage, rénovation, réparation et remplacement d’éléments de couverture.',
    description:
      'Intervention complète sur vos couvertures en tuiles ou ardoises : entretien courant, nettoyage, recherche de fuite, réparation locale, remplacement des éléments abîmés, rives et accessoires pour une protection durable.',
    image: IMAGES.tileRoof,
    imageAlt: 'Toiture en tuiles plates terre cuite et faîtage ardoise à Herblay-sur-Seine',
    deliverables: [
      'Diagnostic visuel gratuit de la couverture et des points sensibles',
      'Entretien, nettoyage et remise en état des pans de toiture',
      'Réparation et remplacement de tuiles, rives et accessoires',
      'Rénovation partielle ou complète selon l’état du bâti',
    ],
    idealFor: 'Toiture vieillissante, fuite ponctuelle, tuiles déplacées ou projet de réfection.',
    estimatedDelay: 'Déplacement annoncé sous 48 h',
  },
  {
    id: 'zinguerie',
    index: '02',
    category: 'couverture',
    title: 'Zinguerie, gouttières et chéneaux',
    shortTitle: 'Zinguerie',
    tagline: 'Gouttières, chéneaux, habillage de cheminée et évacuation des eaux pluviales.',
    description:
      'La zinguerie garantit l’étanchéité de toutes les jonctions sensibles de votre toit. Nous assurons la pose et la réparation des gouttières, chéneaux, abergements et habillages de cheminée pour maîtriser l’évacuation des eaux pluviales.',
    image: IMAGES.zinguerie,
    imageAlt: 'Artisan zingueur ajustant un abergement en zinc autour d’une cheminée et gouttière cuivre',
    deliverables: [
      'Pose et remplacement de gouttières et descentes d’eaux pluviales',
      'Réfection et étanchéité des chéneaux et raccords métalliques',
      'Habillage et abergement de souche de cheminée',
      'Contrôle complet de l’écoulement et des jonctions sensibles',
    ],
    idealFor: 'Gouttières fuyantes, défaut d’étanchéité autour de cheminée ou projet de rénovation.',
    estimatedDelay: 'Sur devis selon linéaires',
  },
  {
    id: 'charpente',
    index: '03',
    category: 'couverture',
    title: 'Charpente et ouvertures de toit',
    shortTitle: 'Charpente',
    tagline: 'Diagnostic, entretien, traitement du bois, rénovation de charpente et lucarnes.',
    description:
      'Un toit sain repose sur une structure saine. Nous réalisons le diagnostic de votre charpente, l’entretien et le traitement préventif ou curatif du bois, la rénovation structurelle ainsi que la pose de fenêtres de toit ou lucarnes.',
    image: IMAGES.charpente,
    imageAlt: 'Charpente traditionnelle en bois rénovée avec lucarne de toit lumineuse',
    deliverables: [
      'Diagnostic visuel de l’état des pièces de bois et assemblages',
      'Entretien et traitement du bois de charpente',
      'Renforcement et rénovation partielle ou complète',
      'Intégration de fenêtres de toit ou lucarnes (selon étude)',
    ],
    idealFor: 'Maison ancienne, signes d’usure du bois ou projet d’aménagement de combles.',
    estimatedDelay: 'Sur devis après diagnostic',
  },
  {
    id: 'isolation',
    index: '04',
    category: 'couverture',
    title: 'Isolation thermique de toiture',
    shortTitle: 'Isolation',
    tagline: 'Amélioration du confort thermique en lien direct avec les travaux de toiture.',
    description:
      'L’isolation thermique liée à la toiture permet de limiter les pertes de chaleur et d’améliorer durablement le confort été comme hiver. Nous étudions les solutions adaptées à votre charpente et à la configuration de votre habitation.',
    image: IMAGES.isolation,
    imageAlt: 'Isolation thermique de toiture posée proprement entre chevrons avec pare-vapeur',
    deliverables: [
      'Évaluation des déperditions et de la ventilation sous toiture',
      'Sélection d’isolants adaptés à la structure existante',
      'Pose soignée entre chevrons avec membrane de protection',
      'Coordination directe avec la rénovation de couverture',
    ],
    idealFor: 'Combles froids en hiver, surchauffe estivale ou réfection complète du toit.',
    estimatedDelay: 'Sur devis selon surface',
  },
];

export const FACADE_SERVICES: ServiceItem[] = [
  {
    id: 'ravalement-facade',
    index: '01',
    category: 'facade',
    title: 'Ravalement de façade',
    shortTitle: 'Ravalement',
    tagline: 'Réparation de fissures ou infiltrations, enduit/crépi et peinture extérieure.',
    description:
      'Nos travaux de façade complètent la protection globale de votre maison. Nous intervenons sur la préparation des supports, le traitement des fissures ou infiltrations, la pose d’enduit/crépi et la mise en peinture extérieure durable.',
    image: IMAGES.facade,
    imageAlt: 'Façade de maison rénovée en enduit clair crème et volets gris ardoise dans le Val-d’Oise',
    deliverables: [
      'Diagnostic des murs extérieurs (fissures, infiltrations, encrassement)',
      'Préparation et assainissement complet des supports',
      'Reprise des fissures, enduits/crépis et finitions nettes',
      'Mise en peinture extérieure résistante aux intempéries',
    ],
    idealFor: 'Façade fissurée, ternie ou soumise aux infiltrations latérales.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'enduit-peinture-exterieure',
    index: '02',
    category: 'facade',
    title: 'Enduit, crépi et peinture extérieure',
    shortTitle: 'Enduit & peinture',
    tagline: 'Harmonisation des façades avec la toiture et protection contre les intempéries.',
    description:
      'Redonnez une apparence homogène et protégée à votre bâti grâce à des enduits minéraux ou crépis et des peintures extérieures respirantes, soigneusement choisies pour s’accorder à vos tuiles, ardoises et menuiseries.',
    image: IMAGES.heroRoof,
    imageAlt: 'Maison à Herblay avec enduit blanc, volets ardoise et zinguerie cuivre',
    deliverables: [
      'Protection des menuiseries, sols et végétations',
      'Traitement des défauts de surface et encadrements',
      'Application uniforme d’enduit, crépi ou peinture extérieure',
      'Contrôle final de propreté et des finitions d’angles',
    ],
    idealFor: 'Modernisation esthétique et rafraîchissement complet de l’enveloppe extérieure.',
    estimatedDelay: '2 à 5 jours selon surface',
  },
  {
    id: 'toiture-industrielle',
    index: '03',
    category: 'facade',
    title: 'Entretien de toiture industrielle',
    shortTitle: 'Toiture industrielle',
    tagline: 'Suivi et entretien de couvertures industrielles adaptés aux matériaux du bâtiment.',
    description:
      'ETS LEFEVRE intervient également pour l’entretien de toitures industrielles et professionnelles, en tenant compte de la nature exacte des matériaux (bac acier, étanchéité, lanterneaux, évacuations) et de l’environnement d’exploitation du site.',
    image: IMAGES.industrielle,
    imageAlt: 'Toiture industrielle en bac acier propre avec lanterneaux et gouttières dans le Val-d’Oise',
    deliverables: [
      'Inspection des versants, lanterneaux et évacuations d’eaux pluviales',
      'Nettoyage et entretien adaptés aux matériaux industriels',
      'Vérification préventive des fixations et points singuliers',
      'Planification respectueuse de l’activité et de l’environnement du site',
    ],
    idealFor: 'Bâtiments industriels, ateliers, entrepôts et locaux professionnels du 95.',
    estimatedDelay: 'Sur devis selon surface',
  },
];

export const ALL_SERVICES: ServiceItem[] = [...ROOFING_SERVICES, ...FACADE_SERVICES];

export interface ProjectItem {
  id: string;
  title: string;
  city: string;
  citySlug: string;
  category: 'couverture' | 'zinguerie' | 'charpente' | 'facade';
  categoryLabel: string;
  summary: string;
  beforeAfterNote: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'toiture-ardoise-cuivre-herblay',
    title: 'Rénovation de couverture ardoise et zinguerie cuivre',
    city: 'Herblay-sur-Seine',
    citySlug: 'herblay-sur-seine',
    category: 'couverture',
    categoryLabel: 'Couverture & Zinguerie',
    summary:
      'Illustration d’une rénovation complète associant ardoise, reprise de lucarne, gouttières et descentes en finition cuivre et façade claire.',
    beforeAfterNote: 'Enveloppe extérieure harmonisée',
    details: ['Ardoise & rives', 'Zinguerie cuivre', 'Façade claire'],
    image: IMAGES.heroRoof,
    imageAlt: 'Maison rénovée à Herblay-sur-Seine avec ardoise et zinguerie cuivre',
  },
  {
    id: 'tuiles-plates-noue-cormeilles',
    title: 'Réfection en tuiles plates, faîtage ardoise et noue',
    city: 'Cormeilles-en-Parisis',
    citySlug: 'cormeilles-en-parisis',
    category: 'couverture',
    categoryLabel: 'Couverture',
    summary:
      'Remise à neuf d’un versant en tuiles plates terre cuite avec arêtier en ardoise et raccordement de noue métallique sur lucarne.',
    beforeAfterNote: 'Étanchéité et alignement soignés',
    details: ['Tuiles plates terre cuite', 'Arêtier ardoise', 'Noue cuivre/zinc'],
    image: IMAGES.tileRoof,
    imageAlt: 'Toiture en tuiles plates terre cuite avec faîtage ardoise à Cormeilles-en-Parisis',
  },
  {
    id: 'abergement-cheminee-conflans',
    title: 'Habillage de cheminée zinc et gouttière cuivre',
    city: 'Conflans-Sainte-Honorine',
    citySlug: 'conflans-sainte-honorine',
    category: 'zinguerie',
    categoryLabel: 'Zinguerie',
    summary:
      'Reprise d’étanchéité d’une souche de cheminée en brique par abergement zinc façonné et raccordement à la gouttière demi-ronde.',
    beforeAfterNote: 'Jonctions étanches et durables',
    details: ['Abergement zinc', 'Soudures & joints', 'Gouttière demi-ronde'],
    image: IMAGES.zinguerie,
    imageAlt: 'Travaux de zinguerie autour d’une cheminée à Conflans-Sainte-Honorine',
  },
  {
    id: 'charpente-lucarne-taverny',
    title: 'Rénovation de charpente bois et création de lucarnes',
    city: 'Taverny',
    citySlug: 'taverny',
    category: 'charpente',
    categoryLabel: 'Charpente',
    summary:
      'Remise en état d’une charpente traditionnelle, traitement des bois et apport de lumière naturelle grâce aux fenêtres de toit.',
    beforeAfterNote: 'Structure assainie et lumineuse',
    details: ['Traitement du bois', 'Renforcement chevrons', 'Ouvertures de toit'],
    image: IMAGES.charpente,
    imageAlt: 'Charpente bois rénovée et lumineuse à Taverny',
  },
  {
    id: 'isolation-combles-beauchamp',
    title: 'Isolation thermique sous rampant entre chevrons',
    city: 'Beauchamp',
    citySlug: 'beauchamp',
    category: 'charpente',
    categoryLabel: 'Isolation',
    summary:
      'Pose soignée de panneaux isolants thermiques entre chevrons avec pare-vapeur continu afin d’améliorer le confort du bâtiment.',
    beforeAfterNote: 'Confort thermique renforcé',
    details: ['Panneaux isolants', 'Membrane pare-vapeur', 'Ventilation contrôlée'],
    image: IMAGES.isolation,
    imageAlt: 'Isolation thermique de toiture entre chevrons à Beauchamp',
  },
  {
    id: 'ravalement-facade-franconville',
    title: 'Ravalement minéral ton crème et finitions ardoise',
    city: 'Franconville',
    citySlug: 'franconville',
    category: 'facade',
    categoryLabel: 'Façade',
    summary:
      'Préparation des murs extérieurs, reprise des fissures et enduit minéral clair harmonisé aux volets et au soubassement gris ardoise.',
    beforeAfterNote: 'Façade assainie et valorisée',
    details: ['Reprise de fissures', 'Enduit minéral clair', 'Encadrements nets'],
    image: IMAGES.facade,
    imageAlt: 'Ravalement de façade en enduit clair à Franconville',
  },
  {
    id: 'toiture-industrielle-pierrelaye',
    title: 'Entretien de toiture industrielle en bac acier',
    city: 'Pierrelaye',
    citySlug: 'pierrelaye',
    category: 'zinguerie',
    categoryLabel: 'Toiture industrielle',
    summary:
      'Contrôle et nettoyage préventif d’une couverture professionnelle en bac acier, vérification des lanterneaux et des évacuations pluviales.',
    beforeAfterNote: 'Évacuation pluviale sécurisée',
    details: ['Inspection bac acier', 'Nettoyage adapté', 'Contrôle lanterneaux'],
    image: IMAGES.industrielle,
    imageAlt: 'Entretien de toiture industrielle bac acier à Pierrelaye',
  },
];

export interface ReputationTheme {
  title: string;
  detail: string;
  source: string;
}

export const REPUTATION_THEMES: ReputationTheme[] = [
  {
    title: 'Réactivité & déplacement rapide',
    detail:
      'Les retours répertoriés dans les annuaires soulignent la rapidité de réponse et la prise en charge sérieuse des demandes de diagnostic.',
    source: 'Thème récurrent · Annuaires & Google',
  },
  {
    title: 'Explications claires pendant le chantier',
    detail:
      'Les clients mettent en avant la pédagogie des échanges techniques avant et pendant les travaux de couverture ou de zinguerie.',
    source: 'Thème récurrent · Annuaires & Google',
  },
  {
    title: 'Sérieux, qualité perçue & respect du devis',
    detail:
      'La tenue des engagements annoncés et le soin apporté aux finitions reviennent régulièrement dans les appréciations publiques.',
    source: 'Thème récurrent · Annuaires & Google',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Contact téléphonique ou formulaire',
    description:
      'Appelez le 01 85 53 77 84 (lun–sam, 8h00–20h00) ou décrivez votre besoin via le formulaire court ci-dessous.',
  },
  {
    number: '02',
    title: 'Déplacement annoncé sous 48 h',
    description:
      'Visite sur place à Herblay-sur-Seine et dans les communes voisines (selon disponibilité réelle) pour établir un diagnostic précis.',
  },
  {
    number: '03',
    title: 'Devis gratuit et détaillé',
    description:
      'Présentation claire des travaux envisagés (couverture, zinguerie, charpente, isolation ou façade) sans frais cachés.',
  },
  {
    number: '04',
    title: 'Réalisation soignée & suivi',
    description:
      'Exécution propre et méthodique, explications à chaque étape et contrôle final des points d’étanchéité.',
  },
];

export const HOME_FAQS = [
  {
    question: 'Quelles prestations réalise ETS LEFEVRE à Herblay-sur-Seine ?',
    answer:
      'ETS LEFEVRE intervient sur la couverture et la toiture (entretien, nettoyage, rénovation, réparation, remplacement de tuiles), la zinguerie (gouttières, chéneaux, habillage de cheminée), la charpente (diagnostic, traitement du bois, lucarnes/fenêtres de toit), l’isolation thermique de toiture, le ravalement de façade et l’entretien de toitures industrielles.',
  },
  {
    question: 'Comment demander un devis gratuit ?',
    answer:
      'Vous pouvez appeler directement le 01 85 53 77 84 du lundi au samedi de 08h00 à 20h00, écrire à couvreurlefevre@gmail.com ou envoyer une demande via le formulaire en ligne. Le déplacement est annoncé sous 48 heures selon disponibilité.',
  },
  {
    question: 'Dans quelles communes intervenez-vous autour d’Herblay-sur-Seine ?',
    answer:
      'Le siège se situe au 4 rue Alfred de Musset à Herblay-sur-Seine (95220). Le site actuel annonce une couverture en Île-de-France ; les communes prioritaires du secteur comprennent Cormeilles-en-Parisis, Pierrelaye, Beauchamp, Montigny-lès-Cormeilles, Conflans-Sainte-Honorine, Taverny, Franconville, Pontoise et Marines (à confirmer selon le chantier).',
  },
  {
    question: 'Qu’en est-il de la garantie décennale et des certifications ?',
    answer:
      'Le site actuel mentionne une garantie décennale ; l’attestation d’assurance nominative en cours de validité est à confirmer directement auprès du dirigeant avant signature. Aucune certification Qualibat ou RGE n’est affichée sans justificatif vérifié.',
  },
  {
    question: 'Quelles sont les notes publiques affichées pour ETS LEFEVRE ?',
    answer:
      'La fiche Google locale affiche une note de 4,8/5 pour 51 avis. D’autres annuaires (Autour-de-moi / AB-Couverture) affichent 4,8/5 pour environ 42 à 46 avis selon la date de consultation. Ces sources sont distinctes et ne sont pas cumulées.',
  },
];

export const OTHER_COMMUNES = [
  { name: 'Pontoise', dept: '95' },
  { name: 'Marines', dept: '95' },
];
