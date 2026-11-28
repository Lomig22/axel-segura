import type { FaqItem } from './faq';
import type { PhotoKey } from './photos';

export interface Prestation {
  slug: string;
  /** Prestations without a dedicated page link to an anchor on /prestations. */
  hasPage: boolean;
  name: string;
  short: string;
  icon: string;
  overview: string;
  highlights: string[];
  cover: PhotoKey;
  page?: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    heroSubtitle: string;
    intro: string[];
    worksTitle: string;
    works: { title: string; text: string }[];
    extra?: { title: string; paragraphs: string[] };
    photos: PhotoKey[];
    showVillaComparison?: boolean;
    avis: string[];
    faq: FaqItem[];
  };
}

export const PRESTATIONS: Prestation[] = [
  {
    slug: 'renovation-complete',
    hasPage: true,
    name: 'Rénovation complète',
    short: 'Transformation et modernisation de votre habitat avec un accompagnement sur mesure.',
    icon: '<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>',
    overview:
      "Maison, villa ou appartement : nous prenons en charge la rénovation de votre logement du gros œuvre jusqu'aux finitions, avec un seul interlocuteur du diagnostic à la livraison.",
    highlights: ['Gros œuvre et second œuvre', 'Redistribution des pièces', 'Finitions soignées'],
    cover: 'sejour',
    page: {
      metaTitle: 'Rénovation de maison à Allauch et Marseille | Axel SEGURA',
      metaDescription:
        "Rénovation complète de maison et d'appartement à Allauch et Marseille : gros œuvre, second œuvre et finitions avec un seul interlocuteur. Artisan formé aux Compagnons du Devoir, devis gratuit.",
      h1: 'Rénovation complète de maison à Allauch',
      heroSubtitle:
        "Du gros œuvre aux finitions, un seul interlocuteur pour transformer votre maison ou votre appartement à Allauch et dans ses environs.",
      intro: [
        "Vous venez d'acheter une bastide à rafraîchir, une villa des années 80 à remettre au goût du jour ou un appartement à moderniser ? Axel SEGURA prend en charge la rénovation complète de votre logement à Allauch (13190), Plan-de-Cuques, Aubagne, Gémenos et dans tout Marseille.",
        "Formé aux Compagnons du Devoir et artisan depuis 2010, Axel SEGURA reste votre interlocuteur unique du premier rendez-vous à la remise des clés. Vous n'avez pas à jongler entre plusieurs entreprises : le chantier est planifié, suivi et livré dans les délais annoncés.",
      ],
      worksTitle: 'Ce que comprend une rénovation complète',
      works: [
        { title: 'Gros œuvre et structure', text: 'Ouverture ou création de murs, reprises de maçonnerie, dalles et chapes : nous remettons la structure à niveau avant les finitions.' },
        { title: 'Redistribution des pièces', text: 'Création ou suppression de cloisons pour adapter le plan de votre logement à votre façon de vivre.' },
        { title: 'Escaliers', text: 'Remise en état ou transformation complète, comme cet escalier entièrement repris dans un style provençal.' },
        { title: 'Sols, murs et peinture', text: 'Carrelage, parquet, enduits et peintures haut de gamme pour des finitions durables.' },
        { title: 'Pièces d’eau', text: 'Rénovation de salles de bain, du support jusqu’aux finitions, y compris dans des configurations atypiques.' },
        { title: 'Façade et extérieurs', text: 'Ravalement, murets et terrasses pour une rénovation cohérente, dedans comme dehors.' },
      ],
      extra: {
        title: 'Une rénovation pensée pour les maisons de la région',
        paragraphs: [
          "Bastides, mas, maisons de village ou villas des années 70-80 : le bâti d'Allauch et de l'est marseillais a ses particularités. Murs en pierre, enduits à la chaux, terrains en restanques… Notre double formation, familiale et compagnonnique, nous permet de respecter le caractère de votre maison tout en lui apportant le confort d'aujourd'hui.",
          "Si votre projet nécessite l'intervention d'autres corps de métier, nous coordonnons leurs interventions pour que le chantier avance sans temps mort.",
        ],
      },
      photos: ['sejour', 'sdb', 'chambre1'],
      avis: ['zago', 'philipps'],
      faq: [
        {
          q: 'Combien coûte une rénovation complète à Allauch ?',
          a: "Le coût dépend de la surface, de l'état du bâti et du niveau de finition souhaité : chaque projet est différent. Après une visite sur place, Axel SEGURA vous remet un devis gratuit, détaillé poste par poste, pour que vous sachiez exactement ce que vous financez.",
        },
        {
          q: 'Combien de temps dure une rénovation complète ?',
          a: "Tout dépend de l'ampleur du chantier : quelques semaines pour un appartement, plusieurs mois pour une maison entière. Un planning précis est établi avec le devis, puis tenu tout au long des travaux.",
        },
        {
          q: 'Peut-on rester dans le logement pendant les travaux ?',
          a: "C'est parfois possible en organisant le chantier par zones. Nous en discutons lors de la visite pour trouver la solution la moins contraignante pour vous.",
        },
      ],
    },
  },
  {
    slug: 'peinture',
    hasPage: true,
    name: 'Peinture',
    short: 'Peinture intérieure, extérieure et façades, avec une préparation soignée et des peintures haut de gamme.',
    icon: '<rect x="2" y="3" width="16" height="6" rx="2"/><path d="M18 6h2a2 2 0 012 2v2a2 2 0 01-2 2h-8v3"/><rect x="10" y="15" width="4" height="7" rx="1"/>',
    overview:
      "Murs, plafonds, boiseries, façades, murets : la peinture est une grande partie de notre activité. Préparation minutieuse des supports et peintures haut de gamme pour un résultat net et durable.",
    highlights: ['Peinture intérieure', 'Peinture extérieure et façades', 'Finitions haut de gamme'],
    cover: 'chambre2',
    page: {
      metaTitle: 'Peinture intérieure et extérieure à Allauch | Axel SEGURA',
      metaDescription:
        "Peintre à Allauch : peinture intérieure, extérieure et de façade, préparation des supports et finitions soignées avec des peintures haut de gamme. Devis gratuit.",
      h1: 'Peinture intérieure et extérieure à Allauch',
      heroSubtitle:
        'Peinture intérieure, extérieure et façades : une préparation minutieuse et des finitions haut de gamme, pour un résultat qui dure.',
      intro: [
        "La peinture représente une grande partie de l'activité d'Axel SEGURA. Murs et plafonds, boiseries, façades, murets : nous intervenons en maison comme en appartement, à Allauch, dans tout Marseille et dans les communes voisines.",
        "Un beau résultat se joue d'abord dans la préparation : protection des lieux, rebouchage, ponçage, sous-couche adaptée. Nous travaillons avec des peintures haut de gamme et prenons le temps nécessaire, y compris dans les intérieurs les plus délicats.",
      ],
      worksTitle: 'Nos travaux de peinture',
      works: [
        { title: 'Peinture intérieure', text: 'Murs et plafonds de vos pièces de vie, chambres, cuisines et salles de bain, avec des peintures adaptées à chaque pièce.' },
        { title: 'Préparation des supports', text: 'Protection des sols et du mobilier, rebouchage, enduit, ponçage et sous-couche : la base d’une finition impeccable.' },
        { title: 'Boiseries et menuiseries', text: 'Portes, plinthes, encadrements et escaliers repeints avec soin.' },
        { title: 'Peinture extérieure et façades', text: 'Peintures de façade résistantes au soleil et aux intempéries, pour protéger et embellir vos murs.' },
        { title: 'Murets, portails et murs d’enceinte', text: 'Remise en peinture des éléments extérieurs pour un ensemble cohérent avec votre façade.' },
        { title: 'Finitions décoratives', text: 'Soubassements, murs bicolores, teintes sur mesure : des finitions qui donnent du caractère à vos pièces.' },
      ],
      extra: {
        title: 'Une peinture qui respecte votre intérieur',
        paragraphs: [
          "Sols bâchés, mobilier protégé, chantier rangé chaque soir : nous laissons les lieux aussi propres que possible. Nos clients le soulignent régulièrement dans leurs avis, notamment pour des appartements décorés aux accès complexes.",
          "Pour une façade abîmée (fissures, enduit qui se décolle), la peinture seule ne suffit pas : découvrez notre prestation de ravalement de façade, qui traite le support avant la mise en peinture.",
        ],
      },
      photos: ['chambre2', 'chambre1', 'facade1', 'facade2'],
      avis: ['gauthier', 'sabrie'],
      faq: [
        {
          q: 'Quel est le prix de travaux de peinture ?',
          a: "Il dépend de la surface, de l'état des supports et du niveau de finition souhaité. Après une visite sur place, nous vous remettons un devis gratuit et détaillé, sans engagement.",
        },
        {
          q: 'Quelle peinture pour une salle de bain ou une cuisine ?',
          a: 'On privilégie une peinture adaptée aux pièces humides, lessivable et résistante à la condensation. Nous vous conseillons le produit adapté à chaque pièce.',
        },
        {
          q: 'Intervenez-vous dans tout Marseille ?',
          a: 'Oui. Nous intervenons à Allauch et dans tout Marseille, ainsi qu’à Plan-de-Cuques, Aubagne et Gémenos, en maison comme en appartement.',
        },
      ],
    },
  },
  {
    slug: 'extension-maison',
    hasPage: true,
    name: 'Extension de maison',
    short: "Agrandissement de votre espace de vie en harmonie avec l'existant.",
    icon: '<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 22V12h6v10"/>',
    overview:
      "Une chambre, un séjour plus grand, une suite parentale : nous réalisons des extensions maçonnées qui s'intègrent naturellement à votre maison et respectent le PLU.",
    highlights: ['Extension de plain-pied', 'Surélévation', 'Véranda maçonnée'],
    cover: 'dalle',
    page: {
      metaTitle: 'Extension de maison à Allauch et Marseille | Axel SEGURA',
      metaDescription:
        "Agrandissement de maison à Allauch et Marseille : extension maçonnée, surélévation, véranda en dur. Conseils sur les démarches (PLU, permis), artisan formé aux Compagnons du Devoir. Devis gratuit.",
      h1: 'Extension de maison à Allauch',
      heroSubtitle:
        "Gagnez des mètres carrés sans déménager : une extension maçonnée en harmonie avec votre maison, de la fondation aux finitions.",
      intro: [
        "Une chambre en plus pour la famille qui s'agrandit, un séjour plus généreux, un bureau à la maison : l'extension est souvent la solution la plus intéressante pour gagner de l'espace sans quitter un quartier que l'on aime. Axel SEGURA réalise des agrandissements maçonnés à Allauch et dans les communes voisines.",
        "Volumes, enduits et teintes sont choisis pour respecter le style de l'existant et les règles d'urbanisme locales. Résultat : une extension qui semble avoir toujours fait partie de la maison.",
      ],
      worksTitle: 'Nos solutions pour agrandir votre maison',
      works: [
        { title: 'Extension latérale ou en prolongement', text: 'Agrandissement de plain-pied pour créer une pièce de vie, une chambre ou une suite parentale.' },
        { title: 'Surélévation', text: "Ajout d'un niveau lorsque la structure de la maison et le PLU le permettent." },
        { title: 'Véranda maçonnée', text: 'Une pièce lumineuse construite en dur, confortable et utilisable toute l’année.' },
        { title: 'Fondations et gros œuvre', text: 'Fondations, dalle, élévation des murs : la structure est réalisée dans les règles de l’art.' },
        { title: 'Raccord avec l’existant', text: 'Ouverture du mur, reprise des enduits et des finitions pour une transition invisible entre l’ancien et le neuf.' },
      ],
      extra: {
        title: 'Déclaration préalable ou permis de construire ?',
        paragraphs: [
          "En règle générale, une extension de moins de 20 m² relève d'une simple déclaration préalable. Ce seuil passe à 40 m² en zone urbaine couverte par un plan local d'urbanisme, sauf si la surface totale de la maison dépasse alors 150 m². Au-delà, un permis de construire est nécessaire, et le recours à un architecte devient obligatoire lorsque la maison dépasse 150 m².",
          "Le PLU fixe aussi des règles d'implantation, de hauteur et d'aspect. Nous faisons le point avec vous dès le premier rendez-vous pour identifier la bonne démarche et intégrer les délais administratifs au planning.",
        ],
      },
      photos: ['dalle', 'facade1'],
      avis: ['lylah', 'caire'],
      faq: [
        {
          q: 'Quel délai pour une extension de maison à Allauch ?',
          a: "Selon l'ampleur du projet, une extension prend généralement entre 2 et 4 mois, démarches administratives comprises (déclaration préalable ou permis de construire selon le PLU d'Allauch). Un planning précis vous est communiqué dès le devis signé.",
        },
        {
          q: 'Faut-il un architecte pour une extension ?',
          a: "Le recours à un architecte est obligatoire lorsque la surface de plancher totale de la maison dépasse 150 m² après travaux. En dessous, il n'est pas imposé : nous vous orientons sur les démarches à prévoir selon votre projet.",
        },
        {
          q: 'Une extension augmente-t-elle la valeur de ma maison ?',
          a: "Des mètres carrés habitables supplémentaires, bien intégrés et réalisés dans les règles, augmentent généralement la valeur d'un bien, en particulier dans un secteur recherché comme Allauch.",
        },
      ],
    },
  },
  {
    slug: 'amenagement-interieur',
    hasPage: true,
    name: 'Aménagement intérieur',
    short: "Optimisation et création d'espaces fonctionnels adaptés à votre mode de vie.",
    icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    overview:
      "Cloisons, ouverture de murs, combles, rangements sur mesure, sols et peinture : nous repensons vos espaces pour qu'ils collent à votre quotidien.",
    highlights: ['Cloisons et ouvertures', 'Rangements sur mesure', 'Sols et peinture'],
    cover: 'bibliotheque',
    page: {
      metaTitle: 'Aménagement intérieur Allauch et Marseille | Axel SEGURA',
      metaDescription:
        "Aménagement intérieur à Allauch et Marseille : cloisons, ouverture de murs, combles, rangements sur mesure, sols et peinture haut de gamme. Artisan formé aux Compagnons du Devoir, devis gratuit.",
      h1: 'Aménagement intérieur à Allauch',
      heroSubtitle:
        "Des espaces repensés pour votre quotidien : cloisons, ouvertures, rangements sur mesure et finitions soignées.",
      intro: [
        "Un logement bien aménagé change le quotidien : plus de lumière, plus de rangements, des pièces qui correspondent vraiment à votre façon de vivre. Axel SEGURA réalise vos travaux d'aménagement intérieur à Allauch, Plan-de-Cuques, Aubagne et Marseille, en maison comme en appartement.",
        "Chaque projet commence par une visite pour comprendre vos besoins et les contraintes du lieu. Nous vous proposons ensuite des solutions concrètes, chiffrées dans un devis clair.",
      ],
      worksTitle: "Nos travaux d'aménagement intérieur",
      works: [
        { title: 'Cloisons et redistribution', text: 'Création, déplacement ou suppression de cloisons pour réorganiser les pièces.' },
        { title: 'Ouverture de murs', text: 'Création de passages ou de grandes ouvertures, y compris sur mur porteur avec un renfort adapté.' },
        { title: 'Aménagement de combles', text: 'Transformation de combles en chambre, bureau ou espace de jeux.' },
        { title: 'Rangements et bibliothèques sur mesure', text: 'Des rangements intégrés qui exploitent chaque recoin, comme cette bibliothèque toute hauteur.' },
        { title: 'Sols', text: 'Pose de parquet et de carrelage pour des sols durables et faciles à vivre.' },
        { title: 'Peinture et finitions', text: 'Peintures haut de gamme et finitions minutieuses, même dans les intérieurs les plus délicats.' },
      ],
      photos: ['bibliotheque', 'chambre2', 'chambre1'],
      avis: ['gauthier', 'rambaud'],
      faq: [
        {
          q: 'Peut-on ouvrir un mur porteur ?',
          a: "Oui, à condition de reprendre les charges avec une poutre correctement dimensionnée. Nous évaluons la faisabilité sur place et faisons appel à un bureau d'études structure lorsque c'est nécessaire.",
        },
        {
          q: 'Réalisez-vous les travaux de peinture ?',
          a: 'Oui. Nous travaillons avec des peintures haut de gamme et apportons un soin particulier aux finitions, y compris dans les intérieurs décorés ou difficiles d’accès.',
        },
        {
          q: 'Intervenez-vous en appartement ?',
          a: 'Oui, en maison comme en appartement, à Allauch, Plan-de-Cuques, Aubagne, Gémenos et dans tout Marseille. Nous laissons les lieux aussi propres que possible à la fin de chaque intervention.',
        },
      ],
    },
  },
  {
    slug: 'maconnerie',
    hasPage: true,
    name: 'Maçonnerie générale',
    short: 'Travaux de maçonnerie traditionnelle et moderne pour tous types de projets.',
    icon: '<rect x="1" y="6" width="22" height="12" rx="2"/><path d="M1 10h22M6 14h2M12 14h6"/>',
    overview:
      'Murs de clôture et de soutènement, dalles, terrasses, piliers, murs porteurs : une maçonnerie traditionnelle et moderne, réalisée par un artisan formé aux Compagnons du Devoir.',
    highlights: ['Murs de clôture et soutènement', 'Dalles et terrasses', 'Parement pierre'],
    cover: 'soutenement1',
    page: {
      metaTitle: 'Maçon à Allauch et Marseille | Axel SEGURA',
      metaDescription:
        "Maçon à Allauch et Marseille : murs de clôture et de soutènement, dalles, terrasses, piliers, reprises en sous-œuvre. Maçonnerie traditionnelle et moderne, artisan formé aux Compagnons du Devoir.",
      h1: 'Maçon à Allauch : maçonnerie générale',
      heroSubtitle:
        'Murs, dalles, soutènements, terrasses : une maçonnerie solide et soignée, réalisée dans les règles de l’art.',
      intro: [
        "La maçonnerie est le cœur du métier d'Axel SEGURA. Formé aux Compagnons du Devoir et aux côtés de son père, il réalise à Allauch et dans les communes voisines des ouvrages faits pour durer, qu'il s'agisse d'un mur de clôture, d'un soutènement sur un terrain en pente ou de la structure d'une maison.",
        "Sur les terrains vallonnés d'Allauch, de Plan-de-Cuques ou des quartiers est de Marseille, un mur bien fondé et bien drainé fait toute la différence. Nous apportons le même soin aux fondations qu'aux finitions visibles : enduit, parement pierre ou teinte assortie à votre façade.",
      ],
      worksTitle: 'Nos travaux de maçonnerie',
      works: [
        { title: 'Murs de clôture', text: 'Murs maçonnés et enduits pour délimiter et protéger votre propriété.' },
        { title: 'Murs de soutènement', text: 'Soutènements en béton enduit ou en parement pierre pour retenir les terres et aménager les terrains en pente.' },
        { title: 'Dalles, chapes et terrasses', text: 'Dalles béton, chapes et terrasses pour vos extérieurs comme pour vos projets de construction.' },
        { title: 'Piliers et entrées de propriété', text: 'Piliers de portail, murets d’entrée et seuils, enduits ou habillés.' },
        { title: 'Murs porteurs et cloisons', text: 'Création, modification ou renforcement de murs dans le cadre d’une rénovation ou d’une extension.' },
        { title: 'Reprises et réparations', text: 'Reprises en sous-œuvre, traitement de fissures et réparation de maçonneries anciennes.' },
      ],
      extra: {
        title: 'Maçonnerie traditionnelle et techniques modernes',
        paragraphs: [
          "Bastides, mas, maisons de village : le bâti ancien de la région demande des gestes et des matériaux adaptés. Notre formation compagnonnique nous permet d'intervenir aussi bien sur la pierre et les enduits traditionnels que sur le béton armé et les techniques contemporaines.",
        ],
      },
      photos: ['soutenement1', 'murTerracotta2', 'murOcre', 'dalle', 'portail', 'soutenement2'],
      avis: ['saifiddine', 'caire'],
      faq: [
        {
          q: 'Faut-il une autorisation pour construire un mur de clôture à Allauch ?',
          a: "La construction d'une clôture peut être soumise à déclaration préalable, et le PLU fixe des règles de hauteur et d'aspect. Nous vérifions avec vous les règles applicables à votre terrain avant de démarrer.",
        },
        {
          q: 'Quel type de mur de soutènement choisir ?',
          a: 'Tout dépend de la hauteur de terre à retenir, de la nature du sol et du rendu souhaité : béton armé enduit, blocs à bancher, parement pierre… Nous vous conseillons la solution adaptée lors de la visite.',
        },
        {
          q: 'Intervenez-vous sur les maisons anciennes ?',
          a: 'Oui. Bastides, mas et maisons de village font partie de notre quotidien : formé aux Compagnons du Devoir, Axel SEGURA maîtrise les techniques traditionnelles comme les techniques modernes.',
        },
      ],
    },
  },
  {
    slug: 'ravalement-facade',
    hasPage: true,
    name: 'Ravalement de façade',
    short: 'Nettoyage, enduit et peinture pour redonner éclat et protection à votre façade.',
    icon: '<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01M15 10h.01"/>',
    overview:
      "Nettoyage, traitement des fissures, enduit et peinture : un ravalement adapté aux maisons provençales, qui embellit et protège durablement vos murs.",
    highlights: ['Traitement des fissures', 'Enduits teintés', 'Peinture de façade'],
    cover: 'facade1',
    page: {
      metaTitle: 'Ravalement de façade Allauch et Marseille | Axel SEGURA',
      metaDescription:
        "Ravalement de façade à Allauch, Marseille et alentours : nettoyage, reprise des fissures, enduit et peinture adaptés aux maisons provençales. Devis gratuit, garantie décennale.",
      h1: 'Ravalement de façade à Allauch',
      heroSubtitle:
        'Redonnez éclat et protection à votre maison avec un ravalement adapté au bâti provençal.',
      intro: [
        "Le soleil, le mistral et les orages méditerranéens mettent les façades à rude épreuve. Fissures, enduit qui se décolle, teinte délavée : au-delà de l'esthétique, une façade abîmée laisse passer l'humidité. Axel SEGURA réalise le ravalement de votre façade à Allauch, Plan-de-Cuques, Aubagne, Gémenos et Marseille.",
        "Nous intervenons sur les villas comme sur les maisons de village et les bastides, avec des enduits et des teintes qui respectent le caractère provençal de votre maison.",
      ],
      worksTitle: 'Les étapes de votre ravalement',
      works: [
        { title: 'Diagnostic', text: "Examen de la façade pour repérer fissures, décollements et traces d'humidité avant de chiffrer les travaux." },
        { title: 'Nettoyage et préparation', text: 'Nettoyage du support et purge des parties abîmées pour repartir sur une base saine.' },
        { title: 'Traitement des fissures', text: 'Ouverture, rebouchage et renfort des fissures pour éviter qu’elles ne réapparaissent.' },
        { title: 'Enduit de façade', text: 'Application d’enduits teintés dans la masse, dans des tons adaptés aux maisons de la région.' },
        { title: 'Peinture de façade', text: 'Peintures de façade de qualité pour un rendu uniforme et une protection durable.' },
        { title: 'Murets et murs d’enceinte', text: 'Reprise des murets, escaliers extérieurs et murs de clôture pour un ensemble cohérent.' },
      ],
      showVillaComparison: true,
      photos: ['facade1', 'facade2', 'murTerracotta1'],
      avis: ['philipps', 'sabrie'],
      faq: [
        {
          q: 'Quand faut-il refaire sa façade ?',
          a: "Fissures, enduit qui se décolle, traces d'humidité ou teinte ternie sont les signes qu'un ravalement s'impose. Au-delà de l'esthétique, il protège vos murs des infiltrations.",
        },
        {
          q: 'Faut-il une autorisation pour un ravalement de façade ?',
          a: 'Selon la commune et la situation du bien, notamment en secteur protégé, une déclaration préalable peut être exigée. Nous vérifions ce point avec vous avant le chantier.',
        },
        {
          q: 'Quelle couleur choisir pour ma façade ?',
          a: 'Le PLU peut encadrer les teintes autorisées. Dans ce cadre, nous vous aidons à choisir une couleur qui s’accorde au style provençal de votre maison et à son environnement.',
        },
      ],
    },
  },
  {
    slug: 'coordination',
    hasPage: false,
    name: 'Coordination de chantier',
    short: 'Gestion complète de votre projet avec suivi rigoureux et respect des délais.',
    icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h6"/>',
    overview:
      "Un interlocuteur unique pour piloter votre projet : planning, suivi de chaque étape et communication transparente jusqu'à la livraison. Vous suivez l'avancement sans avoir à gérer le chantier.",
    highlights: ['Interlocuteur unique', 'Planning tenu', 'Suivi régulier'],
    cover: 'sejour',
  },
];

export function prestationHref(p: Prestation): string {
  return p.hasPage ? `/prestations/${p.slug}` : `/prestations#${p.slug}`;
}

export const PRESTATIONS_WITH_PAGE = PRESTATIONS.filter((p) => p.hasPage);
