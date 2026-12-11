---
description: "Lista de tarefas executáveis para a implementação da Página 'Sobre mim'"
---

# Tasks: Estrutura e Estilização da Página "Sobre mim" (`sobre.astro`)

**Input**: Documentos de design de `.specify/specs/spec-02_sobre/`  
**Prerequisites**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/ui-contracts.md](./contracts/ui-contracts.md), [quickstart.md](./quickstart.md)  
**Tests**: Validação visual e de integração guiada por [quickstart.md](./quickstart.md)  
**Organization**: Tarefas agrupadas por fases de infraestrutura, fundamentação e User Stories para execução e validação incrementais.

> **Nota (2026-12-03):** as fases 1 a 7 registram a implementação anterior, com componentes próprios em
> `pages/sobre/components/` e medidas fixas; a página foi depois migrada para o modelo em camadas
> (`pages/spa/sobre.astro`, ver [plan.md](./plan.md)). Os nomes e valores citados nelas são históricos.

## Formato: `- [x] [ID] [P?] [Story?] Descrição com caminho de arquivo`

- **[P]**: Tarefa executável em paralelo (arquivos distintos, sem dependências de bloqueio)
- **[Story]**: Rótulo da User Story correspondente (`[US1]`, `[US2]`, `[US3]`, `[US4]`)
- Todos os caminhos de arquivos são explícitos e isolados em `pages/sobre/` conforme a Constituição v1.0.0.

---

## Phase 1: Setup (Infraestrutura Compartilhada)

**Purpose**: Criação da estrutura de diretórios e inicialização dos assets estáticos da página "Sobre mim".

- [x] T001 Criar a estrutura completa de pastas do módulo em `pages/sobre/` (`components/`, `assets/css/`, `assets/images/`)
- [x] T002 [P] Inicializar os ícones gráficos das tecnologias (18x18px) em `pages/sobre/assets/images/`
- [x] T003 [P] Criar a folha de estilo base em `pages/sobre/assets/css/sobre.css` com as variáveis CSS de cores, gradientes, bordas e regras do efeito encastrado (`box-shadow: inset ...`)

---

## Phase 2: Foundational (Pré-Requisitos Estruturais Bloqueantes)

**Purpose**: Construção dos componentes de apresentação base e do invólucro principal da página.

- [x] T004 Implementar o componente vetorial `pages/sobre/components/StarRating.astro` para renderização das 5 estrelas em SVG puro (estrelas ativas `#2D4A22` e inativas vazadas `#CCCCCC`) com alinhamento flexível à direita via `margin-left: auto`
- [x] T005 [P] Implementar o componente modular `pages/sobre/components/SkillCard.astro` para renderizar o card de categoria com título em `#386312`, gradientes horizontais específicos (`#FFEFBA` a `#FFFFFF` para hard skills, `#C6E9BC` a `#FFFFFF` para soft skills), padding de 14px e renderização das linhas com ícones de 18x18px, rótulos e estrelas
- [x] T005b Implementar o componente recursivo `pages/sobre/components/SkillItemRow.astro` suportando árvores hierárquicas colapsáveis via `<details>` / `<summary>` e cálculo automático de média de estrelas para nós pai
- [x] T006 Criar a página mestre da seção em `pages/sobre/sobre.astro` com o contêiner raiz `#page-content`, atributos `data-page-id="sobre"` e `data-page-title="Sobre"`, importação da folha de estilos `sobre.css` e gradiente de fundo global `#16222A` a `#3A6073`

**Checkpoint**: Base e componentes atômicos estruturados.

---

## Phase 3: User Story 1 - Visualização do Painel "Sobre mim" (Priority: P1) 🎯 MVP

**Goal**: Exibir o Painel Superior com fundo em gradiente `#DAEBF2` a `#A8CCD9`, borda `#0381B0`, cantos de 10px, sombra interna encastrada, título "Sobre mim" (32px Bold preto) e o parágrafo biográfico justificado em fonte monoespaçada (22px, `#4A5B61`).

### Implementation for User Story 1

- [x] T007 [P] [US1] Implementar o componente `pages/sobre/components/AboutPanel.astro` estruturando o contêiner com o título "Sobre mim" em Barlow Condensed Bold 32px (`#000000`) e o texto biográfico oficial justificado
- [x] T008 [P] [US1] Implementar os estilos do Painel Superior em `pages/sobre/assets/css/sobre.css` aplicando fundo gradiente `#DAEBF2` a `#A8CCD9`, borda `#0381B0`, cantos de 10px, padding de 16px, margem inferior de 16px e tipografia monoespaçada (22px, `#4A5B61`, line-height 1.5)
- [x] T009 [US1] Integrar o componente `AboutPanel.astro` dentro da página principal `pages/sobre/sobre.astro`

**Checkpoint**: MVP do Painel Superior concluído.

---

## Phase 4: User Story 2 - Consulta às Habilidades Técnicas e Comportamentais com Avaliação por Estrelas (Priority: P1)

**Goal**: Exibir o Painel Inferior ("Habilidades") contendo o título em 32px Bold preto, legenda colapsável de estrelas, divisão de Hard-Skills (8 cards) e divisão de Soft-Skills (4 cards) com subgrupos hierárquicos e avaliação por estrelas.

### Implementation for User Story 2

- [x] T010 [P] [US2] Implementar o componente `pages/sobre/components/SkillsPanel.astro` contendo o título "Habilidades", legenda de estrelas, divisão de Hard-Skills e divisão de Soft-Skills
- [x] T011 [US2] Mapear a taxonomia completa de Hard-Skills (Desenvolvimento, Bancos de Dados, Análise de Dados e BI, Engenharia de Dados, Cloud e Infraestrutura, Inteligência Artificial, Infraestrutura, Metodologias e Ferramentas) e Soft-Skills (Análise e Pensamento Estratégico, Comunicação e Relacionamento, Liderança e Gestão, Resolução de Problemas e Adaptabilidade) com base em `docs/99_lista_habilidades.md` e FR-018
- [x] T012 [P] [US2] Implementar as regras de estilização dos cards, títulos de categorias (`#386312`), gradientes horizontais, ícones de 18x18px e fixação das estrelas na borda direita
- [x] T013 [US2] Integrar o componente `SkillsPanel.astro` na página principal `pages/sobre/sobre.astro` logo abaixo do `AboutPanel.astro`

**Checkpoint**: Painel de Habilidades completo com taxonomia oficial de 8 hard-skills e 4 soft-skills.

---

## Phase 5: User Story 3 - Adaptação Responsiva para Dispositivos Móveis e Tablets (Priority: P2)

**Goal**: Garantir que o grid de hard-skills se organize em 4 colunas em desktop (≥ 1200px) e soft-skills em 2 colunas, adaptando-se fluidamente em telas intermédias e colapsando para 1 coluna vertical em mobile (< 768px).

### Implementation for User Story 3

- [x] T014 [P] [US3] Implementar em `pages/sobre/assets/css/sobre.css` os grids responsivos (`.hard-skills-grid` com 4 colunas em desktop e `.soft-skills-grid` com 2 colunas)
- [x] T015 [US3] Adicionar media queries para tablets (`max-width: 1200px`) e dispositivos móveis (`max-width: 767px`), configurando 1 coluna vertical no mobile com `gap: 16px` e ajuste da biografia para 15px

**Checkpoint**: Layout responsivo verificado em desktop, tablet e mobile.

---

## Phase 6: User Story 4 - Integração Dinâmica com o Roteador SPA e Régua de Breadcrumbs (Priority: P2)

**Goal**: Assegurar que a página `pages/sobre/sobre.astro` seja consumida pelo roteador SPA da aplicação, permitindo carregamento assíncrono no Main Container e atualização da régua de Breadcrumbs para `Sobre`.

### Implementation for User Story 4

- [x] T016 [US4] Integrar a página `pages/sobre/sobre.astro` ao roteamento do sistema (`router.js`)
- [x] T017 [US4] Validar a captura dos atributos `id="page-content"`, `data-page-id="sobre"` e `data-page-title="Sobre"` pelo roteador SPA para atualização automática da régua de Breadcrumbs

**Checkpoint**: Integração SPA concluída.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Verificação de conformidade visual, qualidade de código e auditoria constitucional.

- [x] T018 [P] Executar o checklist de validação visual do [quickstart.md](./quickstart.md), inspecionando cores dos gradientes, borda `#0381B0`, sombra encastrada e cores das estrelas (`#2D4A22` e `#CCCCCC`)
- [x] T019 Validar a compilação estática do projeto executando `npx astro build` e verificando que a rota `sobre` é gerada sem avisos ou quebras
- [x] T020 Validar conformidade estrita com a Constituição v1.0.0 (zero dependências de frameworks de UI, CSS3 puro e isolamento em `pages/sobre/`)

---

## Remoção de Imagens sem Uso (2026-11-26)

- [X] T021 Apagar as 13 imagens que nenhum arquivo do site usa: `git.svg` (a habilidade "GIT" usa `conceito.svg`), `icon-dax.png`, `icon-javascript.png`, `icon-python.png`, `icon-pytorch.png`, `icon-r.png`, `icon-scikit-learn.png`, `icon-sql.png`, `icon-tensorflow.png`, `icon-xgboost.png`, `math.svg`, `python-plain.svg` e `python.svg`; retirar `git.svg` da árvore da §2 — `pages/sobre/assets/images/`
- [X] T022 Executar `npm run build` e confirmar que todas as imagens referenciadas pela página existem em `dist/pages/sobre/assets/images/`

---

## Adequação do GSK (issue #43 — 2026-12-03)

**Objetivo**: spec, plan e tasks coerentes com o código e com a constituição 2.1.0, sem regras repetidas. Andamento em `docs/tarefas/adequacao-gsk.md`.

- [X] T023 Conferir a seção Estrutura, os textos e as fontes de dados contra `pages/spa/sobre.astro` e `sobre.css` (sem divergências) — `spec.md`
- [X] T024 FR-017 passa a apontar para o contrato de fragmento (spec-01 FR-014); FR-019 a FR-021 viram um ponteiro para a constituição (Princípio VI) — `spec.md`
- [X] T025 Remover da spec o que tem outro dono: versão da constituição e stack, fontes e `spa-layout.css` (§9); caminhos absolutos e validação com build (§10, agora "Assets" com ponteiros); referência ao antigo "Princípio II, item 5" (@dados.cv) — `spec.md`
- [X] T026 Reescrever o plano para a implementação atual e marcar como histórico `research.md`, `data-model.md`, `quickstart.md` e `checklists/requirements.md` — `plan.md`
- [X] T027 Executar `npm run build` sem erros — raiz do projeto

---

## Adequações de design (issue #47 — 2026-12-08)

**Objetivo**: os painéis "Sobre mim" e "Habilidades" com o mesmo fundo sólido dos cards do Histórico. Andamento em `docs/tarefas/adequacoes-design-paginas.md`.

- [X] T028 Estilo novo `panel:azul` (fundo `--cor-card-azul`, sombra interna mantida); `panel:claro` e o token `--gradiente-painel-claro` removidos — `estilos.md`, `elementos.md`
- [X] T029 Estrutura: os dois `[panel:claro]` passam a `[panel:azul]` — `spec.md`
- [X] T030 Código: `sobre.astro` (`estilo="azul"`), `sobre.css` (`.panel--azul`), `tokens.css` (sem o degradê)
- [X] T031 Executar `npm run build` sem erros e conferir os painéis no navegador

---

## Tooltip nas habilidades (2026-12-10)

**Objetivo**: cada habilidade pode ter uma dica (`dica` no `skills.json`) exibida num balão estilizado, no mouse, no foco do teclado e no toque (folhas).

- [X] T032 Extensão compatível do `skill-item`: campo `dica?`, parte `skill-item-tooltip`, `tabindex="0"` na folha com dica — `elementos.md`
- [X] T033 Aparência do balão e estados (hover, foco, toque) — `estilos.md`
- [X] T034 Campo `dica?` em `@dados.hard-skills`/`@dados.soft-skills` e cenário de aceite US2-6 — `spec.md`
- [X] T035 Código: `SkillItem.astro` e `sobre.css`; dicas de exemplo em "Análise de requisitos de negócio e KPIs" e "CRISP-DM" — `skills.json`
- [X] T036 Executar `npm run build` sem erros e conferir o balão no navegador (desktop e celular)

---

## Revisão de conteúdo (issue #49 — 2026-12-10)

**Objetivo**: texto novo de "Sobre mim" e botão "Baixar CV" centralizado no painel.

- [X] T037 `@textos.bio` com o texto novo (4 parágrafos) — `spec.md`, `sobre.astro`
- [X] T038 Configuração nova `{alinhamento: inicio | centro}` no `icon-link` (extensão compatível; `centro` → `--alinhamento: center`, R-S06) — `elementos.md`, `estilos.md`, `IconLink.astro`, `sobre.css`
- [X] T039 Estrutura: `[icon-link:escuro] 'Baixar CV' @dados.cv {alinhamento: centro}` e cenário de aceite US1-4 — `spec.md`, `sobre.astro`
- [X] T040 Executar `npm run build` sem erros e conferir no navegador (desktop e celular)
