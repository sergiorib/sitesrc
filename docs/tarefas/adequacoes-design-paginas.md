# Tarefa: adequações gerais de design nas páginas

**Objetivo:** aproximar Sobre, Artigos e Contatos do visual do Histórico (blocos claros e sólidos sobre o fundo petróleo), abrir a 4ª coluna em Idiomas (Formação) e reorganizar os cards de projeto do Portfólio.
**Issue:** [#47](https://github.com/sergiorib/sitesrc/issues/47) — commits e PR usam "Refs #47"
**Branch:** `feat/adequacoes_design_paginas`
**Status:** etapas 1 a 6 concluídas (páginas alteradas e validadas); falta a entrega: commit e PR, quando o autor pedir.

Para retomar numa sessão nova: *"leia docs/tarefas/adequacoes-design-paginas.md e continue"*.

---

## Pedido do autor

| Página | Ajuste |
|---|---|
| Sobre | Os painéis "Sobre mim" e "Habilidades" passam a ter o mesmo fundo sólido dos cards do Histórico. |
| Formação | A seção Idiomas aceita até 4 cards por linha (hoje, 3). |
| Artigos | Cores de fundo compatíveis com as das outras páginas (referência: Histórico). |
| Contatos | Cores de fundo compatíveis com as das outras páginas (referência: Histórico). |
| Portfólio | Nos cards de projeto: nome no topo, antes da imagem, centralizado e com fonte maior e de mais destaque; descrição logo abaixo do nome, com fonte maior que a atual e menor que a do nome. |

## Situação atual (levantamento de 2026-12-08)

- Todas as páginas já usam o mesmo fundo de página (`page-root:petroleo`). A diferença está nos blocos:
  o Histórico usa `card:azul` (fundo sólido `--cor-card-azul` = `#DAE9F0`, texto escuro); Artigos
  (`accordion:vidro`, `accordion:pilula`, `link-item:ciano`) e Contatos (`link-card:ciano`) usam blocos
  escuros e translúcidos com texto claro.
- Sobre: os dois painéis são `panel:claro` (degradê `--gradiente-painel-claro`), usado só pelo Sobre.
- Formação: Idiomas tem grid `1 → 2 @768 → 3 @1024` e hoje só 2 idiomas.
- Portfólio: `media-card` (EL-25) é usado só pelo Portfólio; o HTML põe a capa antes do título, título
  em `--fs-md` alinhado à esquerda e resumo em `--fs-sm` cortado em 3 linhas.
- `link-item:ciano` também é usado na spec-01 (link de retorno), por isso não pode ser alterado no lugar.

## Decisões (2026-12-08)

| # | Decisão |
|---|---|
| 1 | Artigos e Contatos: os blocos passam a ser claros e sólidos (`--cor-card-azul`, texto escuro), como no Histórico, em **estilos novos**; os estilos escuros atuais continuam no catálogo. O fundo de página não muda. |
| 2 | Sobre: estilo novo `panel:azul` (fundo `--cor-card-azul`). O `panel:claro` deixa de ser usado e sai do catálogo, junto com o token `--gradiente-painel-claro`. |
| 3 | Formação/Idiomas: grid `1 → 2 @768 → 3 @1024 → 4 @1280`. Com 2 idiomas, os cards ocupam metade da linha (aceito). |
| 4 | Ordem de trabalho: em cada página, primeiro `estilos.md`/`elementos.md` e a spec; depois o código (const. VII, decisão 13 da tarefa cores-historico). Uma página por vez, validada no navegador antes da próxima. |
| 5 | Portfólio: ordem do card nome → descrição → capa → tags (o plano dizia nome → capa → descrição; corrigido pelo autor). O resumo mantém o corte em 3 linhas. |
| 6 | Artigos: título dos temas (`accordion:azul`) 3px maior, `calc(--fs-md * 0.945 + --fs-acrescimo * 0.75)` — R-S04 não aceita px literal (mesmo recurso da tarefa cores-historico). Subtemas e links sem mudança. |

## Propostas a confirmar na etapa de cada página

Valores iniciais; serão ajustados com o autor vendo a página no navegador.

**Portfólio (`media-card`)** — como só o Portfólio usa o elemento, ele é alterado no lugar (sem estilo novo):
- HTML (EL-25): o `media-card-body` (título e resumo) vem antes da capa. Ordem: título → resumo → capa → tags (decisão 5).
- Título: centralizado, `--fs-2xl`, peso 700, cor `--cor-preto` (atual); espaço `--space-md --space-lg`.
- Resumo: `--fs-md` (era `--fs-sm`), mantendo o corte em 3 linhas (decisão 5).
- spec-05: Estrutura sem mudança de elementos; US2 atualizada com a nova ordem.

**Sobre (`panel:azul`)**: `background: --cor-card-azul`, sombra interna do painel mantida; borda, raio e espaços do `panel` base.

**Contatos (`link-card:azul`, estilo novo)** — cores dos tokens do Histórico:
- fundo `--cor-card-azul`, borda `--cor-destaque`; caixa do ícone `--cor-titulo-petroleo` (os SVGs têm traço claro `#9CD4E4`; numa caixa clara sumiriam);
- rótulo `--cor-titulo-petroleo`; valor `--cor-titulo-grafite`; detalhe `--cor-texto-badge-petroleo`;
- seta e botão Copiar em `--cor-titulo-petroleo` (botão preenchido no hover e ao copiar); hover do cartão com borda petróleo e fundo `--cor-badge-azul-claro`;
  contorno de foco em `--cor-destaque`.

**Artigos (estilos novos)**:
- `accordion:azul` (grupo): fundo `--cor-card-azul`, borda `--cor-destaque`, título `--cor-titulo-grafite`,
  ícone e chevron `--cor-titulo-petroleo`; conteúdo aberto em `--cor-painel-gelo`.
- `accordion:pilula-azul` (subgrupo): pílula com borda e texto petróleo, hover `--cor-badge-azul-claro`.
- `link-item:azul` (artigo): fundo `--cor-branco`, borda `--cor-badge-azul`, texto `--cor-texto-badge-petroleo`,
  hover `--cor-badge-azul`; selecionado em `--cor-titulo-petroleo` com texto branco.
- `page-title`, parágrafo, divisor e `page-footer:ciano` ficam sobre o fundo escuro da página e não mudam.
- Os nomes `azul`/`pilula-azul` seguem o padrão do Histórico; tokens novos só se nenhum existente servir.

## Etapas

### 0. Preparação
- [x] Branch `feat/adequacoes_design_paginas` (criada pelo autor)
- [x] Levantamento e este plano

### 1. Sobre (spec-02)
- [x] `estilos.md`: ficha `panel:azul`; remover `panel:claro`; `tokens.css` sem `--gradiente-painel-claro`
- [x] `elementos.md`: lista de estilos do `panel`
- [x] spec-02: Estrutura (`[panel:azul]` ×2); FRs e cenários não citavam o degradê; `plan.md` sem mudança; `tasks.md` (T028–T031)
- [x] Código: `sobre.astro`, `sobre.css`, `tokens.css`
- [x] `npm run build` e navegador: os dois painéis com fundo `#DAE9F0` (2026-12-08)

### 2. Formação (spec-04)
- [x] spec-04: Estrutura do grid de Idiomas e US de responsividade (faixa ≥ 1280px); `tasks.md` (T023–T025)
- [x] Código: `formacao.astro` (colunas do grid)
- [x] `npm run build` e navegador: 4 colunas em 1366px, 3 em 1100px (2026-12-08)

### 3. Portfólio (spec-05)
- [x] `elementos.md`: HTML e comportamento do `media-card`
- [x] `estilos.md`: partes `media-card-body`, `media-card-title` e `media-card-summary`
- [x] spec-05: US2 e textos do card; `plan.md`, `tasks.md` (T048–T052)
- [x] Código: `MediaCard.astro`, `portfolio.css`
- [x] `npm run build` e navegador em 1366px e 375px (2026-12-08)

### 4. Contatos (spec-07)
- [x] `estilos.md`: ficha `link-card:azul`; `elementos.md`: lista de estilos
- [x] spec-07: Estrutura (`[link-card:azul]`); FRs não citavam cores; `plan.md` sem mudança; `tasks.md` (T031–T034)
- [x] Código: `contatos.astro`, `contatos.css` (sai o `.link-card--ciano`, que a página não usa mais; a ficha continua no catálogo)
- [x] `npm run build` e navegador em 1366px e 375px (2026-12-08)

### 5. Artigos (spec-06)
- [x] `estilos.md`: `accordion:azul`, `accordion:pilula-azul`, `link-item:azul`; `elementos.md`: listas de estilos
- [x] spec-06: Estrutura; FRs não citavam cores; `plan.md` sem mudança; `tasks.md` (T053–T056)
- [x] Código: `artigos.astro`, `artigos.css` (componentes sem mudança)
- [x] `npm run build` e navegador em 1366px e 375px (2026-12-08)
- [x] Ajuste pedido depois: título dos temas +3px (decisão 6; spec-06 T057)

### 6. Validação
- [x] `npm run build` após cada página
- [x] Navegador: as cinco páginas sem rolagem horizontal em 375, 768, 1024, 1366 e 1920px; colunas conforme a spec (Idiomas 2/3/4 em 768/1024/1920) (2026-12-08)
- [x] Regressão: Histórico igual (`card:azul`, `panel:gelo`); subpágina de projeto (AES1) e de artigo (Séries temporais) abrem normalmente; `default.css` (404 com `link-item:ciano`), moldura, `_ArtigoLayout` e componentes compartilhados sem alteração
- [x] `astro-preview` (dist/): as cinco páginas com os fundos novos e nenhuma imagem quebrada

### 7. Entrega
- [ ] Commit(s) com "Refs #47" (só quando pedido)
- [ ] PR para a `main`

## Próximo passo

Entrega: quando o autor pedir, commit(s) em português com "Refs #47" e PR da `feat/adequacoes_design_paginas` para a `main`. Depois do merge (feito pelo autor), atualizar a `main` local e apagar a branch.
