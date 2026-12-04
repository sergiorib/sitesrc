# Implementation Plan: Página "Artigos técnicos" (`artigos.astro`)

**Branch**: `spec-06_artigos` | **Date**: 2026-11-17 (Updated: 2026-12-04 — adequação do GSK, issue #43) | **Spec**: [spec.md](./spec.md)

> Este plano descreve a implementação **atual** (página no modelo em camadas). A versão anterior, com classes
> próprias da página (`.topic-group`, `.group-toggle`, `.subgroup`, `.leaf`), catálogo no frontmatter, fontes
> Oswald/Roboto Condensed e breakpoints 850/540px, está no histórico do git, no
> [registro de migração](migracao.md) e em [contracts/ui-contracts.md](contracts/ui-contracts.md) (marcado como substituído).

## Summary

A página é o documento `pages/spa/artigos.astro`: monta, com componentes do catálogo, o título, o subtítulo, a
divisória, um grid de duas colunas com os grupos de temas em `accordion` (com subgrupos aninhados) e o rodapé,
conforme a seção **Estrutura** da spec. O catálogo vem de `artigos.json`. Abrir e fechar grupos é nativo do
`accordion` (`<details>`); o script `artigos.js` só faz a seleção do artigo e a navegação após 150ms. Os artigos
são páginas do modelo de artigo (spec-08); as subpáginas dos artigos (glossários) são HTML estático legado. Tudo é
carregado pelo roteador da moldura (spec-01).

## Technical Context

**Language/Version**: Astro (componentes `.astro`, SSG), HTML5, CSS3 puro, Vanilla JS (ES modules).
**Primary Dependencies**: Astro (build). Nenhuma dependência de runtime no cliente. Os glossários carregam Tailwind
por CDN (exceção do Princípio I, regras na spec §2).
**Storage**: N/A — catálogo em `pages/artigos/data/artigos.json`, lido no build.
**Testing**: cenários de aceitação da spec (§3) e critérios de sucesso (§8), conferidos no navegador; `npm run build`.
**Target Platform**: navegadores modernos, do celular (~375px) a 1920px+; na SPA e em acesso direto.
**Project Type**: página de conteúdo da SPA (fragmento injetado pelo roteador) com subpáginas (artigos).
**Performance Goals**: renderização em < 150ms (SC-001).

## Constitution Check (v2.1.0)

| Princípio | Como a página cumpre | Status |
|---|---|---|
| I. Stack mandatória | Astro só para componentes e build; CSS puro; Vanilla JS. Tailwind só por CDN nos glossários legados (exceção do I). | PASS |
| II. Estrutura de páginas | Fonte única `pages/spa/artigos.astro`; `pages/artigos/` com `assets/`, `data/`, o modelo de artigo (`_ArtigoLayout.astro`, `_ArtigoBloco.astro`) e os artigos em `artigos_pages/`; CSS importado no frontmatter; script em `assets/js/`; links por caminho absoluto. | PASS |
| III. Design e UI | Aparência só pelos estilos de `estilos.md`; `artigos.css` contém apenas os elementos e estilos que a página usa. | PASS |
| IV. Integridade do repositório | Texto em LF; a página não tem binários. | PASS |
| V. Nomenclatura de specs | `.specify/specs/spec-06_artigos/` com `spec.md`, `plan.md`, `tasks.md`. | PASS |
| VI. Responsiva e fluida | Tamanhos só pelos tokens de `scale.css`; colunas do grid por variável inline (`--colunas-1024`). Os glossários legados usam medidas fixas até serem reescritos (exceção do VII). | PASS |
| VII. Especificação em camadas | Estrutura na spec (§4), elementos em `elementos.md`, estilos em `estilos.md`. Glossários: exceção do VII, com contrato de fragmento (spec-01 FR-014) e isolamento (spec §2). | PASS |

## Project Structure

### Documentation (this feature)

```text
.specify/specs/spec-06_artigos/
├── spec.md            # o quê (vigente)
├── plan.md            # como (este arquivo)
├── tasks.md           # andamento
├── migracao.md        # registro da migração para o modelo em camadas (2026-11-20)
└── contracts/ui-contracts.md
                       # histórico da implementação anterior (marcado como substituído)
```

### Source Code

A árvore de `pages/artigos/` está na spec §2.1. Correspondência com a spec:

| Parte | Arquivo(s) | Requisitos |
|---|---|---|
| Página | `pages/spa/artigos.astro` | FR-001, FR-002, FR-003, FR-004 |
| Elementos | `pages/spa/components/elementos/` — `Container`, `PageTitle`, `Paragraph`, `Divider`, `Grid`, `VerticalList`, `Accordion`, `LinkItem`, `PageFooter` (o `page-root` é marcação direta, por regra) | FR-003, FR-005 |
| CSS | `pages/artigos/assets/css/artigos.css` (+ `scale.css`, `tokens.css`) | FR-001, FR-007 |
| Script | `pages/artigos/assets/js/artigos.js` (importado com `?raw`) | FR-006 |
| Dados | `pages/artigos/data/artigos.json` | FR-004 |
| Artigos | `pages/artigos/artigos_pages/**/<slug>.astro` + `data/artigos/<slug>.json` | spec-08 |
| Glossários | `…/series_temporais/series_temporais_glossario.html`, `…/conceitos_ia/conceitos_ia_glossario.html` | spec §2 |
| Moldura (spec-01) | `pages/spa/assets/js/router.js` (âncora temporária, `data-parent-route`, normalização de `.html`) | FR-002, FR-006.2 |

## Pontos de atenção

- A navegação após a seleção usa uma âncora temporária clicada dentro da página, para que o listener global do
  roteador a intercepte; sem o roteador (acesso direto), segue a navegação nativa.

## Pendências conhecidas

Nenhuma.
