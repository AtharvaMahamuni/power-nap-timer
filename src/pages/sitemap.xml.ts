import type { APIRoute } from 'astro';
import { TOOL_PAGES } from '../data/pages';
import { GUIDES } from '../data/guides';
import { canonicalUrl } from '../lib/url';

export const GET: APIRoute = ({ site }) => {
  const staticRoutes = [
    ...TOOL_PAGES.map((p) => (p.slug ? `/${p.slug}` : '/')),
    '/nap-calculator',
    '/guides',
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    '/faq',
    '/about',
    '/privacy',
  ];

  const uniqueRoutes = [...new Set(staticRoutes)];
  const urlsXml = uniqueRoutes
    .map((route) => {
      const loc = canonicalUrl(route, site);
      const priority = route === '/' ? '1.0' : route.startsWith('/guides') || route === '/faq' ? '0.7' : '0.9';
      return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
