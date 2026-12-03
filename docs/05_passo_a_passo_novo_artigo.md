# Passo a passo — gerar um novo artigo

> Os artigos são montados pelo **modelo de artigo** (spec-08). 
> Você escreve só o conteúdo, num arquivo de texto, e o comando `/novo-artigo` cria a página já configurada para a SPA.
> Exemplo usado neste guia: o artigo **Séries Temporais**, que foi gerado exatamente assim.
>
> | Arquivo | Papel |
> |---|---|
> | [docs/exemplos/novo_artigo_series_temporais.txt](exemplos/novo_artigo_series_temporais.txt) | **entrada**: o arquivo que você escreve |
> | [pages/artigos/data/artigos/series_temporais.json](../pages/artigos/data/artigos/series_temporais.json) | saída: dados do artigo |
> | [pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais.astro](../pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais.astro) | saída: página do artigo |
> | [.claude/commands/novo-artigo.md](../.claude/commands/novo-artigo.md) | o comando |
> | [spec-08](../.specify/specs/spec-08_modelo_artigo/spec.md) | especificação do modelo |

---

## 1. Antes de começar

1. Crie uma branch para o artigo a partir da branch principal atualizada:
   ```powershell
   git switch main; 
   git pull; 
   git switch -c feat/artigo-series-temporais
   ```
2. Na página **Artigos**, localize o grupo e o item do artigo (arquivo `pages/artigos/data/artigos.json`).  
   Séries Temporais fica no grupo **Análise de dados e BI**.   
   Os artigos ainda não escritos já estão cadastrados
   com endereço provisório (ex.: "KPIs" → `/spa/artigos/kpis`), e o comando só troca o endereço.  
   Se o item não existir, ele é criado no fim do grupo.

## 2. Escreva o arquivo de entrada

Crie um arquivo `.txt` (sugestão: `docs/exemplos/novo_artigo_<slug>.txt`) com duas partes.

### 2.1 Cabeçalho — uma informação por linha

```text
Área: analise_dados
Slug: series_temporais
Título: Séries Temporais
Catálogo: Análise de dados e BI → Séries temporais
Subpáginas: Glossário → /pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais_glossario.html
```

| Linha | O que é |
|---|---|
| `Área` | pasta do assunto em `pages/artigos/artigos_pages/`; se não existir, é criada |
| `Slug` | identificador do artigo: minúsculas, sem acentos, com `_`. Opcional: se faltar, é derivado do título |
| `Área` + `Slug` | definem o local da página principal: `pages/artigos/artigos_pages/<Área>/<Slug>/<Slug>.astro` (endereço `/pages/artigos/artigos_pages/<Área>/<Slug>/<Slug>.html`) e dos dados `pages/artigos/data/artigos/<Slug>.json`. As subpáginas ficam na mesma pasta. No exemplo: `analise_dados/series_temporais/series_temporais.astro` |
| `Pasta` | opcional; substitui a `Área` quando a pasta final do artigo não deve ter o nome do slug. É o caminho completo dentro de `pages/artigos/artigos_pages/`, com quantos níveis precisar. Ex.: `Pasta: programacao/sql/overview` + `Slug: sql_overview` → `programacao/sql/overview/sql_overview.astro` (endereço `/pages/artigos/artigos_pages/programacao/sql/overview/sql_overview.html`); os dados continuam em `data/artigos/sql_overview.json` |
| `Título` | aparece no cabeçalho do artigo e nos breadcrumbs |
| `Catálogo` | grupo (e subgrupo, se houver) → título do item na página Artigos |
| `Subpáginas` | opcional; `Título → caminho`, uma por linha; entram no fim do menu do artigo |

### 2.2 Seções

- Cada seção começa com `== Título ==`.  
Se o rótulo no menu for diferente do título, use  
  `== Título | Rótulo ==`. No exemplo: `== Estacionariedade e Autocorrelação | Estacionariedade ==`.
- Escreva o texto normalmente: parágrafos separados por linha em branco, listas numeradas (`1.`), listas com `-` e itens no formato `Termo: explicação`.
- Uma linha terminada em `:` logo antes de uma lista vira o **rótulo** dela (ex.: `Principais aplicações:`).
- Quando não há marcação, o comando escolhe a forma:

| Você escreve… | Vira… |
|---|---|
| o primeiro parágrafo da seção | parágrafo de introdução (texto um pouco maior) |
| os demais parágrafos | parágrafo normal |
| uma lista numerada | lista com números em círculo |
| uma lista com `-` | lista com marcadores |

- Para as demais formas, ponha uma **marcação** numa linha sozinha, antes do trecho:

| Marcação | Vale para | Vira | Uso no exemplo |
|---|---|---|---|
| `[cartões]` | o trecho seguinte (até a linha em branco); itens `N. Nome: explicação` ou `Nome: explicação` | cartões lado a lado (2 a 5) | Conceito (Tempo e Valor), Componentes, Estacionariedade, Modelos, Metodologias |
| `[subtema]` | até a próxima marcação (outro `[subtema]`, por exemplo) ou o fim da seção; 1ª linha = título, demais linhas = parágrafos (um por linha) | subdivisão da seção: título em negrito, um pouco maior que o texto, seguido dos parágrafos | — |
| `[colunas]` | as duas listas seguintes | duas listas lado a lado | Análise |
| `[nota]` | a frase seguinte | caixa em destaque, em itálico | fecho da seção Conceito |
| `[etapas]` | até o fim da seção; itens `N. Título` com a descrição na linha de baixo | linha do tempo numerada | Roteiro |
| `[referências]` | até o fim da seção; referências separadas por linha em branco | cartões com o botão "Acessar →" | Referências |
| `[lista]` / `[marcadores]` | o trecho seguinte | força lista numerada / com marcadores | — |

- Formato de cada subtema:
  ```text
  [subtema]
  Título do subtema                         ← em negrito, um pouco maior que o texto
  Primeiro parágrafo do subtema.            ← cada linha vira um parágrafo
  Segundo parágrafo do subtema.
  [subtema]                                 ← o próximo subtema encerra o anterior
  Título do próximo subtema
  Texto do próximo subtema.
  ```
- Formato de cada referência:
  ```text
  1. Título da obra                         ← título do cartão
  Autores: Nome e Nome.                     ← opcional; linha em azul
  Texto de apresentação…                    ← opcional; uma ou mais linhas
  - tópico                                  ← opcional; lista com marcadores
  Rótulo do botão: https://endereço         ← última linha; vira o botão "Rótulo do botão →"
  ```

O texto não é reescrito nem resumido.  
A única mudança é a inicial maiúscula na explicação dos itens que viram cartões ("Tempo: o momento…" vira o cartão **1. Tempo** com o texto "O momento…").

### 2.3 O arquivo completo do exemplo

Este é o conteúdo de [novo_artigo_series_temporais.txt](exemplos/novo_artigo_series_temporais.txt):

```text
Área: analise_dados
Slug: series_temporais
Título: Séries Temporais
Catálogo: Análise de dados e BI → Séries temporais
Subpáginas: Glossário → /pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais_glossario.html

== Conceito ==

Chamamos de série temporal uma sequência de observações coletadas e ordenadas ao longo do tempo, geralmente em intervalos regulares, como minutos, horas, dias, meses ou anos.

Diferentemente de conjuntos de dados convencionais, nos quais a ordem das observações pode não ser relevante, em uma série temporal a ordem cronológica é essencial para a análise. Os valores passados podem apresentar relações com o comportamento presente e futuro da variável analisada.

Esse tipo de dado está presente em praticamente todas as áreas de negócio e ciência.

[cartões]
Os dois elementos mínimos de uma série temporal são:
1. Tempo: o momento em que cada observação foi registrada, representado por uma data, horário ou índice temporal.
2. Valor: a medida, quantidade ou característica observada naquele momento.

[nota]
Esses dois elementos constituem a base para a análise de séries temporais.

== Análise ==

Este tipo de análise busca compreender o comportamento dos dados ao longo do tempo, identificar padrões e produzir previsões.

[colunas]
Principais tipos de investigação:
1. Identificação de tendências e sazonalidades.
2. Análise de ciclos e variações.
3. Investigação de relações entre observações passadas e futuras.
4. Detecção de mudanças de comportamento e valores atípicos.

Principais aplicações:
1. Previsão de demanda, vendas e consumo.
2. Monitoramento de indicadores e desempenho.
3. Identificação de anomalias e mudanças de comportamento.
4. Estimativa de valores futuros para apoiar o planejamento e a tomada de decisões.

== Componentes ==

Para analisar e modelar uma série temporal de forma sistemática, costuma-se decompô-la em quatro componentes principais:

[cartões]
1. Tendência: movimento de crescimento ou queda dos valores ao longo do tempo.
2. Sazonalidade: padrões que se repetem em intervalos regulares.
3. Ciclo: oscilações de longo prazo sem periodicidade fixa.
4. Componente irregular (ou ruído): variações não explicadas pelos demais componentes.

Cada um destes aspectos pode ser identificado e analisado separadamente e a identificação desses componentes permite compreender o comportamento da série e auxilia na construção de modelos de previsão.

== Estacionariedade e Autocorrelação | Estacionariedade ==

São dois conceitos fundamentais para compreender as propriedades estatísticas de uma série temporal e identificar relações entre suas observações.

[cartões]
Estacionariedade: propriedade em que características estatísticas da série, como média e variância, permanecem constantes ao longo do tempo.
Autocorrelação: medida da relação entre observações de uma mesma série em diferentes intervalos de tempo (defasagens ou lags).

Principais aplicações:
1. Avaliação da estabilidade do comportamento da série.
2. Identificação de dependências temporais.
3. Definição de parâmetros para modelos estatísticos.
4. Verificação de condições necessárias para determinados modelos de previsão.

== Modelos ==

Os modelos de previsão utilizam padrões históricos e relações temporais para estimar valores futuros de uma variável.

[cartões]
Principais abordagens:
1. Modelos estatísticos: AR, MA, ARMA, ARIMA e SARIMA.
2. Suavização exponencial: métodos como SES, Holt e Holt-Winters.
3. Machine Learning: algoritmos como Random Forest, XGBoost e LightGBM.
4. Deep Learning: redes neurais como RNN, LSTM, GRU e Transformers.

Principais aplicações:
1. Previsão de demanda, vendas e consumo.
2. Estimativa de indicadores econômicos e financeiros.
3. Planejamento de estoques e recursos.
4. Projeção de tendências e comportamento futuro.

== Metodologias ==

[cartões]
1. Box-Jenkins: processo iterativo de identificação, estimação e validação de modelos estatísticos, principalmente ARIMA e SARIMA.
2. Decomposição: separação da série em componentes como tendência, sazonalidade, ciclo e irregularidade.
3. Suavização Exponencial: utilização de médias ponderadas para representar padrões históricos e estimar valores futuros.
4. Machine Learning: aplicação de algoritmos de aprendizado de máquina para identificar padrões e realizar previsões.
5. Deep Learning: utilização de redes neurais para modelar relações temporais complexas.

Principais objetivos:
1. Compreender padrões e comportamentos temporais.
2. Selecionar técnicas e modelos adequados.
3. Avaliar a qualidade e a precisão das previsões.
4. Estimar valores futuros e apoiar a tomada de decisões.

== Roteiro ==

[etapas]
1. Preparação dos dados
   Organização cronológica, frequência, valores ausentes e tratamento de inconsistências.
2. Análise exploratória
   Visualização, estatísticas descritivas e identificação de padrões.
3. Decomposição da série
   Investigação de tendência, sazonalidade, ciclos e resíduos.
4. Análise estatística
   Estacionariedade, autocorrelação e propriedades temporais.
5. Seleção e construção dos modelos
   Escolha das metodologias e dos modelos de previsão adequados.
6. Avaliação e validação
   Backtesting, métricas de erro e diagnóstico dos resíduos.
7. Previsão e monitoramento
   Estimativa de valores futuros e acompanhamento do desempenho.

== Referências ==

[referências]
1. Forecasting: Principles and Practice
Autores: Rob J. Hyndman e George Athanasopoulos.
Referência didática e prática, com exemplos, fundamentos estatísticos e implementação computacional. É uma referência especialmente interessante porque não se limita a apresentar modelos. Ela organiza o processo de análise e previsão de maneira estruturada.
Acessar o livro gratuitamente (3ª edição): https://otexts.com/fpp3

2. Forecasting: Principles and Practice – The Pythonic Way
É a versão com exemplos em Python, incluindo métodos estatísticos, redes neurais e modelos de previsão mais recentes.
Acessar gratuitamente: https://otexts.com/fpppy/

3. NIST/SEMATECH e-Handbook of Statistical Methods
Referência técnica para fundamentos estatísticos, análise exploratória, estacionariedade, suavização e metodologia Box-Jenkins.
Acessar seção de séries temporais do NIST: https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc4.htm

4. Análise de Séries Temporais – Alexandre Cunha Costa
- Curso introdutório organizado em aulas.
- Decomposição, tendência e sazonalidade.
- Estacionariedade e autocorrelação.
- ARIMA, SARIMA, GARCH e Holt-Winters.
- Material de apoio e aplicações práticas.
Acessar o canal no YouTube: https://www.youtube.com/@seriestemporais
```

## 3. Execute o comando

No chat do Claude Code, passe o caminho do arquivo:

```text
/novo-artigo docs/exemplos/novo_artigo_series_temporais.txt
```

Também é possível colar o conteúdo do arquivo direto no chat, logo depois de `/novo-artigo`.

> Séries Temporais já existe.  
Rodar o comando com este arquivo refaz o artigo: o comando mostra o que muda e pede
> confirmação antes de sobrescrever os arquivos.  
Para um artigo novo, copie o exemplo, troque o cabeçalho e o texto.

## 4. O que o comando gera

1. **Dados do artigo** — `pages/artigos/data/artigos/series_temporais.json`.  
Trecho da seção Conceito:
   ```json
   {
     "ancora": "conceito",
     "titulo": "Conceito",
     "blocos": [
       { "tipo": "introducao", "texto": "Chamamos de série temporal uma sequência de observações…" },
       { "tipo": "paragrafo", "texto": "Diferentemente de conjuntos de dados convencionais…" },
       { "tipo": "paragrafo", "texto": "Esse tipo de dado está presente em praticamente todas as áreas de negócio e ciência." },
       {
         "tipo": "cartoes",
         "rotulo": "Os dois elementos mínimos de uma série temporal são",
         "itens": [
           { "titulo": "1. Tempo", "texto": "O momento em que cada observação foi registrada, representado por uma data, horário ou índice temporal." },
           { "titulo": "2. Valor", "texto": "A medida, quantidade ou característica observada naquele momento." }
         ]
       },
       { "tipo": "nota", "texto": "Esses dois elementos constituem a base para a análise de séries temporais." }
     ]
   }
   ```
   O arquivo completo está em [series_temporais.json](../pages/artigos/data/artigos/series_temporais.json).

2. **Página do artigo** — `pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais.astro`:
   ```astro
   ---
   // Artigo "Séries Temporais" — modelo de artigo (.specify/specs/spec-08_modelo_artigo/spec.md)
   import ArtigoLayout from '../../../_ArtigoLayout.astro';
   import artigo from '../../../data/artigos/series_temporais.json';
   ---
   <ArtigoLayout artigo={artigo} />
   ```

3. **Catálogo** — em `pages/artigos/data/artigos.json`, no grupo "Análise de dados e BI":
   ```json
   { "titulo": "Séries temporais", "url": "/pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais.html" }
   ```

4. **Specs** — o artigo é listado na spec-08 (§6, "Artigos com dados") e na spec-06 (§6, artigos já escritos).

5. **Build e conferência** — o comando roda `npm run build`, abre a SPA e confere o artigo. No fim, mostra os
   arquivos criados e alterados e a forma escolhida para os trechos que não eram óbvios.

## 5. Confira o resultado

1. Na SPA, abra **Artigos** → **Análise de dados e BI** → **Séries temporais**.
2. Verifique:
   - o cabeçalho "Séries Temporais" e os breadcrumbs "Início / Artigos / Séries Temporais";
   - o item **Artigos** ativo no menu lateral;
   - o menu do artigo, com Conceito, Análise, Componentes, Estacionariedade, Modelos, Metodologias, Roteiro,
     Referências e Glossário. Ao clicar num item, a seção para logo abaixo do cabeçalho;
   - as formas: cartões em Conceito, Componentes, Estacionariedade, Modelos e Metodologias; duas colunas em Análise;
     linha do tempo no Roteiro; cartões com botão nas Referências.
3. Para ajustar um texto ou a forma de um trecho, corrija o arquivo de entrada e rode o comando de novo, ou edite
   o JSON e rode `npm run build`.

> No servidor de desenvolvimento, abrir o endereço `/pages/….html` direto no navegador dá 404.
> Entre sempre pela SPA (página inicial → Artigos).

## 6. Finalize

1. Faça o commit (incluindo o arquivo de entrada, que serve de fonte para refazer o artigo) e abra o PR da branch.
   Se preferir, peça ao Claude no chat.
2. Depois do merge, o artigo aparece no site publicado.

---

## Perguntas frequentes

**Quero mudar a aparência de um artigo só.  
** O modelo não permite: a aparência é a mesma em todos os artigos.
Uma mudança visual é feita no catálogo (`.specify/catalog/estilos.md` → `pages/artigos/assets/css/artigo.css`) e vale para todos os artigos.  
Proponha a mudança antes de aplicá-la.

**Preciso de uma forma de conteúdo que não existe (ex.: tabela, imagem).  
** É um bloco novo: primeiro ele entra na
spec-08 (tabela 4.1) e no catálogo; depois no `_ArtigoBloco.astro`.  
Peça a inclusão antes de criar o artigo.

**O build falhou com "bloco com tipo desconhecido".  
** Algum bloco do JSON tem um `tipo` fora da tabela da spec-08 §4.1.  
A mensagem informa o tipo e a seção.

**Como faço um glossário?  
** Por enquanto, o glossário é uma página HTML estática na pasta do artigo, como em
Séries Temporais.  
Informe-o na linha `Subpáginas` do cabeçalho para que ele entre no menu.
