# Tarefas — Modelo de Artigo (spec-08)

## Fase 1 — Catálogo (spec antes do código)
- [X] T001 Tokens do modelo (cores, sombras, raio, `--fonte-artigo`) — `.specify/catalog/estilos.md`, `pages/spa/assets/css/tokens.css`
- [X] T002 Extensões compatíveis: `page-root` (`rota-pai`, `trilha`), `grid` (filhos), `subsection` (h3 aninhado), `anchor-nav` (item com `url`), `link-item` (`{destino}`) — `.specify/catalog/elementos.md`
- [X] T003 Elementos novos `text-list` (EL-33) e `timeline` (EL-34) — `.specify/catalog/elementos.md`
- [X] T004 Estilos novos (`menta`, `marinho`, `artigo`, `rotulo`, `introducao`, `nota`, `legenda`, `referencia`, `botao`) e fichas de `text-list`/`timeline` — `.specify/catalog/estilos.md`
- [X] T005 Regra R-N08 (forma escolhida pelo dado) — `.specify/catalog/notacao-estrutura.md`

## Fase 2 — Componentes
- [X] T006 Item com `url` (parte `anchor-nav-page`) — `pages/spa/components/elementos/AnchorNav.astro`
- [X] T007 `{destino}` para urls http(s) — `pages/spa/components/elementos/LinkItem.astro`
- [X] T008 Componentes novos — `pages/spa/components/elementos/TextList.astro`, `Timeline.astro`

## Fase 3 — Modelo
- [X] T009 Layout (seção 4) — `pages/artigos/_ArtigoLayout.astro`
- [X] T010 Blocos (tabela 4.1; tipo desconhecido falha o build) — `pages/artigos/_ArtigoBloco.astro`
- [X] T011 CSS do modelo gerado de `estilos.md` — `pages/artigos/assets/css/artigo.css`
- [X] T012 Menu do artigo (FR-005) — `pages/artigos/assets/js/artigo.js`

## Fase 4 — Migração de Séries Temporais
- [X] T013 Dados do artigo — `pages/artigos/data/artigos/series_temporais.json`
- [X] T014 Página do artigo (substitui o `.html`) — `pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais.astro`
- [X] T015 Roteamento, árvore e premissas — `.specify/specs/spec-06_artigos/spec.md`

## Fase 5 — Automação e validação
- [X] T016 Comando de criação de artigos — `.claude/commands/novo-artigo.md`
- [X] T017 `npm run build` e validação na SPA (375 / painel / 1440px) — registro em `migracao.md` §5
- [X] T018 Aprovação final do responsável (2026-11-27)
- [X] T019 PR da branch `feat/modelo-artigo` (PR #37, recuperada na `main` pelo PR #39)

## Fase 6 — Bloco `subtema` (branch `feat/artigo-sql`)
- [X] T020 Estilo `subsection:subtema` (equivale a `subsection`: só estilo novo) — `.specify/catalog/estilos.md`, `.specify/catalog/elementos.md`
- [X] T021 Bloco `subtema` na tabela 4.1 — `.specify/specs/spec-08_modelo_artigo/spec.md`
- [X] T022 Bloco e CSS — `pages/artigos/_ArtigoBloco.astro`, `pages/artigos/assets/css/artigo.css`
- [X] T023 Marcação `[subtema]` no comando e no guia — `.claude/commands/novo-artigo.md`, `docs/05_passo_a_passo_novo_artigo.md`

## Fase 7 — Pasta explícita do artigo (branch `feat/artigo-sql`)
- [X] T024 Pasta explícita opcional (§2.1, FR-002, FR-010) — `.specify/specs/spec-08_modelo_artigo/spec.md`, `.specify/specs/spec-06_artigos/spec.md`
- [X] T025 Campo `Pasta:` no comando e no guia — `.claude/commands/novo-artigo.md`, `docs/05_passo_a_passo_novo_artigo.md`

## Fase 8 — Adequação do GSK (issue #43, branch `adequacao-gsk`)
- [X] T026 Spec × código: pontos que repetiam outros donos viram ponteiros — FR-003 → spec-01 FR-014; FR-005/FR-007 → fichas do `anchor-nav` e do `link-item`; FR-009 → constituição, Princípio VI; §9 sem versão da constituição e sem stack; §10 "Assets" — `spec.md`
- [X] T027 Comportamentos do `artigo.js` registrados no FR-005 (âncora inicial, trava do item após clique, `pageshow`, limpeza ao trocar de artigo) — `spec.md`
- [X] T028 §2.1 com `_ArtigoBloco.astro` e o exemplo real de pasta explícita (`linguagens/sql/overview`) — `spec.md`
- [X] T029 Padrão das subpáginas (`data-page-id`, `data-page-title`, trilha) na §2 e glossários ajustados — `spec.md`, `pages/artigos/artigos_pages/ia/conceitos_ia/conceitos_ia_glossario.html`, `pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais_glossario.html`
- [X] T030 plan.md reescrito para a implementação atual (Constitution Check 2.1.0)
- [X] T031 `npm run build` e conferência na SPA
