import type { APIRoute } from 'astro';

// The production domain is https://jomostudio.nl. Only the Production
// deployment allows crawling; every other build (local and Vercel Preview)
// disallows it. VERCEL_ENV is Vercel's own build-time signal, set to
// "production" only for the actual Production deployment.
export const GET: APIRoute = ({ site }) => {
  const isProduction = process.env.VERCEL_ENV === 'production';
  const lines = isProduction ? ['User-agent: *', 'Allow: /'] : ['User-agent: *', 'Disallow: /'];

  if (site) {
    lines.push('', `Sitemap: ${site.toString().replace(/\/$/, '')}/sitemap.xml`);
  }

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
