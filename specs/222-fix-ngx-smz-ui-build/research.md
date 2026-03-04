# Research: Intermediate Tasks to Resolve ngx-smz-ui Build Errors

**Feature**: 222-fix-ngx-smz-ui-build  
**Date**: 2025-03-04

## 1. Comando de build canônico

**Decision**: Usar `npm run build-prod-smz-ui` a partir da raiz do repositório como comando único de verificação de sucesso do build da lib.

**Rationale**: O `package.json` do workspace define esse script como `ng build ngx-smz-ui --configuration=production`; é o build de produção da lib e reflete o que consumidores (ex.: demos) usam. Um único comando evita ambiguidade nas tarefas e nos critérios de aceite (SC-001).

**Alternatives considered**: `ng build ngx-smz-ui` sem configuration (development) — rejeitado porque produção é o alvo de distribuição; múltiplos comandos (build + test) — rejeitado porque a spec limita escopo a erros de build e a lib não tem testes automatizados.

---

## 2. Local de inserção da nova fase

**Decision**: Inserir uma nova fase no ficheiro `specs/221-fix-eslint-warnings/tasks.md` imediatamente após a Phase 3 (User Story 1 — ESLint zero warnings) e antes da Phase 4 atual (User Story 2 — Comportamento da lib preservado). A Phase 4 atual e as seguintes serão renumeradas (ex.: nova fase = Phase 4, antiga Phase 4 = Phase 5).

**Rationale**: A spec 222 clarificou que as tarefas devem viver no tasks.md do spec 221 para manter um único documento de fluxo. Colocar a fase entre “lint limpo” e “build + demos” deixa explícito que primeiro se corrige o build da lib e só depois se valida o consumidor.

**Alternatives considered**: Nova fase como “3.5” sem renumerar — possível, mas renumerar (4, 5, …) mantém consistência com o formato existente (Phase N). Criar tasks.md separado no 222 — rejeitado pela clarificação (um único documento no 221).

---

## 3. Boas práticas para corrigir erros de build após mudanças de lint

**Decision**: Tratar erros de build como lista reproduzível (saída do `ng build`), corrigir por categoria quando possível (ex.: imports em falta, tipos incompatíveis, módulos não declarados) e reexecutar `npm run build-prod-smz-ui` e `npm run lint:smz-ui` após cada batch para não regredir lint (FR-005).

**Rationale**: Após correções de tipagem e estilo (Phase 3), erros de build típicos em Angular/TypeScript incluem: assinaturas que mudaram e quebram call sites, imports/export em falta, tipos `any` removidos que exigem anotações. Abordagem iterativa com verificação de lint após cada batch reduz risco de reintroduzir warnings.

**Alternatives considered**: Corrigir todos os erros em uma única tarefa — rejeitado porque FR-004 exige tarefas verificáveis de forma independente; batches permitem commits regulares e checkpoints (Constitution VI).
