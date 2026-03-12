# Data Model: 222-fix-ngx-smz-ui-build

**Feature**: Intermediate tasks to resolve ngx-smz-ui build errors  
**Date**: 2025-03-04

Esta feature não introduz entidades de persistência nem novos domínios de dados. O “modelo” resume a estrutura da documentação e dos resultados de verificação usados pelas tarefas.

## Entidades (documentação e resultado)

### Fase (Phase)

- **Descrição**: Agrupamento ordenado de tarefas no fluxo do spec 221.
- **Atributos**: Número da fase, título, objetivo (goal), lista de tarefas, checkpoint opcional.
- **Relacionamentos**: Pertence ao documento `specs/221-fix-eslint-warnings/tasks.md`; ordem total: Phase 1 … Phase 3 → **nova fase (build ngx-smz-ui)** → Phase 4 (antiga) … Phase N.
- **Regras**: A nova fase MUST aparecer após Phase 3 e antes da fase “Comportamento da lib preservado” (ex-US2).

### Tarefa (Task)

- **Descrição**: Item executável e verificável (FR-004), com identificador (ex.: T0xx), opcionalmente marcada como [P] (paralela) e [USn] (user story).
- **Atributos**: ID, descrição textual, comando ou ação, critério de verificação (ex.: “run build”, “run lint”).
- **Relacionamentos**: Pertence a uma fase; pode depender de tarefas anteriores na mesma fase.
- **Regras**: Cada tarefa MUST ser verificável de forma independente (ex.: executando o build ou um passo que demonstre que o erro foi corrigido).

### Resultado de build (Build result)

- **Descrição**: Resultado da execução do comando de build da lib (ex.: `npm run build-prod-smz-ui`).
- **Atributos**: Sucesso (boolean), lista de erros (quando falha), ambiente (local apenas — CI fora do escopo).
- **Regras**: Sucesso = zero erros de build (SC-001). Verificação apenas local.

### Resultado de lint (Lint result)

- **Descrição**: Resultado da execução do lint no escopo da lib (ex.: `npm run lint:smz-ui`).
- **Atributos**: Contagem de erros e warnings (zero após Phase 3 e após correções de build — FR-005, SC-003).
- **Regras**: As correções de build MUST preservar zero warnings (e zero errors) no escopo já coberto pela Phase 3.

## Transições

1. **Inserção da fase**: O documento tasks.md do 221 passa de “Phase 3 → Phase 4 (demos)” para “Phase 3 → Phase 4 (build ngx-smz-ui) → Phase 5 (demos)” (ou equivalente).
2. **Execução**: Mantenedor executa cada tarefa da nova fase → corrige erros de build → reexecuta build e lint até sucesso.
3. **Done**: Build result = sucesso (local), Lint result = zero problems no escopo da lib.

## Estado

Nenhum estado persistido além do conteúdo do repositório (código e tasks.md). Não há base de dados nem configuração nova; apenas a ordem e o texto das tarefas no markdown.
