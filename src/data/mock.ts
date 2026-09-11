import { Project, Service, BlogPost, Testimonial, ClientPartner, Formation } from '@/types';

export const AGENCY_INFO = {
  name: 'BAOL UP GRAPHIC',
  tagline: 'Donnez vie à votre image. Faites grandir votre impact.',
  shortBio: 'Agence créative sénégalaise spécialisée en Branding, Identité visuelle, Infographie, Web Design, Packaging et Motion Design.',
  location: 'Touba — Dakar, Sénégal',
  email: 'contact@baolupgraphic.sn',
  phone: '+221 77 000 00 00',
  whatsapp: '+221770000000',
  year: '2026',
  stats: [
    { value: '100+', label: 'Projets d’envergure livrés' },
    { value: '50+', label: 'Marques et leaders accompagnés' },
    { value: '10+', label: 'Secteurs d’activité stratégiques' },
    { value: '100%', label: 'Créativité & impact mesurable' }
  ]
};

export const SERVICES_DATA: Service[] = [
  {
    id: 'branding',
    number: '01',
    title: 'Branding & Identité visuelle',
    subtitle: 'L’âme et la signature visuelle mémorable de votre marque.',
    description: 'Nous concevons des identités visuelles intemporelles et puissantes qui installent immédiatement votre autorité sur le marché national et international.',
    deliverables: ['Logo & Déclinaisons', 'Charte graphique complète', 'Direction artistique', 'Identité de marque', 'Brand Guidelines'],
    features: ['Étude sémiologique & univers de marque', 'Typographie et palette de couleurs exclusives', 'Fichiers vectoriels pour tous supports'],
    previewImage: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'design-graphique',
    number: '02',
    title: 'Design graphique & Infographie',
    subtitle: 'Des visuels percutants qui captivent et déclenchent l’adhésion.',
    description: 'Du support institutionnel au document promotionnel haut de gamme, nos créations subliment vos messages avec clarté et impact esthétique.',
    deliverables: ['Affiches & Campagnes', 'Flyers & Dépliants', 'Brochures institutionnelles', 'Rapports annuels', 'Communication événementielle'],
    features: ['Direction d’art sur-mesure', 'Mise en page éditoriale rigoureuse', 'Prêt pour l’impression haute définition'],
    previewImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'packaging',
    number: '03',
    title: 'Packaging & Impression',
    subtitle: 'Faites de vos produits de véritables objets de désir en rayon.',
    description: 'Conception de packagings sensoriels, étiquettes premium et supervision de chaîne d’impression pour valoriser le savoir-faire local et industriel.',
    deliverables: ['Packaging produit', 'Étiquettes alimentaires & cosmétiques', 'Boîtes & Coffrets luxe', 'Supports imprimés', 'Mockups 3D réalistes'],
    features: ['Conformité aux normes d’emballage', 'Finitions spéciales (dorure, vernis sélectif)', 'Fichiers d’imprimerie calibrés CMJN'],
    previewImage: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'web-digital',
    number: '04',
    title: 'Web & Digital UI/UX',
    subtitle: 'Des plateformes digitales ultra-rapides, élégantes et orientées conversion.',
    description: 'Création de sites web vitrines d’élite, boutiques e-commerce et applications interactives au pixel près, pensés pour transformer les visiteurs en clients.',
    deliverables: ['Site vitrine haut de gamme', 'Site corporate & institutionnel', 'Landing pages à fort taux de conversion', 'E-commerce moderne', 'UI/UX Design sur Figma', 'Applications web dynamiques'],
    features: ['Expérience mobile fluide & responsive', 'Performances de chargement ultra-rapides', 'Optimisation SEO naturel au Sénégal & Monde'],
    previewImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'communication-digitale',
    number: '05',
    title: 'Communication digitale & Social Media',
    subtitle: 'Fédérez votre audience et devenez incontournable sur les réseaux.',
    description: 'Stratégie de contenu visuel, grille éditoriale Instagram/LinkedIn/TikTok et visuels publicitaires conçus pour engager durablement.',
    deliverables: ['Social media design', 'Campagnes publicitaires digitales', 'Création de contenu régulier', 'Bannières & Stories animées'],
    features: ['Templates personnalisés & modulables', 'Identité visuelle cohérente multi-canaux', 'Optimisation des taux d’engagement'],
    previewImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'photo-video',
    number: '06',
    title: 'Photo, Vidéo & Motion Design',
    subtitle: 'L’art du mouvement et de l’image vivante au service de votre notoriété.',
    description: 'Production audiovisuelle, shooting corporate et animations en motion design captivantes pour donner du relief cinématographique à votre storytelling.',
    deliverables: ['Shooting photo produits & portraits', 'Retouche d’art photographique', 'Motion Design 2D/3D', 'Publicités vidéo pour réseaux', 'Vidéos de présentation d’entreprise'],
    features: ['Qualité cinématographique 4K', 'Animation dynamique de logos', 'Sound design et montage rythmé'],
    previewImage: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop'
  }
];

export const PROJECTS_DATA: Project[] = [
  // 1. SALIXATE CAFÉ (Packaging & Branding - Majeur 8 cols)
  {
    id: 'salixate-cafe-touba',
    title: 'SALIXATE CAFÉ',
    slug: 'salixate-cafe-touba',
    client: 'Salixate Agro-Industries',
    category: 'Packaging',
    year: '2026',
    excerpt: 'Packaging d’exception et identité de marque pour le café traditionnel de Touba revisité en produit gourmet international.',
    description: 'Mise en valeur d’un patrimoine gustatif sénégalais à travers un packaging or et noir mat haut de gamme destiné aux boutiques fines et à l’exportation.',
    challenge: 'Casser les codes du conditionnement artisanal habituel pour hisser le Café Touba au rang des cafés de spécialité mondiaux.',
    solution: 'Création d’étiquettes gravées avec finitions vernis sélectif, rehaussées de motifs géométriques mandingues et arabesques modernisées.',
    artDirection: 'Noir ébène, dorure à chaud, typographie d’art raffinée et textures de papier kraft noble.',
    results: 'Distribution réussie dans 14 supermarchés de premier rang et 3 boutiques d’aéroports internationaux.',
    coverImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=1200&auto=format&fit=crop'
    ],
    mockupImages: ['Pouch packaging', 'Tin can collection', 'Point of sale displays'],
    featured: true,
    tags: ['Packaging', 'Branding', 'Agroalimentaire', 'Luxe'],
    colSpan: 'md:col-span-8',
    aspect: 'aspect-16/10',
    nextSlug: 'joy-parfum',
    nextTitle: 'JOY PARFUM'
  },

  // 2. JOY PARFUM (Carré 4 cols - Réel crop)
  {
    id: 'joy-parfum',
    title: 'JOY PARFUM DE LUXE',
    slug: 'joy-parfum',
    client: 'Joy Fragrance & Cosmetics',
    category: 'Packaging',
    year: '2026',
    excerpt: 'Direction artistique, rendu packaging et mise en scène produit pour le lancement d’une fragrance florale premium.',
    description: 'Campagne de lancement cosmétique célébrant la volupté et la fraîcheur féminine à travers une direction artistique rose satiné ultra-lumineuse.',
    challenge: 'Créer un univers visuel onirique évoquant instantanément le luxe et la distinction pour une clientèle exigeante.',
    solution: 'Composition tridimensionnelle avec drapés de soie, flacon géométrique sculpté et typographie épurée.',
    artDirection: 'Rose poudré, reflets nacrés, typographie sans empattements haute couture.',
    results: 'Rupture de stock sur la première série de 5 000 flacons dès la deuxième semaine de commercialisation.',
    coverImage: '/projects/crops/joy-parfum.png',
    gallery: ['/projects/crops/joy-parfum.png'],
    mockupImages: ['Parfum bottle mockup', 'Store counter display'],
    featured: true,
    tags: ['Packaging', 'Cosmétique', 'Direction Artistique'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'guidan-aski-salon-coiffure',
    nextTitle: 'GUIDAN ASKI'
  },

  // 3. GUIDAN ASKI SALON (Bannière Paysage 8 cols - Réel crop)
  {
    id: 'guidan-aski-salon-coiffure',
    title: 'GUIDAN ASKI — SALON & SPA PRESTIGE',
    slug: 'guidan-aski-salon-coiffure',
    client: 'Guidan Aski Prestige Care',
    category: 'Print',
    year: '2026',
    excerpt: 'Enseigne grand format, charte d’atelier et signalétique événementielle pour un complexe de soins masculins et bien-être.',
    description: 'Création d’un panneau publicitaire monumental combinant photographie haute résolution, offre de services compartimentée et visibilité routière immédiate.',
    challenge: 'Présenter 7 prestations distinctes (Coiffure, Soins, Manucure, Parfums, Montres) sans saturer l’espace visuel.',
    solution: 'Organisation en rubans colorés contrastés orange et rouge vif avec lettrage noir ultra-percutant et photos de styles réels.',
    artDirection: 'Orange ambré, blanc pur, lettrage XXL et contrastes d’ombre portée.',
    results: 'Augmentation de 60% de la fréquentation du salon dès l’installation de la nouvelle enseigne.',
    coverImage: '/projects/crops/guidan-aski-salon-coiffure.png',
    gallery: ['/projects/crops/guidan-aski-salon-coiffure.png'],
    mockupImages: ['Facade signage mockup', 'Flyer service menu'],
    featured: true,
    tags: ['Print', 'Affiches', 'Signalétique', 'Enseigne'],
    colSpan: 'md:col-span-8',
    aspect: 'aspect-21/9',
    nextSlug: 'piment-assaisonne',
    nextTitle: 'PIMENT ASSAISONNÉ'
  },

  // 4. PIMENT ASSAISONNÉ (Packaging agroalimentaire - Carré 4 cols - Réel crop)
  {
    id: 'piment-assaisonne',
    title: 'PIMENT ASSAISONNÉ SANS BOUILLON',
    slug: 'piment-assaisonne',
    client: 'Saveurs du Terroir Sénégal',
    category: 'Packaging',
    year: '2026',
    excerpt: 'Packaging étiquette bocal et charte produit saine pour une gamme d’assaisonnements 100% naturels.',
    description: 'Valorisation des épices authentiques sénégalaises avec une étiquette produit moderne, lisible et conforme aux normes agroalimentaires.',
    challenge: 'Mettre en valeur le caractère sain « sans bouillon chimique » tout en affirmant un positionnement culinaire gourmand et attractif.',
    solution: 'Code couleur rouge piment profond et jaune doré, hiérarchisation nette des ingrédients et typographie d’impact.',
    artDirection: 'Rouge carmin, jaune safran, pictogrammes d’ingrédients naturels.',
    results: 'Référencement rapide dans les épiceries fines de Dakar et Touba (+80% de ventes au lancement).',
    coverImage: '/projects/crops/piment-assaisonne.png',
    gallery: ['/projects/crops/piment-assaisonne.png'],
    mockupImages: ['Jar label layout', 'Promo bundle pack'],
    featured: true,
    tags: ['Packaging', 'Print', 'Agroalimentaire'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'ahlame-shop-paiement',
    nextTitle: 'AHLAME SHOP'
  },

  // 5. AHLAME SHOP (Réseaux Sociaux 6 cols - Réel crop)
  {
    id: 'ahlame-shop-paiement',
    title: 'AHLAME SHOP — PAIEMENTS DIGITAUX',
    slug: 'ahlame-shop-paiement',
    client: 'Ahlame Modest Fashion',
    category: 'Réseaux sociaux',
    year: '2026',
    excerpt: 'Visuels de conversion social media intégrant les passerelles de paiement mobile et bancaire (Wave, Orange Money, Visa, Mastercard).',
    description: 'Campagne Instagram et WhatsApp visant à rassurer la clientèle sur la simplicité et la sécurité des paiements multicanaux.',
    challenge: 'Associer l’élégance d’une boutique de mode féminine avec des logos techniques de banques sans dénaturer le charme de la marque.',
    solution: 'Cadrage portrait chaleureux d’une cliente souriante avec smartphone, pastilles de badges bancaires épurées.',
    artDirection: 'Rouge cardinal, or sable, fond clair et photographie lumineuse.',
    results: 'Doublement des commandes réglées par mobile money dès les 48 premières heures de diffusion.',
    coverImage: '/projects/crops/ahlame-shop-paiement.png',
    gallery: ['/projects/crops/ahlame-shop-paiement.png'],
    mockupImages: ['Instagram post carousel', 'WhatsApp status banner'],
    featured: false,
    tags: ['Réseaux sociaux', 'Campagne Digitale', 'E-commerce'],
    colSpan: 'md:col-span-6',
    aspect: 'aspect-square',
    nextSlug: 'lap-street-dance-talent',
    nextTitle: 'LAP STREET DANCE'
  },

  // 6. LAP STREET DANCE TALENT (Affiche événementielle 6 cols - Réel crop)
  {
    id: 'lap-street-dance-talent',
    title: 'LAP STREET DANCE TALENT SHOW',
    slug: 'lap-street-dance-talent',
    client: 'LAP Event Productions',
    category: 'Affiches',
    year: '2025',
    excerpt: 'Affiche événementielle explosive pour le plus grand concours de danses urbaines d’Afrique de l’Ouest.',
    description: 'Conception graphique à haute intensité visuelle avec jeux de lumière néon, effets de projection de billets et composition dynamique.',
    challenge: 'Créer une affiche spectaculaire qui galvanise la jeunesse et transmette l’adrénaline de la compétition dès le premier regard.',
    solution: 'Pose centrale saisissante, lettrages street-art agressifs et encarts bien distincts pour les dotations financières et les billets.',
    artDirection: 'Jaune or électrique, rouge flamme, texture de mur urbain et étincelles.',
    results: 'Plus de 3 000 spectateurs réunis et une viralité record sur TikTok et Facebook.',
    coverImage: '/projects/crops/lap-street-dance-talent.png',
    gallery: ['/projects/crops/lap-street-dance-talent.png'],
    mockupImages: ['Urban street poster wall', 'Social media ticket flyer'],
    featured: true,
    tags: ['Affiches', 'Événementiel', 'Culture & Danse'],
    colSpan: 'md:col-span-6',
    aspect: 'aspect-16/10',
    nextSlug: 'cremiere-du-sahel-pot',
    nextTitle: 'CRÉMIÈRE DU SAHEL'
  },

  // 7. CRÉMIÈRE DU SAHEL (Packaging Produits Laitiers 4 cols - Réel crop)
  {
    id: 'cremiere-du-sahel-pot',
    title: 'CRÉMIÈRE DU SAHEL — LAIT CAILLÉ',
    slug: 'cremiere-du-sahel-pot',
    client: 'La Crémière du Sahel SARL',
    category: 'Packaging',
    year: '2026',
    excerpt: 'Design d’emballages pour pots et seaux de lait caillé au coco et yaourts artisanaux pasteurisés.',
    description: 'Refonte de l’identité packaging pour valoriser la fraîcheur du terroir sahélien et l’onctuosité des recettes traditionnelles.',
    challenge: 'Garantir une étiquette résistante à l’humidité et à la chaîne du froid avec un design frais et rassurant pour les familles.',
    solution: 'Vert prairie rafraîchissant, typographie ondulée rappelant la crème fraîche et mise en valeur des noix de coco naturelles.',
    artDirection: 'Vert émeraude pastoral, blanc crème, lettrage gourmand.',
    results: '+120% de part de marché dans les rayons frais des moyennes et grandes surfaces.',
    coverImage: '/projects/crops/cremiere-du-sahel-pot.png',
    gallery: ['/projects/crops/cremiere-du-sahel-pot.png'],
    mockupImages: ['Yogurt tub 3D render', 'Supermarket shelf layout'],
    featured: false,
    tags: ['Packaging', 'Agroalimentaire', 'Frais & Terroir'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'canette-energy-drink',
    nextTitle: 'CANETTE ENERGY DRINK'
  },

  // 8. CANETTE ENERGY DRINK (Packaging 4 cols - Réel crop)
  {
    id: 'canette-energy-drink',
    title: 'DAFIKA ENERGY DRINK — 3D CANETTE',
    slug: 'canette-energy-drink',
    client: 'Dafika Beverages',
    category: 'Packaging',
    year: '2026',
    excerpt: 'Design graphique et modélisation 3D d’une canette aluminium slim pour boisson énergisante premium.',
    description: 'Une esthétique brute, féline et dynamique conçue pour s’imposer instantanément face aux marques internationales de boissons gazeuses.',
    challenge: 'Créer un impact visuel foudroyant en rayon et en station-service auprès des conducteurs et sportifs.',
    solution: 'Typographie angulaire musclée, noir mat et touches métalliques or et argent avec vernis tactile.',
    artDirection: 'Noir carbone, or flamboyant, typographie dynamique aérodynamique.',
    results: 'Lancement réussi avec plus de 200 000 canettes distribuées au premier semestre.',
    coverImage: '/projects/crops/canette-energy-drink.png',
    gallery: ['/projects/crops/canette-energy-drink.png'],
    mockupImages: ['Canette 3D condensation mockup', 'Pack 6 canettes packaging'],
    featured: false,
    tags: ['Packaging', 'Boisson', '3D Design'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'kollo-hangars-construction',
    nextTitle: 'KOLLO CONSTRUCTION'
  },

  // 9. KOLLO CONSTRUCTION (Affiche BTP 4 cols - Réel crop)
  {
    id: 'kollo-hangars-construction',
    title: 'KOLLO — CONSTRUCTION INDUSTRIELLE',
    slug: 'kollo-hangars-construction',
    client: 'Kollo BTP & Charpentes Métalliques',
    category: 'Affiches',
    year: '2025',
    excerpt: 'Campagne de prospection B2B et affiche technique pour constructeur d’entrepôts industriels de haute qualité.',
    description: 'Une présentation rassurante et professionnelle ciblant les industriels, importateurs et logisticiens en quête de hangars sur-mesure.',
    challenge: 'Traduire la rigueur d’ingénierie et la solidité des structures métalliques à travers une composition accessible et percutante.',
    solution: 'Mise en avant d’un ingénieur équipé, galerie de réalisations d’entrepôts et numéros de contact très lisibles.',
    artDirection: 'Jaune industriel, noir de sécurité, perspective architecturale nette.',
    results: 'Génération de 18 nouveaux chantiers industriels d’envergure signés au Sénégal.',
    coverImage: '/projects/crops/kollo-hangars-construction.png',
    gallery: ['/projects/crops/kollo-hangars-construction.png'],
    mockupImages: ['B2B Flyer design', 'Jobsite banner mockup'],
    featured: false,
    tags: ['Affiches', 'BTP', 'Industrie & Ingénierie'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'setrans',
    nextTitle: 'SETRANS'
  },

  // 10. SETRANS LOGISTICS (Grand Projet Identité Visuelle 8 cols)
  {
    id: 'setrans',
    title: 'SETRANS LOGISTICS GROUP',
    slug: 'setrans',
    client: 'Société d’Équipement et Transport Sénégal',
    category: 'Identité visuelle',
    year: '2025',
    excerpt: 'Identité institutionnelle moderne pour un acteur logistique stratégique en Afrique de l’Ouest.',
    description: 'Une refonte complète de marque incarnant la solidité, la vitesse et la dimension panafricaine des flux de transport de marchandises.',
    challenge: 'Moderniser une identité vieillissante sans perdre l’héritage historique et la confiance institutionnelle acquise auprès des grands comptes industriels.',
    solution: 'Création d’un symbole dynamique alliant aérodynamisme et rigueur géométrique, complété par une charte typographique moderne et des applications sur flotte de véhicules.',
    artDirection: 'Bleu cobalt profond, argent et accent vert menthe symbolisant l’énergie logistique.',
    results: '+65% de perception de marque positive auprès des partenaires et adoption unanime du nouveau branding sur l’ensemble du territoire.',
    coverImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop'
    ],
    mockupImages: ['Stationery mockups', 'Vehicle fleet livery', 'Corporate identity manual'],
    featured: true,
    tags: ['Identité visuelle', 'Branding', 'Direction Artistique', 'Logistique'],
    colSpan: 'md:col-span-8',
    aspect: 'aspect-16/10',
    nextSlug: 'gda-architect',
    nextTitle: 'GDA ARCHITECT'
  },

  // 11. GDA ARCHITECT (Web Design 4 cols)
  {
    id: 'gda-architect',
    title: 'GDA ARCHITECT — STUDIO DIGITAL',
    slug: 'gda-architect',
    client: 'Cabinet Golby Diop Architectes',
    category: 'Web Design',
    year: '2026',
    excerpt: 'Plateforme web immersive et portfolio digital pour un cabinet d’architecture contemporaine de prestige.',
    description: 'Un site web d’une pureté architecturale totale, alliant minimalisme éditorial, grilles asymétriques et mise en valeur des volumes spatiaux.',
    challenge: 'Concevoir une interface web aussi rigoureuse et poétique que les édifices signés par le cabinet.',
    solution: 'Expérience plein écran, micro-animations ultra-lentes, typographies de caractère et navigation fluide par plans masse.',
    artDirection: 'Béton brut, blanc minéral, typographie fine sans empattements et transitions fluides.',
    results: '+180% de temps passé par session et signature de deux contrats de résidences privées de prestige.',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop'
    ],
    mockupImages: ['Desktop experience', 'Mobile interactions', 'Project case study viewer'],
    featured: true,
    tags: ['Web Design', 'UI/UX', 'Architecture'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'chic-prestige-bijoux',
    nextTitle: 'CHIC & PRESTIGE BIJOUX'
  },

  // 12. CHIC & PRESTIGE BIJOUX (Print 4 cols - Réel crop)
  {
    id: 'chic-prestige-bijoux',
    title: 'CHIC & PRESTIGE — BIJOUX & PARURES',
    slug: 'chic-prestige-bijoux',
    client: 'Maison Chic & Prestige Dakar',
    category: 'Print',
    year: '2025',
    excerpt: 'Dépliant promotionnel et catalogue d’exposition pour joaillerie, montres et parures de mariage.',
    description: 'Mise en page éditoriale raffinée sur fond sombre mettant en scène l’éclat de l’or, des perles et des montres de collection.',
    challenge: 'Faire ressortir les détails minuscules et le ciselage des bijoux sur des impressions petits et moyens formats.',
    solution: 'Détourage chirurgical, fonds noirs profonds et étiquettes de prix dorées discrètes.',
    artDirection: 'Noir onyx, or étincelant, typographie Serif de magazine de luxe.',
    results: 'Épuisement des parures vedettes présentées lors du salon de la mariée.',
    coverImage: '/projects/crops/chic-prestige-bijoux.png',
    gallery: ['/projects/crops/chic-prestige-bijoux.png'],
    mockupImages: ['Jewelry catalog spread', 'Poster display'],
    featured: false,
    tags: ['Print', 'Luxe', 'Bijoux & Horlogerie'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'bonne-rupture-the',
    nextTitle: 'BONNE RUPTURE DU JEÛNE'
  },

  // 13. BONNE RUPTURE DU JEÛNE — THÉ & DATTES (Réseaux Sociaux 4 cols - Réel crop)
  {
    id: 'bonne-rupture-the',
    title: 'RAMADAN KAREEM — THÉ & DOUCEURS',
    slug: 'bonne-rupture-the',
    client: 'Ahlame Gourmet & Maison de Thé',
    category: 'Réseaux sociaux',
    year: '2026',
    excerpt: 'Visuel festif et chaleureux de rupture du jeûne célébrant le partage, le thé à la menthe et les dattes royales.',
    description: 'Création digitale célébrant l’esprit de concorde et de convivialité avec une palette ocre et cuivre très soignée.',
    challenge: 'Concevoir un visuel spirituel et gourmand qui renforce la proximité affective entre la marque et sa communauté.',
    solution: 'Mise en lumière dorée, vapeur de thé stylisée et typographie calligraphique arabe revisitée.',
    artDirection: 'Ocre brûlé, cuivre étincelant, arabesques fines.',
    results: '+350% de partages sur WhatsApp Status et Instagram Stories.',
    coverImage: '/projects/crops/bonne-rupture-the.png',
    gallery: ['/projects/crops/bonne-rupture-the.png'],
    mockupImages: ['Social media greeting card', 'Store display screen'],
    featured: false,
    tags: ['Réseaux sociaux', 'Ramadan', 'Storytelling'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'merci-20k-followers',
    nextTitle: 'COMMUNAUTÉ 20K TIKTOK'
  },

  // 14. MERCI 20K FOLLOWERS TIKTOK (Réseaux Sociaux 4 cols - Réel crop)
  {
    id: 'merci-20k-followers',
    title: 'CÉLÉBRATION 20K ABONNÉS TIKTOK',
    slug: 'merci-20k-followers',
    client: 'Influence & Créateurs Sénégal',
    category: 'Réseaux sociaux',
    year: '2026',
    excerpt: 'Visuel commémoratif et d’engagement pour fêter le cap des 20 000 followers avec mise en scène smartphone 3D.',
    description: 'Une création interactive intégrant des captures de flux vidéo dynamiques pour remercier une communauté digitale engagée.',
    challenge: 'Créer un visuel qui génère de la gratitude et stimule encore plus les commentaires et la viralité.',
    solution: 'Mockup smartphone flottant, confettis dorés et typographie dynamique jaune néon et noir profond.',
    artDirection: 'Jaune solaire, noir studio, éléments 3D aériens.',
    results: '+1 200 nouveaux abonnés acquis en 24h après la publication.',
    coverImage: '/projects/crops/merci-20k-followers.png',
    gallery: ['/projects/crops/merci-20k-followers.png'],
    mockupImages: ['TikTok cover banner', 'Instagram celebration post'],
    featured: false,
    tags: ['Réseaux sociaux', 'Community Management', 'Viral'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'master-class-conferencier',
    nextTitle: 'MASTER CLASS LEADERSHIP'
  },

  // 15. MASTER CLASS CONFÉRENCIER (Affiches 6 cols - Réel crop)
  {
    id: 'master-class-conferencier',
    title: 'MASTER CLASS EXCELLENCE & LEADERSHIP',
    slug: 'master-class-conferencier',
    client: 'Leadership Academy Dakar',
    category: 'Affiches',
    year: '2025',
    excerpt: 'Affiche de prestige pour conférence magistrale avec conférencier international et directeurs d’entreprises.',
    description: 'Un design corporate sophistiqué en violet impérial et or, projetant l’autorité et l’expertise du formateur.',
    challenge: 'Positionner une formation payante haut de gamme auprès d’un public de cadres dirigeants et entrepreneurs.',
    solution: 'Portrait de l’orateur avec micro en main, grille tarifaire et programme de séminaire claire et hiérarchisée.',
    artDirection: 'Violet nuit, magenta profond, typographie géométrique futuriste.',
    results: 'Guichet fermé 10 jours avant l’événement (250 décideurs présents).',
    coverImage: '/projects/crops/master-class-conferencier.png',
    gallery: ['/projects/crops/master-class-conferencier.png'],
    mockupImages: ['Rollup banner display', 'Executive invitation badge'],
    featured: false,
    tags: ['Affiches', 'Conférence', 'Leadership', 'Événementiel'],
    colSpan: 'md:col-span-6',
    aspect: 'aspect-square',
    nextSlug: 'transformez-site-web-mobile',
    nextTitle: 'TRANSFORMEZ VOTRE SITE WEB'
  },

  // 16. TRANSFORMEZ VOTRE SITE WEB EN APP MOBILE (Web Design & Digital 6 cols - Réel crop)
  {
    id: 'transformez-site-web-mobile',
    title: 'TRANSFORMEZ VOTRE SITE EN APP MOBILE',
    slug: 'transformez-site-web-mobile',
    client: 'Abib Digit Tech Agency',
    category: 'Web Design',
    year: '2026',
    excerpt: 'Campagne d’acquisition et affiche produit pour service de conversion d’écosystèmes web en applications iOS et Android natives.',
    description: 'Une présentation technologique moderne et épurée mettant en miroir un ordinateur portable et un smartphone dernière génération.',
    challenge: 'Démontrer instantanément la valeur ajoutée de la transition mobile pour les commerçants et PME.',
    solution: 'Bleu tech vibrant, dégradé cyan et icônes d’avantages clients bien visibles avec QR code de test immédiat.',
    artDirection: 'Bleu cobalt électrique, blanc pur, interface mockup réaliste.',
    results: '+45 demandes de devis d’applications mobiles reçues en 3 semaines.',
    coverImage: '/projects/crops/transformez-site-web-mobile.png',
    gallery: ['/projects/crops/transformez-site-web-mobile.png'],
    mockupImages: ['App store presentation', 'Landing page hero'],
    featured: false,
    tags: ['Web Design', 'Digital', 'App Mobile', 'SaaS'],
    colSpan: 'md:col-span-6',
    aspect: 'aspect-square',
    nextSlug: 'save-the-date-mariage',
    nextTitle: 'SAVE THE DATE MARIAGE'
  },

  // 17. SAVE THE DATE MARIAGE (Print 4 cols - Réel crop)
  {
    id: 'save-the-date-mariage',
    title: 'SAVE THE DATE — FAIRE-PART ROYAL',
    slug: 'save-the-date-mariage',
    client: 'Cérémonie Royale Dakar',
    category: 'Print',
    year: '2026',
    excerpt: 'Faire-part d’exception, carton d’invitation et visuel d’annonce de mariage aux finitions or et roses rouges.',
    description: 'Mise en page poétique et solennelle célébrant l’union d’un couple avec élégance traditionnelle et modernité graphique.',
    challenge: 'Sublimer les tenues traditionnelles des mariés tout en conservant une mise en page d’une lisibilité parfaite pour les invités.',
    solution: 'Arabesques fines, roses d’amour romantiques et typographie manuscrite calligraphiée.',
    artDirection: 'Blanc nacré, rouge carmin, or royal.',
    results: 'Un faire-part imprimé sur papier velours 350g plébiscité par les 500 invités.',
    coverImage: '/projects/crops/save-the-date-mariage.png',
    gallery: ['/projects/crops/save-the-date-mariage.png'],
    mockupImages: ['Invitation envelope wax seal', 'Digital invite screen'],
    featured: false,
    tags: ['Print', 'Événementiel', 'Faire-part', 'Mariage'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'lait-caille-au-coco',
    nextTitle: 'LAIT CAILLÉ AU COCO'
  },

  // 18. LAIT CAILLÉ AU COCO (Packaging 4 cols - Réel crop)
  {
    id: 'lait-caille-au-coco',
    title: 'DÉLICE DU TERROIR — LAIT CAILLÉ COCO',
    slug: 'lait-caille-au-coco',
    client: 'Laiterie Artisanale du Baol',
    category: 'Packaging',
    year: '2026',
    excerpt: 'Gamme complète d’étiquettes bouteilles et pots pour lait caillé frais aromatisé au coco râpé naturel.',
    description: 'Une création gourmande et fraîche conçue pour les cérémonies de baptêmes, mariages et goûters familiaux.',
    challenge: 'Mettre en avant les ingrédients 100% naturels et locaux sans perdre l’aspect moderne d’un produit d’épicerie.',
    solution: 'Typographie rétro-moderne couleur bleu lagon, visuels de noix de coco ouvertes et bouteille givrée.',
    artDirection: 'Bleu mentholé, blanc lacté, vert palmier.',
    results: 'Distribution réussie dans plus de 80 points de vente régionaux.',
    coverImage: '/projects/crops/lait-caille-au-coco.png',
    gallery: ['/projects/crops/lait-caille-au-coco.png'],
    mockupImages: ['Milk bottle label', 'Party tub layout'],
    featured: false,
    tags: ['Packaging', 'Print', 'Agroalimentaire'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'ispa-niveau-superieur',
    nextTitle: 'ISPA ENSEIGNEMENT'
  },

  // 19. ISPA ENSEIGNEMENT SUPÉRIEUR (Affiches 4 cols - Réel crop)
  {
    id: 'ispa-niveau-superieur',
    title: 'ISPA — INSTITUT DE GESTION & TECHNOLOGIE',
    slug: 'ispa-niveau-superieur',
    client: 'Institut Supérieur Professionnel ISPA',
    category: 'Affiches',
    year: '2025',
    excerpt: 'Campagne de rentrée universitaire et affiche institutionnelle mettant en valeur les filières BTS, Licence et Master.',
    description: 'Une direction visuelle dynamique et académique valorisant l’ambition, les bourses de stages et les étudiants épanouis.',
    challenge: 'Rassurer les parents et attirer les bacheliers avec une mise en avant claire des débouchés professionnels.',
    solution: 'Contraste violet académique et blanc pur, encarts de pourcentages d’admission et labels de certification.',
    artDirection: 'Violet royal, lilas, blanc craie.',
    results: '+40% d’inscriptions pour la nouvelle promotion universitaire.',
    coverImage: '/projects/crops/ispa-niveau-superieur.png',
    gallery: ['/projects/crops/ispa-niveau-superieur.png'],
    mockupImages: ['Campus poster stand', 'Orientation brochure mockup'],
    featured: false,
    tags: ['Affiches', 'Éducation', 'Institutionnel'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'bonne-rupture-1',
    nextTitle: 'BONNE RUPTURE & DIPLÔME'
  },

  // 20. BONNE RUPTURE DU JEÛNE ET ÉTUDES (Réseaux Sociaux 4 cols - Réel crop)
  {
    id: 'bonne-rupture-1',
    title: 'ISPA — VŒUX DE JEÛNE & SUCCÈS ACADÉMIQUE',
    slug: 'bonne-rupture-1',
    client: 'Institut Privé ISPA',
    category: 'Réseaux sociaux',
    year: '2026',
    excerpt: 'Visuel hybride d’encouragement alliant spiritualité du mois béni et préparation aux examens finaux.',
    description: 'Composition poétique associant le mortier de diplômé et la table de rupture traditionnelle du jeûne.',
    challenge: 'Créer un message d’encouragement original qui parle aux étudiants en pleine période de révision.',
    solution: 'Harmonie des teintes violettes et brunes, symbolisme du diplôme et message bienveillant.',
    artDirection: 'Violet institutionnel, blanc pur, lumière zénithale.',
    results: 'Très fort engagement des étudiants et de leurs familles sur Facebook et LinkedIn.',
    coverImage: '/projects/crops/bonne-rupture-1.png',
    gallery: ['/projects/crops/bonne-rupture-1.png'],
    mockupImages: ['Social media post', 'Email newsletter header'],
    featured: false,
    tags: ['Réseaux sociaux', 'Éducation', 'Culture'],
    colSpan: 'md:col-span-4',
    aspect: 'aspect-square',
    nextSlug: 'atelierpro',
    nextTitle: 'ATELIERPRO'
  },

  // 21. ATELIERPRO (Logiciel SaaS & Web Design 8 cols)
  {
    id: 'atelierpro',
    title: 'ATELIERPRO SUITE ARTISANALE',
    slug: 'atelierpro',
    client: 'AtelierPro Software Suite',
    category: 'Web Design',
    year: '2026',
    excerpt: 'Landing page et UI/UX Design du logiciel de gestion sur-mesure pour tailleurs et créateurs de mode africains.',
    description: 'Conception ergonomique complète d’une application SaaS dédiée aux ateliers de couture : prise de mesures, commandes et facturation simplifiée.',
    challenge: 'Traduire un métier artisanal complexe en flux d’écrans fluides, sans jargon informatique.',
    solution: 'Design system modulaire sur Figma, illustrations d’outils de couture épurées et landing page à forte conversion.',
    artDirection: 'Indigo moderne, blanc cassé, composants précis et lisibilité optimale sur petits écrans de smartphones.',
    results: '+230% d’inscriptions à l’offre d’essai gratuit le mois du lancement.',
    coverImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200&auto=format&fit=crop'],
    mockupImages: ['SaaS Dashboard preview', 'Mobile measurements screen'],
    featured: true,
    tags: ['Web Design', 'UI/UX Design', 'SaaS', 'Web App'],
    colSpan: 'md:col-span-8',
    aspect: 'aspect-16/10',
    nextSlug: 'salixate-cafe-touba',
    nextTitle: 'SALIXATE CAFÉ'
  }
];

export const FORMATION_GRAPHIA: Formation = {
  id: 'graphia-2026',
  title: 'GRAPHIA 2026',
  edition: 'Bootcamp Infographie, Branding & Intelligence Artificielle',
  tagline: 'Former la prochaine génération de créatifs africains d’élite.',
  description: 'Un programme intensif de 6 semaines combinant les fondamentaux du design graphique professionnel (Photoshop, Illustrator, InDesign), le branding stratégique et la maîtrise des outils d’Intelligence Artificielle générative (Midjourney, ChatGPT, Firefly).',
  duration: '6 semaines intensives (Présentiel à Touba & Accès en ligne)',
  level: 'Débutant à Intermédiaire motivé',
  modules: [
    'Fondamentaux de la composition, typographie & couleur',
    'Maîtrise professionnelle de la suite Adobe Creative (Photoshop, Illustrator)',
    'Conception d’identités visuelles et logos de A à Z',
    'Packaging & préparation des fichiers d’impression professionnelle',
    'Intégration de l’IA Générative dans le workflow créatif 2026',
    'Business du freelance & comment trouver ses premiers clients premium'
  ],
  highlights: [
    'Mentorat direct par l’équipe de BAOL UP GRAPHIC',
    'Projets réels et constitution d’un portfolio professionnel',
    'Certificat de fin de formation reconnu',
    'Accès à notre communauté privée de créatifs'
  ],
  ctaText: 'Postuler à la session 2026'
};

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    name: 'Serigne Fallou Ndiaye',
    role: 'Directeur Général',
    company: 'SETRANS Sénégal',
    quote: 'BAOL UP GRAPHIC a totalement révolutionné notre image de marque. Leur niveau de rigueur et leur sens du détail graphique rivalisent sans complexe avec les grandes agences internationales.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Aïcha Diallo',
    role: 'Fondatrice & Styliste',
    company: 'Maison Élégance',
    quote: 'Chaque support produit par l’agence suscite l’admiration de mes clientes. Ils ont su donner à ma maison de mode une aura prestigieuse tout en restant fidèles à nos racines sénégalaises.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Cheikh Saliou Diop',
    role: 'Architecte Principal',
    company: 'Cabinet GDA',
    quote: 'Le site web créé par BAOL UP GRAPHIC est une véritable œuvre d’art contemporaine. Nos clients institutionnels ont été immédiatement séduits par la fluidité et le standing du design.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  }
];

export const CLIENTS_DATA: ClientPartner[] = [
  { id: '1', name: 'SETRANS', sector: 'Transport & Logistique', logoText: 'SETRANS' },
  { id: '2', name: 'Salixate', sector: 'Agroalimentaire', logoText: 'SALIXATE' },
  { id: '3', name: 'GDA Architect', sector: 'Architecture', logoText: 'GDA ARCHITECT' },
  { id: '4', name: 'Demandoo', sector: 'Technologie', logoText: 'DEMANDOO' },
  { id: '5', name: 'King Estate', sector: 'Immobilier de Prestige', logoText: 'KING ESTATE' },
  { id: '6', name: 'Baye Guinar', sector: 'Aviculture', logoText: 'BAYE GUINAR' },
  { id: '7', name: 'Touba Connect', sector: 'Réseau Économique', logoText: 'TOUBA CONNECT' },
  { id: '8', name: 'AtelierPro', sector: 'Logiciel SaaS', logoText: 'ATELIERPRO' }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Comment concevoir une identité visuelle qui résiste au temps en Afrique de l’Ouest ?',
    slug: 'concevoir-identite-visuelle-afrique-ouest',
    summary: 'Analyse des codes culturels, du minimalisme et des erreurs fréquentes lors du branding d’entreprises en pleine expansion panafricaine.',
    content: `Le marché africain vit une accélération sans précédent. Pour les marques locales qui souhaitent rivaliser avec les géants mondiaux, l'identité visuelle ne peut plus être un simple logo décoratif : elle doit être une déclaration de puissance et de vision stratégique...`,
    category: 'Branding',
    author: {
      name: 'Équipe Créative BAOL UP',
      role: 'Direction Artistique',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
    },
    readTime: '4 min de lecture',
    date: '14 Mai 2026',
    coverImage: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'L’impact de l’Intelligence Artificielle générative dans les studios de design en 2026',
    slug: 'impact-ia-generative-studio-design-2026',
    summary: 'Pourquoi l’IA ne remplace pas le designer mais décuple la vitesse d’idéation et la richesse des concepts soumis aux clients.',
    content: `Chez BAOL UP GRAPHIC, nous utilisons l'intelligence artificielle comme un catalyseur d'exploration. De Midjourney à nos générateurs de textures sur-mesure, découvrez comment nos directeurs artistiques gagnent 50% de temps sur les étapes de cadrage...`,
    category: 'IA',
    author: {
      name: 'Lab Innovation BAOL UP',
      role: 'Tech & Design',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
    },
    readTime: '6 min de lecture',
    date: '02 Juin 2026',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Packaging & Produits du Terroir : Transformer le Café Touba et les produits locaux en objets de luxe',
    slug: 'packaging-produits-terroir-luxe-senegal',
    summary: 'Retour d’expérience sur la conception de gammes d’emballages attractives, conformes et valorisantes pour le marché national et l’export.',
    content: `Le consommateur moderne achète avec ses yeux avant de goûter. Étude de cas sur les choix de matériaux durables, les dorures sélectives et la typographie d’art appliquée aux produits d'excellence sénégalais...`,
    category: 'Packaging',
    author: {
      name: 'Pôle Packaging',
      role: 'Design Industriel & Print',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
    },
    readTime: '5 min de lecture',
    date: '28 Juin 2026',
    coverImage: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1200&auto=format&fit=crop'
  }
];
