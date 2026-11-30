# Plano de Implementação — Modelo de Artigo (spec-08)

**Branch**: `feat/modelo-artigo` · **Spec**: [spec.md](spec.md) · **Registro**: [migracao.md](migracao.md)

## Abordagem

1. **Catálogo primeiro** (Regra de Ouro): tokens, fichas de elementos (extensões compatíveis e `text-list`,
   `timeline`), fichas de estilos e a regra de notação R-N08.
2. **Layout único** `pages/artigos/_ArtigoLayout.astro`: monta a seção 4 com componentes do catálogo e delega
   cada bloco a `pages/artigos/_ArtigoBloco.astro` (recursivo para `colunas`, via `Astro.self`). Os dois têm
   prefixo `_` e não viram rotas.
3. **Dados por artigo** em `pages/artigos/data/artigos/<slug>.json`; **página por artigo**
   `artigos_pages/<area>/<slug>/<slug>.astro` com 3 linhas. O endereço `/pages/…/<slug>.html` não muda.
4. **CSS do modelo** `pages/artigos/assets/css/artigo.css`, gerado de `estilos.md` (só o que o modelo usa).
5. **JS do modelo** `pages/artigos/assets/js/artigo.js`: altura do cabeçalho, clique e scroll-spy, baseado no
   padrão de `portfolio.js` (idempotente, reexecutável pela SPA).
6. **Automação**: comando de projeto `.claude/commands/novo-artigo.md` (FR-010).

## Decisões

| Tema | Decisão | Motivo |
|---|---|---|
| Visual | estilos novos (M-03) com a paleta e a fonte aprovadas | pedido do responsável |
| Fonte | Arial (`--fonte-artigo`) | decisão do responsável |
| Blocos | tipos fixos (tabela 4.1); tipo desconhecido falha o build | erro cedo, sem HTML livre nos dados |
| Rolagem até seção | JS do modelo + `scroll-margin-top` com `--page-header-h` | mesmo mecanismo do Portfólio |
| Glossário | segue HTML estático (exceção do Princípio VII) | fora do escopo; reescrever depois |

## Arquivos

| Arquivo | Ação |
|---|---|
| `.specify/catalog/{elementos,estilos,notacao-estrutura}.md` | atualizar |
| `pages/spa/assets/css/tokens.css` | novos tokens |
| `pages/spa/components/elementos/{AnchorNav,LinkItem}.astro` | extensão compatível |
| `pages/spa/components/elementos/{TextList,Timeline}.astro` | novos |
| `pages/artigos/_ArtigoLayout.astro`, `_ArtigoBloco.astro` | novos |
| `pages/artigos/assets/css/artigo.css`, `assets/js/artigo.js` | novos |
| `pages/artigos/data/artigos/series_temporais.json` | novo |
| `pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais.astro` | substitui o `.html` |
| `.specify/specs/spec-06_artigos/spec.md` | roteamento, árvore, premissas |
| `.claude/commands/novo-artigo.md` | novo |
