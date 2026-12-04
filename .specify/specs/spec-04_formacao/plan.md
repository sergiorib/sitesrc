# Implementation Plan: Página "Formação" (`formacao.astro`)

**Branch**: `spec-04_formacao` | **Date**: 2026-11-09 (Updated: 2026-12-04 — adequação do GSK, issue #43) | **Spec**: [spec.md](./spec.md)

> Este plano descreve a implementação **atual** (página no modelo em camadas). A versão anterior, com classes
> próprias da página (`.panel-container`, `.section-group`, `.formacao-card`, `.course-title`), formações escritas
> na marcação e medidas fixas, está no histórico do git e no [registro de migração](migracao.md).

## Summary

A página é o documento `pages/spa/formacao.astro`: monta, com componentes do catálogo, o título "Formação" e as
três seções ('Acadêmica', 'Idiomas', 'Treinamentos'), cada uma com um grid de cards (logo, título e, quando o item
tem `badge`, o selo), um card por item de `formacao.json`, conforme a seção **Estrutura** da spec. É carregada
pelo roteador da moldura (spec-01).

## Technical Context

**Language/Version**: Astro (componentes `.astro`, SSG), HTML5, CSS3 puro. Sem JavaScript próprio.
**Primary Dependencies**: Astro (build). Nenhuma dependência de runtime no cliente.
**Storage**: N/A — formações em `pages/formacao/data/formacao.json`, lidas no build.
**Testing**: cenários de aceitação da spec (§3) e critérios de sucesso (§8), conferidos no navegador; `npm run build`.
**Target Platform**: navegadores modernos, do celular (~375px) a 1920px+.
**Project Type**: página de conteúdo da SPA (fragmento injetado pelo roteador).
**Performance Goals**: renderização em < 150ms (SC-001).

## Constitution Check (v2.1.0)

| Princípio | Como a página cumpre | Status |
|---|---|---|
| I. Stack mandatória | Astro só para componentes e build; CSS puro; sem JS próprio. | PASS |
| II. Estrutura de páginas | Fonte única `pages/spa/formacao.astro`; `pages/formacao/` só com `assets/` e `data/`; CSS importado no frontmatter; logos por caminho absoluto. | PASS |
| III. Design e UI | Aparência só pelos estilos de `estilos.md`; `formacao.css` contém apenas os elementos e estilos que a página usa. | PASS |
| IV. Integridade do repositório | Texto em LF; os logos (PNG) marcados como binários pelo `.gitattributes`. | PASS |
| V. Nomenclatura de specs | `.specify/specs/spec-04_formacao/` com `spec.md`, `plan.md`, `tasks.md`. | PASS |
| VI. Responsiva e fluida | Tamanhos só pelos tokens de `scale.css`; colunas dos grids por variáveis inline (`--colunas-768`, `--colunas-1024`). | PASS |
| VII. Especificação em camadas | Estrutura na spec (§4), elementos em `elementos.md`, estilos em `estilos.md`. | PASS |

## Project Structure

### Documentation (this feature)

```text
.specify/specs/spec-04_formacao/
├── spec.md            # o quê (vigente)
├── plan.md            # como (este arquivo)
├── tasks.md           # andamento
├── migracao.md        # registro da migração para o modelo em camadas (2026-11-20)
└── research.md · data-model.md · quickstart.md · contracts/ui-contracts.md
                       # histórico da implementação anterior (marcados como substituídos)
```

### Source Code

A árvore de `pages/formacao/` está na spec §2.1. Correspondência com a spec:

| Parte | Arquivo(s) | Requisitos |
|---|---|---|
| Página | `pages/spa/formacao.astro` | FR-001, FR-003, FR-004, FR-006 |
| Elementos | `pages/spa/components/elementos/` — `Container`, `PageTitle`, `Subsection`, `Grid`, `Card`, `Logo`, `Header`, `Badge` (o `page-root` é marcação direta, por regra) | FR-003 |
| CSS | `pages/formacao/assets/css/formacao.css` (+ `scale.css`, `tokens.css`) | FR-001, FR-007 |
| Dados | `pages/formacao/data/formacao.json` | FR-004, FR-005 |
| Logos | `pages/formacao/assets/images/` | spec §10 |

## Pendências conhecidas

Nenhuma.
