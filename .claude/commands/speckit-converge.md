Execute o fluxo de convergência do Google Spec Kit para: $ARGUMENTS

Passos obrigatórios:
1. Analise o código atual implementado para "$ARGUMENTS" (arquivos `.astro`, `.css`, `.js`, dados `.json`).
2. Compare com a `spec.md` correspondente (Estrutura, Textos, Fontes de dados e FRs) e, quando o código usar elementos e estilos, com `.specify/catalog/elementos.md` e `estilos.md`.
3. Liste objetivamente todas as divergências encontradas (composição, nomes de elementos/estilos/classes, comportamento de links/âncoras, assets).
4. Para cada divergência, pergunte ao usuário se corrige a spec ou o código (CLAUDE.md, Protocolo de Execução, regra 3). Não altere arquivos antes da resposta.
5. Aplique as decisões: na spec (e no `tasks.md`, se aplicável), mantendo o formato padrão das especificações do projeto; no código, depois da spec da camada afetada.
