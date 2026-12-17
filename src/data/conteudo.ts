import type { ImageMetadata } from 'astro';
import type { Faq } from './produtos';

import quarto from '../assets/images/ambientes/quarto.jpg';
import salaDeEstar from '../assets/images/ambientes/sala-de-estar.jpg';
import cozinha from '../assets/images/ambientes/cozinha.jpg';
import varanda from '../assets/images/ambientes/varanda.jpg';
import fachada from '../assets/images/ambientes/fachada.jpg';
import areaExterna from '../assets/images/ambientes/area-externa.jpg';
import corporativo from '../assets/images/ambientes/corporativo.jpg';
import hospitalar from '../assets/images/ambientes/hospitalar.jpg';

import aeris from '../assets/images/clientes/aeris.jpg';
import arcelor from '../assets/images/clientes/arcelor.jpg';
import bb from '../assets/images/clientes/bb.jpg';
import jMacedo from '../assets/images/clientes/j-macedo.jpg';
import mDias from '../assets/images/clientes/m-dias.jpg';
import sas from '../assets/images/clientes/sas.jpg';
import sumitomo from '../assets/images/clientes/sumitomo.jpg';
import unimed from '../assets/images/clientes/unimed.jpg';

import ivna from '../assets/images/depoimentos/ivna-gois.jpg';
import rilson from '../assets/images/depoimentos/rilson-junior.jpg';
import ana from '../assets/images/depoimentos/ana-cecilia.jpg';
import luiz from '../assets/images/depoimentos/luiz-salmito.jpg';

export type Ambiente = { nome: string; imagem: ImageMetadata; produtos: string[] };

/** `produtos` = slugs de produtos ligados ao ambiente (viram links no card). */
export const AMBIENTES: Ambiente[] = [
  { nome: 'Quarto', imagem: quarto, produtos: ['cortinas', 'persianas', 'cabeceiras'] },
  { nome: 'Sala de estar', imagem: salaDeEstar, produtos: ['cortinas', 'tapetes', 'papel-de-parede'] },
  { nome: 'Cozinha', imagem: cozinha, produtos: ['persianas', 'piso-vinilico'] },
  { nome: 'Varanda', imagem: varanda, produtos: ['tela-solar', 'persianas-externas', 'toldos'] },
  { nome: 'Fachada', imagem: fachada, produtos: ['toldos', 'persianas-externas'] },
  { nome: 'Área externa', imagem: areaExterna, produtos: ['toldos', 'tela-solar'] },
  { nome: 'Corporativo', imagem: corporativo, produtos: ['persianas', 'cortinas-motorizadas', 'piso-vinilico'] },
  { nome: 'Hospitalar', imagem: hospitalar, produtos: ['cortina-hospitalar', 'persianas'] },
];

export const CLIENTES = [
  { nome: 'Aeris', logo: aeris },
  { nome: 'ArcelorMittal', logo: arcelor },
  { nome: 'Banco do Brasil', logo: bb },
  { nome: 'J. Macêdo', logo: jMacedo },
  { nome: 'M. Dias Branco', logo: mDias },
  { nome: 'SAS', logo: sas },
  { nome: 'Sumitomo', logo: sumitomo },
  { nome: 'Unimed', logo: unimed },
];

/** Depoimentos do Google. [CONFIRMAR] atualizar com avaliações recentes (as atuais são de ~2 anos). */
export const DEPOIMENTOS = [
  { nome: 'Ivna Gois', foto: ivna, texto: 'Reformei recentemente meu apartamento e encontrei uma variedade de papéis de parede que fizeram a diferença na decoração do meu lar. Recomendo demais!' },
  { nome: 'Rilson Junior', foto: rilson, texto: 'Excelente atendimento e bons preços. Vale a pena conhecer.' },
  { nome: 'Ana Cecília', foto: ana, texto: 'Um espetáculo o serviço. Fiquei muito satisfeita. Super indico.' },
  { nome: 'Luiz Salmito', foto: luiz, texto: 'Atendimento muito bom, encontrei tudo o que queria.' },
];

export const ETAPAS_ORCAMENTO = [
  { titulo: 'Contato', texto: 'Você chama a loja mais próxima no WhatsApp ou visita um dos showrooms e conta o que precisa.' },
  { titulo: 'Medição no local', texto: 'Nossa equipe agenda uma visita para medir os vãos e entender o ambiente. [CONFIRMAR se a visita é gratuita e área de cobertura]' },
  { titulo: 'Orçamento', texto: 'Com as medidas, você recebe o orçamento com modelos, tecidos e prazo.' },
  { titulo: 'Produção e instalação', texto: 'Após a aprovação, o produto é fabricado sob medida e instalado pela equipe Blackout.' },
];

export const FAQ_GERAL: Faq[] = [
  { pergunta: 'Onde ficam as lojas da Blackout?', resposta: 'Temos dois showrooms: em Fortaleza, na Rua Costa Barros, 2000, Lojas 8 e 9, Aldeota; e em Mossoró, no Bethânia Mall, Av. João da Escóssia, 1272–1290.' },
  { pergunta: 'Quais cidades vocês atendem?', resposta: 'Atendemos o Ceará e o Rio Grande do Norte a partir das lojas de Fortaleza e Mossoró. [CONFIRMAR cidades atendidas com medição e instalação]' },
  { pergunta: 'Como faço um orçamento?', resposta: 'Chame a loja mais próxima pelo WhatsApp. Agendamos a medição no local e enviamos o orçamento com as opções de produto.' },
  { pergunta: 'A visita para medição é cobrada?', resposta: '[CONFIRMAR]' },
  { pergunta: 'Qual o prazo de entrega e instalação?', resposta: 'Como os produtos são feitos sob medida, o prazo depende do item e é informado no orçamento. [CONFIRMAR prazo médio]' },
  { pergunta: 'Quais as formas de pagamento?', resposta: '[CONFIRMAR formas de pagamento e parcelamento]' },
  { pergunta: 'Os produtos têm garantia?', resposta: 'Sim. [CONFIRMAR prazo de garantia por tipo de produto]' },
  { pergunta: 'Vocês atendem empresas, hospitais e obras?', resposta: 'Sim. Além de residências, atendemos projetos corporativos e hospitalares, com clientes como Banco do Brasil, Unimed, ArcelorMittal e M. Dias Branco.' },
  { pergunta: 'Vocês trabalham com arquitetos e decoradores?', resposta: '[CONFIRMAR se há atendimento/condição para profissionais]' },
];
