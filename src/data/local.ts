import type { FaqItem } from './faq';
import type { PhotoKey } from './photos';

export interface LocalPage {
  path: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  cover: PhotoKey;
  intro: string[];
  servicesTitle: string;
  /** Prestation slugs to highlight, in display order. */
  services: string[];
  photos: PhotoKey[];
  avis: string[];
  faq: FaqItem[];
  serviceType: string;
}

export const MARSEILLE_ARRONDISSEMENTS = Array.from({ length: 16 }, (_, i) => {
  const n = i + 1;
  return { label: `Marseille ${n}${n === 1 ? 'er' : 'e'}`, code: `130${String(n).padStart(2, '0')}` };
});

export const LOCAL_PAGES: Record<'renovation' | 'peinture', LocalPage> = {
  renovation: {
    path: '/renovation-marseille',
    metaTitle: 'Rénovation à Marseille, artisan du bâtiment | Axel SEGURA',
    metaDescription:
      "Rénovation de maison et d'appartement à Marseille : rénovation complète, peinture, maçonnerie, façade, aménagement. Artisan formé aux Compagnons du Devoir, devis gratuit.",
    h1: 'Rénovation à Marseille',
    heroSubtitle:
      'Un artisan formé aux Compagnons du Devoir pour rénover votre maison ou votre appartement, dans tous les arrondissements de Marseille.',
    cover: 'sejour',
    intro: [
      "Basé à Allauch, aux portes de Marseille, Axel SEGURA intervient dans toute la ville pour vos travaux de rénovation : appartements anciens ou récents, maisons de ville, villas et bastides des quartiers résidentiels.",
      "Du gros œuvre aux finitions, vous avez un seul interlocuteur qui suit personnellement votre chantier, avec un devis détaillé poste par poste et un planning tenu. Formé aux Compagnons du Devoir et en activité depuis 2010, Axel SEGURA apporte à chaque projet marseillais la même exigence de qualité.",
    ],
    servicesTitle: 'Nos travaux de rénovation à Marseille',
    services: ['renovation-complete', 'peinture', 'amenagement-interieur', 'maconnerie', 'ravalement-facade', 'extension-maison'],
    photos: ['sejour', 'sdb', 'bibliotheque'],
    avis: ['conti', 'zago', 'philipps'],
    serviceType: 'Rénovation',
    faq: [
      {
        q: 'Intervenez-vous dans tous les arrondissements de Marseille ?',
        a: "Oui, nous intervenons dans tout Marseille, du 1er au 16e arrondissement, ainsi qu'à Allauch, Plan-de-Cuques, Aubagne et Gémenos. Contactez-nous pour vérifier nos disponibilités sur votre quartier.",
      },
      {
        q: "Combien coûte la rénovation d'un appartement à Marseille ?",
        a: "Le prix dépend de la surface, de l'état du logement et des finitions choisies. Après une visite sur place, nous vous remettons un devis gratuit et détaillé, sans engagement.",
      },
      {
        q: 'Comment se passe un chantier en copropriété ?',
        a: "Nous respectons le règlement de copropriété : horaires de travaux, protection des parties communes, évacuation des gravats. Lorsque les travaux touchent les parties communes ou l'aspect extérieur de l'immeuble, une autorisation de l'assemblée générale peut être nécessaire : nous vous indiquons ce qu'il faut prévoir.",
      },
    ],
  },
  peinture: {
    path: '/peintre-marseille',
    metaTitle: 'Peintre en bâtiment à Marseille | Axel SEGURA',
    metaDescription:
      'Peintre à Marseille : peinture intérieure, plafonds, boiseries et façades dans tous les arrondissements. Préparation soignée, peintures haut de gamme, devis gratuit.',
    h1: 'Peintre à Marseille',
    heroSubtitle:
      'Peinture intérieure, extérieure et façades dans tous les arrondissements de Marseille, par un artisan formé aux Compagnons du Devoir.',
    cover: 'chambre2',
    intro: [
      "La peinture est une grande partie du métier d'Axel SEGURA. Appartement à rafraîchir avant une location ou une vente, maison à remettre au goût du jour, façade délavée par le soleil : nous intervenons dans tout Marseille, depuis Allauch, juste à côté.",
      'Protection des lieux, préparation minutieuse des supports, peintures haut de gamme : nous prenons le temps nécessaire pour un résultat net et durable, et laissons votre logement aussi propre que possible à la fin du chantier.',
    ],
    servicesTitle: 'Nos travaux de peinture à Marseille',
    services: ['peinture', 'ravalement-facade', 'amenagement-interieur', 'renovation-complete'],
    photos: ['chambre2', 'chambre1', 'facade1'],
    avis: ['gauthier', 'conti', 'sabrie'],
    serviceType: 'Peinture',
    faq: [
      {
        q: 'Peignez-vous des appartements en copropriété à Marseille ?',
        a: 'Oui. Nous protégeons les parties communes, respectons les horaires de la copropriété et laissons les lieux propres chaque soir.',
      },
      {
        q: 'Combien de temps faut-il pour repeindre un appartement ?',
        a: "Cela dépend de la surface et de l'état des murs : quelques jours pour un petit appartement, davantage pour un grand logement ou des supports abîmés. Le planning est fixé dans le devis.",
      },
      {
        q: 'Repeignez-vous aussi les façades ?',
        a: "Oui. Lorsque la façade est fissurée ou que l'enduit se décolle, nous réalisons un ravalement complet : traitement du support, enduit puis peinture.",
      },
    ],
  },
};
