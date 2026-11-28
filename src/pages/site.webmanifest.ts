import type { APIRoute } from 'astro';
import { withBase } from '../lib/url';

export const GET: APIRoute = () => {
  const manifest = {
    name: 'PowerNapTimer',
    short_name: 'PowerNap',
    description:
      'Science-backed power nap timers, Web Audio ambient soundscapes, and guided Non-Sleep Deep Rest (NSDR).',
    start_url: withBase('/'),
    scope: withBase('/'),
    display: 'standalone',
    background_color: '#f7f7f4',
    theme_color: '#f54e00',
    icons: [
      {
        src: withBase('/favicon.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
