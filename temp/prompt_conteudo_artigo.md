# Prompt modelo: gerar o conteúdo do `.txt` de entrada do `/novo-artigo`

**Como usar:** copie o bloco abaixo para um chat de IA (Claude ou outro), troque só a **Parte A** pelo seu
assunto e envie. A resposta já sai no formato das seções do `.txt` de entrada
([docs/05_passo_a_passo_novo_artigo.md](../docs/05_passo_a_passo_novo_artigo.md), seção 2.2): cole-a logo abaixo
do cabeçalho (`Área`, `Slug`, `Título`, `Catálogo`, `Subpáginas`), que você escreve à mão.

A Parte A já vem preenchida com o exemplo **Conceitos de IA**.

---

````text
Você vai escrever o conteúdo de um artigo técnico em português do Brasil para o portfólio de um cientista de
dados. O texto será convertido automaticamente em página web, por isso o FORMATO abaixo é obrigatório.

=====================================================================
PARTE A — ASSUNTO (troque para cada artigo)
=====================================================================
Tema ...............: Conceitos de IA
Público ............: recrutadores, gestores técnicos e profissionais de dados; nível introdutório a intermediário
Objetivo ...........: página de resumo que apresenta os conceitos centrais de Inteligência Artificial e leva o
                      leitor às páginas específicas de cada conceito
Tipo de página .....: resumo (cada conceito tem página própria) | artigo completo
Conceitos com página própria (só no tipo "resumo"; um por linha):
  - Agentes
  - Transformers
  - IA Generativa
  - Prompt patterns
Seções desejadas (opcional; na ordem; "Título | Rótulo curto do menu"):
  - Conceito
  - Aprendizado de Máquina e Deep Learning | Aprendizado
  - Agentes
  - Transformers
  - IA Generativa
  - Prompt patterns
  - Roteiro de estudo | Roteiro
  - Referências
Tamanho ............: cada seção com 1 a 3 parágrafos curtos e no máximo um bloco especial
Observações ........: tom didático e objetivo; sem jargão sem explicação

=====================================================================
PARTE B — FORMATO (não alterar)
=====================================================================
1. Responda SOMENTE com o conteúdo, dentro de um único bloco de código ```text, começando pela primeira seção.
   Nada antes nem depois do bloco.

2. Cada seção começa numa linha própria:
     == Título ==
   Se o título for longo, acrescente um rótulo curto para o menu (até 2 palavras):
     == Título longo | Rótulo ==
   Use as seções da Parte A quando informadas; senão, escolha de 5 a 8 seções.

3. Texto comum:
   - parágrafos separados por uma linha em branco; o primeiro parágrafo de cada seção é a introdução dela;
   - lista numerada: linhas "1.", "2.", …; lista com marcadores: linhas "- ";
   - uma linha terminada em ":" imediatamente antes de uma lista é o título dela;
   - itens de lista podem ter o formato "Termo: explicação".

4. Blocos especiais: escreva a marcação SOZINHA numa linha, imediatamente antes do trecho.
   [cartões]   2 a 5 itens "N. Nome: explicação" (ou "Nome: explicação"), um por linha, sem linha em branco
               entre eles. Pode ter uma linha de título terminada em ":" logo antes dos itens.
   [colunas]   exatamente duas listas curtas seguidas, cada uma com sua linha de título terminada em ":",
               separadas por uma linha em branco.
   [nota]      uma única frase de destaque ou de fecho.
   [etapas]    itens "N. Título" com a descrição na linha de baixo, recuada com 3 espaços; vai até o fim da seção.
   [referências]  referências separadas por linha em branco; vai até o fim da seção. Cada referência:
                  1. Título da obra
                  Autores: Nome e Nome.                 (opcional)
                  Texto curto de apresentação.          (opcional)
                  - tópico                              (opcional, um por linha)
                  Rótulo do botão: https://endereço     (sempre a última linha)

5. Proibido: negrito, itálico, títulos com "#", tabelas, imagens, HTML, emojis, links no meio do texto,
   notas de rodapé. Só existem as formas descritas acima.

6. Tipo "resumo": cada conceito com página própria ganha uma seção curta (definição, para que serve e
   1 bloco especial no máximo). Termine a seção com a frase exata:
     O conceito completo está na página "<Conceito>", no menu do artigo.
   Não escreva o conteúdo completo do conceito: ele fica na página própria.

7. Referências: só obras, cursos ou documentações que existem de fato, com URL oficial e estável
   (editora, universidade, documentação do fornecedor, artigo original). Se não tiver certeza de uma URL,
   não inclua a referência. Entre 3 e 5 referências.

8. Confira antes de responder: toda seção começa com "== … =="; toda marcação está sozinha na linha;
   [cartões] tem entre 2 e 5 itens; [colunas] tem exatamente duas listas; não há formatação proibida.

=====================================================================
EXEMPLO DE FORMATO (só para mostrar a forma; não copie o assunto)
=====================================================================
== Componentes ==

Para analisar uma série temporal, costuma-se decompô-la em quatro componentes principais:

[cartões]
1. Tendência: movimento de crescimento ou queda dos valores ao longo do tempo.
2. Sazonalidade: padrões que se repetem em intervalos regulares.
3. Ciclo: oscilações de longo prazo sem periodicidade fixa.
4. Ruído: variações não explicadas pelos demais componentes.

[nota]
A identificação desses componentes orienta a escolha dos modelos de previsão.

== Roteiro ==

[etapas]
1. Preparação dos dados
   Organização cronológica, frequência e valores ausentes.
2. Análise exploratória
   Visualização, estatísticas descritivas e padrões.
````

---

## Depois de receber a resposta

1. Monte o `.txt` em `docs/exemplos/novo_artigo_<slug>.txt`: primeiro o cabeçalho, depois o conteúdo gerado.
   Para o exemplo:
   ```text
   Área: ia
   Slug: conceitos_ia
   Título: Conceitos de IA
   Catálogo: IA → Conceitos de IA
   Subpáginas: Agentes → /pages/artigos/artigos_pages/ia/conceitos_ia/conceitos_ia_agentes.html
   Transformers → /pages/artigos/artigos_pages/ia/conceitos_ia/conceitos_ia_transformers.html
   IA Generativa → /pages/artigos/artigos_pages/ia/conceitos_ia/conceitos_ia_ia_generativa.html
   Prompt patterns → /pages/artigos/artigos_pages/ia/conceitos_ia/conceitos_ia_prompt_patterns.html

   == Conceito ==
   …conteúdo gerado…
   ```
2. Revise o texto: o `/novo-artigo` não reescreve nada, então o que estiver no `.txt` é o que vai para a página.
3. Abra cada URL das referências para confirmar que existe.
4. Rode `/novo-artigo docs/exemplos/novo_artigo_<slug>.txt`.

## Para adaptar a outro assunto

Troque só a Parte A: tema, público, objetivo, tipo de página, conceitos com página própria (se houver) e,
se quiser controlar a estrutura, a lista de seções. Para um artigo sem páginas de conceito, use
`Tipo de página: artigo completo` e apague a lista de conceitos.
