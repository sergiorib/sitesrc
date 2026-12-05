# Implementation Plan: Página "Histórico" (`historico.astro`)

**Branch**: `spec-03_historico` | **Date**: 2026-11-09 (Updated: 2026-12-03 — adequação do GSK, issue #43; 2026-12-04 — cores e títulos novos, issue #45) | **Spec**: [spec.md](./spec.md)

> Este plano descreve a implementação **atual** (página no modelo em camadas). A versão anterior, com classes
> próprias da página (`.experience-card`, `.job-title`, `.info-badges`, `.tech-stack-block`, `.tech-shield`),
> experiências escritas na marcação e medidas fixas, está no histórico do git e no [registro de migração](migracao.md).

## Summary

A página é o documento `pages/spa/historico.astro`: monta, com componentes do catálogo, o título "Histórico
Profissional" e a lista de cards de experiência (logo, nome da empresa como título, cargo como subtítulo, selos,
descrição e bloco de stack), um card por item de `historico.json`, conforme a seção **Estrutura** da spec. É carregada pelo roteador
da moldura (spec-01).

## Technical Context

**Language/Version**: Astro (componentes `.astro`, SSG), HTML5, CSS3 puro. Sem JavaScript próprio.
**Primary Dependencies**: Astro (build). Nenhuma dependência de runtime no cliente.
**Storage**: N/A — experiências em `pages/historico/data/historico.json`, lidas no build.
**Testing**: cenários de aceitação da spec (§3) e critérios de sucesso (§8), conferidos no navegador; `npm run build`.
**Target Platform**: navegadores modernos, do celular (~375px) a 1920px+.
**Project Type**: página de conteúdo da SPA (fragmento injetado pelo roteador).
**Performance Goals**: renderização em < 150ms (SC-001).

## Constitution Check (v2.1.0)

| Princípio | Como a página cumpre | Status |
|---|---|---|
| I. Stack mandatória | Astro só para componentes e build; CSS puro; sem JS próprio. | PASS |
| II. Estrutura de páginas | Fonte única `pages/spa/historico.astro`; `pages/historico/` só com `assets/` e `data/`; CSS importado no frontmatter; logos por caminho absoluto. | PASS |
| III. Design e UI | Aparência só pelos estilos de `estilos.md`; `historico.css` contém apenas os elementos e estilos que a página usa. | PASS |
| IV. Integridade do repositório | Texto em LF; os logos (PNG/JPG) marcados como binários pelo `.gitattributes`. | PASS |
| V. Nomenclatura de specs | `.specify/specs/spec-03_historico/` com `spec.md`, `plan.md`, `tasks.md`. | PASS |
| VI. Responsiva e fluida | Tamanhos só pelos tokens de `scale.css`; selos quebram linha (`tag-list`). | PASS |
| VII. Especificação em camadas | Estrutura na spec (§4), elementos em `elementos.md`, estilos em `estilos.md`. | PASS |

## Project Structure

### Documentation (this feature)

```text
.specify/specs/spec-03_historico/
├── spec.md            # o quê (vigente)
├── plan.md            # como (este arquivo)
├── tasks.md           # andamento
├── migracao.md        # registro da migração para o modelo em camadas (2026-11-20)
└── research.md · data-model.md · quickstart.md · contracts/ui-contracts.md
                       # histórico da implementação anterior (marcados como substituídos)
```

### Source Code

A árvore de `pages/historico/` está na spec §2.1. Correspondência com a spec:

| Parte | Arquivo(s) | Requisitos |
|---|---|---|
| Página | `pages/spa/historico.astro` | FR-001, FR-003, FR-006 |
| Elementos | `pages/spa/components/elementos/` — `Container`, `PageTitle`, `VerticalList`, `Card`, `Logo`, `Header`, `TagList`, `Badge`, `Paragraph`, `Panel` (o `page-root` é marcação direta, por regra) | FR-003, FR-010 |
| CSS | `pages/historico/assets/css/historico.css` (+ `scale.css`, `tokens.css`) | FR-001, FR-007 |
| Dados | `pages/historico/data/historico.json` | FR-004, FR-005, FR-010 |
| Logos | `pages/historico/assets/images/` | spec §10 |

## Pendências conhecidas

- Revisão de conteúdo das experiências (stack da CVC e da Submarino, descrição da Submarino, `logo_frete.jpg`
  sem uso): spec §6.1.
