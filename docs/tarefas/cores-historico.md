# Tarefa: melhorias visuais na página Histórico

**Objetivo:** novas cores para o card, os selos e os títulos da página Histórico, sem alterar as outras páginas.
**Issue:** [#45](https://github.com/sergiorib/sitesrc/issues/45) — commits e PR usam "Refs #45"
**Branch:** `feat/cores-historico`
**Status:** concluída; PR [#46](https://github.com/sergiorib/sitesrc/pull/46) aberto para a `main`, aguardando o merge.

Para retomar numa sessão nova: *"leia docs/tarefas/cores-historico.md e continue"*.
O andamento detalhado fica na fase "Melhorias visuais (issue #45)" de `.specify/specs/spec-03_historico/tasks.md`.

---

## Decisões (2026-12-04)

| # | Decisão |
|---|---|
| 1 | Cores dos selos de stack: `azul` = `#BFEFF2` (hard), `verde` = `#D9EFD4` (soft); texto `#1F565C` nos dois. |
| 2 | `badge:azul` e `badge:verde` são estilos novos; o campo `estilo` de `historico.json` troca `ardosia` → `azul` e `turquesa` → `verde`. O Portfólio continua com `ardosia`/`turquesa`. |
| 3 | `card:azul` (`#DAE9F0`) e `badge:azul-claro` (`#CBE8F3`) têm fundo sólido; borda, raio, sombra e texto iguais aos de `card:amarelo` e `badge:pilula`. |
| 4 | O `[logo:faixa]` fica só com a imagem; o nome da empresa vai para um `[header:padrao1]` logo abaixo, lido de um campo novo `empresa` (sai `logo.legenda`). Empresa vazia ou ausente: o header não aparece (regra R-N09 da notação). |
| 5 | Os títulos são estilos novos do `header` (critério de equivalência, `formato-elementos.md` §5): `padrao1` (título, empresa) e `padrao2` (subtítulo, cargo) se centralizam sozinhos e podem ser usados juntos no mesmo card. |
| 6 | `padrao2` mantém maiúsculas e `letter-spacing: 0.03em`. `padrao3` é a versão alinhada à esquerda, com o tamanho do `header:card` (título da stack). |
| 7 | Tamanhos: `padrao1` = `--fs-hero` + 4px; `padrao2` = `--fs-lg` + 7px (era +4px; +3px pedido depois, `--fs-acrescimo * 1.75`); `padrao3` = `--fs-lg`. |
| 8 | Cores dos títulos: `padrao1` `#3D3E3B`; `padrao2` e `padrao3` `#3A8192`. |
| 9 | Níveis: empresa `h3`, cargo `h4`, título da stack `h4`. |
| 10 | Documentos históricos da spec-03 (`migracao.md`, `research.md`, `data-model.md`, `quickstart.md`, `contracts/`) não mudam. |
| 11 | O acréscimo de 4px virou o token de escala `--fs-acrescimo` (`0.25rem`, em `scale.css`), porque R-S04 não aceita tamanho literal. |
| 12 | Ajustes finos: painel de stack em `panel:gelo` (novo, fundo `#EBF8FB`, porque o `panel:claro` é do Sobre) com espaço interno vertical um degrau menor (`--space-sm`); borda preta nos selos `azul`/`verde`; espaço abaixo do cargo (`padrao2`) e do título da stack (`padrao3`) reduzido para `--space-xs`. |
| 13 | Ordem de trabalho em cada correção: primeiro `estilos.md`, `elementos.md` e a spec; só depois o código (pedido do autor, const. VII). |
| 14 | Título do painel de stack: "Habilidades utilizadas". Selos da stack mais compactos (`calc(--space-xs * 0.5)` em cima e embaixo, `--space-sm` nas laterais). `badge:azul-claro` com texto +2px e espaço vertical `--space-sm`. |
| 15 | Frete.com e Arezzo&Co com `empresa` vazia: o nome já está no logo (tabela da spec-03 §6 atualizada). |

## Etapas

### 0. Preparação
- [x] Branch `feat/cores-historico` a partir da `main` atualizada
- [x] Este arquivo

### 1. Spec e catálogo
- [x] `estilos.md`: tokens novos (§1) e fichas `card:azul`, `badge:azul-claro|azul|verde`, `header:padrao1|2|3`
- [x] `elementos.md`: listas de estilos de `card`, `badge`, `header`; regras de título e subtítulo e de texto vazio
- [x] `notacao-estrutura.md`: R-N09 (texto vazio vindo do item omite o elemento)
- [x] spec-03: Estrutura, US2, FR-005, FR-010, edge cases, Key Entities, Fontes de dados; `plan.md`, `tasks.md`

### 2. Código
- [x] `tokens.css`, `historico.json`, `historico.astro`, `Header.astro`, `historico.css`

### 3. Validação
- [x] `npm run build` (o `npx astro check` não roda: `@astrojs/check` não está instalado)
- [x] Navegador: Histórico em várias larguras e com empresa vazia; Sobre, Formação e Portfólio sem mudança
- [x] `astro-preview`: dispensado — os logos não mudaram e o build copiou as 7 pastas de imagens

### 4. Entrega
- [x] Commit
- [x] PR [#46](https://github.com/sergiorib/sitesrc/pull/46) para a `main` (2026-12-05)

## Próximo passo

Depois do merge do PR #46 (feito pelo autor no GitHub): atualizar a `main` local e apagar a branch `feat/cores-historico`. A revisão dos textos da página fica para outra tarefa.
