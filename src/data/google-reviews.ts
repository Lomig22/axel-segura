import { AVIS, type Avis } from './avis';

/**
 * Google reviews are fetched once per build from the Places API (New).
 * A daily rebuild (see .github/workflows/daily-rebuild.yml) keeps them fresh.
 * Without GOOGLE_PLACES_API_KEY, or if the call fails, the site falls back to
 * the hand-picked reviews in avis.ts and the last known rating.
 */

const DEFAULT_PLACE_ID = 'ChIJP8UVx1VnPUYR8DbLEZD-fRQ';
/** Listing as of 17/12/2026: 43 × 5★ + 1 × 4★ (Google shows 5,0). */
const FALLBACK_STATS = { rating: 5, count: 44 };

export interface ReviewStats {
  rating: number;
  count: number;
}

interface PlacesReview {
  rating?: number;
  publishTime?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string };
}

interface PlacesResponse {
  rating?: number;
  userRatingCount?: number;
  reviews?: PlacesReview[];
}

function env(name: string): string | undefined {
  return import.meta.env[name] ?? process.env[name];
}

function formatDate(iso: string): string {
  const label = new Date(iso).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

async function fetchPlace(): Promise<PlacesResponse | null> {
  const key = env('GOOGLE_PLACES_API_KEY');
  if (!key) return null;
  const placeId = env('GOOGLE_PLACE_ID') ?? DEFAULT_PLACE_ID;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=fr`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews',
      },
    });
    if (!res.ok) {
      console.warn(`[google-reviews] Places API ${res.status}: ${await res.text()}`);
      return null;
    }
    return (await res.json()) as PlacesResponse;
  } catch (err) {
    console.warn('[google-reviews] Places API unreachable, using fallback reviews.', err);
    return null;
  }
}

let cached: Promise<PlacesResponse | null> | undefined;
const getPlace = () => (cached ??= fetchPlace());

export async function getReviewStats(): Promise<ReviewStats> {
  const place = await getPlace();
  if (!place?.rating || !place.userRatingCount) return FALLBACK_STATS;
  return { rating: place.rating, count: place.userRatingCount };
}

/** Latest 4-5 star Google reviews first, then the hand-picked ones not already shown. */
export async function getAllAvis(): Promise<Avis[]> {
  const place = await getPlace();
  const fromGoogle: Avis[] = (place?.reviews ?? [])
    .filter((r) => (r.rating ?? 0) >= 4 && (r.originalText?.text || r.text?.text))
    .map((r) => ({
      id: `google-${r.publishTime}`,
      name: r.authorAttribution?.displayName ?? 'Client Google',
      date: r.publishTime ? formatDate(r.publishTime) : '',
      text: (r.originalText?.text || r.text?.text)!,
      rating: r.rating,
      authorUri: r.authorAttribution?.uri,
    }));
  // A review can be both live and in avis.ts, sometimes under a renamed Google profile.
  const key = (t: string) => t.toLowerCase().replace(/[^\p{L}]/gu, '').slice(0, 60);
  const shownNames = new Set(fromGoogle.map((a) => a.name.toLowerCase()));
  const shownTexts = new Set(fromGoogle.map((a) => key(a.text)));
  return [
    ...fromGoogle,
    ...AVIS.filter((a) => !shownNames.has(a.name.toLowerCase()) && !shownTexts.has(key(a.text))),
  ];
}

/** "4,9/5" style display of the rating. */
export function formatRating(rating: number): string {
  return `${Number.isInteger(rating) ? rating : rating.toFixed(1).replace('.', ',')}/5`;
}
