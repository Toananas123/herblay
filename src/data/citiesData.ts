import { IMAGES } from './siteData';

export interface CitySeoPage {
  slug: string;
  route: string;
  name: string;
  postalCode: string;
  department: string;
  distanceFromBase: string;
  driveTime: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  targetKeywords: string[];
  heroIntro: string;
  localContextTitle: string;
  localContextBody: string;
  housingTypes: string;
  neighborhoods: string[];
  priorityServices: {
    title: string;
    detail: string;
    targetRoute: string;
  }[];
  localProject: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  nearbySlugs: string[];
  mapPos: { x: number; y: number };
}

export const CITIES: CitySeoPage[] = [
  {
    slug: 'herblay-sur-seine',
    route: '/couvreur-herblay-sur-seine',
    name: 'Herblay-sur-Seine',
    postalCode: '95220',
    department: "Val-d'Oise (95)",
    distanceFromBase: 'Siège de l’entreprise',
    driveTime: 'Sur place',
    seoTitle: 'Couvreur à Herblay-sur-Seine (95220) | ETS LEFEVRE',
    metaDescription:
      'ETS LEFEVRE, artisan couvreur, charpentier et zingueur à Herblay-sur-Seine (95220) : toiture, zinguerie, charpente, isolation et ravalement. Devis gratuit : 01 85 53 77 84.',
    h1: 'Artisan couvreur, charpentier et zingueur à Herblay-sur-Seine (95220)',
    targetKeywords: [
      'couvreur Herblay',
      'couvreur zingueur Herblay',
      'charpentier Herblay',
      'ravalement façade Herblay',
    ],
    heroIntro:
      'Basée au 4 rue Alfred de Musset à Herblay-sur-Seine, ETS LEFEVRE intervient pour vos travaux de couverture, zinguerie, charpente, isolation de toiture, ravalement de façade et entretien de toiture industrielle.',
    localContextTitle: 'Un artisan de proximité au cœur d’Herblay-sur-Seine',
    localContextBody:
      'Entre les coteaux de Seine, le vieux village et les zones pavillonnaires des Copistes ou de la Patte d’Oie, les maisons d’Herblay-sur-Seine associent tuiles plates, ardoises, zingueries complexes et enduits clairs. Nous réalisons un diagnostic complet avant chaque intervention pour garantir une protection durable.',
    housingTypes:
      'Pavillons résidentiels, maisons anciennes du bourg, habitations en bord de Seine et bâtiments d’activité.',
    neighborhoods: [
      'Centre-ville / Vieux village',
      'Bords de Seine',
      'Les Copistes',
      'La Patte d’Oie',
      'Les Buttes Blanches',
    ],
    priorityServices: [
      {
        title: 'Couverture et rénovation de toiture',
        detail: 'Entretien, nettoyage, réparation, remplacement de tuiles, rives et accessoires.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Zinguerie, gouttières et chéneaux',
        detail: 'Habillage de cheminée, abergements, gouttières et évacuation des eaux pluviales.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Charpente et isolation thermique',
        detail: 'Diagnostic, traitement du bois, lucarnes/fenêtres de toit et isolation sous toiture.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement et toiture industrielle',
        detail: 'Fissures, enduit/crépi, peinture extérieure et entretien de toitures professionnelles.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Couverture ardoise et zinguerie cuivre à Herblay-sur-Seine',
      description:
        'Illustration de rénovation complète de toiture, descentes et habillages de lucarne avec façade claire harmonisée.',
      image: IMAGES.heroRoof,
      imageAlt: 'Maison rénovée à Herblay-sur-Seine avec toiture ardoise et zinguerie cuivre',
    },
    faqs: [
      {
        question: 'Où est située ETS LEFEVRE à Herblay-sur-Seine ?',
        answer:
          'Le siège social est enregistré au 4 rue Alfred de Musset, 95220 Herblay-sur-Seine. Joignable du lundi au samedi de 08h00 à 20h00 au 01 85 53 77 84.',
      },
      {
        question: 'Quels délais pour un déplacement à Herblay-sur-Seine ?',
        answer:
          'Le site annonce un déplacement sous 48 heures selon disponibilité réelle pour établir votre diagnostic et devis gratuit.',
      },
      {
        question: 'Intervenez-vous à la fois sur la charpente et la couverture ?',
        answer:
          'Oui, ETS LEFEVRE regroupe les métiers de couvreur, charpentier et zingueur ainsi que l’isolation et le ravalement.',
      },
    ],
    nearbySlugs: ['cormeilles-en-parisis', 'montigny-les-cormeilles', 'pierrelaye', 'conflans-sainte-honorine'],
    mapPos: { x: 255, y: 215 },
  },
  {
    slug: 'cormeilles-en-parisis',
    route: '/couvreur-cormeilles-en-parisis',
    name: 'Cormeilles-en-Parisis',
    postalCode: '95240',
    department: "Val-d'Oise (95)",
    distanceFromBase: '5 km d’Herblay',
    driveTime: '10 min',
    seoTitle: 'Couvreur Cormeilles-en-Parisis (95240) | ETS LEFEVRE',
    metaDescription:
      'Couvreur zingueur charpentier à Cormeilles-en-Parisis (95240) : rénovation toiture, tuiles, gouttières, charpente, isolation et ravalement. Devis gratuit : 01 85 53 77 84.',
    h1: 'Couvreur, charpentier et zingueur à Cormeilles-en-Parisis (95240)',
    targetKeywords: ['couvreur Cormeilles-en-Parisis', 'rénovation toiture 95', 'zinguerie Val-d’Oise'],
    heroIntro:
      'Commune voisine immédiate d’Herblay-sur-Seine, Cormeilles-en-Parisis bénéficie de l’intervention directe d’ETS LEFEVRE pour vos projets de toiture, zinguerie, charpente, isolation et façade.',
    localContextTitle: 'Entretenir les toitures et façades sur les coteaux de Cormeilles',
    localContextBody:
      'Des maisons anciennes du bourg aux quartiers résidentiels des Bois Rochefort et des Champs Guillaume, les versants exposés au vent demandent un contrôle régulier des tuiles, arêtiers, noues et gouttières.',
    housingTypes: 'Maisons en meulière, pavillons familiaux, résidences récentes et bâtiments de village.',
    neighborhoods: ['Vieux Cormeilles', 'Bois Rochefort', 'Les Champs Guillaume', 'Alsace-Lorraine'],
    priorityServices: [
      {
        title: 'Rénovation et réparation de couverture',
        detail: 'Tuiles plates ou mécaniques, remplacement d’éléments fissurés, rives et faîtage.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Zinguerie et évacuation pluviale',
        detail: 'Gouttières, chéneaux, noues et habillage de cheminée étanche.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Charpente et isolation de toiture',
        detail: 'Traitement du bois, rénovation structurelle et amélioration thermique.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement de façade',
        detail: 'Reprise de fissures, enduit/crépi et peinture extérieure.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Réfection en tuiles plates et faîtage ardoise à Cormeilles-en-Parisis',
      description:
        'Illustration de réfection de versant en tuiles plates terre cuite, arêtier ardoise et noue métallique sur lucarne.',
      image: IMAGES.tileRoof,
      imageAlt: 'Toiture en tuiles plates et noue métallique à Cormeilles-en-Parisis',
    },
    faqs: [
      {
        question: 'Le devis est-il gratuit à Cormeilles-en-Parisis ?',
        answer:
          'Oui, ETS LEFEVRE établit un devis gratuit sur demande après visite technique.',
      },
      {
        question: 'Intervenez-vous pour les noues et gouttières fuyantes ?',
        answer:
          'Oui, la zinguerie (gouttières, chéneaux, noues et habillages de cheminée) fait partie de notre cœur de métier.',
      },
      {
        question: 'Comment vous contacter ?',
        answer:
          'Par téléphone au 01 85 53 77 84 (lun–sam, 8h–20h) ou par e-mail à couvreurlefevre@gmail.com.',
      },
    ],
    nearbySlugs: ['herblay-sur-seine', 'montigny-les-cormeilles', 'franconville', 'beauchamp'],
    mapPos: { x: 350, y: 265 },
  },
  {
    slug: 'pierrelaye',
    route: '/couvreur-pierrelaye',
    name: 'Pierrelaye',
    postalCode: '95480',
    department: "Val-d'Oise (95)",
    distanceFromBase: '6 km d’Herblay',
    driveTime: '12 min',
    seoTitle: 'Couvreur à Pierrelaye (95480) – Toiture & Industrielle | ETS LEFEVRE',
    metaDescription:
      'ETS LEFEVRE à Pierrelaye (95480) : couverture, zinguerie, charpente, isolation, ravalement et entretien de toiture industrielle. Devis gratuit : 01 85 53 77 84.',
    h1: 'Couvreur, charpentier et entretien toiture industrielle à Pierrelaye',
    targetKeywords: ['couvreur Pierrelaye', 'entretien toiture industrielle 95', 'zinguerie Pierrelaye'],
    heroIntro:
      'ETS LEFEVRE accompagne les particuliers et les entreprises de Pierrelaye pour tous travaux de couverture, zinguerie, charpente, ravalement et entretien de toitures industrielles.',
    localContextTitle: 'Particuliers et bâtiments d’activité sur le secteur de Pierrelaye',
    localContextBody:
      'À la croisée des zones résidentielles et de grands pôles d’activité du Val-d’Oise, Pierrelaye regroupe aussi bien des maisons individuelles que des locaux industriels nécessitant un suivi régulier de leurs toitures bac acier et évacuations.',
    housingTypes: 'Pavillons résidentiels, maisons de ville, entrepôts et locaux professionnels.',
    neighborhoods: ['Centre-ville', 'Zone d’activité', 'Limite Beauchamp', 'Secteur Gare'],
    priorityServices: [
      {
        title: 'Entretien de toiture industrielle',
        detail: 'Nettoyage adapté, contrôle bac acier, lanterneaux et évacuations pluviales.',
        targetRoute: '/travaux-facade',
      },
      {
        title: 'Couverture et réparation de toiture',
        detail: 'Entretien, remplacement de tuiles, rives et recherche d’infiltrations.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Zinguerie et charpente',
        detail: 'Gouttières, chéneaux, traitement du bois et rénovation de charpente.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Isolation et ravalement',
        detail: 'Isolation thermique sous toiture, fissures, enduit et peinture extérieure.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Entretien préventif de toiture industrielle à Pierrelaye',
      description:
        'Contrôle d’étanchéité, nettoyage adapté et vérification des lanterneaux et évacuations sur un bâtiment professionnel.',
      image: IMAGES.industrielle,
      imageAlt: 'Entretien de toiture industrielle bac acier à Pierrelaye',
    },
    faqs: [
      {
        question: 'Entretenez-vous les toitures professionnelles et industrielles à Pierrelaye ?',
        answer:
          'Oui, ETS LEFEVRE propose l’entretien de toitures industrielles en tenant compte des matériaux et de l’environnement du bâtiment.',
      },
      {
        question: 'Réalisez-vous aussi les travaux chez les particuliers ?',
        answer:
          'Oui : couverture, zinguerie, charpente, isolation thermique et ravalement de façade.',
      },
      {
        question: 'Quel numéro appeler ?',
        answer:
          'Appelez directement le 01 85 53 77 84 du lundi au samedi de 08h00 à 20h00.',
      },
    ],
    nearbySlugs: ['herblay-sur-seine', 'beauchamp', 'montigny-les-cormeilles', 'conflans-sainte-honorine'],
    mapPos: { x: 185, y: 120 },
  },
  {
    slug: 'beauchamp',
    route: '/couvreur-beauchamp',
    name: 'Beauchamp',
    postalCode: '95250',
    department: "Val-d'Oise (95)",
    distanceFromBase: '7 km d’Herblay',
    driveTime: '13 min',
    seoTitle: 'Couvreur à Beauchamp (95250) – Isolation & Toiture | ETS LEFEVRE',
    metaDescription:
      'Couvreur et charpentier à Beauchamp (95250) : toiture, isolation thermique, zinguerie, charpente et ravalement de façade. Devis gratuit : 01 85 53 77 84.',
    h1: 'Couvreur, charpentier et isolation de toiture à Beauchamp (95250)',
    targetKeywords: ['couvreur Beauchamp', 'isolation toiture 95', 'charpentier Beauchamp'],
    heroIntro:
      'ETS LEFEVRE intervient à Beauchamp pour la rénovation de toiture, la zinguerie, la charpente, l’isolation thermique sous rampant et le ravalement de façade.',
    localContextTitle: 'Confort thermique et entretien des pavillons arborés de Beauchamp',
    localContextBody:
      'Beauchamp se caractérise par un tissu pavillonnaire dense et arboré où l’entretien des couvertures, l’étanchéité des gouttières et l’isolation de toiture jouent un rôle clé dans le confort quotidien.',
    housingTypes: 'Pavillons des années 30 à 90, maisons familiales boisées et résidences.',
    neighborhoods: ['Centre-ville', 'Secteur Gare', 'Les Coteaux', 'Limite Taverny / Pierrelaye'],
    priorityServices: [
      {
        title: 'Isolation thermique de toiture',
        detail: 'Amélioration du confort thermique en lien direct avec la rénovation du toit.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Couverture et nettoyage',
        detail: 'Remplacement de tuiles, entretien des versants et reprise d’étanchéité.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Charpente et zinguerie',
        detail: 'Diagnostic bois, gouttières, chéneaux et habillage de cheminée.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement et peinture',
        detail: 'Traitement des fissures, enduit/crépi et peinture extérieure.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Isolation thermique sous rampant à Beauchamp',
      description:
        'Pose d’isolant entre chevrons et membrane pare-vapeur continue pour réduire les pertes thermiques par la toiture.',
      image: IMAGES.isolation,
      imageAlt: 'Isolation thermique sous toiture à Beauchamp 95250',
    },
    faqs: [
      {
        question: 'Proposez-vous l’isolation thermique en même temps que la toiture ?',
        answer:
          'Oui, l’isolation thermique liée aux travaux de toiture fait partie des prestations présentées par ETS LEFEVRE.',
      },
      {
        question: 'Faites-vous le diagnostic de charpente à Beauchamp ?',
        answer:
          'Oui, nous assurons le diagnostic, l’entretien, le traitement du bois et la rénovation de charpente.',
      },
      {
        question: 'Le devis est-il gratuit ?',
        answer:
          'Oui, sur simple demande au 01 85 53 77 84 ou via le formulaire.',
      },
    ],
    nearbySlugs: ['taverny', 'pierrelaye', 'montigny-les-cormeilles', 'herblay-sur-seine'],
    mapPos: { x: 265, y: 105 },
  },
  {
    slug: 'montigny-les-cormeilles',
    route: '/couvreur-montigny-les-cormeilles',
    name: 'Montigny-lès-Cormeilles',
    postalCode: '95370',
    department: "Val-d'Oise (95)",
    distanceFromBase: '4 km d’Herblay',
    driveTime: '9 min',
    seoTitle: 'Couvreur Montigny-lès-Cormeilles (95370) | ETS LEFEVRE',
    metaDescription:
      'Couvreur zingueur à Montigny-lès-Cormeilles (95370) : toiture, réparation, gouttières, charpente, isolation et ravalement. Devis gratuit : 01 85 53 77 84.',
    h1: 'Couvreur-zingueur et façadier à Montigny-lès-Cormeilles (95370)',
    targetKeywords: ['couvreur Montigny-lès-Cormeilles', 'réparation toiture 95', 'ravalement 95'],
    heroIntro:
      'Immédiatement voisine d’Herblay-sur-Seine, Montigny-lès-Cormeilles bénéficie d’une proximité directe avec ETS LEFEVRE pour la couverture, la zinguerie, la charpente, l’isolation et le ravalement.',
    localContextTitle: 'Proximité immédiate pour vos travaux de toit et façade',
    localContextBody:
      'Du village ancien aux secteurs résidentiels et axes commerciaux, nous adaptons nos interventions aux matériaux en place afin d’assurer une étanchéité fiable et des finitions propres.',
    housingTypes: 'Maisons anciennes, pavillons individuels et locaux d’activité.',
    neighborhoods: ['Le Village', 'Les Frances', 'Les Sources', 'Axe Gare'],
    priorityServices: [
      {
        title: 'Couverture et réparation',
        detail: 'Entretien, nettoyage, remplacement de tuiles et éléments de couverture.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Zinguerie et gouttières',
        detail: 'Évacuation des eaux pluviales, chéneaux et habillage de cheminée.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Charpente et isolation',
        detail: 'Diagnostic bois, traitement et isolation thermique sous toiture.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement et toiture industrielle',
        detail: 'Fissures, enduit/crépi, peinture extérieure et bâtiments pro.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Rénovation de couverture et rives à Montigny-lès-Cormeilles',
      description:
        'Contrôle et réfection des tuiles plates, reprise des points singuliers et nettoyage complet du versant.',
      image: IMAGES.tileRoof,
      imageAlt: 'Travaux de couverture en tuiles à Montigny-lès-Cormeilles',
    },
    faqs: [
      {
        question: 'Quels délais pour venir voir ma toiture à Montigny-lès-Cormeilles ?',
        answer:
          'Le déplacement est annoncé sous 48 heures selon disponibilité réelle au 01 85 53 77 84.',
      },
      {
        question: 'Proposez-vous un devis écrit gratuit ?',
        answer:
          'Oui, chaque intervention fait l’objet d’un devis gratuit détaillé.',
      },
      {
        question: 'Faites-vous aussi le ravalement de façade ?',
        answer:
          'Oui, réparation de fissures, enduit/crépi et peinture extérieure.',
      },
    ],
    nearbySlugs: ['herblay-sur-seine', 'cormeilles-en-parisis', 'franconville', 'beauchamp'],
    mapPos: { x: 318, y: 178 },
  },
  {
    slug: 'conflans-sainte-honorine',
    route: '/couvreur-conflans-sainte-honorine',
    name: 'Conflans-Sainte-Honorine',
    postalCode: '78700',
    department: 'Yvelines (78)',
    distanceFromBase: '6 km d’Herblay',
    driveTime: '12 min',
    seoTitle: 'Couvreur Conflans-Sainte-Honorine (78700) | ETS LEFEVRE',
    metaDescription:
      'ETS LEFEVRE à Conflans-Sainte-Honorine (78700) : couverture, zinguerie, gouttières, habillage de cheminée, charpente et ravalement. Devis : 01 85 53 77 84.',
    h1: 'Couvreur, charpentier et zingueur à Conflans-Sainte-Honorine (78700)',
    targetKeywords: ['couvreur Conflans-Sainte-Honorine', 'zinguerie Conflans', 'gouttières 78'],
    heroIntro:
      'Juste à l’ouest d’Herblay-sur-Seine le long de la Seine, Conflans-Sainte-Honorine fait partie du secteur proche couvert par ETS LEFEVRE pour vos travaux de toiture, zinguerie et façade.',
    localContextTitle: 'Un soin particulier pour les toitures des bords de Seine',
    localContextBody:
      'L’humidité de la confluence Seine-Oise expose les souches de cheminée, abergements, gouttières et enduits de façade aux infiltrations et salissures. Nous soignons particulièrement la zinguerie et l’étanchéité.',
    housingTypes: 'Maisons anciennes du bord de Seine, meulières, pavillons et petits collectifs.',
    neighborhoods: ['Vieux Conflans', 'Fin d’Oise', 'Chennevières', 'Les Terrasses'],
    priorityServices: [
      {
        title: 'Zinguerie et habillage de cheminée',
        detail: 'Abergements zinc, gouttières, chéneaux et évacuation des eaux pluviales.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Couverture et réparation',
        detail: 'Remplacement de tuiles, ardoises, rives et entretien de toiture.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Charpente et isolation',
        detail: 'Diagnostic bois, rénovation et isolation thermique liée au toit.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement et fissures',
        detail: 'Reprise d’infiltrations latérales, enduit/crépi et peinture extérieure.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Abergement de cheminée zinc et gouttière à Conflans-Sainte-Honorine',
      description:
        'Façonnage et pose d’un habillage zinc autour d’une cheminée en brique et raccordement propre à la gouttière demi-ronde.',
      image: IMAGES.zinguerie,
      imageAlt: 'Travaux de zinguerie sur cheminée à Conflans-Sainte-Honorine',
    },
    faqs: [
      {
        question: 'Intervenez-vous bien dans les Yvelines à Conflans-Sainte-Honorine ?',
        answer:
          'Oui, Conflans-Sainte-Honorine est directement limitrophe d’Herblay-sur-Seine. Confirmez votre adresse au 01 85 53 77 84.',
      },
      {
        question: 'Réparez-vous les fuites autour des cheminées ?',
        answer:
          'Oui, nous réalisons l’habillage et l’abergement en zinc des souches de cheminée et le contrôle des jonctions sensibles.',
      },
      {
        question: 'Quels sont vos horaires ?',
        answer:
          'Du lundi au samedi de 08h00 à 20h00.',
      },
    ],
    nearbySlugs: ['herblay-sur-seine', 'pierrelaye', 'beauchamp', 'montigny-les-cormeilles'],
    mapPos: { x: 112, y: 235 },
  },
  {
    slug: 'taverny',
    route: '/couvreur-taverny',
    name: 'Taverny',
    postalCode: '95150',
    department: "Val-d'Oise (95)",
    distanceFromBase: '9 km d’Herblay',
    driveTime: '15 min',
    seoTitle: 'Charpentier & Couvreur à Taverny (95150) | ETS LEFEVRE',
    metaDescription:
      'ETS LEFEVRE à Taverny (95150) : charpente, traitement du bois, lucarnes, couverture, zinguerie, isolation et ravalement. Devis gratuit : 01 85 53 77 84.',
    h1: 'Charpentier, couvreur et zingueur à Taverny (95150)',
    targetKeywords: ['charpentier Taverny', 'couvreur Taverny', 'rénovation charpente 95'],
    heroIntro:
      'Pour un diagnostic de charpente, un traitement du bois, la pose de fenêtres de toit ou une rénovation complète de couverture à Taverny, ETS LEFEVRE est à votre écoute.',
    localContextTitle: 'Charpentes bois et toitures pentues autour de la forêt de Montmorency',
    localContextBody:
      'Dans le secteur arboré de Taverny, les maisons anciennes et pavillons nécessitent une attention régulière sur les pièces de charpente, l’étanchéité des lucarnes et la propreté des couvertures.',
    housingTypes: 'Maisons anciennes, meulières, pavillons sur terrain boisé et résidences.',
    neighborhoods: ['Vieux Taverny', 'Les Lignières', 'Mairie', 'Lisière de Montmorency'],
    priorityServices: [
      {
        title: 'Charpente et traitement du bois',
        detail: 'Diagnostic, entretien, renforcement et rénovation de charpente traditionnelle.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Couverture et zinguerie',
        detail: 'Entretien, réparation, tuiles, gouttières et évacuations pluviales.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Isolation thermique',
        detail: 'Solutions d’isolation liées aux travaux de toiture.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement de façade',
        detail: 'Fissures, infiltrations, enduit/crépi et peinture extérieure.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Rénovation de charpente bois et lucarnes à Taverny',
      description:
        'Reprise et traitement des éléments de charpente traditionnelle avec apport de lumière naturelle par ouvertures de toit.',
      image: IMAGES.charpente,
      imageAlt: 'Rénovation de charpente bois à Taverny 95150',
    },
    faqs: [
      {
        question: 'Réalisez-vous des diagnostics de charpente à Taverny ?',
        answer:
          'Oui, ETS LEFEVRE assure le diagnostic, l’entretien, le traitement du bois et la rénovation de charpente.',
      },
      {
        question: 'Intervenez-vous pour les fenêtres de toit ou lucarnes ?',
        answer:
          'Oui, l’étude de pose de fenêtre de toit ou lucarne est évoquée avec vous lors de la visite technique.',
      },
      {
        question: 'Comment prendre rendez-vous ?',
        answer:
          'Appelez le 01 85 53 77 84 ou envoyez votre demande par formulaire.',
      },
    ],
    nearbySlugs: ['beauchamp', 'franconville', 'pierrelaye', 'herblay-sur-seine'],
    mapPos: { x: 328, y: 80 },
  },
  {
    slug: 'franconville',
    route: '/couvreur-franconville',
    name: 'Franconville',
    postalCode: '95130',
    department: "Val-d'Oise (95)",
    distanceFromBase: '8 km d’Herblay',
    driveTime: '14 min',
    seoTitle: 'Couvreur & Ravalement Franconville (95130) | ETS LEFEVRE',
    metaDescription:
      'ETS LEFEVRE à Franconville (95130) : ravalement de façade, couverture, zinguerie, charpente et isolation thermique. Devis gratuit : 01 85 53 77 84.',
    h1: 'Couvreur et ravalement de façade à Franconville (95130)',
    targetKeywords: ['couvreur Franconville', 'ravalement façade Franconville', 'enduit façade 95'],
    heroIntro:
      'À proximité immédiate de Montigny et Cormeilles, Franconville fait partie du bassin couvert par ETS LEFEVRE pour vos travaux de couverture, zinguerie, charpente, isolation et ravalement de façade.',
    localContextTitle: 'Protéger et valoriser l’enveloppe extérieure à Franconville',
    localContextBody:
      'Qu’il s’agisse de réparer des fissures en façade, de refaire un enduit/crépi ou d’assurer l’étanchéité d’une couverture et de ses gouttières, nous proposons un accompagnement unique et soigné.',
    housingTypes: 'Pavillons familiaux, maisons mitoyennes, bâtiments résidentiels et professionnels.',
    neighborhoods: ['Centre-ville', 'L’Épine Guyon', 'Le Stade', 'Limite Montigny / Ermont'],
    priorityServices: [
      {
        title: 'Ravalement, enduit et peinture',
        detail: 'Traitement des fissures, infiltrations, enduit/crépi et peinture extérieure.',
        targetRoute: '/travaux-facade',
      },
      {
        title: 'Couverture et toiture',
        detail: 'Entretien, nettoyage, réparation et remplacement des éléments de couverture.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Zinguerie et gouttières',
        detail: 'Chéneaux, descentes d’eaux pluviales et habillage de cheminée.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Charpente et isolation',
        detail: 'Diagnostic bois, rénovation et isolation thermique sous toiture.',
        targetRoute: '/couverture-toiture',
      },
    ],
    localProject: {
      title: 'Ravalement de façade en enduit clair à Franconville',
      description:
        'Préparation des supports, traitement des fissures et enduit minéral crème harmonisé aux volets gris ardoise.',
      image: IMAGES.facade,
      imageAlt: 'Ravalement de façade à Franconville 95130',
    },
    faqs: [
      {
        question: 'Puis-je combiner ravalement et rénovation de gouttières à Franconville ?',
        answer:
          'Oui, regrouper façade et zinguerie permet d’éviter les coulures et d’assurer une protection cohérente des murs.',
      },
      {
        question: 'Le déplacement est-il rapide ?',
        answer:
          'Le déplacement est annoncé sous 48 heures selon disponibilité.',
      },
      {
        question: 'Quels sont vos coordonnées ?',
        answer:
          '01 85 53 77 84 · couvreurlefevre@gmail.com (du lundi au samedi de 8h00 à 20h00).',
      },
    ],
    nearbySlugs: ['montigny-les-cormeilles', 'cormeilles-en-parisis', 'taverny', 'herblay-sur-seine'],
    mapPos: { x: 422, y: 158 },
  },
];

export function getCityByRoute(route: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.route === route);
}

export function getCityBySlug(slug: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.slug === slug);
}
