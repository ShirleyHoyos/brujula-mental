import type { APIRoute } from 'astro';
import { sitePath } from '../lib/site-path';

export const GET: APIRoute = ({ site, url }) => {
  const sitemapUrl = new URL(sitePath('/sitemap-index.xml'), site ?? url);
  const body = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
