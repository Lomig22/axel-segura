export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const PHOTOS = {
  portail: {
    src: '/930841.webp', width: 1200, height: 508,
    alt: "Entrée de propriété avec piliers maçonnés enduits et portail vert à Allauch",
    caption: 'Piliers maçonnés et entrée de propriété',
  },
  sejour: {
    src: '/IMG_7239.webp', width: 1200, height: 900,
    alt: "Séjour en cours de rénovation avec escalier et baie vitrée donnant sur Marseille",
    caption: "Rénovation d'un séjour avec vue",
  },
  dalle: {
    src: '/IMG_5467.webp', width: 1200, height: 1600,
    alt: 'Dalle béton coulée au pied d’un mur de clôture enduit',
    caption: 'Dalle béton et mur de clôture',
  },
  murBeige: {
    src: '/4744.webp', width: 1200, height: 1600,
    alt: 'Mur de clôture maçonné et enduit ton pierre en bordure de terrain',
    caption: 'Mur de clôture enduit',
  },
  murOcre: {
    src: '/4860.webp', width: 1200, height: 1600,
    alt: "Mur d'enceinte enduit couleur ocre le long d'une allée dallée",
    caption: "Mur d'enceinte enduit ocre",
  },
  soutenement1: {
    src: '/4681.webp', width: 1200, height: 900,
    alt: 'Mur de soutènement en parement pierre devant une maison provençale',
    caption: 'Mur de soutènement en parement pierre',
  },
  soutenement2: {
    src: '/4939.webp', width: 1200, height: 900,
    alt: 'Mur de soutènement en pierre et jardin aménagé au pied d’une maison aux volets verts',
    caption: 'Soutènement et aménagement du jardin',
  },
  murTerracotta1: {
    src: '/IMG_4490.webp', width: 1200, height: 1600,
    alt: 'Mur de soutènement enduit teinte terre cuite en bord de route',
    caption: 'Mur de soutènement enduit terre cuite',
  },
  murTerracotta2: {
    src: '/IMG_4491.webp', width: 1200, height: 900,
    alt: 'Long mur de soutènement enduit teinte terre cuite avec escalier extérieur',
    caption: 'Soutènement et escalier extérieur',
  },
  chambre1: {
    src: '/IMG_6276.webp', width: 1200, height: 1600,
    alt: 'Chambre rénovée avec soubassement peint vert sauge et parquet',
    caption: 'Rénovation de chambre',
  },
  chambre2: {
    src: '/IMG_6277.webp', width: 1200, height: 1600,
    alt: 'Chambre lumineuse rénovée, murs bicolores blanc et vert sauge',
    caption: 'Peinture bicolore et finitions',
  },
  bibliotheque: {
    src: '/IMG_6965.webp', width: 1200, height: 1600,
    alt: 'Bibliothèque et rangements sur mesure dans un couloir avec parquet',
    caption: 'Bibliothèque sur mesure',
  },
  facade1: {
    src: '/IMG_7524.webp', width: 1200, height: 900,
    alt: 'Maison provençale à la façade jaune ravalée, avec escalier et murets enduits',
    caption: 'Ravalement de façade provençale',
  },
  facade2: {
    src: '/IMG_7522.webp', width: 1200, height: 900,
    alt: 'Façade de villa provençale ravalée et murets de jardin enduits',
    caption: 'Façade et murets enduits',
  },
  sdb: {
    src: '/IMG_7305.webp', width: 1200, height: 1600,
    alt: 'Salle de bain rénovée avec mur en roche naturelle et sol en pierre',
    caption: 'Salle de bain sur roche naturelle',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

export const GALLERY: PhotoKey[] = [
  'facade1', 'soutenement1', 'bibliotheque', 'sejour', 'murTerracotta2', 'chambre1',
  'portail', 'soutenement2', 'sdb', 'dalle', 'facade2', 'chambre2',
  'murOcre', 'murTerracotta1', 'murBeige',
];

export const COMPARISONS = [
  {
    id: 'villa',
    before: { src: '/Avant1.webp', width: 800, height: 600, alt: 'Villa provençale avant ravalement de façade' },
    after: { src: '/Apres1.webp', width: 800, height: 600, alt: 'Villa provençale après ravalement de façade et rénovation' },
    title: 'Rénovation Villa Provençale',
    text: "Transformation complète d'une villa des années 80 - Ravalement, isolation et modernisation",
  },
  {
    id: 'escalier',
    before: { src: '/Avant2.webp', width: 800, height: 457, alt: 'Escalier dégradé avant rénovation' },
    after: { src: '/Apres2.webp', width: 800, height: 1066, alt: 'Escalier rénové dans un style provençal' },
    title: 'Rénovation Escalier Provençal',
    text: "Transformation d'un escalier moderne dans le style provençal - Élégance et authenticité",
  },
];
