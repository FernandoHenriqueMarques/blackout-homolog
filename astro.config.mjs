// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/*
 * DEPLOY_TARGET:
 *   homolog  (padrão) → https://fernandohenriquemarques.github.io/blackout-homolog/ com noindex
 *   producao          → https://blackoutcortinas.com.br/ (sem base, indexável)
 * Na virada para o repo `blackout`, basta o workflow usar DEPLOY_TARGET=producao.
 */
const target = process.env.DEPLOY_TARGET === 'producao' ? 'producao' : 'homolog';
const isProd = target === 'producao';

export default defineConfig({
  site: isProd ? 'https://blackoutcortinas.com.br' : 'https://fernandohenriquemarques.github.io',
  base: isProd ? '/' : '/blackout-homolog',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    define: {
      'import.meta.env.PUBLIC_DEPLOY_TARGET': JSON.stringify(target),
    },
  },
});
