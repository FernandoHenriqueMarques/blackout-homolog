// Geradores de JSON-LD (schema.org). Tudo em URL absoluta.
import { EMPRESA, LOJAS, enderecoLinha, type Loja } from '../data/site';
import { PRODUTOS, type Produto, type Faq } from '../data/produtos';
import { absUrl, limpar } from './util';

type Site = URL | undefined;

export const orgId = (site: Site) => `${absUrl('/', site)}#organizacao`;
export const lojaId = (loja: Loja, site: Site) => `${absUrl(`/lojas/${loja.slug}/`, site)}#loja`;

export function organizacao(site: Site) {
  return {
    '@type': 'Organization',
    '@id': orgId(site),
    name: EMPRESA.nome,
    alternateName: 'Blackout Cortinas',
    url: absUrl('/', site),
    logo: absUrl('/logo-blackout.png', site),
    description: EMPRESA.descricao,
    sameAs: [EMPRESA.instagram, EMPRESA.facebook],
    contactPoint: LOJAS.map((l) => ({
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: l.telefone,
      areaServed: 'BR',
      availableLanguage: 'pt-BR',
    })),
    department: LOJAS.map((l) => ({ '@id': lojaId(l, site) })),
  };
}

export function loja(l: Loja, site: Site) {
  return {
    '@type': 'HomeGoodsStore',
    '@id': lojaId(l, site),
    name: l.nome,
    url: absUrl(`/lojas/${l.slug}/`, site),
    image: absUrl('/og-image.jpg', site),
    logo: absUrl('/logo-blackout.png', site),
    telephone: l.telefone,
    parentOrganization: { '@id': orgId(site) },
    address: {
      '@type': 'PostalAddress',
      streetAddress: enderecoLinha(l),
      addressLocality: l.cidade,
      addressRegion: l.uf,
      postalCode: l.cep,
      addressCountry: 'BR',
    },
    geo: { '@type': 'GeoCoordinates', latitude: l.geo.lat, longitude: l.geo.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.mapaQuery)}`,
    areaServed: EMPRESA.areaAtendida.map((name) => ({ '@type': 'State', name })),
    openingHoursSpecification: l.horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dias,
      opens: h.abre,
      closes: h.fecha,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Produtos',
      itemListElement: PRODUTOS.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': p.schemaType, name: p.nome, url: absUrl(`/produtos/${p.slug}/`, site) },
      })),
    },
  };
}

export function produto(p: Produto, imagem: string, site: Site) {
  const base = {
    '@type': p.schemaType,
    '@id': `${absUrl(`/produtos/${p.slug}/`, site)}#produto`,
    name: `${p.nome} sob medida`,
    description: limpar(p.descricaoCurta),
    image: imagem,
    url: absUrl(`/produtos/${p.slug}/`, site),
  };
  if (p.schemaType === 'Product') {
    return {
      ...base,
      brand: { '@id': orgId(site) },
      category: p.nome,
      // Sem preço público: não declaramos "offers" para não gerar dado falso. [CONFIRMAR] se houver preço de referência.
    };
  }
  return { ...base, provider: { '@id': orgId(site) }, areaServed: EMPRESA.areaAtendida };
}

export function breadcrumb(itens: { nome: string; path: string }[], site: Site) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nome,
      item: absUrl(it.path, site),
    })),
  };
}

/** Perguntas cuja resposta ainda é só [CONFIRMAR] ficam fora do JSON-LD. */
export function faqPage(faq: Faq[]) {
  const validas = faq
    .map((f) => ({ q: limpar(f.pergunta), a: limpar(f.resposta) }))
    .filter((f) => f.a.length > 0);
  if (!validas.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: validas.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
