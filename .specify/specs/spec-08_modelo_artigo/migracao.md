# Registro de Migração — Modelo de Artigo (spec-08) e artigo Séries Temporais

> Plano: [plano-migracao.md](../../catalog/plano-migracao.md) · Status: **Concluída e aprovada (2026-11-27)**

## 1. Linha de base

Página aprovada pelo responsável em 2026-11-27: `pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais.html`
(HTML estático, commit `4f77c96`), com CSS próprio restrito a `.st-artigo`, fonte Arial, paleta menta/marinho,
títulos de seção em `#008000` numerados, cartões, linha do tempo e cartões de referência.

Comportamentos: cabeçalho fixo colado no topo de `#page-content-host`; links do menu com rolagem por âncora
nativa (`scroll-margin-top` por container query); "Glossário" abre a subpágina pela SPA.

## 2. Inventário

```
div#page-content.st-artigo                     data-page-id, data-page-title, data-parent-route, data-breadcrumbs
  header (sticky, marinho)
    nav > div.logo + ul > li > a ×9             (8 âncoras + Glossário com url)
  main (max 1100px)
    section#<ancora> ×8                         (cartão branco, faixa cerúlea, h2 verde numerado por contador)
      p.lead, p, p.destaque
      h3 (rótulo) + ol.lista                    (números em círculo)
      div.cards > div.card > h4 + p             (auto-fit, mín. 220px)
      div.colunas > div > h3 + ol.lista
      ol.roteiro > li > strong + span           (linha do tempo)
      div.refs > article.ref > h4, p.autores, p, ul, a.acessar
```

Ganchos de JS: nenhum JS próprio. Conteúdo: todo embutido no HTML.

## 3. Mapeamento (aprovação 1 — concedida em 2026-11-27)

| Item atual | Elemento | Cat. | Decisão |
|---|---|---|---|
| raiz `.st-artigo` | `[page-root:menta]` | B | estilo novo (M-03); configurações opcionais `rota-pai` e `trilha` (M-04) |
| `header` fixo | `[page-header:marinho]` | A | estilo novo (M-03) |
| `div.logo` | `[page-title:menta]` | A | vira `h1`; estilo novo (M-03) |
| `nav ul` | `[anchor-nav:marinho]` | B | item com `url` (parte `anchor-nav-page`); estilo novo (M-03) |
| `main` | `[container:centralizado]` | A | — |
| `section` | `[subsection:artigo]` | A | estilo novo (M-03); numeração por contador no `page-root:menta` |
| `h3` rótulo | `[subsection:rotulo]` aninhada | A | estilo novo; nível h3 dentro de subsection (R-E03 estendida) |
| `p`, `p.lead`, `p.destaque`, `p.autores` | `[paragraph:artigo / introducao / nota / legenda]` | A | estilos novos (M-03) |
| `ol.lista`, `ul` | `[text-list]` | **C** | elemento novo EL-33 |
| `div.cards`, `div.colunas`, `div.refs` | `[grid:artigo]` | A | estilo novo (margem inferior); grid aceita `subsection` como filho |
| `div.card` / `article.ref` | `[card:menta]` / `[card:referencia]` | A | estilos novos (M-03) |
| `h4` do cartão | `[header:artigo]` | A | estilo novo (M-03) |
| `ol.roteiro` | `[timeline]` | **C** | elemento novo EL-34 |
| `a.acessar` | `[link-item:botao]` | B | `{destino}` (nova aba para http/https; M-04); estilo novo (M-03) |
| textos | `pages/artigos/data/artigos/series_temporais.json` | D | blocos da spec-08 §4.1 |

**Exceção M-03 aprovada:** estilos novos com a paleta e a fonte do artigo aprovado, em vez dos estilos existentes.
**Fonte:** Arial (token `--fonte-artigo`), por decisão do responsável.

### Diferenças visuais aceitas
- Largura máxima do conteúdo: 1100px → `--container-max` (até 1200px).
- Cartões: colunas fixas por largura (1 → 2 @768 → 3 ou 4 @1280) em vez de `auto-fit` (mín. 220px).
- Realce em azul dos exemplos nos cartões de Modelos ("AR, MA, ARMA…") removido.
- Breakpoints do projeto (768/1024/1280, por media query) no lugar das container queries (700/980px).
- Tamanhos de texto e espaçamentos pela escala fluida (`scale.css`), em vez de valores fixos.
- Menu: ganha destaque da seção atual (scroll-spy) e rolagem por JS com folga de 35px.
- Breadcrumb do artigo: "Séries temporais" → "Séries Temporais" (passa a usar o título do artigo).

## 3.1 Spec no modelo (aprovação 2 — concedida em 2026-11-27)

[spec.md](spec.md) aprovada pelo responsável: estrutura (§4), tabela de blocos (§4.1) e formato dos dados (§6).

## 4. Catálogo atualizado (etapa 4)

- `elementos.md`: `page-root` (+`rota-pai`, `trilha`, estilo `menta`), `grid` (filhos), `subsection` (estilos
  `artigo`, `rotulo`; nível h3 aninhado), `page-header` (`marinho`), `page-title` (`menta`), `header` (`artigo`),
  `card` (`menta`, `referencia`), `link-item` (`{destino}`, `botao`), `paragraph` (4 estilos), `anchor-nav`
  (item com `url`, `marinho`), **`text-list` (EL-33)**, **`timeline` (EL-34)**.
- `estilos.md` e `tokens.css`: 11 tokens de cor/sombra/raio e `--fonte-artigo`; fichas dos estilos acima.
- `notacao-estrutura.md`: regra R-N08 (forma escolhida pelo dado).
- Páginas já convertidas: extensões opcionais e sem mudança de HTML/aparência (M-04). Portfólio: `anchor-nav`
  verificado (7 links, primeiro ativo). Artigos: `link-item` só muda para urls http(s) (nenhuma no catálogo).

## 5. Validação (etapa 7) — 2026-11-27

- `npm run build`: sem erros; rota `/artigos/artigos_pages/analise_dados/series_temporais/series_temporais/`.
- SPA (raiz → Artigos → Séries temporais): `data-page-id="artigos-series-temporais"`, "Artigos" ativo no menu,
  breadcrumbs "Início / Artigos / Séries Temporais", `padding-top` do host = 0, cabeçalho a 0px do topo.
- 8 seções, 21 cartões, títulos `rgb(0, 128, 0)`, texto em Arial; sem rolagem horizontal em 375, painel (~580) e 1440px.
- Menu: clique em Componentes/Roteiro/Referências → título 35–46px abaixo do cabeçalho, item ativo; scroll-spy
  ativa "Modelos" após rolagem manual. 375px: cabeçalho 93px, menu numa linha com rolagem própria.
- Glossário: abre pela SPA (breadcrumbs "Início / Artigos / Séries temporais / Glossário") e volta ao artigo.
