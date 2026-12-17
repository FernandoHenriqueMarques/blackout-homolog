import type { APIRoute } from 'astro';
import { EMPRESA, LOJAS, enderecoLinha } from '../data/site';
import { PRODUTOS } from '../data/produtos';
import { absUrl, limpar } from '../lib/util';

// https://llmstxt.org — resumo em Markdown para assistentes de IA.
export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => absUrl(p, site);
  const linhas = [
    `# ${EMPRESA.nome}`,
    '',
    `> ${EMPRESA.descricao} Há mais de ${EMPRESA.anosExperiencia} anos no mercado. Todos os produtos são feitos sob medida, com medição no local e instalação por equipe própria.`,
    '',
    '## Lojas',
    '',
    ...LOJAS.map(
      (l) =>
        `- [${l.nome}](${u(`/lojas/${l.slug}/`)}): ${enderecoLinha(l)}, ${l.cidade}/${l.uf}, CEP ${l.cep}. WhatsApp ${l.telefoneExibicao}. ${l.horariosTexto.join('; ')}.`,
    ),
    '',
    '## Produtos',
    '',
    ...PRODUTOS.map((p) => `- [${p.nome}](${u(`/produtos/${p.slug}/`)}): ${limpar(p.descricaoCurta)}`),
    '',
    '## Mais informações',
    '',
    `- [Perguntas frequentes](${u('/perguntas-frequentes/')}): orçamento, medição, prazo, garantia e pagamento.`,
    `- [Sobre a Blackout](${u('/sobre/')})`,
    `- [Instagram](${EMPRESA.instagram})`,
    '',
  ];
  return new Response(linhas.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
