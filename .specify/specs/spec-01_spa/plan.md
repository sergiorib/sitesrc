# Implementation Plan: Moldura da SPA (Layout Base, Sidebar, Breadcrumbs e Área de Conteúdo)

**Branch**: `spec-01_spa` | **Date**: 2026-10-29 (Updated: 2026-12-03 — adequação do GSK, issue #43) | **Spec**: [spec.md](./spec.md)

> Este plano descreve a implementação **atual** (moldura no modelo em camadas, migrada em 2026-11-20 — ver
> [migracao.md](./migracao.md)). A versão anterior, com componentes próprios da SPA e medidas fixas, está no
> histórico do git.

## Summary

A moldura é o documento `pages/spa/spa.astro`: monta, com componentes do catálogo, o layout em tela cheia,
a sidebar (identidade + menu), a régua de breadcrumbs e a área de conteúdo (`#page-content-host`), e carrega a
página "Sobre" como conteúdo inicial. Três módulos em Vanilla JS fazem a navegação sem recarregar a moldura:
roteador (`fetch` + `DOMParser` + History API), item ativo do menu e trilha de breadcrumbs. Rotas inexistentes
exibem a página de fallback `pages/spa/default.astro`.

## Technical Context

**Language/Version**: Astro (componentes `.astro`, SSG), HTML5, CSS3 puro, Vanilla JS (ES2022+).
**Primary Dependencies**: Astro (build). Nenhuma dependência de runtime no cliente.
**Storage**: N/A — estado de navegação em memória e na History API; dados do menu e da identidade em `pages/spa/data/navegacao.json`.
**Testing**: cenários de aceitação da spec (§3) e critérios de sucesso (§8), conferidos no navegador; `npm run build`.
**Target Platform**: navegadores modernos (Chrome, Firefox, Edge, Safari), do celular (~375px) a 1920px+.
**Project Type**: SPA estática (Astro SSG + roteamento client-side).
**Performance Goals**: moldura visível em < 1s; troca de página em < 300ms, sem recarregar a moldura (SC-001, SC-002).

## Constitution Check (v2.1.0)

| Princípio | Como a moldura cumpre | Status |
|---|---|---|
| I. Stack mandatória | Astro só para componentes e build; CSS puro; Vanilla JS. | PASS |
| II. Estrutura de páginas | Tudo em `pages/spa/` (`assets/css`, `assets/images`, `assets/js`, `data/`); CSS importado no frontmatter; ids da moldura estáveis; imagens por caminho absoluto, publicadas no build (FR-013). | PASS |
| III. Design e UI | Aparência só pelos estilos de `estilos.md` (moldura: §1.1 Base do documento e §9); `spa.css` e `default.css` contêm apenas o que usam. | PASS |
| IV. Integridade do repositório | Arquivos de texto em LF e imagens marcadas como binárias pelo `.gitattributes`. | PASS |
| V. Nomenclatura de specs | `.specify/specs/spec-01_spa/` com `spec.md`, `plan.md`, `tasks.md`. | PASS |
| VI. Responsiva e fluida | Tamanhos só pelos tokens de `scale.css`; breakpoints 768/1024/1280; sidebar no topo abaixo de 1024px e lateral a partir dele. | PASS |
| VII. Especificação em camadas | Estrutura na spec (§4), elementos da moldura em `elementos.md` (cat. 8), estilos em `estilos.md`. | PASS |

Exceções registradas na spec §9: `subpagina-demo.astro` (demonstração, fora do modelo) e a mensagem de
emergência do roteador (FR-006.5), com cores e medidas fixas.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/spec-01_spa/
├── spec.md            # o quê (vigente)
├── plan.md            # como (este arquivo)
├── tasks.md           # andamento
├── migracao.md        # registro da migração para o modelo em camadas (2026-11-20)
└── research.md · data-model.md · quickstart.md · checklists/requirements.md ·
    contracts/router-contract.md · contracts/ui-contracts.md
                       # histórico da implementação anterior (marcados como substituídos);
                       # o comportamento do roteador vigente está na spec (FR-006, FR-014)
```

### Source Code

A árvore de `pages/spa/` está na spec §2.1. Correspondência com a spec:

| Parte | Arquivo(s) | Requisitos |
|---|---|---|
| Documento da SPA | `pages/spa/spa.astro` (servido em `/` por `pages/index.astro`) | FR-001, FR-002 |
| Elementos da moldura | `pages/spa/components/elementos/` — `AppLayout`, `Sidebar`, `IdentityCard`, `NavMenu`, `MainArea`, `Breadcrumbs`, `ContentHost` | FR-002, FR-003 |
| Página de fallback | `pages/spa/default.astro` + `assets/css/default.css` | FR-002, FR-006.5 |
| CSS | `assets/css/spa.css` (base do documento + moldura), `scale.css`, `tokens.css` | FR-001, FR-010 a FR-012 |
| Dados | `data/navegacao.json` | FR-009 |
| Roteador | `assets/js/router.js` | FR-005, FR-006, FR-014 |
| Menu | `assets/js/nav.js` | FR-004, FR-007 |
| Breadcrumbs | `assets/js/breadcrumbs.js` | FR-008 |
| Publicação de imagens | integração `copiar-imagens-das-paginas` em `astro.config.mjs` | FR-013 |

Os três `.js` ficam sob `pages/` e por isso exportam um `GET()` de compatibilidade com o roteamento por
arquivos do Astro.

## Pendências conhecidas

Registradas na spec e no backlog de `docs/tarefas/adequacao-gsk.md`:
- acesso direto ou refresh fora de `/`/`/spa` entrega só o fragmento, sem a moldura (spec §3.5);
- o mapa de rotas do `router.js` repete os ids do menu em vez de ler `navegacao.json` (FR-009);
- a mensagem de emergência do roteador usa cores e medidas fixas (FR-006.5).
