# Feature Specification: Estrutura e Estilização da Página "Sobre mim" (`sobre.astro`)

**Feature Branch**: `02-sobre`

**Created**: 2026-10-29 (Updated: 2026-11-03; 2026-11-30 — ícone de download do CV; 2026-12-03 — adequação do GSK, issue #43)

**Status**: Concluída

**Input**: User description: "Criar a estrutura e estilização da Página 'Sobre mim' (sobre.astro) com dois painéis principais ('Sobre mim' e 'Habilidades'), exibindo biografia profissional, divisões de Hard-Skills e Soft-Skills com agrupamentos hierárquicos colapsáveis, ícones de tecnologias e classificação por estrelas para cada competência, integrada dinamicamente dentro do Main Container da SPA."

---

## 1. Objetivo

Este documento define de forma unificada a página "Sobre": o roteamento e a organização de arquivos na SPA, a composição da página (elementos, hierarquia, textos e fontes de dados), os cenários de teste, os requisitos funcionais e os critérios de aceite. O HTML e a aparência de cada elemento não são descritos aqui: vêm do catálogo [elementos.md](../../catalog/elementos.md) e da spec [estilos.md](../../catalog/estilos.md), referenciados na seção 4.

---

## 2. Hierarquia de Páginas e Roteamento Aninhado na SPA

A página "Sobre" é a rota inicial da SPA: é exibida dentro da área de exibição (`#page-content-host`) ao acessar `/`, `/spa` ou `/spa/sobre`, e mantém o item "Sobre" ativo no menu lateral (mapeamento `ROUTE_PARENT_MAP` em `pages/spa/assets/js/router.js`). A página existe só em `pages/spa/sobre.astro` (fonte única; Princípio II); o diretório da feature `pages/sobre/` guarda apenas os recursos dela. A página não possui subpáginas aninhadas; os recursos exclusivos dela ficam organizados na seguinte estrutura:

### 2.1 Árvore Hierárquica de Páginas da Sobre

```text
pages/sobre/
├── assets/
│   ├── css/
│   │   └── sobre.css
│   └── images/
│       ├── analise.svg
│       ├── brain.svg
│       ├── cloud.svg
│       ├── conceito.svg
│       ├── database.svg
│       ├── download.svg
│       ├── engenharia.svg
│       ├── ia.svg
│       ├── linux.svg
│       ├── python_verde.svg
│       ├── r.svg
│       ├── shell.svg
│       ├── sql.svg
│       ├── ssh.svg
│       ├── tool.svg
│       └── windows.svg
└── data/
    ├── CV_Sergio_Ribeiro_Dados_BI.pdf
    └── skills.json
```

Recursos compartilhados usados pela página (fora de `pages/sobre/`):

```text
pages/spa/
├── sobre.astro                      ← a página (fonte única)
├── assets/css/
│   ├── scale.css                    ← tokens de escala
│   └── tokens.css                   ← tokens visuais
└── components/elementos/            ← componentes dos elementos do catálogo
```

---

## 3. User Scenarios & Testing *(mandatory)*

### 3.1 User Story 1 - Visualização do Painel "Sobre mim" com Apresentação Executiva (Priority: P1)

Como recrutador, executivo ou visitante do portfólio, desejo visualizar um painel superior dedicado à introdução profissional de Sérgio Ribeiro Cerqueira, para compreender imediatamente seu posicionamento estratégico na intersecção entre modelagem matemática rigorosa, Machine Learning e liderança técnica orientada a resultados.

**Why this priority**: É a primeira impressão conceitual e biográfica transmitida pelo portfólio. Estabelece a autoridade e a proposta de valor do profissional de forma concisa e legível.

**Independent Test**: Acessar a rota da página "Sobre" na SPA. Verificar se o primeiro painel corresponde ao primeiro `[panel]` da seção 4 (Estrutura): cabeçalho "Sobre mim", os parágrafos de `@textos.bio` e o botão "Baixar CV" (`@dados.cv`), cada elemento com a aparência do estilo indicado, conforme [estilos.md](../../catalog/estilos.md).

**Acceptance Scenarios**:

1. **Given** que o usuário acessa a página inicial ou clica em "Sobre" na Sidebar da SPA, **When** o conteúdo é carregado dentro do `Main Container`, **Then** a área inteira exibe o fundo do estilo do `[page-root]` definido na seção 4.
2. **Given** a renderização do painel "Sobre mim", **When** inspecionada a estrutura, **Then** ele é um `section.panel` com a classe do estilo definido na seção 4, contendo um `header` com o título "Sobre mim" e uma `vertical-list` com os parágrafos da bio.
3. **Given** o conteúdo textual do painel, **When** exibido no navegador, **Then** os parágrafos aparecem na ordem de `@textos.bio` (seção 5), com o texto legível sobre o fundo do painel.
4. **Given** o fim dos parágrafos da bio, **When** o painel é exibido, **Then** logo abaixo deles aparece, centralizado no painel, o botão de download do currículo (`[icon-link]` de `@dados.cv`, `{alinhamento: centro}`), com ícone de documento, o texto "Baixar CV" e a dica "Baixar currículo (PDF)" ao passar o mouse.
5. **Given** o ícone de download, **When** o usuário clica nele (ou o aciona pelo teclado), **Then** o navegador baixa o arquivo `CV_Sergio_Ribeiro_Dados_BI.pdf`, sem sair da SPA e sem que o roteador tente exibir o PDF no `[content-host]` (spec-01 FR-006.1).

---

### 3.2 User Story 2 - Consulta às Habilidades Técnicas e Comportamentais com Avaliação por Estrelas e Árvore Hierárquica (Priority: P1)

Como gestor técnico ou líder de engenharia de dados, desejo analisar as competências do profissional organizadas em divisões distintas (Hard-Skills e Soft-Skills) com cards por categoria, contendo subgrupos hierárquicos recolhíveis, ícones e avaliação por estrelas, para auditar rapidamente a senioridade e o domínio ferramental.

**Why this priority**: A matriz de habilidades com classificação por estrelas e subgrupos modulares quantifica o nível de proficiência técnica e comportamental de forma transparente e detalhada, permitindo validação imediata das tecnologias dominadas.

**Independent Test**: Verificar se o painel "Habilidades" corresponde ao segundo `[panel]` da seção 4: cabeçalho com a legenda de estrelas, sub-seções Hard-Skills e Soft-Skills, cards gerados de `@dados.hard-skills` e `@dados.soft-skills` (seção 6) e itens com a contagem exata de estrelas ativas e inativas.

**Acceptance Scenarios**:

1. **Given** o painel "Habilidades", **When** renderizado em qualquer largura, **Then** cada grid exibe o número de colunas configurado na seção 4 para aquela faixa de largura.
2. **Given** qualquer card de habilidade, **When** renderizado, **Then** exibe o título da categoria (`$item.titulo`) e a lista de habilidades do item correspondente em `pages/sobre/data/skills.json`, com o estilo de card indicado na seção 4.
3. **Given** um item de habilidade com sub-itens (ex.: Python), **When** renderizado, **Then** é exibido como grupo recolhível (`skill-item`, forma grupo), com ícone, nome e estrelas iguais ao `floor` da média dos sub-itens, conforme a ficha de `skill-item` em [elementos.md](../../catalog/elementos.md).
4. **Given** um item de habilidade sem sub-itens, **When** renderizado, **Then** exibe ícone (próprio, herdado do pai ou `☆`), nome e as 5 estrelas alinhadas à direita da linha.
5. **Given** a legenda de estrelas no cabeçalho do painel, **When** expandida pelo usuário, **Then** exibe os níveis de 1 a 5 estrelas definidos em `@dados.legenda-estrelas` (seção 6).
6. **Given** uma habilidade com o campo `dica` no `skills.json`, **When** o mouse passa sobre a linha, ela recebe o foco do teclado ou (habilidade sem sub-itens) é tocada no celular, **Then** um balão com o texto da dica aparece acima da linha, conforme a ficha de `skill-item` em [elementos.md](../../catalog/elementos.md); habilidade sem `dica` não exibe balão.

---

### 3.3 User Story 3 - Adaptação Responsiva para Dispositivos Móveis e Tablets (Priority: P2)

Como usuário acessando o portfólio por smartphone ou tablet, desejo que a página "Sobre mim" e seus cards de habilidades se reorganizem ergonomicamente sem perda de legibilidade ou quebra indesejada das estrelas de avaliação.

**Why this priority**: Garante uma experiência impecável em qualquer formato de tela, sem barras de rolagem horizontais espúrias ou desalinhamento de ícones e estrelas.

**Independent Test**: Exibir a página abaixo de 768px, entre 768px e 1279px e a partir de 1280px. Verificar se os grids e o cabeçalho de "Habilidades" seguem as configurações responsivas da seção 4, se os textos se ajustam pela escala fluida (`scale.css`) e se as estrelas permanecem alinhadas à direita.

**Acceptance Scenarios**:

1. **Given** cada faixa de largura (< 768px, 768–1279px, ≥ 1280px), **When** a página é redimensionada, **Then** os grids e o cabeçalho de "Habilidades" assumem a configuração declarada na seção 4 para aquela faixa, sem colisão de textos.
2. **Given** visualização em tela Mobile (< 768px), **When** o usuário rola a tela, **Then** os cards de habilidades se empilham em uma única coluna e a legenda ocupa a largura do cabeçalho.
3. **Given** a exibição mobile, **When** inspecionadas as linhas de habilidades e subgrupos recolhíveis, **Then** as 5 estrelas permanecem intactas e encostadas à borda direita do card.
4. **Given** o navegador em 100% de zoom e o sistema operacional em escala de exibição de 100%, 125% ou 150%, **When** a página "Sobre mim" é exibida em larguras efetivas de 1280, 1366, 1536 e 1920 pixels, **Then** a biografia, os títulos e os cards de habilidades apresentam textos e espaçamentos equilibrados, sem rolagem horizontal.
5. **Given** o acesso por celular (largura aproximada de 375 pixels) ou tablet (largura aproximada de 768 pixels), **When** a página é exibida, **Then** os painéis e os cards de habilidades se apresentam adaptados à tela e legíveis, sem rolagem horizontal.
6. **Given** que o usuário aumentou o tamanho de fonte padrão nas preferências do navegador, **When** a página é exibida, **Then** a biografia, os nomes das tecnologias e os títulos são ampliados proporcionalmente, sem sobreposição com as estrelas de avaliação.

---

### 3.4 User Story 4 - Integração Dinâmica com o Roteador SPA e Régua de Breadcrumbs (Priority: P2)

Como visitante navegando pela SPA, desejo que a página "Sobre mim" carregue instantaneamente sem recarregar a Sidebar, atualizando os Breadcrumbs no topo do Main Container para refletir a localização "Sobre".

**Why this priority**: Assegura a consistência de navegação Single Page Application estabelecida na arquitetura mestre.

**Independent Test**: Navegar para "Sobre" a partir de qualquer outra página da SPA. Verificar se o roteador injeta o conteúdo no `#page-content-host` e atualiza a régua de breadcrumbs para exibir `Sobre` sem full reload.

**Acceptance Scenarios**:

1. **Given** a navegação via clique no menu da Sidebar ou link interno, **When** a rota `/spa/sobre/` é requisitada, **Then** o script de roteamento SPA intercepta o evento e injeta o contêiner da página dentro do `#page-content-host`.
2. **Given** a injeção do conteúdo, **When** a renderização se completa, **Then** a régua de Breadcrumbs no topo do Main Container exibe o nó `Sobre` como ativo e a Sidebar mantém o item "Sobre" selecionado.

---

### 3.5 Edge Cases

- **Telas ultra-estreitas (< 360px de largura)**: Os nomes de tecnologias longos devem truncar suavemente com reticências ou quebrar sem empurrar as 5 estrelas para fora do card.
- **Carregamento assíncrono de imagens de ícones**: A ausência momentânea de uma imagem de ícone não deve colapsar a altura da linha nem desalinhar o grupo de estrelas (o espaço do ícone é reservado pelo estilo de `skill-item`, token `--icon-md`).
- **Injeção repetida no Main Container**: A reinjeção do conteúdo via roteador SPA não deve duplicar estilos nem gerar listeners redundantes.
- **Árvores de habilidades profundas**: Subgrupos aninhados com múltiplos níveis (ex: Python -> Manipulação de dados -> Pandas) devem calcular recursivamente a média das estrelas do grupo pai.

---

## 4. Estrutura

> Notação: [.specify/catalog/notacao-estrutura.md](../../catalog/notacao-estrutura.md) ·
> Elementos: [.specify/catalog/elementos.md](../../catalog/elementos.md) ·
> Estilos: [.specify/catalog/estilos.md](../../catalog/estilos.md)

```
[page-root:petroleo] sobre {titulo: 'Sobre'}

  [panel:azul]
    [header:painel-escuro] 'Sobre mim'
    [vertical-list:amplo]
      [paragraph:escuro] *@textos.bio
      [icon-link:escuro] 'Baixar CV' @dados.cv {alinhamento: centro}

  [panel:azul]
    [header:painel-escuro] 'Habilidades' {direcao: coluna → linha @768}
      [legend] 'Legenda de Estrelas'
        [legend-item] *@dados.legenda-estrelas

    [subsection:escuro] 'Hard-Skills'
      [divider:sublinhado]
      [grid] {colunas: 1 → 2 @768 → 3 @1280}
        [card:amarelo] *@dados.hard-skills
          [header:card] $item.titulo
          [vertical-list]
            [skill-item] *$item.skills

    [subsection:escuro] 'Soft-Skills'
      [divider:sublinhado]
      [grid] {colunas: 1 → 2 @768}
        [card:verde] *@dados.soft-skills
          [header:card] $item.titulo
          [vertical-list]
            [skill-item] *$item.skills
```

## 5. Textos

@textos.bio
  - Sou um Cientista de Dados com sólida base em matemática, estatística e programação, aplicadas à análise de dados e ao desenvolvimento de soluções de Analise de Dados e Machine Learning.
  - Minha atuação foca em traduzir desafios complexos de negócio em respostas claras e escaláveis, conectando o rigor analítico às necessidades reais da empresa.
  - Valorizo o aprendizado contínuo e a colaboração multidisciplinar para transformar informação em vantagem competitiva.
  - Convido você a explorar minha trajetória, projetos e formação acadêmica para ver essa visão aplicada na prática.

## 6. Fontes de dados

| Referência               | Origem                              | Campos usados                              |
|--------------------------|-------------------------------------|--------------------------------------------|
| @dados.legenda-estrelas  | inline (abaixo)                     | estrelas, descricao                        |
| @dados.hard-skills       | pages/sobre/data/skills.json#hard   | titulo, skills[] (nome, icone?, estrelas?, dica?, skills[]?) |
| @dados.soft-skills       | pages/sobre/data/skills.json#soft   | titulo, skills[] (nome, icone?, estrelas?, dica?, skills[]?) |
| @dados.cv                | inline (abaixo)                     | rotulo, href, icone, arquivo               |

@dados.legenda-estrelas
  - 1 | Conhecimento conceitual
  - 2 | Prática básica
  - 3 | Uso em projetos pessoais
  - 4 | Uso em projetos profissionais
  - 5 | Domínio teórico e prático

@dados.cv
  - rotulo: Baixar currículo (PDF)
  - href: URL publicada de `pages/sobre/data/CV_Sergio_Ribeiro_Dados_BI.pdf`, obtida por importação no
    frontmatter da página (`import cvUrl from '<caminho>/data/CV_Sergio_Ribeiro_Dados_BI.pdf?url'`), para que o
    Vite leve o PDF ao `dist/` (o build só copia `assets/images/`; ver spec-01 FR-013)
  - icone: /pages/sobre/assets/images/download.svg
  - arquivo: CV_Sergio_Ribeiro_Dados_BI.pdf (nome do arquivo baixado)

---

## 7. Requirements *(mandatory)*

### 7.1 Functional Requirements

- **FR-001**: O sistema DEVE fornecer a página `pages/spa/sobre.astro`, com a folha `pages/sobre/assets/css/sobre.css` gerada a partir de [estilos.md](../../catalog/estilos.md) contendo apenas os elementos e estilos usados na página (R-S02), e os dados de habilidades em `pages/sobre/data/skills.json`. Os elementos do catálogo são componentes compartilhados em `pages/spa/components/elementos/`.
- **FR-002**: A página DEVE ser configurada para injeção exclusiva dentro do `Main Container` (`#page-content-host`) da aplicação SPA, ocupando 100% da largura e altura disponíveis.
- **FR-003**: A composição da página DEVE seguir a seção **Estrutura** desta spec; a aparência de cada elemento é a do estilo indicado, conforme [estilos.md](../../catalog/estilos.md).
- **FR-017**: A página DEVE cumprir o contrato de fragmento da SPA ([spec-01 FR-014](../spec-01_spa/spec.md)), com `data-page-id="sobre"` e `data-page-title="Sobre"`.
- **FR-017a**: A página NÃO exibe título de página (`[page-title]` omitido). O título usado pelos breadcrumbs (`data-page-title="Sobre"`) vem da configuração `{titulo: 'Sobre'}` do `[page-root]`.
- **FR-018**: A legenda de estrelas DEVE seguir `@dados.legenda-estrelas` e a taxonomia de competências DEVE seguir `pages/sobre/data/skills.json` (fonte única). `docs/99_lista_habilidades.md` é o rascunho de uma revisão futura da taxonomia, ainda não aplicada ao `skills.json`.
- **FR-019**: A página DEVE cumprir a escala fluida e responsiva da constituição (Princípio VI): zoom e escala do sistema operacional, adaptação à largura e aumento de fonte do navegador. Os testes estão em US3 e em SC-006/SC-007. (Substitui os antigos FR-019 a FR-021.)
- **FR-022**: Logo abaixo do texto "Sobre mim" (`@textos.bio`), a página DEVE exibir um botão de download com ícone e o texto "Baixar CV" (`[icon-link]`, dados em `@dados.cv`) que baixa o currículo `pages/sobre/data/CV_Sergio_Ribeiro_Dados_BI.pdf`. O PDF DEVE ser publicado no build e o link DEVE funcionar tanto no servidor de desenvolvimento quanto no site compilado (`astro preview`).

---

### 7.2 Key Entities

- Os elementos da página (`page-root`, `panel`, `header`, `subsection`, `divider`, `grid`, `card`, `vertical-list`, `paragraph`, `icon-link`, `legend`, `legend-item`, `skill-item`, `star-rating`) estão definidos em [elementos.md](../../catalog/elementos.md).
- **Skill** (dados): `nome`, `icone?`, `estrelas?`, `dica?`, `skills[]?` — ver `pages/sobre/data/skills.json`.

---

## 8. Success Criteria *(mandatory)*

### 8.1 Measurable Outcomes

- **SC-001**: O tempo de renderização da página "Sobre mim" ao ser injetada no Main Container da SPA é inferior a 150ms a partir do acionamento no menu.
- **SC-002**: 100% dos elementos da página exibem a aparência do estilo indicado na seção **Estrutura**, conforme [estilos.md](../../catalog/estilos.md) (medidas como valores de referência, conforme a constituição, Princípio VI).
- **SC-003**: 100% das competências mapeadas exibem exatamente a quantidade de estrelas ativas e inativas definida em `pages/sobre/data/skills.json` (ou a média calculada, para grupos), com as cores do estilo de `star-rating` em [estilos.md](../../catalog/estilos.md).
- **SC-004**: Os grids seguem as colunas configuradas na seção **Estrutura** (Hard-Skills: 1 → 2 @768 → 3 @1280; Soft-Skills: 1 → 2 @768); em mobile (< 768px) ambos ficam em 1 coluna, sem rolagem horizontal.
- **SC-005**: 100% das transições de navegação para a página "Sobre" atualizam a régua de Breadcrumbs para exibir `Sobre` sem provocar qualquer recarregamento da Sidebar ou da tela mestre (*zero full page reload*).
- **SC-006**: Em larguras efetivas de 1280, 1366, 1536 e 1920 pixels, com o navegador em 100% de zoom e o sistema operacional em escala de 100%, 125% ou 150%, a página "Sobre mim" exibe textos e espaçamentos equilibrados, sem rolagem horizontal.
- **SC-007**: Em celular (largura aproximada de 375 pixels) e tablet (largura aproximada de 768 pixels), a página "Sobre mim" apresenta layout adaptado e legível, sem rolagem horizontal.

---

## 9. Assumptions

- Sem premissas próprias: stack (constituição, Princípio I), fontes ([estilos.md](../../catalog/estilos.md) §1) e moldura ([spec-01](../spec-01_spa/spec.md)) têm seus próprios donos.

## 10. Assets

- Caminhos absolutos: constituição, Princípio II. Publicação das imagens no build: spec-01 FR-013.
- Particularidade da página: o currículo fica em `pages/sobre/data/`, fora de `assets/images/`, e por isso é importado no frontmatter (`?url`) para o Vite publicá-lo (`@dados.cv`, FR-022).
