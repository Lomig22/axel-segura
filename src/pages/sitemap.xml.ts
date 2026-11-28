import type { APIRoute } from 'astro';
import { PRESTATIONS_WITH_PAGE } from '../data/prestations';
import { SITE_URL } from '../data/site';

const pages: { path: string; changefreq: string; priority: string }[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/prestations', changefreq: 'monthly', priority: '0.9' },
  ...PRESTATIONS_WITH_PAGE.map((p) => ({ path: `/prestations/${p.slug}`, changefreq: 'monthly', priority: '0.9' })),
  { path: '/renovation-marseille', changefreq: 'monthly', priority: '0.9' },
  { path: '/peintre-marseille', changefreq: 'monthly', priority: '0.9' },
  { path: '/realisations', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', changefreq: 'yearly', priority: '0.8' },
  { path: '/notre-histoire', changefreq: 'yearly', priority: '0.6' },
  { path: '/recrutement', changefreq: 'monthly', priority: '0.5' },
  { path: '/mentions-legales', changefreq: 'yearly', priority: '0.2' },
  { path: '/cgv', changefreq: 'yearly', priority: '0.2' },
  { path: '/politique-confidentialite', changefreq: 'yearly', priority: '0.2' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map(({ path, changefreq, priority }) => `  <url>
    <loc>${path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`)
    .join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
