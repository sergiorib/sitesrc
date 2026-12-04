Crie um artigo técnico pelo modelo de artigo (spec-08) a partir de: $ARGUMENTS

## Entrada esperada

A entrada pode vir no próprio chat ou num **arquivo de texto**: se `$ARGUMENTS` for (ou contiver) o caminho de um
arquivo, leia o arquivo e use o conteúdo dele como entrada. Modelo completo de arquivo:
`docs/exemplos/novo_artigo_series_temporais.txt`; guia: `docs/05_passo_a_passo_novo_artigo.md`.

No arquivo, o cabeçalho vem antes da primeira seção, uma informação por linha (`Área:` ou `Pasta:`, `Slug:`,
`Título:`, `Catálogo:`, `Subpáginas:` — esta no formato `Título → caminho`, uma por linha).

O usuário informa (em qualquer ordem; peça só o que faltar e não puder ser deduzido):

- **Área** — pasta do assunto em `pages/artigos/artigos_pages/` (ex.: `analise_dados`).
- **Pasta** (opcional; substitui a Área) — pasta explícita do artigo (spec-08 §2.1; ex.: `linguagens/sql/overview`).
  Normalize como a área (minúsculas, sem acentos, `_`; aceite `\` como separador e remova barras no início e
  no fim). Se vierem `Área:` e `Pasta:`, vale a `Pasta:`.
- **Slug** — identificador do artigo: minúsculas, sem acentos, palavras separadas por `_` (ex.: `kpis`). Se faltar, derive do título.
- **Título** — título exibido no cabeçalho do artigo e nos breadcrumbs.
- **Catálogo** — grupo (e subgrupo, se houver) da página Artigos e o título do item no catálogo.
- **Subpáginas** (opcional) — ex.: glossário, com título e caminho; entram no fim do menu. Este comando não
  cria nem adapta a subpágina; se ela ainda não seguir a regra de subpáginas da spec-08 §2, avise o usuário e
  sugira `/integrar-pagina-estatica`.
- **Seções** — para cada uma: título, rótulo no menu (opcional; padrão = título) e o texto. Seções podem vir
  em texto livre, como `== Título | Rótulo do menu ==` seguido do conteúdo, ou separadas por linhas `-----`.

Exemplo:
```
/novo-artigo
Área: analise_dados · Slug: kpis · Título: KPIs · Catálogo: Análise de dados e BI → KPIs
== Conceito ==
…texto…
== Tipos de indicadores | Tipos ==
…texto…
```

## Passos obrigatórios

1. Leia `.specify/specs/spec-08_modelo_artigo/spec.md` (seções 4, 4.1 e 6) e use como referência os dados
   do artigo existente `pages/artigos/data/artigos/series_temporais.json`.
2. Converta o texto de cada seção em **blocos** da tabela 4.1, sem mudar o texto do autor. As marcações
   (`[cartões]`, `[subtema]`, `[colunas]`, `[nota]`, `[etapas]`, `[referências]`, `[lista]`, `[marcadores]`),
   o trecho que cada uma alcança e a forma padrão sem marcação estão em `docs/05_passo_a_passo_novo_artigo.md`
   §2.2 — leia e siga sempre a marcação. Mapeamento para o JSON:
   - parágrafos → `introducao` (o primeiro da seção) e `paragrafo`; `[nota]` ou frase de fecho isolada → `nota`;
   - lista → `lista`: a linha terminada em ":" logo antes dos itens vira `rotulo` (sem os dois-pontos); itens
     "Termo: explicação" viram `{ "rotulo", "texto" }`; lista com "-" ou `[marcadores]` → `"marcador": "marcadores"`;
   - `[cartões]` (ou lista de 2 a 5 conceitos "Nome: explicação") → `cartoes`: `titulo` = nome, com a numeração
     se houver; `texto` = explicação com inicial maiúscula. Colunas: 2 itens → padrão;
     3 → `{"base":1,"768":2,"1280":3}`; 4 → `{"base":1,"768":2,"1280":4}`; 5 → `{"base":1,"768":2,"1280":3}`;
   - `[colunas]` (ou duas listas curtas seguidas) → `colunas` com os dois blocos `lista`;
   - `[subtema]` → `subtema`: 1ª linha não vazia = `titulo`; cada linha de texto seguinte = um item de
     `paragrafos` (linhas em branco ignoradas);
   - `[etapas]` → `etapas`: "N. Título" → `titulo` sem a numeração (a linha do tempo numera), linha de
     baixo → `texto`;
   - `[referências]` → `referencias`. Em cada referência: 1ª linha (com a numeração) → `titulo`; linha
     "Autores: …" → `autores` (a linha inteira, com o prefixo); linhas "- …" → `topicos`; linha final "Rótulo: URL" → `link`
     (`titulo` = rótulo + " →", `url` = URL); demais linhas → `texto` (unidas por espaço).
   Em caso de dúvida real sobre a forma de um trecho, pergunte antes de criar os arquivos.
3. Crie `pages/artigos/data/artigos/<slug>.json` no formato da spec-08 §6:
   `id` = `artigos-<slug com hífens>`; `ancora` de cada seção = título em minúsculas, sem acentos, com hífens;
   `menu` só quando diferente do título; `paginas` só se houver subpáginas.
4. Crie a página no local da spec-08 §2.1: `pages/artigos/artigos_pages/<pasta>/<slug>.astro`, onde `<pasta>` =
   `Pasta:` informada ou `<area>/<slug>`. O arquivo é idêntico ao de Séries Temporais exceto
   pelo comentário e pelo nome do JSON:
   ```astro
   ---
   // Artigo "<Título>" — modelo de artigo (.specify/specs/spec-08_modelo_artigo/spec.md)
   import ArtigoLayout from '../../../_ArtigoLayout.astro';
   import artigo from '../../../data/artigos/<slug>.json';
   ---
   <ArtigoLayout artigo={artigo} />
   ```
   O exemplo vale para `<pasta>` com 2 níveis (`<area>/<slug>`). A quantidade de `../` é o número de níveis
   de `<pasta>` + 1 (ex.: `programacao/sql/overview` → `../../../../_ArtigoLayout.astro`).
   Se os arquivos do artigo já existirem (ex.: refazer um artigo), mostre ao usuário o que muda e peça
   confirmação antes de sobrescrever.
5. Em `pages/artigos/data/artigos.json`, localize o item do catálogo no grupo indicado e troque o `url` para
   `/pages/artigos/artigos_pages/<pasta>/<slug>.html`. Se o item não existir, crie-o no fim do grupo e
   avise o usuário. Não altere outros itens.
6. Atualize as specs (Spec antes do código já está satisfeita pelo modelo; aqui só o registro):
   - spec-08 §6, linha "Artigos com dados": acrescente `<slug>` (<Título>);
   - spec-06 §6, frase do catálogo: acrescente o artigo à lista dos "já escritos", com o novo `url`.
7. Rode `npm run build`. Se falhar (ex.: tipo de bloco desconhecido), corrija os dados e rode de novo.
8. Verifique no navegador (servidor `astro-dev` de `.claude/launch.json`): abra a SPA pela raiz, clique em
   "Artigos" e no item do artigo; confira título, breadcrumbs, menu (clique em 2 itens) e ausência de rolagem
   horizontal. Pelo acesso direto ao endereço `/pages/….html` o servidor de desenvolvimento responde 404; use a SPA.
9. Informe ao usuário os arquivos criados/alterados e a forma escolhida para cada trecho que não era óbvio.
   Não faça commit sem pedido.

## Não faça

- Não escreva HTML ou CSS no artigo: aparência nova é mudança no catálogo (`elementos.md`/`estilos.md`) e no
  `artigo.css`, que afeta todos os artigos — proponha antes.
- Não reescreva, resuma nem corrija o texto do autor além de capitalizar a inicial de itens que viraram cartões.
