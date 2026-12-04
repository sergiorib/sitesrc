# Implementation Plan: Página "Sobre mim" (`sobre.astro`)

**Branch**: `spec-02_sobre` | **Date**: 2026-10-29 (Updated: 2026-12-03 — adequação do GSK, issue #43) | **Spec**: [spec.md](./spec.md)

> Este plano descreve a implementação **atual** (página no modelo em camadas). A versão anterior, com
> componentes próprios da página (`AboutPanel`, `SkillsPanel`, `SkillCard`, `SkillItemRow`, `StarRating`) e
> medidas fixas, está no histórico do git.

## Summary

A página é o documento `pages/spa/sobre.astro`: monta, com componentes do catálogo, os painéis "Sobre mim"
(biografia e botão de download do currículo) e "Habilidades" (legenda de estrelas e os grids de Hard-Skills e
Soft-Skills, com itens recolhíveis e avaliação por estrelas), conforme a seção **Estrutura** da spec. É a página
inicial da SPA e é carregada pelo roteador da moldura (spec-01).

## Technical Context

**Language/Version**: Astro (componentes `.astro`, SSG), HTML5, CSS3 puro. Sem JavaScript próprio (os grupos recolhíveis usam `<details>`).
**Primary Dependencies**: Astro (build). Nenhuma dependência de runtime no cliente.
**Storage**: N/A — textos e legenda inline na página; habilidades em `pages/sobre/data/skills.json`.
**Testing**: cenários de aceitação da spec (§3) e critérios de sucesso (§8), conferidos no navegador; `npm run build`.
**Target Platform**: navegadores modernos, do celular (~375px) a 1920px+.
**Project Type**: página de conteúdo da SPA (fragmento injetado pelo roteador).
**Performance Goals**: injeção em < 150ms (SC-001).

## Constitution Check (v2.1.0)

| Princípio | Como a página cumpre | Status |
|---|---|---|
| I. Stack mandatória | Astro só para componentes e build; CSS puro; sem JS próprio. | PASS |
| II. Estrutura de páginas | Fonte única `pages/spa/sobre.astro`; `pages/sobre/` só com `assets/` e `data/`; CSS importado no frontmatter; imagens por caminho absoluto. | PASS |
| III. Design e UI | Aparência só pelos estilos de `estilos.md`; `sobre.css` contém apenas os elementos e estilos que a página usa. | PASS |
| IV. Integridade do repositório | Texto (inclusive os ícones SVG) em LF; o PDF marcado como binário pelo `.gitattributes`. | PASS |
| V. Nomenclatura de specs | `.specify/specs/spec-02_sobre/` com `spec.md`, `plan.md`, `tasks.md`. | PASS |
| VI. Responsiva e fluida | Tamanhos só pelos tokens de `scale.css`; colunas e direção por configuração (768/1280). | PASS |
| VII. Especificação em camadas | Estrutura na spec (§4), elementos em `elementos.md`, estilos em `estilos.md`. | PASS |

## Project Structure

### Documentation (this feature)

```text
.specify/specs/spec-02_sobre/
├── spec.md            # o quê (vigente)
├── plan.md            # como (este arquivo)
├── tasks.md           # andamento
└── research.md · data-model.md · quickstart.md · checklists/requirements.md ·
    contracts/ui-contracts.md
                       # histórico da implementação anterior (marcados como substituídos)
```

### Source Code

A árvore de `pages/sobre/` está na spec §2.1. Correspondência com a spec:

| Parte | Arquivo(s) | Requisitos |
|---|---|---|
| Página | `pages/spa/sobre.astro` | FR-001, FR-003, FR-017, FR-017a |
| Elementos | `pages/spa/components/elementos/` — `Panel`, `Header`, `Subsection`, `Divider`, `Grid`, `Card`, `VerticalList`, `Paragraph`, `IconLink`, `Legend`, `LegendItem`, `SkillItem`, `StarRating` (o `page-root` é marcação direta, por regra) | FR-003 |
| CSS | `pages/sobre/assets/css/sobre.css` (+ `scale.css`, `tokens.css`) | FR-001, FR-019 |
| Dados | `pages/sobre/data/skills.json`; textos, legenda e CV inline na página | FR-018 |
| Currículo | `pages/sobre/data/CV_Sergio_Ribeiro_Dados_BI.pdf`, importado com `?url` | FR-022 |
| Ícones | `pages/sobre/assets/images/` | spec §10 |

## Pendências conhecidas

- `docs/99_lista_habilidades.md` é o rascunho da versão 2 da taxonomia (148 itens, notas revistas), ainda não
  aplicado ao `skills.json` (FR-018). Aplicá-lo é uma alteração de dados da página, a fazer numa tarefa própria.
