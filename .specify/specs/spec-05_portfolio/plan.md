# Implementation Plan: Página "Portfólio" (`portfolio.astro`)

**Branch**: `spec-05_portfolio` | **Date**: 2026-11-17 (Updated: 2026-12-04 — adequação do GSK, issue #43) | **Spec**: [spec.md](./spec.md)

> Este plano descreve a implementação **atual** (página no modelo em camadas). A versão anterior, com classes
> próprias da página (`.portfolio-header`, `.selection-button`, `.category-section`, `.project-card`,
> `.hability-tag-*`), projetos escritos no frontmatter e medidas fixas, está no histórico do git e no
> [registro de migração](migracao.md).

## Summary

A página é o documento `pages/spa/portfolio.astro`: monta, com componentes do catálogo, um cabeçalho fixo (título
"Portfólio de Projetos" e a barra de categorias) e uma sub-seção por categoria de `portfolio.json`, com um grid de
cards de projeto (capa, título, resumo e tags) só nas categorias que têm projetos, conforme a seção **Estrutura** da
spec. O script `portfolio.js` faz a navegação por categorias (clique, scroll-spy e âncora inicial). As subpáginas
de projeto (`pages/portfolio/projetos/`) são HTML estático legado. Tudo é carregado pelo roteador da moldura (spec-01).

## Technical Context

**Language/Version**: Astro (componentes `.astro`, SSG), HTML5, CSS3 puro, Vanilla JS (ES modules).
**Primary Dependencies**: Astro (build). Nenhuma dependência de runtime no cliente. A subpágina `pagina_teste.html`
carrega Tailwind por CDN (exceção do Princípio I, regras na spec-06 §2).
**Storage**: N/A — categorias e projetos em `pages/portfolio/data/portfolio.json`, lidos no build.
**Testing**: cenários de aceitação da spec (§3) e critérios de sucesso (§8), conferidos no navegador; `npm run build`.
**Target Platform**: navegadores modernos, do celular (~375px) a 1920px+; na SPA e em acesso direto.
**Project Type**: página de conteúdo da SPA (fragmento injetado pelo roteador) com subpáginas.
**Performance Goals**: renderização em < 150ms (SC-001).

## Constitution Check (v2.1.0)

| Princípio | Como a página cumpre | Status |
|---|---|---|
| I. Stack mandatória | Astro só para componentes e build; CSS puro; Vanilla JS. Tailwind só por CDN na subpágina legada `pagina_teste.html` (exceção do I). | PASS |
| II. Estrutura de páginas | Fonte única `pages/spa/portfolio.astro`; `pages/portfolio/` só com `assets/`, `data/` e as subpáginas legadas `projetos/` (fora da regra de fonte única); CSS importado no frontmatter; script em `assets/js/`; capas e links por caminho absoluto. | PASS |
| III. Design e UI | Aparência só pelos estilos de `estilos.md`; `portfolio.css` contém apenas os elementos e estilos que a página usa. | PASS |
| IV. Integridade do repositório | Texto em LF; as capas (AVIF) marcadas como binárias pelo `.gitattributes`. | PASS |
| V. Nomenclatura de specs | `.specify/specs/spec-05_portfolio/` com `spec.md`, `plan.md`, `tasks.md`. | PASS |
| VI. Responsiva e fluida | Tamanhos só pelos tokens de `scale.css`; colunas do grid por variável inline (`--colunas-768`); folga do cabeçalho medida em tempo de execução (`--page-header-h`). As subpáginas legadas usam medidas fixas até serem reescritas (exceção do VII). | PASS |
| VII. Especificação em camadas | Estrutura na spec (§4), elementos em `elementos.md`, estilos em `estilos.md`. Subpáginas de projeto: exceção do VII, com contrato de fragmento (spec-01 FR-014). | PASS |

## Project Structure

### Documentation (this feature)

```text
.specify/specs/spec-05_portfolio/
├── spec.md            # o quê (vigente)
├── plan.md            # como (este arquivo)
├── tasks.md           # andamento
├── migracao.md        # registro da migração para o modelo em camadas (2026-11-20)
└── contracts/ui-contracts.md
                       # histórico da implementação anterior (marcado como substituído)
```

### Source Code

A árvore de `pages/portfolio/` está na spec §2.1. Correspondência com a spec:

| Parte | Arquivo(s) | Requisitos |
|---|---|---|
| Página | `pages/spa/portfolio.astro` | FR-001, FR-002, FR-003, FR-004 |
| Elementos | `pages/spa/components/elementos/` — `PageHeader`, `PageTitle`, `AnchorNav`, `Subsection`, `Grid`, `MediaCard`, `TagList`, `Badge` (o `page-root` é marcação direta, por regra) | FR-003 |
| CSS | `pages/portfolio/assets/css/portfolio.css` (+ `scale.css`, `tokens.css`) | FR-001, FR-008 |
| Script | `pages/portfolio/assets/js/portfolio.js` (importado com `?raw`) | FR-006 |
| Dados | `pages/portfolio/data/portfolio.json` | FR-004 |
| Capas | `pages/portfolio/assets/images/` | spec §10 |
| Subpáginas de projeto | `pages/portfolio/projetos/AES1/AES1.html`, `pages/portfolio/projetos/testes/pagina_teste.html` | spec §2.2 |
| Moldura (spec-01) | `pages/spa/assets/css/spa.css` (`.content-host:has(.page-header)`), `pages/spa/assets/js/router.js` | FR-005, FR-007 |

## Pontos de atenção

- O cabeçalho fixo (`position: sticky`) ancora no `#page-content-host`, que é quem rola; nenhum ancestral entre os
  dois pode ter `overflow`, senão o sticky passa a ancorar no elemento errado.

## Pendências conhecidas

Nenhuma.
