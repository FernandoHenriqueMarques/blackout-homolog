# Blackout Cortinas — nova versão (homologação)

Site atual: https://blackoutcortinas.com.br/ — repo FernandoHenriqueMarques/blackout (HTML puro, GitHub Pages, CNAME = blackoutcortinas.com.br, sem www).

## Decisões
- Tecnologia: **Astro** (HTML estático) + GitHub Actions → GitHub Pages.
- Homologação: repo novo `blackout-homolog`, em `https://fernandohenriquemarques.github.io/blackout-homolog/`
  - `base: '/blackout-homolog'` no astro.config; `<meta name="robots" content="noindex, nofollow">` em todas as páginas (só na homolog).
- Conteúdo: rascunho com marcações `[CONFIRMAR]` (preço, prazo, garantia, tecidos) + aproveitar fotos/textos do Instagram @blackoutcortinas.
- Virada: quando aprovado, levar o código para o repo `blackout` (mantém CNAME, domínio e histórico), trocar o Pages para "GitHub Actions", remover o noindex e apagar `blackout-homolog`.

## Diagnóstico do site atual
- Bom: title/description, JSON-LD com as 2 lojas (HomeGoodsStore), robots.txt liberado, sitemap, alt nas imagens, layout mobile ok.
- Problemas:
  1. Página única; 11 produtos só com nome + foto → pouco texto para Google/IAs citarem.
  2. Conflito de domínio: CNAME sem www, mas canonical, og:url, sitemap, robots e JSON-LD usam www. → padronizar tudo em `https://blackoutcortinas.com.br`.
  3. Imagens pesadas (persianas.jpg 671 KB, varanda 576 KB, tela-solar 545 KB…); página ~3,7 MB; assets/ = 26 MB (inclui video.mp4).
  4. og:image é o logo → usar foto de ambiente 1200×630.
  5. JSON-LD lista só 5 de 11 produtos; lojas sem url/geo.
  6. Sem llms.txt; sem FAQ; depoimentos "2 anos atrás".

## Estrutura nova
- `/` home (hero, produtos, ambientes, clientes, depoimentos, lojas)
- `/produtos/<slug>/` × 11: cortinas, persianas, cortinas-motorizadas, tela-solar, persianas-externas, papel-de-parede, toldos, cabeceiras, piso-vinilico, tapetes, cortina-hospitalar
  - cada uma: o que é, tipos/materiais, ambientes indicados, como funciona o orçamento (medição), prazo [CONFIRMAR], garantia [CONFIRMAR], fotos, FAQ curto, CTA WhatsApp das 2 lojas; JSON-LD Product/Service + BreadcrumbList + FAQPage
- `/lojas/fortaleza/` e `/lojas/mossoro/` (endereço, horário, mapa, WhatsApp; JSON-LD HomeGoodsStore com url e geo)
- `/perguntas-frequentes/`, `/sobre/`
- `sitemap.xml` (@astrojs/sitemap), `robots.txt`, `llms.txt`, 404

## Desempenho
- Imagens via `astro:assets` (WebP/AVIF, srcset, width/height); fonte Source Sans 3 self-hosted (@fontsource); CSS por componente; vídeo hero recomprimido + poster.
- Meta: Lighthouse ≥ 95 em mobile; página inicial < 800 KB.

## Identidade visual (manter)
Fundo preto, vermelho institucional #c30000, Source Sans 3, logo atual. Dados de contato:
- Fortaleza: Rua Costa Barros, 2000, Lojas 8 e 9, Aldeota, 60160-281 — WhatsApp +55 85 99711-0182 — Seg–Sex 9h–18h, Sáb 9h–13h
- Mossoró: Bethânia Mall, Av. João da Escóssia, 1272–1290, 59612-040 — WhatsApp +55 84 99990-0445 — Seg–Sex 8h–12h e 14h–18h, Sáb 8h–12h

## Bloqueio atual
npm sem acesso ao registro (403) → liberar instalação de pacotes nas configurações de rede e continuar num chat novo.
