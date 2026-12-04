# Implementation Plan: Modelo de Artigo (`_ArtigoLayout.astro`)

**Branch**: `feat/modelo-artigo` | **Date**: 2026-11-27 (Updated: 2026-12-04 — adequação do GSK, issue #43) | **Spec**: [spec.md](./spec.md)

> Este plano descreve a implementação **atual**. O roteiro da criação do modelo (catálogo primeiro, layout,
> dados, CSS, JS, comando) está em [tasks.md](tasks.md) e no [registro de migração](migracao.md); a versão anterior
> deste plano está no histórico do git.

## Summary

O modelo é o componente `pages/artigos/_ArtigoLayout.astro`: recebe os dados de um artigo e monta, com componentes
do catálogo, o cabeçalho fixo (título e menu) e uma `subsection` por seção, conforme a seção **Estrutura** da spec.
Cada bloco de uma seção é montado por `_ArtigoBloco.astro`, que escolhe a forma pelo `tipo` (tabela 4.1; recursivo
para `colunas`, via `Astro.self`) e interrompe o build num tipo desconhecido. Cada artigo é uma página de 3 linhas
que importa os dados `data/artigos/<slug>.json` e renderiza o modelo. O script `artigo.js` trata o menu do artigo.
Artigos novos são criados pelo comando `/novo-artigo`.

## Technical Context

**Language/Version**: Astro (componentes `.astro`, SSG), HTML5, CSS3 puro, Vanilla JS (ES modules).
**Primary Dependencies**: Astro (build). Nenhuma dependência de runtime no cliente.
**Storage**: N/A — cada artigo em `pages/artigos/data/artigos/<slug>.json`, lido no build.
**Testing**: cenários de aceitação da spec (§3) e critérios de sucesso (§8), conferidos no navegador; `npm run build`.
**Target Platform**: navegadores modernos, do celular (~375px) a 1920px+; na SPA e em acesso direto.
**Project Type**: modelo de subpágina da SPA (fragmento injetado pelo roteador).

## Constitution Check (v2.1.0)

| Princípio | Como o modelo cumpre | Status |
|---|---|---|
| I. Stack mandatória | Astro só para componentes e build; CSS puro; Vanilla JS. | PASS |
| II. Estrutura de páginas | Layout e bloco com prefixo `_` (não são rotas); dados em `data/`; CSS e script em `assets/`; links por caminho absoluto. | PASS |
| III. Design e UI | Aparência só pelos estilos de `estilos.md`; `artigo.css` contém apenas os elementos e estilos que o modelo usa. | PASS |
| IV. Integridade do repositório | Texto em LF; sem binários. | PASS |
| V. Nomenclatura de specs | `.specify/specs/spec-08_modelo_artigo/` com `spec.md`, `plan.md`, `tasks.md`. | PASS |
| VI. Responsiva e fluida | Tamanhos só pelos tokens de `scale.css`; colunas do grid por variável inline. | PASS |
| VII. Especificação em camadas | Estrutura e blocos na spec (§4, §4.1), elementos em `elementos.md`, estilos em `estilos.md`. Os glossários seguem a exceção (HTML legado). | PASS |

## Project Structure

### Documentation (this feature)

```text
.specify/specs/spec-08_modelo_artigo/
├── spec.md            # o quê (vigente)
├── plan.md            # como (este arquivo)
├── tasks.md           # andamento
└── migracao.md        # registro da conversão de Séries Temporais para o modelo (2026-11-27)
```

### Source Code

A árvore de `pages/artigos/` está na spec §2.1. Correspondência com a spec:

| Parte | Arquivo(s) | Requisitos |
|---|---|---|
| Modelo | `pages/artigos/_ArtigoLayout.astro` | FR-001, FR-003, FR-008 |
| Blocos | `pages/artigos/_ArtigoBloco.astro` | FR-006, tabela 4.1 |
| Elementos | `pages/spa/components/elementos/` — `PageHeader`, `PageTitle`, `AnchorNav`, `Container`, `Subsection`, `Paragraph`, `TextList`, `Grid`, `Card`, `Header`, `Timeline`, `LinkItem` (o `page-root` é marcação direta, por regra) | FR-001, FR-007 |
| CSS | `pages/artigos/assets/css/artigo.css` (+ `scale.css`, `tokens.css`) | FR-004, FR-009 |
| Script | `pages/artigos/assets/js/artigo.js` (importado com `?raw`) | FR-005 |
| Artigos | `pages/artigos/artigos_pages/<pasta>/<slug>.astro` + `pages/artigos/data/artigos/<slug>.json` | FR-002, §6 |
| Subpáginas (legado) | `pages/artigos/artigos_pages/<pasta>/<slug>_glossario.html` | §2 |
| Comando | `.claude/commands/novo-artigo.md` | FR-010 |
| Moldura (spec-01) | `pages/spa/assets/js/router.js`, `pages/spa/assets/css/spa.css` | FR-003, FR-008 |

## Pendências conhecidas

- Os glossários continuam em HTML estático legado; só adotam o modelo quando forem reescritos (Princípio VII).
- Backlog da tarefa de adequação (`docs/tarefas/adequacao-gsk.md`): marcador `[código]` para exemplos de SQL; menu em 3 linhas no desktop em artigos com muitas seções.
