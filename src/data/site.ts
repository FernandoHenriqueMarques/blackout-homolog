// Dados centrais do site. Tudo que aparece em mais de uma página vem daqui.

/** Domínio oficial (sem www — é o que está no CNAME do repo `blackout`). */
export const PROD_SITE = 'https://blackoutcortinas.com.br';

/**
 * Homologação: definido em astro.config.mjs via DEPLOY_TARGET.
 * Em homolog toda página recebe noindex e as marcações [CONFIRMAR] ficam destacadas.
 */
export const IS_HOMOLOG = import.meta.env.PUBLIC_DEPLOY_TARGET !== 'producao';

export const EMPRESA = {
  nome: 'Blackout Cortinas, Persianas e Toldos',
  nomeCurto: 'Blackout',
  anosExperiencia: '15',
  descricao:
    'Empresa especializada em cortinas, persianas e toldos para projetos residenciais, corporativos e hospitalares, com showrooms em Fortaleza (CE) e Mossoró (RN).',
  instagram: 'https://www.instagram.com/blackoutcortinas/',
  facebook: 'https://www.facebook.com/people/Blackout-Cortinas-e-Persianas/100046317248272/',
  areaAtendida: ['Ceará', 'Rio Grande do Norte'],
};

export type Horario = { dias: string[]; rotulo: string; abre: string; fecha: string };

export type Loja = {
  slug: 'fortaleza' | 'mossoro';
  nome: string;
  cidade: string;
  uf: 'CE' | 'RN';
  estado: string;
  endereco: string;
  complemento: string;
  bairro: string;
  cep: string;
  telefone: string; // E.164
  telefoneExibicao: string;
  whatsapp: string; // só dígitos, para wa.me
  horarios: Horario[];
  horariosTexto: string[];
  geo: { lat: number; lng: number };
  mapaQuery: string;
};

const SEG_SEX = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const LOJAS: Loja[] = [
  {
    slug: 'fortaleza',
    nome: 'Blackout Fortaleza',
    cidade: 'Fortaleza',
    uf: 'CE',
    estado: 'Ceará',
    endereco: 'Rua Costa Barros, 2000',
    complemento: 'Lojas 8 e 9',
    bairro: 'Aldeota',
    cep: '60160-281',
    telefone: '+5585997110182',
    telefoneExibicao: '(85) 99711-0182',
    whatsapp: '5585997110182',
    horarios: [
      { dias: SEG_SEX, rotulo: 'Seg–Sex', abre: '09:00', fecha: '18:00' },
      { dias: ['Saturday'], rotulo: 'Sáb', abre: '09:00', fecha: '13:00' },
    ],
    horariosTexto: ['Segunda a sexta: 9h às 18h', 'Sábado: 9h às 13h'],
    // Coordenadas aproximadas da Rua Costa Barros, 2000 — [CONFIRMAR] no Google Maps antes da virada
    geo: { lat: -3.7366, lng: -38.5086 },
    mapaQuery: 'Rua Costa Barros 2000 - Aldeota, Fortaleza - CE, 60160-281',
  },
  {
    slug: 'mossoro',
    nome: 'Blackout Mossoró',
    cidade: 'Mossoró',
    uf: 'RN',
    estado: 'Rio Grande do Norte',
    endereco: 'Av. João da Escóssia, 1272–1290',
    complemento: 'Bethânia Mall',
    bairro: '', // [CONFIRMAR] bairro
    cep: '59612-040',
    telefone: '+5584999900445',
    telefoneExibicao: '(84) 99990-0445',
    whatsapp: '5584999900445',
    horarios: [
      { dias: SEG_SEX, rotulo: 'Seg–Sex', abre: '08:00', fecha: '12:00' },
      { dias: SEG_SEX, rotulo: 'Seg–Sex', abre: '14:00', fecha: '18:00' },
      { dias: ['Saturday'], rotulo: 'Sáb', abre: '08:00', fecha: '12:00' },
    ],
    horariosTexto: ['Segunda a sexta: 8h às 12h e 14h às 18h', 'Sábado: 8h às 12h'],
    // Coordenadas aproximadas do Bethânia Mall — [CONFIRMAR] no Google Maps antes da virada
    geo: { lat: -5.1878, lng: -37.3525 },
    mapaQuery: 'Bethânia Mall - Av. João da Escóssia, 1272-1290 - Mossoró - RN, 59612-040',
  },
];

export function whatsappLink(loja: Loja, assunto?: string) {
  const texto = assunto
    ? `Olá, vim pelo site da Blackout e gostaria de um orçamento de ${assunto}.`
    : 'Olá, vim pelo site da Blackout.';
  return `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export function mapaEmbed(loja: Loja) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(loja.mapaQuery)}&z=16&output=embed`;
}

export function mapaLink(loja: Loja) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loja.mapaQuery)}`;
}

/** "Rua Costa Barros, 2000, Lojas 8 e 9, Aldeota" / "Bethânia Mall, Av. João da Escóssia, 1272–1290" */
export function enderecoLinha(loja: Loja) {
  return loja.slug === 'mossoro'
    ? `${loja.complemento}, ${loja.endereco}`
    : [loja.endereco, loja.complemento, loja.bairro].filter(Boolean).join(', ');
}
