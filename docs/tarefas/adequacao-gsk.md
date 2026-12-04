# Tarefa: adequação do GSK e do CLAUDE.md

**Objetivo:** deixar o GSK (`.specify/`) e o `CLAUDE.md` atualizados e sem redundância.
**Issue:** [#43](https://github.com/sergiorib/sitesrc/issues/43) — commits e PR usam "Refs #43"
**Branch:** `adequacao-gsk`
**Status:** etapas 1 a 9 concluídas; PR aberto para a `main`, aguardando o merge.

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
- [x] spec-01 SPA (moldura) — primeiro, as outras dependem dela
- [x] spec-02 Sobre
- [x] spec-03 Histórico
- [x] spec-04 Formação
- [x] spec-05 Portfólio
- [x] spec-06 Artigos
- [x] spec-07 Contatos
- [x] spec-08 Modelo de artigo

### 5. Arquivos fora do GSK
- [x] `docs/05_passo_a_passo_novo_artigo.md`: tirar regras que repetem a spec-08, apontar para ela
- [x] `.claude/commands/novo-artigo.md`: idem
- [x] Decidir o destino de `.claude/speckit-implement.md` (solto, fora de `commands/`)
- [x] Decidir o destino de `docs/prompt.txt` e `docs/exemplos/Claude_Code_*.txt`
- [x] `docs/04` (D11, R19) e `docs/99`; divergências D1, D12, D13

### 6. CLAUDE.md (por último)
- [x] Remover o que repete a constituição
- [x] Manter os ponteiros com a regra de "quando ler"
- [x] Acrescentar índice das specs: spec-01 SPA · 02 Sobre · 03 Histórico · 04 Formação · 05 Portfólio · 06 Artigos · 07 Contatos · 08 Modelo de artigo
- [x] Acrescentar comandos e ambiente: `npm run build`, `npx astro check`, servidor `astro-dev` (porta 4321, cai para 4322), acesso direto a `/pages/….html` dá 404 no dev (navegar pela SPA)
- [x] Acrescentar convenções de git: branch por tarefa (`feat/`, `fix/`, `docs/`, `chore/`), commits em português `tipo(escopo): resumo`, commit só quando pedido, PR para `main`
- [x] Acrescentar fluxo de sessão: ler `docs/tarefas/<tarefa>.md` se existir; atualizá-lo ao fim de cada etapa; propor regras novas ao CLAUDE.md
- [x] Avaliar `@.specify/memory/constitution.md` (carregar sempre) em vez de só apontar
- [x] Absorver as regras de `docs/exemplos/Rotina_Claude_Code.txt` (fluxo de sessão) e então apagar o arquivo
- [x] Ao criar a seção de ambiente, avaliar se o "acesso direto a `/pages/….html` dá 404 no dev" sai do passo 8 do `/novo-artigo` (fica o ponteiro) — no `docs/05` §5 fica, por ser guia do autor
- [x] Listar os comandos de `.claude/commands/` no índice (agora com `speckit-implement` e `integrar-pagina-estatica`)
- [x] Receber o que saiu da const. 2.1.0 (ver Decisões, 2026-12-03): `npm ci` × `npm install` e atualização de Node/npm/dependências no mesmo commit, validada com `npm run build` + `astro preview`; validar imagens com `astro preview` (o dev esconde imagens ausentes do build); git e `gh` para branches, commits e PR

### 7. Memória
- [x] Gravar preferências, aprovadas uma a uma: confirmar entendimento antes de implementar; respostas em português; spec antes do código; commit só quando pedido

### 8. Validação
- [x] `npm run build`
- [x] `/clear` e perguntas de teste: "qual spec cobre a página Formação?", "como crio um estilo novo?", "como rodo o servidor?"

### 9. Commit e PR
- [x] Um commit por etapa (constituição, catálogo, cada spec, docs, CLAUDE.md)
- [x] PR da branch `adequacao-gsk` para `main`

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

**2026-12-03 — etapa 4, spec-01 SPA (moldura)**
Comparação spec × código (`spa.astro`, `default.astro`, `navegacao.json`, `router.js`, `nav.js`, `breadcrumbs.js`, `astro.config.mjs`) e build conferido em `dist/`. Decisões do responsável, todas pela spec (o código fica como está):
- **Spec alinhada ao código:** FR-006.1 cita `javascript:` e "http(s) de outra origem"; FR-006.4 e §3.5: `popstate` sem âncora volta ao topo do `[content-host]`; FR-008 e US3: na raiz a trilha é só "Início"; FR-006.5 registra a mensagem de emergência do roteador.
- **Limitações registradas + backlog:** refresh fora da raiz sem moldura (§3.5); `ROUTE_PARENT_MAP` repetindo os ids do menu (FR-009); mensagem de emergência fora dos tokens (§9).
- **R12 (lado spec-01):** criado o **FR-014 "Contrato de fragmento"** (14.1 atributos do `#page-content`; 14.2 o que o roteador injeta, copia e reexecuta; 14.3 não alterar a moldura, isolamento → spec-06 §2). FR-006.6 e §9 apontam para ele. Falta as specs 02-08 e `docs/04` apontarem (spec-05 §2.2 itens 1-3, spec-06 §2, spec-08 FR-003, FR "elemento raiz" de 02/03/04/07).
- **R9/R18/D3:** §9 sem versão da constituição, sem a frase da stack e sem as fontes. **R14/R15/R16:** §10 virou "Assets" com dois ponteiros (const. II, FR-013) e a particularidade das imagens de fundo da moldura; saíram "valide com `npm run build`" e o `astro preview` (já marcado para o CLAUDE.md, etapa 6). **R17:** FR-010 a FR-012 mantidos (a spec-01 é dona da moldura; o mapa só pede o ponteiro nas specs 02-08).
- **plan.md** reescrito curto para a implementação atual (Constitution Check 2.1.0, tabela parte → arquivo → FR, pendências). **Histórico** (aviso "Substituído"): `research.md`, `data-model.md`, `quickstart.md`, `checklists/requirements.md` e também `contracts/router-contract.md` (métodos inexistentes, URL de fallback errada; o vigente é FR-006/FR-014). `ui-contracts.md` já estava marcado.
- **tasks.md:** nota de que as fases 1-8 usam nomes antigos; fases 11 (migração, aponta `migracao.md`) e 12 (esta adequação). Status da spec → "Concluída".
- **Código, só comentários:** `scale.css` (citava const. v1.1.0 e breakpoints 480/1536/1920) e `astro.config.mjs` (citava a "Convenção de Resolução de Assets, item 5", que saiu na 2.1.0).
- Achado para as próximas specs: o plan.md delas provavelmente tem o mesmo problema (Constitution Check com princípios antigos); usar a spec-01 como modelo.

**2026-12-03 — etapa 4, spec-02 Sobre**
Comparação da Estrutura, dos Textos e das Fontes de dados com `pages/spa/sobre.astro`, `sobre.css`, `skills.json` e os componentes usados; build conferido em `dist/` (PDF do CV e 16 ícones publicados). **Sem divergência código × spec**: só texto da spec, no padrão da spec-01; nenhum código mudou.
- **R12:** FR-017 passa a apontar para o spec-01 FR-014 (fica só `data-page-id`/`data-page-title`).
- **R17:** FR-019 a FR-021 viram um FR-019 que aponta para a const. VI; US3 e SC-006/SC-007 ficam como testes. SC-002 deixa de citar o FR-020.
- **R9/R18/D3/D4:** §9 sem versão da constituição, sem stack, sem fontes e sem `spa-layout.css`. **R14/R16/D5:** §10 virou "Assets" com ponteiros + a particularidade do CV (em `data/`, importado com `?url`). `@dados.cv` citava o "Princípio II, item 5" (saiu na 2.1.0) → spec-01 FR-013.
- FR-003 sem a frase sobre os antigos FR-005 a FR-016; status → "Concluída".
- **plan.md** reescrito no modelo da spec-01. **Histórico:** `research.md`, `data-model.md`, `quickstart.md`, `checklists/requirements.md` (`ui-contracts.md` já estava). **tasks.md:** nota sobre as fases 1-7 e fase da adequação (T023-T027).
- Achado para a etapa 5: FR-018 e o plan.md citam `docs/99_lista_habilidades.md` como origem do `skills.json`; se o arquivo for removido, ajustar os dois.

**2026-12-03 — etapa 4, spec-03 Histórico**
Comparação da Estrutura, dos Textos e das Fontes de dados com `pages/spa/historico.astro`, `historico.css`, `historico.json` e os componentes usados (níveis h3/h4 do `header` conferidos com R-E03 e a regra do `panel` dentro de `card`); build conferido em `dist/` (6 logos publicados). **Sem divergência código × spec**: só texto da spec, no padrão da spec-02; nenhum código mudou.
- **R12:** FR-006 passa a apontar para o spec-01 FR-014. §2 deixa de citar o `ROUTE_PARENT_MAP` e aponta para o spec-01 FR-006.3 (item ativo do menu).
- **R17:** FR-007 a FR-009 viram um FR-007 que aponta para a const. VI; US4 e SC-004/SC-005 ficam como testes.
- **R9/R18/D3/D4:** §9 sem versão da constituição, sem stack, sem fontes e sem `spa-layout.css` (fica só "sem JS próprio"). **R14/R16/D5:** §10 virou "Assets" com ponteiros + a particularidade dos logos (caminho absoluto no `logo.src` do JSON).
- §6.1 (pendências de conteúdo) conferido e mantido: stack da CVC difere da versão antiga; stack e descrição da Submarino repetem as da Arezzo; `logo_frete.jpg` sem uso (mas publicado no build).
- **plan.md** reescrito no modelo da spec-02 (resolve o achado da etapa 2: título antigo do Princípio IV). **Histórico:** `research.md`, `data-model.md`, `quickstart.md` (`ui-contracts.md` já estava; não há `checklists/`). `migracao.md` mantido como registro (o "duas cópias" do §2.1 dele é histórico). **tasks.md:** nota sobre as fases 1-7 e fase da adequação (T028-T032).

**2026-12-04 — etapa 4, spec-04 Formação**
Comparação da Estrutura, dos Textos e das Fontes de dados com `pages/spa/formacao.astro`, `formacao.css`, `formacao.json` e os componentes usados; build conferido em `dist/` (5 logos publicados, 3 selos).
- **Divergência (decisão: corrigir o código):** a spec diz que o selo só aparece quando o item tem `badge` (US2, FR-005, caso de borda "Card sem selo"), mas a página renderizava o `<Badge>` sempre nas seções Acadêmica e Treinamentos. Agora `{item.badge && <Badge …>}`. Sem efeito visível hoje (todos esses itens têm `badge`).
- **R12:** FR-006 aponta para o spec-01 FR-014. §2 aponta para o spec-01 FR-006.3 em vez do `ROUTE_PARENT_MAP`.
- **R17:** FR-007 a FR-009 viram um FR-007 que aponta para a const. VI; US4 e SC-005/SC-006 ficam como testes.
- **R9/R18/D3/D4:** §9 sem versão da constituição, sem stack, sem fontes e sem `spa-layout.css`. **R14/R16/D5:** §10 virou "Assets" com ponteiros + a particularidade dos logos (`logo.src` do JSON).
- **plan.md** reescrito no modelo da spec-03. **Histórico:** `research.md`, `data-model.md`, `quickstart.md` (`ui-contracts.md` já estava; não há `checklists/`). **tasks.md:** nota sobre as fases 1-7 (caixas não marcadas não são pendências) e fase da adequação (T017-T022).
- Achado para as próximas specs: a notação não tem regra para "campo ausente → elemento omitido" (só R-N06, repetição vazia); a regra ficou na spec da página. Se outra página precisar, avaliar uma R-N09 em `notacao-estrutura.md`.

**2026-12-04 — etapa 4, spec-05 Portfólio**
Comparação da Estrutura, dos Textos e das Fontes de dados com `pages/spa/portfolio.astro`, `portfolio.css`, `portfolio.json`, `portfolio.js` (× FR-006) e os componentes usados (`MediaCard`: link externo em nova aba; resumo em 3 linhas; tags com o estilo do dado); §2.2 conferida com `AES1.html` e `pagina_teste.html`; FR-007 com `router.js` (folga +35, `data-parent-route`, normalização de `.html`). Build conferido em `dist/` (2 capas publicadas). **Sem divergência código × spec**: só texto da spec; nenhum código mudou. Não há renderização condicional de campo opcional (o grid omitido em categoria vazia já é R-N06).
- **R12:** §2.2 itens 1-3 (contêiner, interceptação, fallback `<body>`) → ponteiro ao spec-01 FR-014; ficam só os valores próprios (`data-page-id="portfolio-project-<slug>"`, `data-parent-route`, `data-breadcrumbs`). FR-002 aponta para o FR-014. Os itens da §2.2 foram renumerados (antigos 4 e 5 → 2 e 3); `docs/04` linha 88 corrigida e nota no tasks.md.
- **R13:** item de isolamento → ponteiro à spec-06 §2, sem repetir a versão do Tailwind.
- **FR-007 (roteador)** repetia a spec-01 → ponteiro ao spec-01 FR-006.2/006.3/006.4. §2 aponta para o FR-006.3; o caso de borda do `popstate`, para o FR-006.4.
- **R17:** FR-008 a FR-010 viram um FR-008 que aponta para a const. VI; US4 e SC-005/SC-006 ficam como testes.
- **R9/R18/D3/D4:** §9 sem versão da constituição, sem stack, sem fontes e sem `spa-layout.css`. **R14/R16/D5:** §10 virou "Assets" com ponteiros + a particularidade (capas e links nos campos `imagem`/`link` do JSON; script via `?raw`).
- **plan.md** reescrito no modelo da spec-04; saem os riscos já resolvidos (R-01 assets fora do `dist/` → spec-01 FR-013; R-04 `pagina_teste` sem `#page-content` → Fase 6; ressalva do Tailwind → const. 2.1.0, D2); fica só a observação do sticky. Não há `research.md`/`data-model.md`/`quickstart.md`; `ui-contracts.md` já estava marcado. **tasks.md:** nota sobre as fases 1-8 e fase da adequação (T042-T047).
- Achado para a etapa spec-06: `spec-06_artigos/plan.md` linha 200 remete ao "R-01" do plano da spec-05, que saiu (resolvido pela spec-01 FR-013). A §2 da spec-06 ainda cita o `ROUTE_PARENT_MAP`.
- Observação (sem ação): `AES1.html` usa atributos `style` com px, cores fixas e a fonte Inter; é legado (exceção do VII) e só muda quando for reescrita.

**2026-12-04 — etapa 4, spec-06 Artigos**
Comparação da Estrutura, dos Textos e das Fontes de dados com `pages/spa/artigos.astro`, `artigos.css`, `artigos.json` (13 grupos, 5 subgrupos, 43 artigos, nenhum `aberto`; 3 `url` reais) e `artigos.js` (× FR-006); §2 conferida com os dois glossários. Build conferido (51 páginas).
- **Divergência (decisão: corrigir o código):** o glossário de IA (criado no `/novo-artigo` do "Conceitos de IA", nunca adaptado como o de Séries temporais na T037/T038) não tinha `data-breadcrumbs` (a trilha mostrava "Artigos pages / Ia / Conceitos") e rolava só pela janela (na SPA o "Voltar ao topo" e a letra ativa não funcionavam; um listener de `scroll` novo a cada visita). Agora segue o padrão do de Séries temporais. Conferido na SPA em 3 revisitas.
- **Divergência (decisão: mover o arquivo):** o glossário estava em `ia/conceitos/` e o artigo em `ia/conceitos_ia/` (spec-08 §2: mesmo diretório). Virou `ia/conceitos_ia/conceitos_ia_glossario.html`; `url` atualizado em `conceitos_ia.json` e em `docs/exemplos/novo_artigo_ia_conceitos.txt`. A URL antiga deixa de existir.
- **§2 (dona do isolamento, R12/R13):** item ativo → spec-01 FR-006.3 (sai o `ROUTE_PARENT_MAP`); contêiner e trilha → ponteiro à spec-01 FR-014/FR-008.1; **R21:** local e endereço do artigo → spec-08 §2/§2.1. As regras de isolamento ficam aqui, agora explicitamente para toda subpágina legada (de artigo ou de projeto). Duas regras explicitadas a partir do que o código já fazia (validado na T037/T038): `body:has(> #page-content.<raiz>)` é permitido (só vale no acesso direto) e o script remove o próprio listener de rolagem quando a página sai.
- §2.1 com os três artigos e os dois glossários; §4 cita a R-N06 (grupo sem artigos).
- **R12:** FR-002 aponta para o spec-01 FR-014. **R17:** FR-007 a FR-009 viram um FR-007 que aponta para a const. VI. **R9/R18/D3/D4:** §9 sem versão da constituição, sem stack, sem fontes e sem `spa-layout.css`. **R14/R16/D5:** §10 virou "Assets" com ponteiros + a particularidade (sem imagens; `url` absolutos no JSON; script via `?raw`).
- **plan.md** reescrito no modelo da spec-05 (sai a remissão ao "R-01 da spec-05" e todo o desenho antigo: `.topic-group`, Oswald, 850/540px). Não há `research.md`/`data-model.md`/`quickstart.md`; `ui-contracts.md` já estava marcado; `migracao.md` mantido como registro. **tasks.md:** nota sobre as fases 1-7 e fase da adequação (T043-T050). Status → "Concluída".
- Achados para a spec-08: o exemplo de pasta explícita da §2.1 usa `programacao/sql/overview`, mas o artigo real está em `linguagens/sql/overview` (sobrou a pasta vazia `programacao/sql`, já no backlog). O `data-page-title` do glossário de IA é "Glossário de Inteligência Artificial" e o de Séries temporais é "Glossário" — avaliar se a spec-08 deve padronizar o título das subpáginas.

**2026-12-04 — etapa 4, spec-07 Contatos**
Comparação da Estrutura, dos Textos e das Fontes de dados com `pages/spa/contatos.astro`, `contatos.css`, `contatos.json` (4 contatos, na ordem da §6), `contatos.js` (× FR-010) e `LinkCard.astro` (× ficha do `link-card`); build conferido em `dist/` (4 ícones publicados). **Sem divergência código × spec**: só texto da spec; nenhum código mudou.
- **Inconsistência interna da spec:** a §9 dizia "a página não possui JavaScript próprio", contrariando o FR-010 (`contatos.js`). Agora: "o único JS próprio é o botão Copiar (FR-010)".
- **R12:** FR-002 aponta para o spec-01 FR-014; fica a classe `contatos-page` (usada pelo script). §2 aponta para o spec-01 FR-006.3 em vez do `ROUTE_PARENT_MAP`.
- **Repetição da ficha do `link-card`:** FR-006 (destino `http(s)` em nova aba) e FR-010.1/FR-010.2 (Clipboard API, fallback, 1,8s, "Falhou", `aria-live`) repetiam `elementos.md` → ponteiros; os testes ficam em US2. O antigo FR-010.3 (idempotência e entrega do script, próprio da página) virou FR-010.2.
- **R17:** FR-007 a FR-009 viram um FR-007 que aponta para a const. VI (FR-010 mantém o número, como a spec-02 fez com o FR-022). **R9/R18/D3/D4:** §9 sem versão da constituição, sem stack, sem fontes e sem `spa-layout.css`. **R14/R16/D5:** §10 virou "Assets" com ponteiros + a particularidade (ícones no campo `icone` do JSON; script via `?raw`).
- **plan.md** reescrito no modelo da spec-06 (sai a cópia `pages/contatos/contatos.astro`, os breakpoints 720/380px e o Constitution Check da v1.0.0). **Histórico:** `research.md`, `data-model.md`, `quickstart.md` (`ui-contracts.md` já estava); `migracao.md` mantido como registro. **tasks.md:** nota sobre as fases 1-9 (caminho da cópia antiga, FR-007 e FR-010.3 históricos) e fase da adequação (T025-T030). Status → "Concluída".

**2026-12-04 — etapa 4, spec-08 Modelo de artigo**
Comparação da Estrutura, da tabela de Blocos e das Fontes de dados com `_ArtigoLayout.astro`, `_ArtigoBloco.astro` (9 tipos, colunas padrão, erro de tipo desconhecido), `artigo.js` (× FR-005) e os 3 JSONs (tipos de bloco e formatos de `colunas` usados conferem); glossários conferidos com a §2. Build conferido (51 páginas) e SPA: os dois glossários e a âncora inicial.
- **Divergência (decisão: registrar na spec):** o `artigo.js` fazia mais do que o FR-005 dizia — rola até a âncora da URL ao abrir (novo FR-005.5), mantém o item clicado ativo até o usuário rolar por conta própria (FR-005.2), inicializa também em `pageshow` e limpa os listeners do artigo anterior (FR-005.4). Código sem mudança.
- **Divergência (decisão: padronizar e corrigir o código):** subpáginas de artigo ganham regra na §2: `data-page-id` = id do artigo + `-<nome>`, `data-page-title` = título do item no menu, trilha com o `titulo` do artigo. Glossário de IA: `artigos-inteligencia-artificial-glossario`/"Glossário de Inteligência Artificial" → `artigos-conceitos-ia-glossario`/"Glossário" (nenhum CSS/JS usava o id). Glossário de Séries temporais: trilha "Séries temporais" → "Séries Temporais".
- **§2.1:** árvore passa a listar `_ArtigoBloco.astro`; exemplo de pasta explícita corrigido para o real `linguagens/sql/overview` (achado da spec-06).
- **R12:** FR-003 aponta para o spec-01 FR-014 (ficam os valores próprios). §2 aponta para o spec-01 FR-006.3 (item ativo).
- **Repetição de fichas:** FR-005.3 (itens com `url` fora do scroll-spy) e o caso de borda < 768px → ficha do `anchor-nav`; FR-007 (nova aba) → fichas do `link-item` e do `anchor-nav`.
- **R17:** FR-009 aponta para a const. VI; SC-003 fica como teste. **R9/D3:** §9 sem "Constituição v2.0.x" e sem stack; fica a fonte Arial (decisão M-03) e "único JS próprio: menu do artigo". A premissa "acesso direto a `/pages/….html` dá 404 no dev" saiu da spec (já listada para o CLAUDE.md, etapa 6). **R14/R16/D5:** nova §10 "Assets" com ponteiros + particularidades (sem imagens; `url` absolutos nos dados; script via `?raw`). R18/D4 não se aplicavam (a spec-08 não citava fontes Barlow nem `spa-layout.css`).
- **R21:** spec-08 §2.1 confirmada como dona do local do artigo (spec-06 §2 já aponta para ela).
- **plan.md** reescrito no modelo da spec-07. Não há `research.md`/`data-model.md`/`quickstart.md`/`contracts/`; `migracao.md` mantido como registro. **tasks.md:** T019 marcada (PR #37/#39) e fase da adequação (T026-T031).
- Achados para a etapa 5: `docs/05` e `novo-artigo.md` devem apontar para a regra de subpáginas da spec-08 §2 ao falar de glossário.

**2026-12-04 — etapa 5, arquivos fora do GSK**
Decisões do responsável (perguntas desta sessão):
- **D10:** `[etapas]` e `[referências]` valem até a próxima marcação ou o fim da seção (regra do comando); `docs/05` §2.2 corrigido. Resolvida.
- **R20:** `docs/05` §2.2 é o dono das marcações; o passo 2 do `/novo-artigo` remete a ele e fica só com o mapeamento para o JSON. Conferido com `series_temporais.json`: o título das `etapas` vai **sem** a numeração e `autores` guarda a linha inteira, com o prefixo "Autores:" — o comando dizia o contrário/ambíguo e foi corrigido.
- **R21:** `docs/05` §2.1 e a entrada do `/novo-artigo` apontam para a spec-08 §2.1 (local e endereço); o exemplo de `Pasta:` passa a ser o real `linguagens/sql/overview`.
- **Subpáginas (achado da spec-08):** `docs/05` (FAQ do glossário) e o `/novo-artigo` remetem à regra da spec-08 §2 e ao novo `/integrar-pagina-estatica`; o `/novo-artigo` não cria nem adapta subpáginas.
- **`docs/04` → comando `.claude/commands/integrar-pagina-estatica.md`** (`docs/04` removido). **D11:** só subpáginas de artigo e projetos (a principal do artigo é do `/novo-artigo`); caminhos com a pasta do artigo da spec-08 §2.1. **R12/R13:** tabela "onde estão as regras" (spec-01 FR-014/FR-008.1/FR-013, spec-06 §2, spec-08 §2, spec-05 §2.2); o comando guarda só o *como* (receitas de CSS, carregador do Tailwind, rolagem). **R19:** binários → `.gitattributes`/const. IV, sem a lista. Validação remete ao CLAUDE.md, regra 4. `temp/roteiro_artigo_ia.md` passou a citar o comando.
- **`.claude/speckit-implement.md` → `.claude/commands/`** (agora `/speckit-implement`): `pages/` em vez de `src/` (D12), pergunta antes em divergência, elemento novo nasce no catálogo, validação pelo CLAUDE.md, sem commit sem pedido.
- **D1:** `/speckit-converge` lista as divergências e pergunta, para cada uma, se corrige a spec ou o código, antes de alterar. Resolvida.
- **D12:** `/speckit-plan` inspeciona `pages/` (moldura, componentes dos elementos, tokens) e usa um `plan.md` concluído como modelo. Resolvida.
- **D13:** `/speckit-specify` pede Estrutura/Textos/Fontes de dados na notação (const. VII), elementos do catálogo e nada de valores visuais ou classes escritas à mão. Resolvida.
- **`docs/prompt.txt`:** removido (fica no histórico do git). **`Claude_Code_Article_Planning.txt`** → `docs/rascunhos/artigo_claude_code.txt` (roteiro de artigo futuro; backlog). **`Rotina_Claude_Code.txt`:** fica até a etapa 6, que absorve as regras e o apaga.
- **`docs/99_lista_habilidades.md`:** rascunho da versão 2 da taxonomia (148 itens × 124 do `skills.json`, 19 notas diferentes), não aplicado. Ganhou título de rascunho; spec-02 FR-018 e plan.md deixam de chamá-lo de origem. Aplicar → backlog.
- **Divergência (decisão: corrigir o código):** os dois glossários usavam a mesma classe raiz `st-glossario`; o antigo `docs/04` exigia raiz única. O glossário de IA passou a `art-conceitos-ia-glossario` (estilos, `important` do Tailwind, scripts). A regra "classe raiz única" foi para a spec-06 §2 (dona do isolamento) e o comando aponta para ela; spec-06 tasks T051-T052. Build OK (51 páginas) e SPA conferida: os dois glossários alternados, cada um com as regras do Tailwind só na própria raiz, Voltar/Avançar sem erro.
- Única mudança de código da etapa: o glossário de IA (acima).

**2026-12-04 — etapa 6, CLAUDE.md**
Decisões do responsável (perguntas desta sessão):
- **Constituição:** ponteiro com a regra de quando ler + índice dos princípios I–VII por nome; sem `@` (evita ~4 mil tokens em toda sessão).
- **Rotina:** dividida. O lado do Claude (ler/atualizar `docs/tarefas/`, planejar antes, subagente, propor regras) virou a seção "Fluxo de sessão" do CLAUDE.md; os hábitos do autor (`/clear`, `/compact`, sessão nova, merge no GitHub) viraram `docs/06_rotina_claude_code.md`. `docs/exemplos/Rotina_Claude_Code.txt` apagado (nunca foi rastreado; a 2ª metade era só o pedido de planejamento).
- **Passo 8 do `/novo-artigo`:** a explicação do 404 saiu; fica "navegue só pela SPA (ver CLAUDE.md, Ambiente)". `docs/05` §5 mantém a dele.
Feito:
- **R1–R10, R14 (lado CLAUDE.md):** saíram a tabela das camadas, a correspondência spec→código, CSS por página, tokens, breakpoints, configurações inline, fonte única, prefixo `_`, stack, exceção do HTML legado e assets absolutos. Ficou a tabela "antes de… leia" (inclui `formato-elementos.md` §5 e spec-06 §2/spec-01 FR-014).
- **Novas seções:** índice das specs (com o código principal de cada uma), comandos de `.claude/commands/`, Protocolo de execução (5 regras: escuro, spec antes, divergência, nomes, validação), Ambiente (build, `astro check`, `astro-dev` 4321/4322, 404 do acesso direto, `astro-preview` 4330 para imagens, `npm ci` e atualização de Node/npm/dependências num commit só, guia em `docs/02` §2), Git e Fluxo de sessão.
- O Protocolo foi renumerado (validação 4 → 5): `/integrar-pagina-estatica` e `/speckit-implement` corrigidos; `/speckit-converge` (regra 3) mantém o número.
- Build OK (51 páginas). Nenhum código mudou.

**2026-12-04 — etapa 7, memória**
Etapa 6 já estava commitada (`6d7655d`). Decisões do responsável, uma a uma:
- **Gravadas** (memória do Claude, fora do repositório): "confirmar entendimento antes de implementar" (resumir o que muda e esperar o ok antes do primeiro Edit/Write) e "respostas em português do Brasil".
- **Não gravadas** (já têm dono, gravar duplicaria): "spec antes do código" (const. VII + CLAUDE.md, Protocolo 1-3) e "commit só quando pedido" (CLAUDE.md, Git).

**2026-12-04 — etapa 8, validação**
- Commit da etapa 7 conferido (`a0f6d6e`); árvore limpa.
- `npm run build`: 51 páginas, sem avisos nem erros; 7 pastas de imagens copiadas para `dist/pages/`.
- Respostas esperadas nas perguntas de teste (sessão limpa, só com o CLAUDE.md): Formação → spec-04, `pages/spa/formacao.astro`; estilo novo → `formato-elementos.md` §5, depois `estilos.md`/`formato-estilos.md`, spec antes do código; servidor → `astro-dev` (4321/4322) pela raiz da SPA, `astro-preview` (4330) para imagens.
- Perguntas de teste feitas numa sessão nova (só com o CLAUDE.md): as três respostas batem com as esperadas; destinos conferidos (`.claude/launch.json` com `astro-dev` 4321 e `astro-preview` 4330; `formato-elementos.md` §5). CLAUDE.md sem ajuste.
- Observação (sem ação): o §5 trata de elemento; para estilo diz só "escolher entre os existentes". A regra de que estilo novo nasce no catálogo está na const. III, que o CLAUDE.md manda ler. A cadeia fecha.

**2026-12-04 — etapa 9, commit e PR**
- Etapas 2 a 8 já tinham um commit cada; este commit fecha a etapa 8. PR da `adequacao-gsk` para a `main` (Refs #43).

## Pendências fora do escopo (backlog)
- Aplicar o rascunho `docs/99_lista_habilidades.md` (versão 2) ao `pages/sobre/data/skills.json` (spec-02 FR-018)
- Escrever o artigo "Claude Code" a partir de `docs/rascunhos/artigo_claude_code.txt`
- Destino da pasta `temp/` (rastreada: `prompt_conteudo_artigo.md`, `roteiro_artigo_ia.md`)
- Acesso direto ou refresh em `/spa/<pagina>/` (fora de `/` e `/spa`) entrega só o fragmento, sem a moldura (spec-01 §3.5)
- `router.js`: `ROUTE_PARENT_MAP` repete os ids do menu em vez de ler `navegacao.json` (spec-01 FR-009)
- `router.js`: mensagem de emergência com cores e px fixos, fora dos tokens (spec-01 FR-006.5)
- Marcador `[código]` no `/novo-artigo` para exemplos de SQL
- Menu do artigo ocupa 3 linhas no desktop em artigos com muitas seções
- Apagar as pastas vazias `pages/artigos/artigos_pages/programacao/` e `pages/artigos/artigos_pages/analise_dados/graficos/`
- ~~`git fetch --prune` para remover a referência `origin/feat/artigo-sql`~~ (feito em 2026-12-03)

## Próximo passo
Merge do PR no GitHub (pelo responsável). Depois: atualizar a `main` local, apagar a branch `adequacao-gsk` e fechar a issue #43. Os itens do backlog acima viram tarefas próprias.
