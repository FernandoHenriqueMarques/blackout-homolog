import type { APIRoute } from 'astro';
import { absUrl } from '../lib/util';

// Obs.: em homolog (github.io/blackout-homolog/) este arquivo não é lido pelos buscadores,
// pois robots.txt só vale na raiz do domínio. O bloqueio lá é feito pelo meta noindex.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absUrl('/sitemap-index.xml', site)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
