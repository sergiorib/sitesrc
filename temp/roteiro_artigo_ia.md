# Roteiro: artigo de IA com página de resumo e páginas de conceito em HTML

A página de resumo é gerada pelo modelo de artigo (spec-08) com o comando `/novo-artigo`.
As páginas de cada conceito são HTML estáticos feitos fora do GSK, copiados para o projeto e adaptados à SPA
com o roteiro [docs/04_prompt_integracao_paginas_estaticas.md](../docs/04_prompt_integracao_paginas_estaticas.md),
que monta a trilha "Artigos / <Resumo> / <Conceito>".

1. **Abra a branch.** Parta da `main` atualizada e crie `feat/artigo-ia`.

2. **Defina nomes e caminhos.** Escolha a área (por exemplo `ia`), o slug da página de resumo e o nome de cada
   página de conceito. Todos os arquivos ficam na mesma pasta:
   - `pages/artigos/artigos_pages/ia/<slug>/<slug>.astro` (página de resumo, gerada pelo comando);
   - `pages/artigos/artigos_pages/ia/<slug>/<slug>_<conceito>.html` (uma por conceito, copiada por você).

3. **Copie os HTML dos conceitos** para esses caminhos, junto com as imagens que eles usarem.

4. **Escreva o `.txt` da página de resumo.** O cabeçalho leva Área, Slug, Título e Catálogo, e na linha
   `Subpáginas` vai uma linha `Conceito → /pages/artigos/artigos_pages/ia/<slug>/<slug>_<conceito>.html` para
   cada conceito. Depois vêm as seções com o resumo de cada um.
   Guia do formato: [docs/05_passo_a_passo_novo_artigo.md](../docs/05_passo_a_passo_novo_artigo.md).

5. **Gere a página de resumo.** Rode `/novo-artigo docs/exemplos/novo_artigo_<slug>.txt`.
   O comando cria a página, coloca os conceitos no menu dela e troca o link no catálogo de Artigos.

6. **Adapte os HTML à SPA.** Copie `docs/04_prompt_integracao_paginas_estaticas.md` para o chat e preencha
   só a Parte A:
   - **tipo:** artigo;
   - **páginas:** uma linha para cada HTML de conceito, com a página de resumo como pai;
   - **onde é chamada:** a página de resumo;
   - **outros campos:** links entre as páginas e imagens.

   O assistente aplica o contrato de fragmento da SPA: contêiner `#page-content`, trilha, CSS restrito à
   página, scripts que podem rodar de novo e links absolutos.

7. **Valide.** Rode `npm run build`. Depois, pela SPA, siga Artigos → página de resumo → cada conceito e
   confira:
   - a trilha "Início / Artigos / <Resumo> / <Conceito>";
   - a volta pela trilha;
   - o item "Artigos" ativo no menu lateral;
   - que não há rolagem horizontal;
   - que, ao voltar à página de resumo, o visual dela não mudou.

8. **Confira as specs.** O artigo deve aparecer na spec-08 §6 e na spec-06 §6 (árvore e lista de artigos já
   escritos), e as páginas HTML devem estar registradas como exceção do Princípio VII.

9. **Finalize.** Faça o commit incluindo o `.txt` de entrada e abra o PR **com base na `main`**.

Se um HTML de conceito for trocado depois por uma versão nova, repita só as etapas 3, 6 e 7 para ele.
