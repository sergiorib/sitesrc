# Feature Specification: Modelo de Artigo (`_ArtigoLayout.astro`)

**Feature Branch**: `feat/modelo-artigo`

**Created**: 2026-11-27

**Status**: Concluída (2026-11-27)

**Input**: User description: "Adotar a página do artigo de Séries Temporais como padrão para os demais artigos: informar num prompt o caminho, as seções (menu, título e texto) e a entrada no catálogo da página Artigos, e receber a página pronta e configurada para exibição na SPA."

---

## 1. Objetivo

Define o **modelo de artigo**: um layout único que monta qualquer artigo técnico a partir de um arquivo de dados (título, seções e blocos de conteúdo). Cada artigo deixa de ser HTML estático (exceção do Princípio VII) e passa a seguir o modelo em camadas: a composição está na seção 4, o HTML e a aparência de cada elemento vêm do catálogo [elementos.md](../../catalog/elementos.md) e da spec [estilos.md](../../catalog/estilos.md). O registro da conversão do primeiro artigo (Séries Temporais) está em [migracao.md](migracao.md).

A criação de um artigo novo é feita pelo comando do projeto `/novo-artigo` (`.claude/commands/novo-artigo.md`), que aplica este modelo (FR-010).

---

## 2. Hierarquia de Páginas e Roteamento

Um artigo é uma subpágina da página Artigos (spec-06), aberta pelo roteador SPA dentro de `#page-content-host`, com o item "Artigos" ativo no menu ([spec-01 FR-006.3](../spec-01_spa/spec.md)). O endereço de um artigo é o caminho do arquivo da página com `/pages/` e `.html` (ex.: `/pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais.html`), normalizado pelo roteador para a rota gerada pelo Astro (`/artigos/artigos_pages/<area>/<slug>/<slug>/`). O endereço é o mesmo de quando o artigo era HTML estático, então o catálogo (`pages/artigos/data/artigos.json`) não muda ao converter um artigo.

Subpáginas de um artigo (ex.: o glossário) ficam no mesmo diretório e entram no menu do artigo como itens com `url` (seção 6). Hoje elas continuam em HTML estático legado (exceção do Princípio VII), com o isolamento da [spec-06 §2](../spec-06_artigos/spec.md). No contrato de fragmento ([spec-01 FR-014](../spec-01_spa/spec.md)), toda subpágina de artigo usa:
- `data-page-id` = `id` do artigo + `-<nome>` (ex.: `artigos-series-temporais-glossario`);
- `data-page-title` = título do item no menu do artigo (ex.: "Glossário");
- `data-parent-route="/artigos"` e `data-breadcrumbs` com "Artigos" (`/spa/artigos/`) e o artigo pai, rotulado com o `titulo` dos dados do artigo.

### 2.1 Árvore de arquivos

```text
pages/artigos/
├── _ArtigoLayout.astro                 ← modelo (seção 4); não é rota (prefixo `_`)
├── _ArtigoBloco.astro                  ← blocos do modelo (tabela 4.1); não é rota
├── assets/
│   ├── css/artigo.css                  ← CSS do modelo, gerado de estilos.md (R-S02)
│   └── js/artigo.js                    ← menu do artigo: clique, scroll-spy e altura do cabeçalho
├── artigos_pages/
│   └── <area>/<slug>/
│       ├── <slug>.astro                ← página do artigo: só aponta para os dados
│       └── <slug>_glossario.html       ← subpágina opcional (HTML estático legado)
└── data/
    ├── artigos.json                    ← catálogo da página Artigos (spec-06)
    └── artigos/<slug>.json             ← dados de cada artigo (@dados.artigo)
```

`<area>` é a pasta do assunto (ex.: `analise_dados`) e `<slug>` o identificador do artigo em minúsculas, sem acentos, com `_` (ex.: `series_temporais`).

**Pasta explícita (opcional):** em vez de `<area>/<slug>/`, o autor pode informar a pasta completa do artigo dentro de `artigos_pages/`, com qualquer número de níveis e nome final diferente do slug (ex.: pasta `linguagens/sql/overview` e slug `sql_overview` → `artigos_pages/linguagens/sql/overview/sql_overview.astro`, endereço `/pages/artigos/artigos_pages/linguagens/sql/overview/sql_overview.html`). Os dados continuam em `data/artigos/<slug>.json`; o slug segue único entre os artigos. Sem pasta explícita, vale `<area>/<slug>/`.

---

## 3. User Scenarios & Testing *(mandatory)*

### 3.1 User Story 1 - Leitura de um artigo (Priority: P1)

Como visitante, quero abrir um artigo pela página Artigos e lê-lo dentro da SPA, com um menu fixo para ir direto a cada seção.

**Independent Test**: Na SPA, abrir Artigos → "Séries temporais". Verificar a seção 4: cabeçalho fixo com título e menu, seções numeradas na ordem dos dados, blocos com os elementos da tabela **Blocos**.

**Acceptance Scenarios**:

1. **Given** um artigo aberto pela página Artigos, **When** o conteúdo é injetado, **Then** o item "Artigos" fica ativo no menu lateral e os breadcrumbs mostram "Início / Artigos / <título do artigo>".
2. **Given** o artigo rolado, **When** o cabeçalho fixo fica no topo, **Then** ele fica colado no topo da área de exibição, sem folga.
3. **Given** um clique num item do menu do artigo, **When** a rolagem termina, **Then** o título da seção fica logo abaixo do cabeçalho (sem ficar coberto) e o item fica ativo.
4. **Given** a rolagem manual, **When** o topo de uma seção passa sob o cabeçalho, **Then** o item dela fica ativo (scroll-spy).
5. **Given** um item de menu com `url` (ex.: "Glossário"), **When** clicado, **Then** a subpágina abre pelo roteador SPA.

### 3.2 User Story 2 - Criação de um artigo novo (Priority: P1)

Como autor, quero informar a área, o slug, o título, a entrada no catálogo e o texto das seções e receber o artigo pronto.

**Independent Test**: Executar `/novo-artigo` com os dados de um artigo. Verificar que foram criados `<slug>.astro` e `data/artigos/<slug>.json`, que a entrada em `artigos.json` aponta para o artigo, que a spec-06 lista o artigo e que `npm run build` passa.

### 3.3 Edge Cases

- **Seção sem blocos**: exibe só o título (não é erro).
- **Bloco com `tipo` desconhecido**: o build falha com a mensagem do tipo e da seção (R-N08).
- **Artigo sem subpáginas**: o menu só tem os itens das seções.
- **Área estreita (< 768px)**: o menu do artigo fica numa linha com rolagem horizontal própria (ficha do `anchor-nav`).
- **Artigo aberto com âncora na URL** (ex.: `…/series_temporais.html#roteiro`): a página rola até a seção e o item dela fica ativo.

---

## 4. Estrutura

> Notação: [.specify/catalog/notacao-estrutura.md](../../catalog/notacao-estrutura.md) ·
> Elementos: [.specify/catalog/elementos.md](../../catalog/elementos.md) ·
> Estilos: [.specify/catalog/estilos.md](../../catalog/estilos.md)

```
[page-root:menta] $artigo.id {titulo: $artigo.titulo, rota-pai: '/artigos', trilha: 'Artigos' → /spa/artigos/}
  [page-header:marinho]
    [page-title:menta] $artigo.titulo
    [anchor-nav:marinho] {rotulo: 'Seções do artigo'} *@dados.menu

  [container:centralizado]
    [subsection:artigo] $item.titulo {ancora: $item.ancora} *@dados.secoes
      [?$item.tipo] *$item.blocos                          // tabela Blocos (R-N08)
```

### 4.1 Blocos

| `tipo` | Campos | Elementos gerados |
|---|---|---|
| `introducao` | texto | `[paragraph:introducao] $item.texto` |
| `paragrafo` | texto | `[paragraph:artigo] $item.texto` |
| `nota` | texto | `[paragraph:nota] $item.texto` |
| `lista` | rotulo?, marcador?, itens[] (texto \| {rotulo, texto}) | `[subsection:rotulo] $item.rotulo` → `[text-list:artigo] {tipo: $item.marcador} *$item.itens` (sem `rotulo`: só a text-list; `marcador`: `numerada` (padrão) \| `marcadores`) |
| `cartoes` | rotulo?, colunas?, itens[] (titulo, texto) | `[subsection:rotulo] $item.rotulo` → `[grid:artigo] {colunas: $item.colunas}` → `[card:menta] *$item.itens` → `[header:artigo] $item.titulo` + `[paragraph:artigo] $item.texto` (sem `rotulo`: só o grid; `colunas` padrão `1 → 2 @768`) |
| `subtema` | titulo, paragrafos[] | `[subsection:subtema] $item.titulo` → `[paragraph:artigo] *$item.paragrafos` (subdivisão da seção: título em negrito um pouco maior que o texto, seguido dos parágrafos; vários subtemas seguidos ficam empilhados) |
| `colunas` | colunas?, blocos[] | `[grid:artigo] {colunas: $item.colunas}` → `[?$item.tipo] *$item.blocos` (lado a lado; `colunas` padrão `1 → 2 @768`) |
| `etapas` | itens[] (titulo, texto) | `[timeline:artigo] *$item.itens` |
| `referencias` | itens[] (titulo, autores?, texto?, topicos[]?, link {titulo, url}) | `[grid:artigo] {colunas: 1 → 2 @1024}` → `[card:referencia] *$item.itens` → `[header:artigo] $item.titulo`, `[paragraph:legenda] $item.autores`, `[paragraph:artigo] $item.texto`, `[text-list:artigo] {tipo: marcadores} *$item.topicos`, `[link-item:botao] $item.link` (campos ausentes: elemento omitido) |

Dentro de um bloco, `colunas` segue a notação de breakpoints dos dados: `{"base": 1, "768": 2, "1280": 4}`.

---

## 5. Textos

O modelo não possui textos próprios além do rótulo acessível do menu ("Seções do artigo"). Os textos de cada artigo ficam no arquivo de dados dele.

## 6. Fontes de dados

| Referência | Origem | Campos usados |
|---|---|---|
| `$artigo` | `pages/artigos/data/artigos/<slug>.json` | id, titulo |
| `@dados.secoes` | `…/<slug>.json#secoes` | ancora, titulo, menu?, blocos[] (seção 4.1) |
| `@dados.menu` | derivado | um item `{titulo: menu ?? titulo, ancora}` por seção, seguido de `…/<slug>.json#paginas` (titulo, url) |

Formato do arquivo de dados:

```json
{
  "id": "artigos-<slug-com-hifens>",
  "titulo": "Título do Artigo",
  "paginas": [{ "titulo": "Glossário", "url": "/pages/artigos/artigos_pages/<area>/<slug>/<slug>_glossario.html" }],
  "secoes": [
    {
      "ancora": "conceito",
      "titulo": "Conceito",
      "menu": "Conceito",
      "blocos": [
        { "tipo": "introducao", "texto": "…" },
        { "tipo": "lista", "rotulo": "Principais aplicações", "itens": ["…", { "rotulo": "Tempo", "texto": "…" }] }
      ]
    }
  ]
}
```

Artigos com dados: `series_temporais` (Séries Temporais), `conceitos_ia` (Conceitos de IA), `sql_overview` (Visão geral de SQL).

---

## 7. Requirements *(mandatory)*

### 7.1 Functional Requirements

- **FR-001**: O modelo DEVE ser o componente `pages/artigos/_ArtigoLayout.astro`, que recebe os dados de um artigo e monta a seção 4 só com componentes de `pages/spa/components/elementos/`, importando `scale.css`, `tokens.css` e `pages/artigos/assets/css/artigo.css`.
- **FR-002**: Cada artigo DEVE ser a página `pages/artigos/artigos_pages/<pasta>/<slug>.astro` (`<pasta>` = pasta explícita ou `<area>/<slug>`, §2.1), cujo único conteúdo é importar os dados `pages/artigos/data/artigos/<slug>.json` e renderizar o modelo com eles.
- **FR-003**: O elemento raiz DEVE cumprir o contrato de fragmento ([spec-01 FR-014](../spec-01_spa/spec.md)) com `data-page-id` = `id` dos dados, `data-page-title` = `titulo`, `data-parent-route="/artigos"` e `data-breadcrumbs` com "Artigos" (`/spa/artigos/`). Subpáginas do artigo: §2.
- **FR-004**: `artigo.css` DEVE conter só os elementos e estilos usados na seção 4 (R-S02), gerados de [estilos.md](../../catalog/estilos.md).
- **FR-005**: **Menu do artigo** (`artigo.js`; o que vale para qualquer `anchor-nav`, como itens com `url` fora do scroll-spy, está na ficha do elemento):
  - **FR-005.1**: publicar a altura do cabeçalho em `--page-header-h` no `#page-content` e atualizá-la quando ela mudar (largura, quebra do menu, fonte do navegador);
  - **FR-005.2**: no clique num item com âncora, impedir a navegação padrão, ativar o item, rolar suavemente até a seção (folga de 35px abaixo do cabeçalho) e atualizar o fragmento da URL sem trocar de rota; o item clicado fica ativo até o usuário rolar por conta própria (roda, toque ou teclado), sem o scroll-spy trocá-lo durante a rolagem suave;
  - **FR-005.3**: na rolagem, ativar o item da última seção cujo topo passou da linha logo abaixo do cabeçalho (scroll-spy);
  - **FR-005.4**: ser idempotente entre navegações SPA (ao abrir outro artigo, remover os listeners do anterior), inicializar no carregamento, em `pageshow` e em `spa:page-loaded`, rolar pelo `#page-content-host` quando existir (e pela janela no acesso direto), ser entregue como `<script is:inline type="module">` (via `?raw`) e exportar `GET()` por residir sob `pages/`;
  - **FR-005.5**: se a URL trouxer a âncora de uma seção, ativar o item dela e rolar até ela como no clique (FR-005.2).
- **FR-006**: Um bloco com `tipo` fora da tabela 4.1 DEVE interromper o build com uma mensagem que indique o tipo e a seção.
- **FR-007**: Links: destino externo em nova aba conforme a ficha do `link-item` (`{destino}`); itens com `url` do menu conforme a ficha do `anchor-nav`; links internos são absolutos e abertos pelo roteador SPA.
- **FR-008**: O cabeçalho fixo DEVE ficar colado no topo de `#page-content-host` (o host zera o próprio `padding-top` para páginas com `page-header`, [spec-01](../spec-01_spa/spec.md)).
- **FR-009**: O modelo DEVE cumprir a constituição, Princípio VI (escala fluida, tamanho de fonte do navegador, breakpoints); SC-003 é o teste.
- **FR-010**: O comando `/novo-artigo` DEVE, a partir de área (ou pasta explícita, §2.1), slug, título, grupo do catálogo e texto das seções: criar o arquivo de dados e a página do artigo; criar ou atualizar a entrada em `pages/artigos/data/artigos.json`; acrescentar o artigo à lista da seção 6 desta spec e ao catálogo da spec-06; e executar `npm run build`.

### 7.2 Key Entities

- Elementos usados: `page-root`, `page-header`, `page-title`, `anchor-nav`, `container`, `subsection`, `paragraph`, `text-list`, `grid`, `card`, `header`, `timeline`, `link-item` ([elementos.md](../../catalog/elementos.md)).
- **Artigo** (dados): `id`, `titulo`, `paginas[]`, `secoes[]`; **Seção**: `ancora`, `titulo`, `menu?`, `blocos[]`; **Bloco**: `tipo` + campos da tabela 4.1.

---

## 8. Success Criteria *(mandatory)*

- **SC-001**: Um artigo novo é publicado informando só os dados da seção 6 e a entrada no catálogo, sem escrever HTML nem CSS.
- **SC-002**: 100% dos elementos do artigo exibem a aparência do estilo indicado na seção 4.
- **SC-003**: Em 375, 1024 e 1440px, o título de uma seção acessada pelo menu fica visível logo abaixo do cabeçalho fixo, sem rolagem horizontal.
- **SC-004**: Mudar o visual do modelo (estilos.md → artigo.css) muda todos os artigos de uma vez.

---

## 9. Assumptions

- Sem premissas próprias de stack, fontes da moldura ou moldura: constituição, Princípio I; [estilos.md](../../catalog/estilos.md) §1; [spec-01](../spec-01_spa/spec.md).
- A fonte do artigo é Arial (token `--fonte-artigo`), por decisão do responsável (exceção M-03, registrada em [migracao.md](migracao.md)).
- O único JavaScript próprio do modelo é o menu do artigo (FR-005).

## 10. Assets

- Caminhos absolutos: constituição, Princípio II. Publicação das imagens no build: spec-01 FR-013.
- Particularidades do modelo: não há imagens; os `url` das subpáginas (`paginas`) e dos links das referências ficam nos dados do artigo, já absolutos; o script do modelo é importado com `?raw` (FR-005.4).
