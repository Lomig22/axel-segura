export const SITE_URL = 'https://www.axel-segura-renovation.fr';
export const BUSINESS_ID = `${SITE_URL}/#business`;

export const PHONE = '06 13 56 44 01';
export const PHONE_INTL = '+33 6 13 56 44 01';
export const PHONE_HREF = 'tel:+33613564401';
export const EMAIL = 'axel.segura13.AS@gmail.com';
export const GOOGLE_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJP8UVx1VnPUYR8DbLEZD-fRQ';

export const ZONES = [
  { name: 'Allauch', code: '13190', primary: true },
  { name: 'Plan-de-Cuques', code: '13380' },
  { name: 'Aubagne', code: '13400' },
  { name: 'Gémenos', code: '13420' },
  { name: 'Marseille 12e', code: '13012' },
  { name: 'Marseille 13e', code: '13013' },
];

export const AREA_SERVED = ['Allauch', 'Plan-de-Cuques', 'Aubagne', 'Gémenos', 'Marseille'].map((name) => ({
  '@type': 'City',
  name,
}));

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': BUSINESS_ID,
  name: 'Axel SEGURA - Entreprise Générale du Bâtiment',
  image: `${SITE_URL}/AXEL-Logo.png`,
  logo: `${SITE_URL}/AXEL-Logo.png`,
  url: SITE_URL,
  telephone: '+33613564401',
  email: EMAIL,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Allauch',
    postalCode: '13190',
    addressRegion: "Provence-Alpes-Côte d'Azur",
    addressCountry: 'FR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 43.3358,
    longitude: 5.4822,
  },
  areaServed: AREA_SERVED,
  priceRange: '€€',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
  },
  description:
    'Entreprise générale du bâtiment à Allauch (13190), spécialisée en rénovation complète, maçonnerie, extension de maison, aménagement intérieur et ravalement de façade. Artisan Compagnon du Devoir depuis 2010.',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '27',
    bestRating: '5',
  },
};
