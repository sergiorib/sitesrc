# CLAUDE.md — sitesrc

Site-portfólio em Astro (SPA), desenvolvido por **Specification-Driven Development** com o Google Spec Kit (GSK, pasta `.specify/`).
Cada regra tem um único dono; este arquivo diz **onde ler** e guarda só o que é operacional: comandos, ambiente, git e fluxo de sessão.

## Onde está cada regra (ler antes de agir)

| Antes de… | Leia |
|---|---|
| alterar código em `pages/` ou qualquer spec | a constituição, `.specify/memory/constitution.md` |
| mexer numa página ou feature | a pasta da spec (`spec.md`, `plan.md`, `tasks.md`), ver índice abaixo |
| mexer em elemento, estilo ou na Estrutura de uma página | `.specify/catalog/elementos.md`, `estilos.md` e o formato de cada um (`notacao-estrutura.md`, `formato-elementos.md`, `formato-estilos.md`) |
| criar elemento ou estilo novo | o critério de equivalência, `formato-elementos.md` §5 (só criar se nenhum existente servir) |
| mexer em subpágina HTML legada (projeto do Portfólio, glossário) | spec-06 §2 (isolamento) e spec-01 FR-014 (contrato de fragmento) |

Princípios da constituição: I Stack (Astro + CSS puro + Vanilla JS) · II Estrutura de páginas · III Design e UI · IV Integridade do repositório · V Nomenclatura das specs · VI Apresentação responsiva e fluida · VII Especificação em camadas.

### Índice das specs (`.specify/specs/`)

| Spec | Cobre | Código principal |
|---|---|---|
| spec-01 SPA | moldura, roteador, menu, trilha, contrato de fragmento | `pages/spa/spa.astro`, `pages/spa/assets/js/router.js` |
| spec-02 Sobre | página Sobre | `pages/spa/sobre.astro` |
| spec-03 Histórico | página Histórico | `pages/spa/historico.astro` |
| spec-04 Formação | página Formação | `pages/spa/formacao.astro` |
| spec-05 Portfólio | página Portfólio e subpáginas de projeto | `pages/spa/portfolio.astro`, `pages/portfolio/projetos/` |
| spec-06 Artigos | página Artigos e isolamento das subpáginas legadas | `pages/spa/artigos.astro` |
| spec-07 Contatos | página Contatos | `pages/spa/contatos.astro` |
| spec-08 Modelo de artigo | layout e dados dos artigos | `pages/artigos/_ArtigoLayout.astro`, `pages/artigos/data/artigos/` |

### Comandos (`.claude/commands/`)

| Comando | Uso |
|---|---|
| `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`, `/speckit-tasks`, `/speckit-implement` | ciclo de uma feature: spec → dúvidas → plano → tarefas → implementação |
| `/speckit-converge` | comparar spec × código e perguntar, a cada divergência, qual dos dois corrigir |
| `/novo-artigo` | criar um artigo pelo modelo da spec-08 (guia do autor: `docs/05_passo_a_passo_novo_artigo.md`) |
| `/integrar-pagina-estatica` | integrar à SPA uma subpágina HTML legada (glossário, projeto do Portfólio) |

## Protocolo de execução

1. **Nunca implementar no escuro.** Num pedido de mudança visual, de layout ou de comportamento, identifique a camada afetada e confira se a spec já reflete a mudança:
   - composição da página (elementos, ordem, textos, colunas, estilo escolhido) → **Estrutura** do `spec.md`;
   - HTML, filhos, configurações ou comportamento de um elemento → `elementos.md`;
   - aparência de um estilo, ou estilo novo → `estilos.md` (e `tokens.css` se surgir um token).
2. **Spec antes do código** (const. VII). Mudança em `elementos.md` ou `estilos.md` afeta todas as páginas que usam o elemento/estilo: liste-as e verifique cada uma.
3. **Divergência código × spec:** aponte o conflito antes de alterar arquivos e pergunte se corrige a spec ou o código. Nunca decida sozinho.
4. **Nomes:** use exatamente os nomes de elementos, estilos, classes e componentes das specs e do catálogo; renomear exige atualizar a spec primeiro.
5. **Validação:** depois de alterar `.astro`, `.js` ou `.css`, rode `npm run build` (ou `npx astro check`) antes de concluir; mudança visível também é conferida no navegador.

## Ambiente

Instalação e reprodução do build em outra máquina, passo a passo: `docs/02_configuracoes_de_ambiente.txt` §2.

- **Build:** `npm run build` gera `dist/`. Verificação de tipos: `npx astro check`.
- **Servidor de desenvolvimento:** configuração `astro-dev` de `.claude/launch.json` (porta 4321; se ocupada, o Astro usa a 4322). Abra a SPA pela raiz e navegue pelo menu: o acesso direto a `/pages/….html` responde 404 no dev.
- **Site compilado:** configuração `astro-preview` (porta 4330) serve o `dist/`. Use-a para validar imagens: o dev serve imagens que o build não publica e esconde a falta delas.
- **Dependências:** instalar sempre com `npm ci`, nunca `npm install` (que reescreve o `package-lock.json`). Atualizar Node, npm ou dependências é uma mudança só: `.nvmrc`, `engines` do `package.json` e `package-lock.json` no mesmo commit, validada com `npm run build` + `astro preview`.

## Git

- **Branch por tarefa**, criada a partir da `main` atualizada: `feat/`, `fix/`, `docs/` ou `chore/` + nome curto.
- **Commits em português:** `tipo(escopo): resumo`, corpo com tópicos do que mudou e `Refs #N` quando houver issue.
- **Commit só quando pedido.** Arquivos fora do escopo da tarefa ficam fora do commit.
- **PR para `main`** via `gh`. O merge é feito pelo usuário no GitHub; depois, atualizar a `main` local e apagar a branch.

## Fluxo de sessão

- **Ao começar:** se existir `docs/tarefas/<tarefa>.md`, leia-o e continue do "Próximo passo". Feature com spec usa o `tasks.md` dela; o arquivo de tarefa só aponta para ele.
- **Tarefa longa:** planeje primeiro, sem alterar nada; registre o plano em `docs/tarefas/<tarefa>.md` quando ela levar mais de uma sessão.
- **Exploração ampla** (varrer muitos arquivos): use um subagente; para um ou dois arquivos conhecidos, leia direto.
- **Ao fechar cada etapa:** atualize `docs/tarefas/<tarefa>.md` (feito, decisões com data, próximo passo exato) e o `tasks.md` da spec, se houver.
- **Regra nova durável:** proponha-a ao usuário para o dono certo (este arquivo só se for operacional); preferência pessoal vai para a memória.

A rotina do lado do autor (sessões, `/clear`, `/compact`) está em `docs/06_rotina_claude_code.md`.
