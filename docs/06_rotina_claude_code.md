# Rotina com o Claude Code

Guia do autor: os hábitos do seu lado da conversa. O que o Claude faz em cada sessão (ler e atualizar o arquivo da tarefa, propor regras) está no `CLAUDE.md`, seção "Fluxo de sessão".

## Início de uma tarefa

1. Comece uma sessão nova para cada tarefa (no app: nova sessão; no terminal: `/clear`).
2. Crie a branch da tarefa a partir da `main` atualizada (convenção de nomes no `CLAUDE.md`, seção "Git").
3. Se a tarefa for levar mais de uma sessão, peça *"planeje esta tarefa em docs/tarefas/<tarefa>.md"*.
   Para uma feature com spec, o `tasks.md` dela já cumpre esse papel, e o arquivo de tarefa só aponta para ele.

## Durante

1. **Planejar antes:** em tarefa longa, peça *"planeje primeiro, sem alterar nada"*.
2. **Subagente para explorar:** quando a pergunta exige varrer muitos arquivos (ex.: *"onde o estilo X é usado em todas as páginas?"*), peça *"use um subagente para levantar…"*. O resultado volta resumido e não enche o contexto. Para ler um ou dois arquivos conhecidos, não precisa.
3. **`/compact`** quando a sessão ficou longa mas a tarefa continua. Para orientar o resumo: `/compact mantenha as decisões e os próximos passos`. O autocompact também age sozinho perto do limite.
4. **`/clear`** (ou sessão nova) quando a tarefa muda. Não compacte para emendar uma tarefa diferente.

## Fechamento de cada etapa

1. Confira se `docs/tarefas/<tarefa>.md` foi atualizado: o que foi feito, decisões e o próximo passo exato.
2. Regra durável que apareceu: aceite ou ajuste a proposta do Claude para o arquivo dono. Preferência sua: peça *"lembre que…"* e ela vai para a memória.
3. Build, commit e, ao fim da tarefa, PR. Aprove e faça o merge no GitHub; depois atualize a `main` local e apague a branch.
4. `/clear`. Na volta: *"leia docs/tarefas/<tarefa>.md e continue"*.

## Fluxo típico

`/clear` → *"leia docs/tarefas/<tarefa>.md e continue"* → trabalho → atualizar o arquivo da tarefa (e o `CLAUDE.md`, se surgiu regra) → commit → `/clear`.
