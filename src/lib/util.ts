const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Caminho interno respeitando o `base` (ex.: /blackout-homolog/produtos/cortinas/). */
export function url(path = '/') {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${p}`;
}

/** URL absoluta para canonical, JSON-LD, sitemap etc. */
export function absUrl(path = '/', site: URL | undefined) {
  return new URL(url(path), site).href;
}

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ESC[c]);

const RE_CONFIRMAR = /\[CONFIRMAR[^\]]*\]/g;

/** Escapa o texto e destaca as marcações [CONFIRMAR ...] (use com set:html). */
export function marcar(texto: string) {
  return escapeHtml(texto).replace(RE_CONFIRMAR, (m) => `<mark class="confirmar">${m}</mark>`);
}

/** Remove as marcações para textos que vão em meta tags / JSON-LD. */
export function limpar(texto: string) {
  return texto.replace(RE_CONFIRMAR, '').replace(/\s{2,}/g, ' ').trim();
}
