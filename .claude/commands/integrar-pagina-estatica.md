Integre à SPA páginas HTML estáticas legadas (subpágina de artigo ou projeto do Portfólio) a partir de: $ARGUMENTS

As páginas são HTML completo (`<html>`, `<head>`, `<body>`) e seguem a exceção do Princípio VII da constituição: **não**
são convertidas para o modelo em camadas, só recebem as adaptações abaixo para abrir dentro de `#page-content-host`,
manter o item certo ativo no menu, ter trilha de breadcrumbs e não alterar a moldura nem as outras páginas. Preserve o
conteúdo e a aparência originais; mude só o necessário. A página principal de um artigo não entra aqui: ela é criada
pelo `/novo-artigo` (spec-08).

## Entrada esperada (ficha)

Peça só o que faltar e não puder ser deduzido:

```text
1. TIPO ......: subpágina de artigo | projeto do Portfólio
2. PÁGINAS (uma por linha; caminho do arquivo | título na trilha | página pai, se não for o artigo/Portfólio)
   ex.: pages/artigos/artigos_pages/ia/conceitos_ia/conceitos_ia_glossario.html | Glossário |
3. CHAMADA ...: artigo → o artigo pai (item do menu do artigo, linha `Subpáginas` do /novo-artigo);
                projeto → título do card no Portfólio (e categoria, se o card for novo)
4. LINKS entre as páginas, IMAGENS próprias e OBSERVAÇÕES (opcionais; procure também sozinho)
```

## Onde estão as regras (leia antes de alterar arquivos)

| Assunto | Dono |
|---|---|
| Contêiner `#page-content`, atributos, o que o roteador injeta, copia e reexecuta | spec-01 FR-014 (e FR-008.1, trilha declarada) |
| Isolamento: links absolutos, estilos na classe raiz, scripts reexecutáveis, Tailwind por CDN com versão fixada | spec-06 §2 |
| Local, id, título e trilha de subpágina de artigo | spec-08 §2 e §2.1 |
| Valores das subpáginas de projeto (id, rota pai, trilha) | spec-05 §2.2 |
| Publicação de imagens no build | spec-01 FR-013; constituição, Princípio II (assets) |
| Formatos binários | `.gitattributes`; constituição, Princípio IV |

Referências prontas: `pages/artigos/artigos_pages/analise_dados/series_temporais/series_temporais_glossario.html`
(Tailwind + script de rolagem) e `pages/portfolio/projetos/testes/pagina_teste.html` (Tailwind + relógio e listeners
globais).

## Passos obrigatórios

1. **Confirme a branch.** Na `main`, pare e peça uma branch.
2. **Inventário.** Leia cada arquivo inteiro e apresente, antes de editar: `<style>` e seletores globais (`*`, `:root`,
   `html`, `body`, tags soltas); `position: fixed` e as margens que o compensam; `<script>` no `<head>`; no `<body>`,
   `const`/`let`/`function` globais, `DOMContentLoaded`, listeners de `scroll`/`resize` na janela, `window.scrollTo`,
   `window.scrollY`, `setInterval`, `document.body.*`; CDNs e versões; links (relativos, absolutos, âncoras,
   externos); imagens e arquivos locais; `id`s e classes que colidam com os da moldura (`elementos.md`, elementos
   `app-layout`, `sidebar`, `identity-card`, `nav-menu`, `main-area`, `breadcrumbs`, `content-host`, e os ids
   estáveis da spec-01 FR-003).
3. **Specs antes do código.**
   - Subpágina de artigo: spec-06 §2.1 (árvore). A entrada no menu do artigo pai é feita no passo 10.
   - Projeto: spec-05 §2 (árvore), o parágrafo final da §2.2 (quais subpáginas seguem cada item) e §6, se o card for
     novo ou mudar de `link`.
   - `tasks.md` da spec: fase datada, uma tarefa por arquivo alterado e uma nota de validação.
   - Algo que o contrato não prevê muda a spec-01 ou o catálogo e afeta outras páginas: pare e pergunte.
4. **Contêiner** (spec-01 FR-014.1). Envolva todo o conteúdo do `<body>`, scripts inclusive, num único
   `<div id="page-content" class="page-content-wrapper <raiz>" data-page-id … data-page-title … data-parent-route …
   data-breadcrumbs='[…]'>`, com os valores da spec-08 §2 (artigo) ou da spec-05 §2.2 (projeto).
   - `<raiz>`: classe única no site (spec-06 §2), no padrão `art-<slug>-<nome>` (artigo) ou `prj-<slug>` (projeto).
   - `data-breadcrumbs`: aspas simples por fora, JSON com aspas duplas por dentro; apóstrofo num rótulo vira `&#39;`.
   - Classes que já estavam no `<body>` (ex.: Tailwind) vão para um `<div>` logo dentro do contêiner.
5. **Estilos do `<head>`** (o roteador os copia para a SPA; regras na spec-06 §2):
   - prefixe todo seletor com `.<raiz>`; `:root { --x }` e `body { … }` → `.<raiz> { … }`;
     `* { … }` → `.<raiz>, .<raiz> * { … }`; margem no acesso direto → `body:has(> #page-content.<raiz>) { margin: 0; }`;
   - `position: fixed` em cabeçalho/menu → `position: sticky; top: 0`, removendo a compensação e ajustando
     `scroll-margin-top` (botões flutuantes podem continuar `fixed`); `z-index` altos → valores pequenos (ex.: 10);
   - na SPA vale o reset da moldura (`spa.css`: `* { margin:0; padding:0 }`); declare sob `.<raiz>` as margens
     padrão de que a página depende.
6. **Tailwind** (se usar; regras na spec-06 §2). Tire do `<head>` o `<script>` do CDN e o do `tailwind.config`; no
   início do contêiner, o carregador abaixo, com a configuração original da página; e no `<style>`, a base mínima
   restrita à raiz (copie de `series_temporais_glossario.html`), porque o `preflight` fica desligado.
   ```html
   <script>
     (function () {
       var config = { important: '.<raiz>', corePlugins: { preflight: false } /* , theme/darkMode originais */ };
       if (window.tailwind) { setTimeout(function () { window.tailwind.config = config; }, 0); return; }
       var cdn = document.createElement('script');
       cdn.src = 'https://cdn.tailwindcss.com/3.4.17'; // a versão vigente está na spec-06 §2
       cdn.onload = function () { window.tailwind.config = config; };
       document.head.appendChild(cdn);
     })();
   </script>
   ```
7. **Scripts do `<body>`** (regras na spec-06 §2): cada script numa IIFE; sem `DOMContentLoaded` (execute na hora);
   rolagem pelo `#page-content-host` quando existir:
   ```js
   const pageRoot = document.querySelector('.<raiz>');
   const scrollHost = document.getElementById('page-content-host');
   const scroller = scrollHost || window;
   const scrollTop = () => (scrollHost ? scrollHost.scrollTop : window.scrollY);
   const scrollerTop = () => (scrollHost ? scrollHost.getBoundingClientRect().top : 0);
   // window.addEventListener('scroll', f) → scroller.addEventListener('scroll', f, { passive: true })
   // window.scrollTo(...) → scroller.scrollTo(...);  window.scrollY → scrollTop()
   // rect.top <= N → rect.top - scrollerTop() <= N
   ```
   Listeners e `setInterval` se encerram quando a página sai (`if (!pageRoot.isConnected) { … return; }` no próprio
   callback). Busque elementos de `document` só por `id` da própria página.
8. **Links:** internos absolutos com `/pages/` e `.html` (o roteador converte); âncoras ficam como estão (confira o
   `scroll-margin-top`); externos com `target="_blank" rel="noopener noreferrer"`.
9. **Imagens:** mova cada imagem para `pages/artigos/assets/images/<slug>/` ou `pages/portfolio/assets/images/<slug>/`
   e referencie por caminho absoluto, inclusive em `url(...)` (imagem ao lado do `.html` some no site publicado,
   spec-01 FR-013). Formato binário novo → acrescente ao `.gitattributes`.
10. **Chamada:** subpágina de artigo → item em `paginas` dos dados do artigo pai (spec-08 §6); projeto → `link` do card
    em `pages/portfolio/data/portfolio.json`.

## Validação (relate cada item)

1. Valide como indica o `CLAUDE.md` (Protocolo de execução, regra 5).
2. Na SPA (servidor `astro-dev`, partindo de `/` e navegando pelo menu): item ativo e trilha corretos; cada link entre
   as páginas e cada nível da trilha levam à página certa; Voltar/Avançar restauram conteúdo, menu e trilha; âncoras
   não escondem o título sob o cabeçalho `sticky`; 3 visitas seguidas a cada página sem erro no console e com a mesma
   aparência; moldura e outras páginas iguais depois da visita; com Tailwind, todas as regras geradas começam por
   `.<raiz>` (alterne com as outras páginas que usam Tailwind).
3. No site compilado (servidor `astro-preview`): nenhuma imagem com 404 e as páginas estilizadas.
4. Acesso direto à rota gerada pelo Astro, fora da SPA, continua funcionando.

## Entrega

Relate o inventário, o que mudou em cada arquivo, as specs atualizadas e o resultado da validação. Não faça commit
sem pedido.
