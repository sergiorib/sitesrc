# Tarefa: adequação do GSK e do CLAUDE.md

**Objetivo:** deixar o GSK (`.specify/`) e o `CLAUDE.md` atualizados e sem redundância.
**Issue:** [#43](https://github.com/sergiorib/sitesrc/issues/43) — commits e PR usam "Refs #43"
**Branch:** `adequacao-gsk`
**Status:** etapas 1, 2 e 3 concluídas; próxima: etapa 4 (specs), começando pela spec-01.

Para retomar numa sessão nova: *"leia docs/tarefas/adequacao-gsk.md e continue"*.

---

## Princípio: cada regra tem um único dono

Quando a mesma regra aparece em dois lugares, ela fica no dono e o outro lugar passa a apontar para ele (ou deixa de mencioná-la).

| Tipo de informação | Dono |
|---|---|
| Princípios e arquitetura | `.specify/memory/constitution.md` |
| Formato de escrever specs | `.specify/catalog/notacao-estrutura.md`, `formato-elementos.md`, `formato-estilos.md` |
| Elementos e estilos | `.specify/catalog/elementos.md`, `estilos.md` |
| O quê de cada página/feature | `.specify/specs/spec-XX_<feature>/spec.md` |
| Andamento de uma feature | `.specify/specs/spec-XX_<feature>/tasks.md` |
| Andamento de tarefa sem spec | `docs/tarefas/<tarefa>.md` |
| Passo a passo de uso (para o autor) | `docs/` |
| Instruções de um comando | `.claude/commands/` |
| Comandos, ambiente, git, fluxo de sessão, índice das specs | `CLAUDE.md` |
| Preferências pessoais de trabalho | memória do Claude |

## Regras durante a adequação

- **Divergência código × spec:** apontar o conflito e perguntar se corrige a spec ou o código (CLAUDE.md, regra 3). Nunca decidir sozinho.
- **Uma sessão por etapa** (na etapa 4, uma por spec). Ao fim de cada sessão: marcar o checklist abaixo, registrar decisões e o próximo passo, e dar `/clear`.
- **Ordem de cima para baixo:** quem define antes, quem aponta (CLAUDE.md) por último.

---

## Etapas

### 0. Preparação
- [x] Criar a branch `adequacao-gsk` a partir da `main` atualizada
- [x] Criar este arquivo

### 1. Mapa de redundâncias (só leitura)
- [x] Subagente varre: `CLAUDE.md`, constituição, `.specify/catalog/`, `.specify/specs/`, `docs/`, `.claude/commands/`
- [x] Registrar abaixo, em "Mapa de redundâncias", a tabela *regra → onde aparece → dono*

### 2. Constituição
- [x] Os princípios refletem o projeto de hoje?
- [x] Remover o que é operacional (→ CLAUDE.md) ou detalhe de camada (→ catálogo)

### 3. Catálogo
- [x] `notacao-estrutura.md`, `formato-elementos.md`, `formato-estilos.md`, `plano-migracao.md`
- [x] `elementos.md` × componentes em `pages/spa/components/elementos/` (converge)
- [x] `estilos.md` × CSS das páginas e tokens (converge)

### 4. Specs (spec.md × código, tasks.md marcado, plan.md válido)
- [ ] spec-01 SPA (moldura) — primeiro, as outras dependem dela
- [ ] spec-02 Sobre
- [ ] spec-03 Histórico
- [ ] spec-04 Formação
- [ ] spec-05 Portfólio
- [ ] spec-06 Artigos
- [ ] spec-07 Contatos
- [ ] spec-08 Modelo de artigo

### 5. Arquivos fora do GSK
- [ ] `docs/05_passo_a_passo_novo_artigo.md`: tirar regras que repetem a spec-08, apontar para ela
- [ ] `.claude/commands/novo-artigo.md`: idem
- [ ] Decidir o destino de `.claude/speckit-implement.md` (solto, fora de `commands/`)
- [ ] Decidir o destino de `docs/prompt.txt` e `docs/exemplos/Claude_Code_*.txt`

### 6. CLAUDE.md (por último)
- [ ] Remover o que repete a constituição
- [ ] Manter os ponteiros com a regra de "quando ler"
- [ ] Acrescentar índice das specs: spec-01 SPA · 02 Sobre · 03 Histórico · 04 Formação · 05 Portfólio · 06 Artigos · 07 Contatos · 08 Modelo de artigo
- [ ] Acrescentar comandos e ambiente: `npm run build`, `npx astro check`, servidor `astro-dev` (porta 4321, cai para 4322), acesso direto a `/pages/….html` dá 404 no dev (navegar pela SPA)
- [ ] Acrescentar convenções de git: branch por tarefa (`feat/`, `fix/`, `docs/`, `chore/`), commits em português `tipo(escopo): resumo`, commit só quando pedido, PR para `main`
- [ ] Acrescentar fluxo de sessão: ler `docs/tarefas/<tarefa>.md` se existir; atualizá-lo ao fim de cada etapa; propor regras novas ao CLAUDE.md
- [ ] Avaliar `@.specify/memory/constitution.md` (carregar sempre) em vez de só apontar
- [ ] Receber o que saiu da const. 2.1.0 (ver Decisões, 2026-12-03): `npm ci` × `npm install` e atualização de Node/npm/dependências no mesmo commit, validada com `npm run build` + `astro preview`; validar imagens com `astro preview` (o dev esconde imagens ausentes do build); git e `gh` para branches, commits e PR

### 7. Memória
- [ ] Gravar preferências, aprovadas uma a uma: confirmar entendimento antes de implementar; respostas em português; spec antes do código; commit só quando pedido

### 8. Validação
- [ ] `npm run build`
- [ ] `/clear` e perguntas de teste: "qual spec cobre a página Formação?", "como crio um estilo novo?", "como rodo o servidor?"

### 9. Commit e PR
- [ ] Um commit por etapa (constituição, catálogo, cada spec, docs, CLAUDE.md)
- [ ] PR da branch `adequacao-gsk` para `main`

---

## Mapa de redundâncias
_(levantado na etapa 1, em 2026-12-03; "const." = constituição; cada item indica a etapa que o resolve)_

### Redundâncias (regra → onde aparece → dono → ação)

| # | Regra | Aparece em | Dono | Ação | Etapa |
|---|---|---|---|---|---|
| R1 | Três camadas e o que cada uma define | CLAUDE.md (tabela), const. VII | const. VII | CLAUDE.md: ponteiro | 6 |
| R2 | Correspondência spec→código (componente, `.elemento`, `.elemento--estilo`) | CLAUDE.md, const. VII/II, R-E02, R-S01 | R-E02 / R-S01 (princípio: const. VII) | CLAUDE.md: ponteiro; const. VII remete a R-E02/R-S01 | 2, 6 |
| R3 | CSS por página, sem prefixo, sem sobrescrever o catálogo | CLAUDE.md, const. III, R-S02/R-S03, `estilos.md`, spec-08 FR-004 | const. III + R-S02/R-S03 | CLAUDE.md: remover | 6 |
| R4 | Tokens em `scale.css`/`tokens.css` | CLAUDE.md, const. II e VI, `formato-estilos.md` §2, `estilos.md` §1 | const. VI / `formato-estilos.md` §2 | CLAUDE.md: remover; const. II: ponteiro para VI | 2, 6 |
| R5 | Breakpoints 768/1024/1280 | CLAUDE.md, const. VI, `notacao-estrutura.md`, R-S05 | const. VI | CLAUDE.md: remover; R-S05 aponta para const. VI | 3, 6 |
| R6 | Configurações → variáveis CSS inline | CLAUDE.md, R-S06, ficha `grid` | R-S06 | CLAUDE.md: remover | 6 |
| R7 | Fonte única `pages/spa/<pagina>.astro` | CLAUDE.md, const. II, specs §2 | const. II | CLAUDE.md: ponteiro | 6 |
| R8 | Auxiliares com prefixo `_` | CLAUDE.md, const. II | const. II | CLAUDE.md: remover | 6 |
| R9 | Stack Astro + CSS puro + Vanilla JS | CLAUDE.md, const. I, §9 de todas as specs | const. I | CLAUDE.md: ponteiro; specs §9: remover a frase | 4, 6 |
| R10 | Ordem de alteração (spec → código; novo nasce no catálogo) | CLAUDE.md (Regra de Ouro), const. VII, `plano-migracao.md` M-06 | const. VII | CLAUDE.md: só o roteiro operacional + ponteiro | 6 |
| R11 | Critério de equivalência (reusar antes de criar) | CLAUDE.md, `plano-migracao.md` §3, R-E04 | `formato-elementos.md` | Mover o §3 do plano (concluído) para `formato-elementos.md` | 3 |
| R12 | Exceção HTML legado + contrato de fragmento + isolamento | CLAUDE.md, const. VII e II, spec-01, spec-05 §2.2, spec-06 §2, spec-08, `plano-migracao.md`, `docs/04`, ficha `page-root` | exceção: const. VII; contrato: spec-01 (FR próprio); isolamento: spec-06 §2 | Criar FR "Contrato de fragmento" na spec-01; demais apontam | 2, 4, 5, 6 |
| R13 | Tailwind por CDN `3.4.17` em páginas legadas | spec-06 §2, spec-05 §2.2, `plano-migracao.md`, `docs/04` | spec-06 §2 | spec-05 e plano: ponteiro | 3, 4 |
| R14 | Assets por caminho absoluto | const. II, CLAUDE.md, **§10 de spec-01 a 07 (7 cópias)**, `docs/04` | const. II | §10 das specs: uma linha + particularidades; CLAUDE.md: remover | 4, 6 |
| R15 | Publicação de imagens no build | const. II, spec-01 FR-013 e §10, `docs/04` | spec-01 FR-013 | spec-01 §10: remover | 4 |
| R16 | Validar com `npm run build` | CLAUDE.md, const. I/II, §10 das specs, comandos, `docs/04` | CLAUDE.md | specs §10: remover | 4 |
| R17 | Escala fluida / zoom / larguras | const. VI, FR/SC de quase todas as specs | const. VI | specs 02-08: "cumpre const. VI" (SC pode ficar como teste) | 4 |
| R18 | Fontes Barlow via Google Fonts | `estilos.md` §1, §9 de spec-01 a 07 | `estilos.md` §1 | specs: remover | 4 |
| R19 | Lista de binários (`.gitattributes`) | const. IV, `docs/04` | `.gitattributes` / const. IV | `docs/04`: ponteiro | 5 |
| R20 | Marcações do `/novo-artigo` | `novo-artigo.md`, `docs/05` §2.2 | `docs/05` (autor) / spec-08 §4.1 (blocos) | Comando cita `docs/05` e fica só com o mapeamento p/ JSON | 5 |
| R21 | Local do artigo (`<area>/<slug>` ou pasta) | spec-08 §2.1/FR-002, `novo-artigo.md`, `docs/05`, spec-06 §2 | spec-08 §2.1 | `docs/05` e spec-06: ponteiro | 4, 5 |

### Divergências (exigem decisão)

| # | Divergência | Etapa |
|---|---|---|
| D1 | **Converge:** CLAUDE.md manda perguntar (spec ou código?); `speckit-converge.md` passo 4 atualiza a spec direto | 5 |
| D2 | **Tailwind:** const. I proíbe; spec-05/06, `docs/04` e plano regulam Tailwind via CDN em páginas legadas — exceção não registrada na const. | 2 |
| D3 | **Versão da const. nas specs:** spec-02 v1.0.0; 03-07 v2.0.0; 01 v2.0.5; 08 v2.0.x (atual 2.0.6) | 4 |
| D4 | **Fontes:** specs 02-07 §9 citam `spa-layout.css` (não existe; atual `spa.css`) | 4 |
| D5 | **Assets:** specs 02-07 §10 sem o passo `astro preview` da const. II (v2.0.3) | 4 |
| D6 | **Const. V:** exige `spec-01_spa.md` (real: `spec-01_spa/spec.md`) e cita `/speckit.specify`, `/speckit.implement` (reais: `speckit-specify`; implement não existe como comando) | 2 |
| D7 | `plano-migracao.md` Etapa 2 manda inventariar "as duas cópias" da página (contradiz a fonte única) | 3 |
| D8 | `plano-migracao.md` §6 lista como pendentes itens dados como cumpridos no §7; cita nota do CLAUDE.md já removida | 3 |
| D9 | Categorias: `formato-elementos.md` §4 lista 7; `elementos.md` tem 9 | 3 |
| D10 | Alcance de `[etapas]`/`[referências]`: `docs/05` diz "até o fim da seção"; comando diz "até a próxima marcação ou o fim" | 5 |
| D11 | `docs/04` usa caminhos sem `<area>` e trata o artigo principal como HTML (hoje é `.astro` via `/novo-artigo`) | 5 |
| D12 | `speckit-plan.md` e `speckit-implement.md` mandam inspecionar `src/` (não existe) | 5 |
| D13 | `/speckit-specify` pede "layout, classes CSS" na spec — contradiz const. VII (requisitos sem valores visuais) | 5 |

### Referências quebradas

- `pages/spa/assets/css/spa-layout.css` — specs 02 a 07 §9 (etapa 4)
- `series_temporais.html` como **arquivo** — `docs/04` B.1 (virou `.astro`; como URL continua válido) (etapa 5)
- `src/` — `speckit-plan.md`, `.claude/speckit-implement.md` (etapa 5)
- `CONSTITUTION.md` — `docs/prompt.txt` (etapa 5)
- `catalogo-elementos.md`, `elementos-por-pagina.md` sem `arquivo/` — `plano-migracao.md` (etapa 3)
- `contracts/ui-contracts.md` de spec-01 a 07 — dados como "substituídos"; conferir se cada um está marcado (etapa 4)

### Arquivos soltos (etapa 5)

- `.claude/speckit-implement.md` — prompt do executor; fora de `commands/`, não funciona como comando; cita `src/`. Mover ou remover.
- `docs/prompt.txt` — prompt antigo (Gemini) da página Formação com valores fixos; contraria o modelo em camadas. Obsoleto.
- `docs/04_prompt_integracao_paginas_estaticas.md` — útil para glossários/Portfólio legado, mas parcialmente obsoleto (D11). Candidato a comando `.claude/commands/integrar-pagina-estatica.md`.
- `docs/99_lista_habilidades.md` — fonte bruta de `pages/sobre/data/skills.json`. Conferir sincronia e arquivar/remover.

### Constatação sobre o CLAUDE.md

Hoje ele **não tem** comandos, ambiente, git, fluxo de sessão nem índice das specs (conteúdo espalhado em `docs/02_configuracoes_de_ambiente.txt` e `docs/05` §1/§6). Quase todo o resto dele duplica a constituição/catálogo (R1-R10, R14) — na etapa 6 ele encolhe para ponteiros e ganha as seções que faltam.

## Decisões
_(registrar aqui cada decisão tomada, com a data)_

**2026-12-03 — etapa 2, constituição 2.0.6 → 2.1.0**
- **D2:** registrar a exceção do Tailwind no Princípio I — só nas subpáginas HTML legadas, por CDN com versão fixada, regras na spec-06 §2. Resolvida.
- **D6:** Princípio V e Governança alinhados à realidade (pasta `spec-NN_<feature>/` com `spec.md`/`plan.md`/`tasks.md`; "comandos `speckit-*` de `.claude/commands/`", sem listar nomes). Resolvida.
- **Saiu da const. (operacional):** passo a passo do build fixado (`npm ci`), itens 4-5 da convenção de assets (`astro preview` → CLAUDE.md; publicação → spec-01 FR-013), "Versionamento Automatizado" e "Ferramental git/gh" (→ convenções de git do CLAUDE.md), "Conformidade em Revisão" (repetia o I). O IV virou "Integridade do Repositório" (só LF/binários).
- **R2/R3:** VII e III remetem a R-E02/R-S01/R-S02/R-S03. **R12 (lado const.):** exceção do VII remete ao contrato de fragmento da spec-01 e ao isolamento da spec-06 §2 — o FR "Contrato de fragmento" da spec-01 ainda precisa ser criado (etapa 4). **R4:** const. II já apontava para o VI; sem mudança.
- Achado para a etapa 4: `spec-03_historico/plan.md` cita o título antigo do IV ("Regras de Workflow, Versionamento e Automação").

**2026-12-03 — etapa 3, arquivos de formato do catálogo**
- **R11:** critério de equivalência movido do `plano-migracao.md` §3 para `formato-elementos.md` §5 (novo; "Exemplos" virou §6). R-E04 remete a ele; o plano e o CLAUDE.md (linha "Elemento ou estilo novo") apontam para o novo lugar.
- **D9:** `formato-elementos.md` §4 deixa de listar categorias e aponta para `elementos.md` (dono; hoje 8 categorias, não 9 como dizia o mapa). Resolvida.
- **R5:** R-S05 e a notação apontam para a const. VI; os valores `@768/@1024/@1280` ficam só como forma de escrever.
- **D7:** Etapa 2 do plano inventaria a fonte única `pages/spa/<pagina>.astro`. Resolvida.
- **D8:** §6 do plano vira "cumprido em 2026-11-20, ver §7"; Etapa 8 deixa de citar `elementos-por-pagina.md` e a nota do CLAUDE.md. Referências a `catalogo-elementos.md`/`elementos-por-pagina.md` passam a ter `arquivo/`. Resolvida.
- **R13 (lado plano):** a pendência do Tailwind aponta para a spec-06 §2, sem repetir a versão.
- Removida a "Observação para a etapa 4" do fim de `notacao-estrutura.md` (já cumprida na migração).

**2026-12-03 — etapa 3, converge do catálogo × código**
Feito por comparação ficha a ficha (35 elementos × 34 componentes; `page-root` não tem componente, por regra) e por script que gera o CSS esperado de `estilos.md` e compara com cada CSS de página e com `tokens.css`/`scale.css`. Tokens: sem divergência. Cada página tem no CSS exatamente os elementos que usa. Todas as correções foram na spec (o código já estava certo); no código, só comentários.
- **E1:** `text-list` e `icon-link` tinham o mesmo ID (EL-33). `icon-link` → **EL-35** (ficha e comentário de `IconLink.astro`); `text-list` fica EL-33 (spec-08 cita).
- **E2:** ficha do `grid` passa a listar o estilo `artigo` (já existia em `estilos.md`, no CSS e na spec-08).
- **E3:** atalho de título do `panel` gera `h2` e só vale em panel de página; dentro de `card`, `[header]` explícito (h4). Regra na ficha do `panel`; `Panel.astro` sem mudança.
- **E4:** comentário de `Card.astro` cita tag-list entre os herdeiros de `--card-alinhamento`.
- **S1:** `sidebar:escuro` ganha `@1024: border-color` (o `border-right` do @1024 redefine a cor).
- **S2/S3:** `accordion` com filho direto (`>`) nas linhas dos estilos, para não vazar em accordions aninhados; `-webkit-backdrop-filter` no `vidro`.
- **S4:** `formato-estilos.md` §3 ganha a tabela de seletores relativos: `&` = o próprio elemento com classe/tag (`&.is-selecionado`, `ol& >`), `>` = filho direto, `@<bp> <seletor>` = estado responsivo; um só bloco `estados:` por ficha. Fichas ajustadas: `link-item`, `text-list`, `timeline`.
- **S5:** R-S02 permite omitir do CSS da página partes e estados de um recurso que ela não usa (ex.: Formação sem `logo-legenda`, 404 sem `is-selecionado`). Nenhum CSS mudou.
- Equivalência aceita, sem mudança: `.skill-item[open]` (spec) × `.skill-item-group[open]` (CSS) — só o grupo é `<details>`.

## Pendências fora do escopo (backlog)
- Marcador `[código]` no `/novo-artigo` para exemplos de SQL
- Menu do artigo ocupa 3 linhas no desktop em artigos com muitas seções
- Apagar a pasta vazia `pages/artigos/artigos_pages/programacao/`
- ~~`git fetch --prune` para remover a referência `origin/feat/artigo-sql`~~ (feito em 2026-12-03)

## Próximo passo
Commit da parte 2 da etapa 3 (converge do catálogo: `elementos.md`, `estilos.md`, `formato-estilos.md`, comentários de `IconLink.astro`/`Card.astro` e este arquivo). Depois, sessão nova → etapa 4, spec-01 SPA (moldura): spec.md × código, tasks.md marcado, plan.md válido; criar o FR "Contrato de fragmento" (R12) e resolver na spec-01 os itens do mapa marcados para a etapa 4 (R14-R18, D3-D5).
