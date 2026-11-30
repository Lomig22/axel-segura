export interface Avis {
  id: string;
  name: string;
  date: string;
  text: string;
  /** Set for reviews pulled live from Google. */
  rating?: number;
  authorUri?: string;
}

export const AVIS: Avis[] = [
  {
    id: 'saifiddine',
    name: 'Saifiddine',
    date: 'Il y a une semaine',
    text: "Entreprise de maçonnerie très professionnelle. Le travail réalisé est propre, soigné et précis. Les délais ont été parfaitement respectés, ce qui est très appréciable sur un chantier. Un grand merci à M. Segura pour son professionnalisme et son suivi du chantier. Équipe sérieuse, efficace et à l'écoute. Je recommande cette entreprise de maçonnerie sans hésitation.",
  },
  {
    id: 'zago',
    name: 'Claude Zago',
    date: 'Il y a un mois',
    text: "Je suis très satisfait de la rénovation de ma maison. Les travaux ont été réalisés avec une qualité remarquable, du gros œuvre jusqu'aux finitions. Les délais ont été parfaitement respectés, ce qui est souvent rare. Un travail sérieux, propre et professionnel. Je recommande sans hésiter. Un grand merci à monsieur Segura",
  },
  {
    id: 'gauthier',
    name: 'P Gauthier',
    date: 'Il y a 2 mois',
    text: "Un super artisan qui a vraiment le sens du travail bien fait. Les travaux de peinture que nous lui avons soumis n'étaient pas des plus faciles dans un appartement duplex très \"désigné\", à la déco soignée mais fragile, aux nombreux recoins et accès complexes. Très technique, appliqué, minutieux, utilisant des peintures haut de gamme, M Segura est un excellent professionnel qui ne compte pas son temps. Nous sommes plus que ravis du résultat final.",
  },
  {
    id: 'rambaud',
    name: 'Marine Rambaud',
    date: 'Il y a 3 mois',
    text: "J'ai contacté Mr Segura pour des travaux chez moi, et franchement je suis super contente du résultat ! Il est ponctuel, sérieux et bosse proprement, tout en restant sympa et à l'écoute. Le chantier s'est super bien passé, tout a été fait dans les temps et sans mauvaise surprise. Ça fait plaisir de tomber sur un artisan de confiance, je le recommande sans hésiter 👍",
  },
  {
    id: 'lylah',
    name: 'Lylah',
    date: 'Il y a une semaine',
    text: "Nous avons fait appel à cette entreprise pour une extension de chambre et nous sommes très satisfaits. Travail soigné, de bons conseils et délais respectés. Un grand merci à Monsieur Segura, d'une grande gentillesse. Nous recommandons sans hésitation.",
  },
  {
    id: 'philipps',
    name: 'Alexandre Philipps',
    date: 'Il y a un mois',
    text: "Une rénovation vraiment réussie ! Le travail est soigné, les finitions sont propres et le résultat est à la hauteur des attentes. J'ai fait appel à Mr Segura et je suis très satisfait. Bravo pour le sérieux et le professionnalisme.",
  },
  {
    id: 'sabrie',
    name: 'Marie-Lise Sabrié',
    date: 'Il y a 6 mois',
    text: "Je ne peux que recommander Axel Segura d'un très grand professionnalisme : précis, méticuleux, respectueux des délais, à l'écoute, soucieux de laisser les espaces aussi propres que possible après le chantier... Je continuerai à faire appel à sa précieuse expertise pour mes prochains travaux. Un grand merci à lui et à son collègue.",
  },
  {
    id: 'conti',
    name: 'Julien Conti',
    date: 'Il y a un an',
    text: "Je ne laisse que rarement des avis mais quand je rencontre des professionnels qui le méritent je n'hésite pas!! Trouver de bons artisans à Marseille avec un excellent rapport qualité-prix est un vrai défi, et je suis ravi d'être tombé sur une équipe aussi professionnelle, réactive et à l'écoute. Du début à la fin, la communication a été fluide, et ils ont parfaitement compris et réalisé ce que j'avais en tête – voire mieux ! 👏👏👏",
  },
  {
    id: 'caire',
    name: 'Laura Caire',
    date: 'Il y a un an',
    text: "J'ai fait appel à cette entreprise pour la réalisation de mes travaux et je suis très satisfaite du résultat. Un entrepreneur d'un grand professionnalisme, consciencieux, sérieux et la gentillesse au rendez-vous. On peut lui faire confiance les yeux fermés. Les travaux ont été réalisés dans les délais, le devis conforme pour un tarif correct. Je recommande cette entreprise.",
  },
];

export function avisByIds(ids: string[]): Avis[] {
  return ids.map((id) => {
    const avis = AVIS.find((a) => a.id === id);
    if (!avis) throw new Error(`Avis inconnu : ${id}`);
    return avis;
  });
}
