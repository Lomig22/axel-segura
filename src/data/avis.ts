export interface Avis {
  id: string;
  name: string;
  date: string;
  text: string;
  /** Set for reviews pulled live from Google. */
  rating?: number;
  authorUri?: string;
}

/** All Google reviews of the listing, newest first (export of 17/12/2026). */
export const AVIS: Avis[] = [
  {
    id: "dany-nelli",
    name: "Dany Nelli",
    date: "Décembre 2026",
    text: "Exactitude ds la prévision des travaux qui ont parfaitement été exécutés (travaux toiture,refection gouttiere et changement velux)travail sérieux ,efficace et bienfait je recommande",
  },
  {
    id: "christine-eisenlohr",
    name: "Christine Eisenlohr",
    date: "Novembre 2026",
    text: "Travail consciencieux. Équipe sympathique et à l'écoute",
  },
  {
    id: "antonin-appaix",
    name: "Antonin Appaix",
    date: "Octobre 2026",
    text: "Axel et son équipe sont intervenus chez nous pour une façade puis un chantier de démolition, pose de portes anciennes et réparation d'enfusetage et tomettes anciennes. Très bonne expérience",
  },
  {
    id: "daniel-marand",
    name: "Daniel Marand",
    date: "Octobre 2026",
    text: "Équipe à l'écoute et compétente. Travail soigné. Très professionnel. Je conseille vivement cette entreprise de rénovation.",
  },
  {
    id: "pascal-ziller",
    name: "Pascal Ziller",
    date: "Octobre 2026",
    text: "Je recommande entreprise sérieuse et à l'écoute !",
  },
  {
    id: "regis-barniaud",
    name: "Regis Barniaud",
    date: "Septembre 2026",
    text: "Super professionnel !! Equipe au top !! Chaque détail il nous demande notre avis pour avancer les travaux à notre guise , je recommande fortement !! Merci axel et ton équipe très content des travaux que vous avez réalisé",
  },
  {
    id: "aurelie-gastaldello",
    name: "Aurelie Gastaldello",
    date: "Septembre 2026",
    text: "Chantier compliqué dossier suivi et réalisé à la perfection ! Je recommande fortement",
  },
  {
    id: "fred-martin",
    name: "Fred MARTIN",
    date: "Août 2026",
    text: "Un excellent travail de rénovation de notre salle de bain, sérieux et soigné. Merci à Axel et son équipe. Les délais ont été respectés et le résultat au rendez vous.",
  },
  {
    id: "steven-gino",
    name: "Steven Gino",
    date: "Juillet 2026",
    text: "Nous avons fait appel à Axel et son équipes pour nos travaux de maçonnerie et je le recommande très sérieux très bon travail",
  },
  {
    id: "caire",
    name: "Laura Caire",
    date: "Juillet 2026",
    text: "J'ai fait appel à cette entreprise pour la réalisation de mes travaux et je suis très satisfaite du résultat. Un entrepreneur d'un grand professionnalisme, consciencieux, sérieux et la gentillesse au rendez-vous. On peut lui faire confiance les yeux fermés. Les travaux ont été réalisés dans les délais, le devis conforme pour un tarif correct. Je recommande cette entreprise.",
  },
  {
    id: "rayan-khetir",
    name: "Rayan Khetir",
    date: "Juin 2026",
    text: "Nous sommes très satisfaits du travail réalisé par Segura Axel. La peinture de l’appartement a été faite avec beaucoup de soin, la rénovation de la salle de bain est superbe et la cuisine a été posée parfaitement. Une équipe sérieuse, professionnelle et toujours à l’écoute. Nous recommandons sans hésitation !",
  },
  {
    id: "catherine-caire",
    name: "Catherine Caire",
    date: "Juin 2026",
    text: "Nous remercions Axel et son équipe pour l'intervention du renforcement de notre mur avec pose d’agrafes et application d’enduit. Les travaux ont été réalisés avec sérieux et professionnalisme. Les équipes ont été efficaces, ponctuelles et ont laissé le chantier propre à la fin de l’intervention. Nous sommes satisfaits du résultat obtenu. Je recommande cette entreprise les yeux fermés.",
  },
  {
    id: "virginy-pointu",
    name: "Virginy Pointu",
    date: "Juin 2026",
    text: "Je recommande vivement Segura Axel pour son sérieux et son professionnalisme. Travail soigné, équipe agréable et toujours à l’écoute. Merci encore pour votre gentillesse et votre efficacité !",
  },
  {
    id: "nathalie-tarayan",
    name: "Nathalie Tarayan",
    date: "Mai 2026",
    text: "Je recommande fortement Mr Segura , j’ai fait appel plusieurs fois à li👌 cet entrepreneur pour des clients. Très professionnel, réactif , travail soigné.En bref je continuerai à faire appel à lieu pour de prochains chantiers et vous conseille de faire de même 😉",
  },
  {
    id: "emma-om13",
    name: "Emma om13",
    date: "Mai 2026",
    text: "J'ai fait appel à Mr SEGURA pour des travaux de rénovation de mon appartement, je suis très satisfaite du travail effectué. Je recommande cette entreprise.",
  },
  {
    id: "isabelle-mourou",
    name: "Isabelle Mourou",
    date: "Mai 2026",
    text: "Une société sûre, des conseils, travaux réalisés dans les délais, très propre. Foncez les yeux fermés. Merci Mr SEGURA.",
  },
  {
    id: "baptiste-bernard",
    name: "Baptiste Bernard",
    date: "Avril 2026",
    text: "Très satisfaits de la rénovation complète de notre appartement. Les travaux ont été réalisés avec sérieux et dans les délais. Un grand merci à Monsieur Segura, qui a été au top et d’une grande gentillesse tout au long du projet. Nous recommandons sans hésiter.",
  },
  {
    id: "sim-bv",
    name: "Sim BV",
    date: "Avril 2026",
    text: "Très bonne expérience. Travail rigoureux, tenue des délais, professionalisme et amabilité. Tout a été impeccable. Merci à vous et à vos équipes pour ce rendu de qualité.",
  },
  {
    id: "saifiddine",
    name: "Saifiddine",
    date: "Mars 2026",
    text: "Entreprise de maçonnerie très professionnelle. Le travail réalisé est propre, soigné et précis. Les délais ont été parfaitement respectés, ce qui est très appréciable sur un chantier. Un grand merci à M. Segura pour son professionnalisme et son suivi du chantier. Équipe sérieuse, efficace et à l'écoute. Je recommande cette entreprise de maçonnerie sans hésitation.",
  },
  {
    id: "lylah",
    name: "Lylah",
    date: "Mars 2026",
    text: "Nous avons fait appel à cette entreprise pour une extension de chambre et nous sommes très satisfaits. Travail soigné, de bons conseils et délais respectés. Un grand merci à Monsieur Segura, d'une grande gentillesse. Nous recommandons sans hésitation.",
  },
  {
    id: "chahin-tabrjian",
    name: "Chahin Tabrjian",
    date: "Mars 2026",
    text: "Très satisfait des travaux réalisés. Le chantier a été bien suivi et correspond parfaitement à ce que j’attendais. Merci à M. Segura, je vous le recommande sans hésitation.",
  },
  {
    id: "zago",
    name: "Claude Zago",
    date: "Février 2026",
    text: "Je suis très satisfait de la rénovation de ma maison. Les travaux ont été réalisés avec une qualité remarquable, du gros œuvre jusqu'aux finitions. Les délais ont été parfaitement respectés, ce qui est souvent rare. Un travail sérieux, propre et professionnel. Je recommande sans hésiter. Un grand merci à monsieur Segura",
  },
  {
    id: "philipps",
    name: "Alexandre Philipps",
    date: "Février 2026",
    text: "Une rénovation vraiment réussie ! Le travail est soigné, les finitions sont propres et le résultat est à la hauteur des attentes. J'ai fait appel à Mr Segura et je suis très satisfait. Bravo pour le sérieux et le professionnalisme.",
  },
  {
    id: "sayanne-andre",
    name: "Sayanne Andre",
    date: "Février 2026",
    text: "Travail sérieux avec une finition soignée. Merci à Axel pour son professionnalisme. Équipe ponctuelle et chantier bien tenu. Très satisfait du résultat.",
  },
  {
    id: "gauthier",
    name: "P Gauthier",
    date: "Janvier 2026",
    text: "Un super artisan qui a vraiment le sens du travail bien fait. Les travaux de peinture que nous lui avons soumis n'étaient pas des plus faciles dans un appartement duplex très \"désigné\", à la déco soignée mais fragile, aux nombreux recoins et accès complexes. Très technique, appliqué, minutieux, utilisant des peintures haut de gamme, M Segura est un excellent professionnel qui ne compte pas son temps. Nous sommes plus que ravis du résultat final.",
  },
  {
    id: "rambaud",
    name: "Marine Rambaud",
    date: "2025",
    text: "J'ai contacté Mr Segura pour des travaux chez moi, et franchement je suis super contente du résultat ! Il est ponctuel, sérieux et bosse proprement, tout en restant sympa et à l'écoute. Le chantier s'est super bien passé, tout a été fait dans les temps et sans mauvaise surprise. Ça fait plaisir de tomber sur un artisan de confiance, je le recommande sans hésiter 👍",
  },
  {
    id: "sabrie",
    name: "Marie-Lise Sabrié",
    date: "2025",
    text: "Je ne peux que recommander Axel Segura d'un très grand professionnalisme : précis, méticuleux, respectueux des délais, à l'écoute, soucieux de laisser les espaces aussi propres que possible après le chantier... Je continuerai à faire appel à sa précieuse expertise pour mes prochains travaux. Un grand merci à lui et à son collègue.",
  },
  {
    id: "conti",
    name: "Julien Conti",
    date: "2025",
    text: "Je ne laisse que rarement des avis mais quand je rencontre des professionnels qui le méritent je n'hésite pas!! Trouver de bons artisans à Marseille avec un excellent rapport qualité-prix est un vrai défi, et je suis ravi d'être tombé sur une équipe aussi professionnelle, réactive et à l'écoute. Du début à la fin, la communication a été fluide, et ils ont parfaitement compris et réalisé ce que j'avais en tête – voire mieux ! 👏👏👏",
  },
  {
    id: "pierre-magliozzi",
    name: "Pierre MAGLIOZZI",
    date: "2025",
    text: "Axel est intervenu pour la rénovation de mon appartement et j’en suis plus que content ! Travail soigné, respect des délais et aucune surprise sur la facture ce qui est rare de nos jours ! Je le recommande vivement pour la qualité de son travail et sa fiabilité.",
  },
  {
    id: "ziller-justine",
    name: "Ziller Justine",
    date: "2025",
    text: "Je recommande vivement Mr Segura pour tous travaux de rénovation en maçonnerie. Son professionnalisme est remarquable, il est non seulement très compétent, mais a aussi était à l’écoute de mes besoins et mes envies. Le travail a été réalisé avec une grande précision et dans un souci constant de propreté. Le chantier a été respecté dans les délais annoncés, et le résultat est tout simplement impeccable. Un véritable artisan de confiance que je n’hésiterai pas à solliciter à nouveau pour d’autres projets. Il est rare de pouvoir laisser quelqu’un travailler chez soi sans souci alors un grand merci pour ce travail de qualité !",
  },
  {
    id: "jean-philippe-di-meglio",
    name: "Jean-Philippe Di Meglio",
    date: "2025",
    text: "Je recommande M.Segura pour tout travaux de rénovation. Il est très professionnel et très réactif. J’ai fait appel à ses services pour la peinture de mon appartement et je suis très satisfait du résultat et des délais de réalisation, un travail de grande qualité.",
  },
  {
    id: "gregory-fini",
    name: "Gregory Fini",
    date: "2025",
    text: "Axel est intervenu en urgence, disponible, ponctuel, dynamique. Son travail est soigné et méticuleux. Un vrai professionnel qui s’adapte à toute situation, d’une totale transparence, pas de surprise sur la facture.",
  },
  {
    id: "raphael-squillante",
    name: "Raphael Squillante",
    date: "2025",
    text: "Mr Segura est venu chez moi pour un dégât des eaux , il a été rapide efficace propre et très professionnel à un prix attractif . Je le conseille vivement. Je n’hésiterai pas à le rappeler si besoin .",
  },
  {
    id: "melanie-piccone",
    name: "Melanie Piccone",
    date: "2025",
    text: "J’ai fais toute la rénovation de mon appartement avec cette personne suite à de nombreuses recommandations, sans regret ! Très professionnel Travail de qualité ++ rien à redire .je recommande à mon tour !",
  },
  {
    id: "nana-nana",
    name: "Nana Nana",
    date: "2025",
    text: "Notre voisin nous a recommandé monsieur segura car il avait effectué les travaux chez lui. Je suis plus que satisfait des travaux et du professionnalisme de se monsieur . Je recommandé fortement...",
  },
  {
    id: "tom-few",
    name: "Tom Few",
    date: "2025",
    text: "Suite à la recherche d'un artisan pour des travaux , je suis tomber sur monsieur segura qui à réalisé mes travaux à la perfection . Je recommande fortement .",
  },
  {
    id: "teddy-falek",
    name: "Teddy Falek",
    date: "2025",
    text: "Je recommande cette entreprise après des travaux de rénovation de mon appartement, efficacité et rapidité au rendez-vous à l’écoute de mes attentes",
  },
  {
    id: "faiza-bouchentouf",
    name: "Faiza Bouchentouf",
    date: "2025",
    text: "Très professionnel je recommande les yeux fermés. Mr Segura est très souriant et agréable en plus de son excellent travail",
  },
  {
    id: "clement-eisenlohr",
    name: "Clement Eisenlohr",
    date: "2025",
    text: "Entreprise très serieuse réparation du portail, d'une partie de la toiture et étanchéité de la terrasse On me l'avait conseillé et je fais de même",
  },
  {
    id: "andrea-lk",
    name: "Andrea LK",
    date: "2025",
    text: "Consciencieux et très sérieux Rare sont les personnes avec un tel professionnalisme! je recommande vivement M. Segura. Merci 😉",
  },
  {
    id: "cyril-khetir",
    name: "Cyril Khetir",
    date: "2025",
    rating: 4,
    text: "Bonjour artisan top, je recommande fortement, travailleur sérieux et ponctuel",
  },
  {
    id: "mylene-pellegrino",
    name: "Mylène Pellegrino",
    date: "2025",
    text: "Entrepreneur au top ! Rapide et efficace ! Je recommmande ++",
  },
  {
    id: "julien-sorazu",
    name: "Julien Sorazu",
    date: "2025",
    text: "Professionnels sérieux je recommande !",
  },
  {
    id: "chungchun-aix-en-provence",
    name: "Chungchun Aix-En-Provence",
    date: "2025",
    text: "Au top! Professionnel ! Je recommande !",
  },
];

export function avisByIds(ids: string[]): Avis[] {
  return ids.map((id) => {
    const avis = AVIS.find((a) => a.id === id);
    if (!avis) throw new Error(`Avis inconnu : ${id}`);
    return avis;
  });
}
