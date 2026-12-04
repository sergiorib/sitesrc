# Prompt modelo — integrar páginas HTML estáticas à SPA

> **Como usar:** copie este arquivo inteiro para o chat, preencha a **Parte A** (só ela) e envie.
> A **Parte B** contém as instruções completas e não precisa ser editada.
> Referência: integração do artigo "Séries temporais" (2026-11-26), spec-06 §2, spec-05 §2.2 e spec-01 FR-008.1/FR-013.

---

## PARTE A — Ficha (preencha)

```text
1. TIPO DE PÁGINA ............: artigo | projeto do portfólio
2. BRANCH ....................: <nome da branch já criada; vazio = usar a atual>

3. PÁGINAS (uma linha por arquivo; a principal primeiro)
   caminho do arquivo                                          | título no breadcrumb | página pai (vazio = principal)
   pages/artigos/artigos_pages/<slug>/<slug>.html              | <Título curto>       |
   pages/artigos/artigos_pages/<slug>/<slug>_<sub>.html        | <Título curto>       | <slug>.html

4. ONDE A PÁGINA PRINCIPAL É CHAMADA
   - artigo   → item do catálogo de Artigos (texto exato do link): <ex.: "Gráficos">
                grupo/subgrupo (só se o item ainda não existir):   <ex.: "Análise de dados e BI">
   - projeto  → card do Portfólio (título exato do card):         <ex.: "Customer Lifecycle Analytics (CLA)">
                categoria (só se o card ainda não existir):        <ex.: "Análise de Dados e BI">

5. LINKS ENTRE AS PÁGINAS (opcional; o assistente também procura sozinho)
   <ex.: link "Glossário" no menu do topo de <slug>.html → <slug>_glossario.html>

6. IMAGENS PRÓPRIAS DAS PÁGINAS (opcional)
   <caminho atual de cada imagem, ou "nenhuma">

7. OBSERVAÇÕES (opcional)
   <comportamentos que devem ser preservados, partes a ignorar, etc.>
```

---

## PARTE B — Instruções para o assistente (não editar)

Você vai integrar páginas HTML estáticas completas (com `<html>`, `<head>`, `<body>`) à SPA deste
projeto, para que abram dentro de `#page-content-host`, mantenham o item certo ativo no menu, sejam
navegáveis pelos breadcrumbs e não alterem a moldura nem as outras páginas.

Siga o `CLAUDE.md` (fluxo Spec Kit: **spec antes do código**). Estas páginas são HTML estático legado
(constituição, Princípio VII — exceção): **não** são convertidas para o modelo em camadas; só recebem
as adaptações abaixo. Preserve o conteúdo e a aparência originais; mude apenas o necessário.

### B.1 Antes de alterar qualquer arquivo

1. Se a Parte A estiver incompleta ou ambígua (caminho inexistente, página pai que não está na lista,
   item do catálogo não encontrado), **pergunte** antes de continuar.
2. Confirme a branch (Parte A, item 2). Se estiver na `main`, pare e peça uma branch.
3. Leia, nesta ordem: `.specify/memory/constitution.md` (Princípios II e VII), a spec da seção
   (artigo → `.specify/specs/spec-06_artigos/spec.md` §2; projeto → `.specify/specs/spec-05_portfolio/spec.md`
   §2.2) e `.specify/specs/spec-01_spa/spec.md` FR-008.1 e FR-013.
4. Use como referência pronta as páginas já integradas:
   - `pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais.html` (CSS próprio);
   - `pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais_glossario.html` (Tailwind + script);
   - `pages/portfolio/projetos/testes/pagina_teste.html` (Tailwind + relógio/listeners globais).
5. Leia **cada arquivo inteiro** e faça um inventário do que precisa de adaptação. Apresente o
   inventário antes de editar:
   - `<style>` no `<head>` e seletores globais (`*`, `:root`, `html`, `body`, tags soltas como
     `header`, `nav`, `main`, `section`, `h1`–`h6`, `p`, `a`, `ul`);
   - elementos `position: fixed` e margens/offsets que dependem deles;
   - `<script>` no `<head>` (o roteador **não** executa scripts do `<head>`);
   - `<script>` no `<body>`: `const`/`let`/`function` no escopo global, `DOMContentLoaded`,
     `window.addEventListener('scroll'|'resize')`, `window.scrollTo`, `window.scrollY`,
     `setInterval`, `document.body.*`;
   - CDNs externos (Tailwind, bibliotecas) e suas versões;
   - links: relativos (`outra.html`, `../x`), absolutos, âncoras (`#id`) e externos;
   - imagens e outros arquivos locais referenciados;
   - `id`s que colidam com os ganchos da moldura: `spa-layout`, `sidebar`, `identity-header`,
     `sidebar-nav`, `main-container`, `breadcrumbs`, `breadcrumbs-list`, `page-content-host`, ou um
     `id="page-content"` já existente;
   - classes que colidam com as da moldura (`pages/spa/assets/css/spa.css`): `app-layout`, `sidebar`,
     `identity-card*`, `nav-menu*`, `main-area`, `breadcrumbs*`, `content-host`.

### B.2 Specs (antes do código)

Artigo:
- `spec-06` §2.1 (árvore): acrescente os arquivos sob `artigos_pages/` com uma descrição curta.
- `spec-06` §6 (catálogo): registre o `url` real do artigo nas exceções ("exceto os já escritos — …").
- Se houver comportamento novo relevante, acrescente cenários na User Story 3 (como os cenários 5 e 6).
- `spec-06/tasks.md`: nova fase datada, com uma tarefa por arquivo alterado (marcadas `[X]` ao final)
  e uma nota de validação.

Projeto do portfólio:
- `spec-05` §2 (árvore) e o parágrafo após a lista da §2.2 (quais subpáginas seguem os itens 2 e 3).
- `spec-05` §6/§4, se o card for novo ou tiver o `link` alterado.
- `spec-05/tasks.md`: nova fase datada, como acima.

Se precisar de algo que o contrato ainda não prevê, **pare e pergunte**: isso muda a spec-01 (moldura)
ou o catálogo, e afeta outras páginas.

### B.3 Adaptações em cada página

**1. Contêiner do contrato de fragmento.** Envolva **todo** o conteúdo do `<body>` (incluindo scripts)
num único:

```html
<div
  id="page-content"
  class="page-content-wrapper <raiz>"
  data-page-id="<id>"
  data-page-title="<título no breadcrumb>"
  data-parent-route="<rota pai>"
  data-breadcrumbs='[<níveis anteriores>]'
>
  … conteúdo original …
</div>
```

| Campo | Artigo | Projeto do portfólio |
|---|---|---|
| `<raiz>` (classe raiz, única por página) | `art-<slug>` / `art-<slug>-<sub>` | `prj-<slug>` |
| `data-page-id` | `artigos-<slug>` / `artigos-<slug>-<sub>` | `portfolio-project-<slug>` |
| `data-parent-route` | `/artigos` | `/portfolio` |
| `data-breadcrumbs` da principal | `[{"rotulo": "Artigos", "url": "/spa/artigos/"}]` | `[{"rotulo": "Portfólio", "url": "/spa/portfolio/"}]` |
| `data-breadcrumbs` de uma subpágina | acrescente o pai: `{"rotulo": "<título do pai>", "url": "/pages/artigos/artigos_pages/<slug>/<slug>.html"}` | idem, com o caminho `/pages/portfolio/projetos/…` |

- `data-page-title` é exatamente o "título no breadcrumb" da Parte A, e o `rotulo` de um pai é o
  `data-page-title` dele.
- A classe raiz precisa ser única no site inteiro. As páginas integradas antes deste modelo usam
  `st-artigo`, `st-glossario` e `pt-teste` (não renomeie); não reutilize esses nomes.
- O atributo `data-breadcrumbs` usa aspas simples por fora e JSON com aspas duplas por dentro. Se um
  rótulo tiver apóstrofo, escreva-o como `&#39;`.
- Já existe uma classe raiz no `<body>` (ex.: Tailwind)? Mova essas classes para um `<div>` logo dentro
  do contêiner, envolvendo o conteúdo visível.

**2. Estilos do `<head>` (o roteador copia esses `<style>` para o documento da SPA).**
- Prefixe **todo** seletor com `.<raiz>` (`header` → `.<raiz> header`; `p` → `.<raiz> p`).
- `:root { --x }` → declare as variáveis em `.<raiz>`.
- `body { … }` (fundo, cor, fonte, line-height) → `.<raiz> { … }`.
- `* { margin:0; padding:0; box-sizing }` → `.<raiz>, .<raiz> * { … }`.
- Margem do documento no acesso direto: `body:has(> #page-content.<raiz>) { margin: 0; }`.
- `position: fixed` em cabeçalho/menu → `position: sticky; top: 0` (dentro da SPA, um `fixed` cobriria
  a moldura). Remova a margem/padding que compensava o `fixed` e ajuste `scroll-margin-top`.
  Botões flutuantes (ex.: "voltar ao topo") podem continuar `fixed`.
- `z-index` altos: reduza para valores pequenos (ex.: 10), para não ficar acima da moldura.
- **Dentro da SPA** vale também o reset global da moldura (`spa.css`: `* { margin:0; padding:0 }`,
  `html, body { overflow:hidden; font-family; color }`). Se a página depende de margens padrão do
  navegador (parágrafos, listas, títulos), declare-as explicitamente sob `.<raiz>`.
- Nunca use as classes da moldura (lista em B.1) nem altere `html`/`body` além do `:has()` acima.

**3. Tailwind (se a página usar).**
- No `<head>`: `<script src="https://cdn.tailwindcss.com/3.4.17"></script>` (versão fixa; nunca a URL
  sem versão). Remova do `<head>` o `<script>` de `tailwind.config` — a configuração vai para o `<body>`.
- Logo no início do contêiner, o carregador (configuração original + as duas chaves de isolamento):

```html
<script>
  (function () {
    var config = {
      important: '.<raiz>',
      corePlugins: { preflight: false },
      /* … theme/darkMode originais da página … */
    };
    if (window.tailwind) {
      // Revisita na SPA: reaplica depois que a página for montada, para o Tailwind
      // remontar o CSS com todas as classes da página
      setTimeout(function () { window.tailwind.config = config; }, 0);
      return;
    }
    var cdn = document.createElement('script');
    cdn.src = 'https://cdn.tailwindcss.com/3.4.17';
    cdn.onload = function () { window.tailwind.config = config; };
    document.head.appendChild(cdn);
  })();
</script>
```

- Como o `preflight` fica desligado, acrescente no `<style>` uma base mínima restrita à raiz (copie de
  `series_temporais_glossario.html`): `box-sizing`/`border-width:0`/`border-style:solid` em
  `.<raiz> *`, margens zeradas em títulos e parágrafos, `font: inherit` em `button`/`input`/`select`,
  `svg { display:block }`, `a { color:inherit; text-decoration:inherit }`.
- Cores do tema via `var(--x)` exigem as variáveis declaradas em `.<raiz>` (item 2).

**4. Scripts do `<body>`.**
- Encapsule cada script numa IIFE: `(function () { … })();` — sem `const`/`let`/`function` globais
  (o roteador reexecuta o script a cada visita; uma segunda declaração global quebra a página).
- Remova `document.addEventListener('DOMContentLoaded', …)`: execute na hora (o script fica no fim do
  conteúdo; na SPA, `DOMContentLoaded` não dispara).
- Rolagem: dentro da SPA quem rola é `#page-content-host`, não a janela.

```js
const pageRoot = document.querySelector('.<raiz>');
const scrollHost = document.getElementById('page-content-host');
const scroller = scrollHost || window;
const scrollTop = () => (scrollHost ? scrollHost.scrollTop : window.scrollY);
const scrollerTop = () => (scrollHost ? scrollHost.getBoundingClientRect().top : 0);
// window.addEventListener('scroll', f)  → scroller.addEventListener('scroll', f, { passive: true })
// window.scrollTo(...)                   → scroller.scrollTo(...)
// window.scrollY                         → scrollTop()
// rect.top <= N (viewport)               → rect.top - scrollerTop() <= N
```

- Listeners em `window`/`document`/`scroller` e `setInterval`: encerre quando a página sair da SPA
  (`if (!pageRoot.isConnected) { removeEventListener(…); clearInterval(…); return; }` no próprio callback).
- Busque elementos a partir de `document` apenas por `id` da própria página; nunca altere a moldura.

**5. Links.**
- Entre páginas do projeto: sempre absolutos, com `/pages/` e `.html`
  (ex.: `/pages/artigos/artigos_pages/<slug>/<slug>_<sub>.html`). O roteador converte o endereço.
- Âncoras internas (`#secao`) continuam como estão; confira o `scroll-margin-top` dos alvos.
- Links externos: `target="_blank" rel="noopener noreferrer"`.

**6. Imagens e arquivos locais.**
- O build só publica `pages/<modulo>/assets/images/` (spec-01 FR-013). Imagem ao lado do `.html` (em
  `artigos_pages/` ou `projetos/`) funciona no `npm run dev` mas **some no site publicado**.
- Mova cada imagem para `pages/artigos/assets/images/<slug>/` (artigo) ou
  `pages/portfolio/assets/images/<slug>/` (projeto) e referencie por caminho absoluto
  (`/pages/artigos/assets/images/<slug>/<arquivo>`), inclusive em `url(...)` no CSS.
- Formato binário que ainda não esteja no `.gitattributes` (hoje: png, jpg, jpeg, gif, webp, avif,
  ico, woff, woff2, ttf, otf, pdf) → acrescente-o como `binary`.

**7. Chamada da página principal.**
- Artigo: em `pages/artigos/data/artigos.json`, o item da Parte A recebe
  `"url": "/pages/artigos/artigos_pages/<slug>/<slug>.html"` (crie o item no grupo indicado, se não existir).
- Projeto: em `pages/portfolio/data/portfolio.json`, o card recebe
  `"link": "/pages/portfolio/projetos/<pasta>/<arquivo>.html"`.

### B.4 Validação (obrigatória; relate cada item)

1. `npm run build` sem erros.
2. **Na SPA** (preview `astro-dev`, partindo de `/` e usando o menu — acesso direto a `/spa/...` não
   carrega a moldura):
   - catálogo/card → página principal: item do menu correto ativo e trilha
     `Início / Artigos|Portfólio / <título>`;
   - cada link entre páginas → trilha com todos os níveis;
   - clique em cada nível da trilha volta à página certa; Voltar/Avançar do navegador restauram
     conteúdo, menu e trilha;
   - âncoras internas rolam até o alvo, sem esconder o título sob o cabeçalho `sticky`;
   - visite cada página 3 vezes seguidas (indo e voltando): nenhum erro no console e aparência igual;
   - a moldura não muda (fonte e fundo da sidebar, breadcrumbs, área de conteúdo) e as outras páginas
     continuam iguais depois de visitar as novas;
   - com Tailwind: todas as regras geradas começam por `.<raiz>`; teste também alternando com as outras
     páginas que usam Tailwind (glossário de Séries temporais, página de teste do Portfólio).
3. **No site compilado** (preview `astro-preview`): nenhuma imagem com 404 e as páginas estilizadas.
4. **Acesso direto** a cada página fora da SPA (`/artigos/artigos_pages/<slug>/<slug>/`): continua
   funcionando.
5. Limitação conhecida (não tentar corrigir aqui): abrir `/pages/…/<arquivo>.html` diretamente (F5 ou
   nova aba) responde 404.

### B.5 Entrega

- Relate: inventário encontrado (B.1), o que foi alterado em cada arquivo, specs atualizadas e o
  resultado de cada item da validação (B.4).
- Não faça commit nem push sem pedido explícito; ao final, ofereça o commit com uma mensagem que
  descreva o que mudou e por quê.
