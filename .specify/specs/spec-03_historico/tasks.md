# Tasks: Estrutura e Conteúdo Integral da Página "Histórico"

**Input**: Design documents from `.specify/specs/spec-03_historico/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story, ensuring exhaustive coverage of all 5 professional experiences without truncation.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

> **Nota (2026-12-03):** as fases 1 a 7 registram a implementação anterior, com classes próprias da página e
> medidas fixas; a página foi depois migrada para o modelo em camadas (ver [migracao.md](./migracao.md) e
> [plan.md](./plan.md)). Os nomes e valores citados nelas são históricos.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure for the Histórico page.

- [x] T001 Create page directory structure at `pages/historico/` and asset directories `pages/historico/assets/css/`, `pages/historico/assets/js/`, and `pages/historico/assets/images/`
- [x] T002 [P] Verify physical presence of company logo assets in `pages/historico/assets/images/` (`logo_frete.png`, `logo_verity.png`, `logo_arezzo.png`, `logo_cvc.png`)
- [x] T003 [P] Create base CSS stylesheet at `pages/historico/assets/css/historico.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before user stories can be implemented.

- [x] T004 Create Astro page wrapper for SPA at `pages/spa/historico.astro` with `#page-content`, `data-page-id="historico"`, `data-page-title="Histórico"`, and frontmatter import of `../historico/assets/css/historico.css`
- [x] T005 [P] Create static page entry at `pages/historico.md`

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - Visualização do Conteúdo da Página de Histórico (Priority: P1) 🎯 MVP

**Goal**: Render the main header and title "Histórico Profissional" inside `#page-content` with Barlow Condensed 700 bold 32px typography.

**Independent Test**: Access the History route in the SPA, verify title typography and container layout.

### Implementation for User Story 1

- [x] T006 [US1] Implement main page title `.page-title` in `pages/historico/assets/css/historico.css` using `Barlow Condensed`, weight 700 bold, size 32px, color `#FFFFFF`, and bottom margin 16px
- [x] T007 [US1] Structure container layout in `pages/spa/historico.astro` and `pages/historico/historico.astro`

**Checkpoint**: User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 2 - Exibição Integral dos Cards de Experiência, Badges e Stack Tecnológica (Priority: P1)

**Goal**: Render all 5 professional experience cards (`.experience-card`) with logos, exact titles, badges, detailed descriptions, and tech stack shields with correct hard/soft types and colors.

**Independent Test**: Verify all 5 experience records are rendered exhaustively with correct company logos, badges, descriptions, and tech stacks.

### Implementation for User Story 2

- [x] T008 [US2] Implement `.experience-card` styles in `pages/historico/assets/css/historico.css` with vertical gradient from `#e8f4fa` to `#c1d3db`, border `1px solid #0381B0`, `border-radius: 12px`, `box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15)`, and `padding: 20px 24px`
- [x] T009 [US2] Implement `.company-logo` styles in `pages/historico/assets/css/historico.css` with 100px height for Experience 1 (`width: auto`, `object-fit: contain`)
- [x] T010 [US2] Implement `.job-title` styles in `pages/historico/assets/css/historico.css` using `Barlow Condensed`, weight 700 bold, size 34px, color `#000000`
- [x] T011 [US2] Implement `.badge` styles in `pages/historico/assets/css/historico.css` with gradient `#FFFDEB` to `#FFF9D2`, border `1px solid #0381B0`, `border-radius: 20px`, padding `6px 16px`, font-size `20px`, weight 600, color `#000000`
- [x] T012 [US2] Implement `.job-description` styles in `pages/historico/assets/css/historico.css` with monospace font (`Courier New`/`Consolas`), size `22px`, weight 800, color `#0a0c0c`, `line-height: 1.5`, and justified alignment
- [x] T013 [US2] Implement `.tech-stack-block` and `.tech-stack-title` styles in `pages/historico/assets/css/historico.css` (title in monospace green 22px, block border-radius 16px)
- [x] T014 [US2] Implement `.tech-shield` styles for hard skills (background `#5E718D`, color `#FFFFFF`, `border-radius: 12px`, size 20px) and soft skills (background `#3CA296`, color `#FFFFFF`)
- [x] T015 [US2] Render **Experiência 1: Frete.com** in `pages/spa/historico.astro` with logo (`/pages/historico/assets/images/logo_frete.png`), cargo "Analista de BI", badges (`maio 2025 a março 2026`, `10 meses`, `PJ`, `Remoto`, `Logística`), description, and 12 hard skill shields: Microsoft SQL Server, Python, DuckDB, n8n, dbt, API REST (Consumo), Postman, Swagger, Microsoft Excel, Drawio, SCRUM, Github
- [x] T016 [US2] Render **Experiência 2: Verity Consultoria em Tecnologia** in `pages/spa/historico.astro` with logo (`/pages/historico/assets/images/logo_verity.png`), cargo "Analista de BI", badges (`março 2023 a março 2025`, `2 anos`, `CLT`, `Remoto`, `Seguros`), description, 11 hard skill shields (Progress 4GL, SQL, Excel, Integração com APIS, Swagger, Postman, DrawIO, Jira, Scrum, Bitbucket, Service Now), and 2 soft skill shields (Análise de Sistema, Modelagem de dados)
- [x] T017 [US2] Render **Experiência 3: Arezzo&Co** in `pages/spa/historico.astro` with logo (`/pages/historico/assets/images/logo_arezzo.png`), cargo "Analista de dados", badges (`janeiro 2021 a outubro 2022`, `1 ano e 6 meses`, `PJ`, `Remoto`, `Varejo`), description, and 8 hard skill shields: Databricks, SQL, PySpark, Delta Lake, Power BI, Python, Excel, Git
- [x] T018 [US2] Render **Experiência 4: CVC Viagens e Turismo** in `pages/spa/historico.astro` with logo (`/pages/historico/assets/images/logo_cvc.png`), cargo "Especialista em TI", badges (`janeiro 2018 a janeiro 2021`, `3 anos`, `CLT`, `Presencial`, `e-commerce de turismo`), description, and 5 hard skill shields: SQL Server, Oracle, Excel, C#, Databricks
- [x] T019 [US2] Render **Experiência 5: Submarino (varejo e turismo) e B2W Digital** in `pages/spa/historico.astro` with logo (`/pages/historico/assets/images/logo_submarino.png`), cargo "Analista de dados", badges (`janeiro 2015 a dezembro 2017`, `3 anos`, `PJ`, `Presencial`, `ecommerce`), description, and 7 hard skill shields: Databricks, SQL, PySpark, Delta Lake, Power BI, Python, Excel, Git

**Checkpoint**: All 5 experience records rendered exhaustively with complete metadata, descriptions, and stacks.

---

## Phase 5: User Story 3 - Integração SPA e Navegação sem Recarregamento (Priority: P2)

**Goal**: Integrate the history page into the SPA client-side router and update breadcrumbs.

**Independent Test**: Navigate to History via SPA menu and verify seamless injection into `#page-content-host` without full reload.

### Implementation for User Story 3

- [x] T020 [US3] Verify SPA route configuration for `/spa/historico/` and ensure dynamic content injection via `fetch` works correctly without relative path errors
- [x] T021 [US3] Update breadcrumb controller logic to reflect active state "Histórico" when page is loaded

**Checkpoint**: Seamless SPA navigation and breadcrumb updates confirmed.

---

## Phase 6: User Story 4 - Adaptabilidade Responsiva para Tablets e Dispositivos Móveis (Priority: P2)

**Goal**: Ensure flawless responsive layout across tablets and mobile viewports.

**Independent Test**: Test viewport resizing at < 767px (mobile) and 768px-1023px (tablet).

### Implementation for User Story 4

- [x] T022 [US4] Implement Tablet media query (768px to 1023px) in `pages/historico/assets/css/historico.css` for 2-column badge layout
- [x] T023 [US4] Implement Mobile media query (< 767px) in `pages/historico/assets/css/historico.css` reducing title to 24px, card padding to 12px, logo to 80px, and 2-column badge grid (`repeat(2, 1fr)`)

**Checkpoint**: Responsive styling verified across devices.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Validation, asset checks, and build verification.

- [x] T024 [P] Verify absolute paths usage for all static images (`/pages/historico/assets/images/...`) per SPA asset resolution convention
- [x] T025 Run `npm run build` to validate static generation and bundle compilation without errors
- [x] T026 Execute quickstart validation scenarios from `quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies
- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup
- **User Stories (Phase 3-6)**: Depend on Foundational completion
- **Polish (Phase 7)**: Depends on all user stories being complete

### Parallel Opportunities
- T001, T002, T003 can run in parallel.
- T015 to T019 (rendering the 5 experiences) can be implemented in parallel blocks.
- T024, T025, T026 run in final polish phase.

---

## Remoção de Página Avulsa (2026-11-26)

- [X] T027 Excluir `pages/historico.md` (criado pela T005): publicava em `/historico/` um texto cru, fora da SPA, com cargos fictícios que não correspondem a `@dados`; a página real é `pages/historico/historico.astro` (rota SPA `/spa/historico/`). Nenhum link, script ou build dependia dele — `pages/`

---

## Adequação do GSK (issue #43 — 2026-12-03)

**Objetivo**: spec, plan e tasks coerentes com o código e com a constituição 2.1.0, sem regras repetidas. Andamento em `docs/tarefas/adequacao-gsk.md`.

- [X] T028 Conferir a seção Estrutura, os textos e as fontes de dados contra `pages/spa/historico.astro`, `historico.css` e `historico.json` (sem divergências; pendências de conteúdo do §6.1 confirmadas) — `spec.md`
- [X] T029 FR-006 passa a apontar para o contrato de fragmento (spec-01 FR-014); FR-007 a FR-009 viram um ponteiro para a constituição (Princípio VI); §2 aponta para a spec-01 FR-006.3 em vez de citar o `ROUTE_PARENT_MAP` — `spec.md`
- [X] T030 Remover da spec o que tem outro dono: versão da constituição e stack, fontes e `spa-layout.css` (§9); caminhos absolutos e validação com build (§10, agora "Assets" com ponteiros) — `spec.md`
- [X] T031 Reescrever o plano para a implementação atual (Constitution Check 2.1.0, com o título novo do Princípio IV) e marcar como histórico `research.md`, `data-model.md` e `quickstart.md` — `plan.md`
- [X] T032 Executar `npm run build` sem erros — raiz do projeto

---

## Melhorias visuais (issue #45 — 2026-12-04)

**Objetivo**: card azul, selos azul-claro e azul/verde, e títulos `header:padrao1|2|3` no Histórico, sem alterar as outras páginas. Decisões em `docs/tarefas/cores-historico.md`.

- [X] T033 Tokens novos (`--cor-card-azul`, `--cor-badge-azul-claro`, `--cor-badge-azul`, `--cor-badge-verde`, `--cor-texto-badge-petroleo`, `--cor-titulo-grafite`, `--cor-titulo-petroleo`, `--fs-acrescimo`) e fichas `card:azul`, `badge:azul-claro|azul|verde`, `header:padrao1|2|3` — `.specify/catalog/estilos.md`
- [X] T034 Listas de estilos de `card`, `badge` e `header`; regras de título e subtítulo e de texto vazio no `header` — `.specify/catalog/elementos.md`
- [X] T035 Regra R-N09 (texto vazio vindo do item omite o elemento) — `.specify/catalog/notacao-estrutura.md`
- [X] T036 Estrutura (§4), US2, edge cases, FR-005, FR-010, Key Entities e Fontes de dados — `spec.md`
- [X] T037 Tokens em `pages/spa/assets/css/tokens.css` e `--fs-acrescimo` em `pages/spa/assets/css/scale.css`
- [X] T038 Campo `empresa` (sai `logo.legenda`) e estilos `azul`/`verde` na stack — `pages/historico/data/historico.json`
- [X] T039 `[header]` omitido quando o título vem vazio (R-N09) — `pages/spa/components/elementos/Header.astro`
- [X] T040 Nova Estrutura — `pages/spa/historico.astro`
- [X] T041 Gerar de novo a folha só com os estilos usados (R-S02) — `pages/historico/assets/css/historico.css`
- [X] T042 `npm run build` sem erros e conferência no navegador: tamanhos em 375, 1024 e 1920px, sem rolagem horizontal, card com `empresa` vazia sem título; HTML de Sobre, Formação, Portfólio, Artigos e Contatos igual ao anterior (fora espaços em branco). `npx astro check` não roda: `@astrojs/check` não está instalado
- [X] T043 Painel de stack em `panel:gelo` (fundo `#EBF8FB`, espaço interno vertical `--space-sm`), selos `azul`/`verde` com borda `--cor-preto`, e espaço abaixo de `header:padrao2` e `header:padrao3` reduzido para `--space-xs` — `estilos.md`, `elementos.md`, `spec.md`, `tokens.css`, `historico.astro`, `historico.css`; build sem erros e conferido no navegador
- [X] T044 Cargo (`header:padrao2`) mais 3px: `calc(--fs-lg + --fs-acrescimo * 1.75)`, total de +7px sobre o `--fs-lg` (23 / 25 / 25 → 29px) — `estilos.md` primeiro, depois `historico.css`; build sem erros e conferido no navegador
- [X] T045 Título da stack passa a "Habilidades utilizadas"; selos `azul`/`verde` com espaço interno `calc(--space-xs * 0.5) --space-sm`; `badge:azul-claro` com texto +2px (`calc(--fs-base + --fs-acrescimo * 0.5)`) e espaço vertical `--space-sm` — `spec.md` e `estilos.md` primeiro, depois `historico.astro` e `historico.css`; build sem erros e conferido no navegador

---

## Selos da stack como shields do GitHub (issue #49 — 2026-12-10)

**Objetivo**: os itens de "Habilidades utilizadas" com o visual de shield flat do GitHub (experimento na branch `feat/exp-shields-historico`, aprovado).

- [X] T046 `badge:azul` e `badge:verde` como shield flat: fundo sólido (`--cor-shield-azul` #007EC6 = hard, `--cor-shield-verde` #2E7D32 = soft), texto branco com `--sombra-texto-shield`, cantos `--raio-shield` (3px), sem borda, `--fonte-texto` em `--fs-sm`; token `--cor-badge-verde` removido (sem uso) — `estilos.md` primeiro, depois `tokens.css` e `historico.css`
- [X] T047 `npm run build` sem erros e conferência no navegador (desktop)
- [X] T048 Texto dos shields `azul`/`verde` em negrito (`font-weight: 700`) — `estilos.md`, `historico.css` (mesma mudança no Portfólio, spec-05 T058)
