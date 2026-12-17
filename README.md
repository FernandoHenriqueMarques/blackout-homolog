# Blackout Cortinas — site (Astro)

Nova versão do site da Blackout Cortinas, Persianas e Toldos. Plano e decisões em [PLANO.md](PLANO.md).

- **Homologação:** https://fernandohenriquemarques.github.io/blackout-homolog/ (noindex em todas as páginas)
- **Produção (após a virada):** https://blackoutcortinas.com.br/

## Rodar localmente

```sh
npm install
npm run dev        # http://localhost:4321/blackout-homolog/
npm run build      # gera dist/ (homolog)
DEPLOY_TARGET=producao npm run build   # gera dist/ como produção
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Lojas, telefones, horários, coordenadas | `src/data/site.ts` |
| Textos dos 11 produtos (tipos, prazo, garantia, FAQ) | `src/data/produtos.ts` |
| Ambientes, clientes, depoimentos, FAQ geral, etapas do orçamento | `src/data/conteudo.ts` |
| Imagens (otimizadas no build para WebP + srcset) | `src/assets/images/` |
| Vídeo do hero, favicon, og-image | `public/` |
| Cores e estilos globais | `src/styles/global.css` |

## Pendências `[CONFIRMAR]`

O conteúdo é um rascunho. Tudo que depende da loja (preço, prazo, garantia, tecidos/marcas, formas de pagamento,
visita gratuita, coordenadas das lojas) está marcado com `[CONFIRMAR ...]` e aparece **em amarelo** no site.

```sh
grep -rn "CONFIRMAR" src/
```

Também falta trocar as fotos de ambiente das páginas de produto por fotos reais do Instagram @blackoutcortinas.

## Virada para produção

1. Resolver todos os `[CONFIRMAR]` (o `grep` acima deve voltar vazio).
2. Copiar o código para o repo `blackout` (mantém histórico, CNAME e domínio) e criar `public/CNAME` com `blackoutcortinas.com.br`.
3. Em `.github/workflows/deploy.yml`, trocar `DEPLOY_TARGET: homolog` por `DEPLOY_TARGET: producao`
   (isso tira o `base`, remove o noindex e a faixa amarela, e aponta canonical/sitemap/JSON-LD para `https://blackoutcortinas.com.br`).
4. No repo `blackout`: Settings → Pages → Source = **GitHub Actions**.
5. Conferir o site no ar, enviar o sitemap no Google Search Console e apagar o repo `blackout-homolog`.
