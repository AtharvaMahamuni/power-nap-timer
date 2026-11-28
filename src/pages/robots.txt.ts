import type { APIRoute } from 'astro';
import { canonicalUrl } from '../lib/url';

export const GET: APIRoute = ({ site }) => {
  const sitemapHref = canonicalUrl('/sitemap.xml', site);
  const body = `User-Agent: *
Allow: /

User-Agent: GPTBot
Disallow: /

User-Agent: ClaudeBot
Disallow: /

User-Agent: Google-Extended
Disallow: /

User-Agent: Applebot-Extended
Disallow: /

User-Agent: CCBot
Disallow: /

User-Agent: ChatGPT-User
Allow: /

User-Agent: Perplexity-User
Allow: /

User-Agent: Google-Agent
Allow: /

Sitemap: ${sitemapHref}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
