# Implementation Plan: Página "Meus Contatos" (`contatos.astro`)

**Branch**: `07-contatos` | **Date**: 2026-11-11 (Updated: 2026-12-04 — adequação do GSK, issue #43) | **Spec**: [spec.md](./spec.md)

> Este plano descreve a implementação **atual** (página no modelo em camadas). A versão anterior, com classes
> próprias da página (`.contacts-page`, `.contact-grid`, `.contact-card`), dados no frontmatter, cópia da página em
> `pages/contatos/contatos.astro` e breakpoints 720/380px, está no histórico do git, no
> [registro de migração](migracao.md) e em [contracts/ui-contracts.md](contracts/ui-contracts.md) (marcado como substituído).

## Summary

A página é o documento `pages/spa/contatos.astro`: monta, com componentes do catálogo, o título e um grid de uma
coluna com um `link-card` por contato, conforme a seção **Estrutura** da spec. Os contatos vêm de `contatos.json`.
O script `contatos.js` só trata o botão "Copiar" dos cartões. A página é carregada pelo roteador da moldura (spec-01).

## Technical Context

**Language/Version**: Astro (componentes `.astro`, SSG), HTML5, CSS3 puro, Vanilla JS (ES modules).
**Primary Dependencies**: Astro (build). Nenhuma dependência de runtime no cliente.
**Storage**: N/A — contatos em `pages/contatos/data/contatos.json`, lido no build.
**Testing**: cenários de aceitação da spec (§3) e critérios de sucesso (§8), conferidos no navegador; `npm run build`.
**Target Platform**: navegadores modernos, do celular (~375px) a 1920px+; na SPA e em acesso direto.
**Project Type**: página de conteúdo da SPA (fragmento injetado pelo roteador).
**Performance Goals**: renderização em < 150ms (SC-001).

## Constitution Check (v2.1.0)

| Princípio | Como a página cumpre | Status |
|---|---|---|
| I. Stack mandatória | Astro só para componentes e build; CSS puro; Vanilla JS. | PASS |
| II. Estrutura de páginas | Fonte única `pages/spa/contatos.astro`; `pages/contatos/` só com `assets/` e `data/`; CSS importado no frontmatter; script em `assets/js/`; ícones por caminho absoluto. | PASS |
| III. Design e UI | Aparência só pelos estilos de `estilos.md`; `contatos.css` contém apenas os elementos e estilos que a página usa. | PASS |
| IV. Integridade do repositório | Texto em LF; ícones SVG (texto). | PASS |
| V. Nomenclatura de specs | `.specify/specs/spec-07_contatos/` com `spec.md`, `plan.md`, `tasks.md`. | PASS |
| VI. Responsiva e fluida | Tamanhos só pelos tokens de `scale.css`; colunas do grid por variável inline (`--colunas`). | PASS |
| VII. Especificação em camadas | Estrutura na spec (§4), elementos em `elementos.md`, estilos em `estilos.md`. | PASS |

## Project Structure

### Documentation (this feature)

```text
.specify/specs/spec-07_contatos/
├── spec.md            # o quê (vigente)
├── plan.md            # como (este arquivo)
├── tasks.md           # andamento
├── migracao.md        # registro da migração para o modelo em camadas (2026-11-20)
├── research.md, data-model.md, quickstart.md, contracts/ui-contracts.md
                       # histórico da implementação anterior (marcados como substituídos)
```

### Source Code

A árvore de `pages/contatos/` está na spec §2.1. Correspondência com a spec:

| Parte | Arquivo(s) | Requisitos |
|---|---|---|
| Página | `pages/spa/contatos.astro` | FR-001, FR-002, FR-003, FR-005 |
| Elementos | `pages/spa/components/elementos/` — `PageTitle`, `Grid`, `LinkCard` (o `page-root` é marcação direta, por regra) | FR-003, FR-006 |
| CSS | `pages/contatos/assets/css/contatos.css` (+ `scale.css`, `tokens.css`) | FR-001, FR-007 |
| Script | `pages/contatos/assets/js/contatos.js` (importado com `?raw`) | FR-010 |
| Dados e ícones | `pages/contatos/data/contatos.json`, `pages/contatos/assets/images/*.svg` | FR-005 |
| Moldura (spec-01) | `pages/spa/assets/js/router.js` | FR-002, FR-004 |

## Pendências conhecidas

Nenhuma.
