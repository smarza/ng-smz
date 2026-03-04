# Quickstart: 222-fix-ngx-smz-ui-build

**Feature**: Intermediate tasks to resolve ngx-smz-ui build errors  
**Date**: 2025-03-04

## Objetivo

Permitir que um mantenedor execute a nova fase de tarefas (inserida no `tasks.md` do spec 221) para resolver erros de build do projeto ngx-smz-ui, com verificação local apenas.

## Pré-requisitos

- Phase 3 do spec 221 concluída: ESLint com zero errors e zero warnings para `projects/ngx-smz-ui/src`.
- Node/npm instalados; dependências do workspace instaladas (`npm install` na raiz).
- Repositório na raiz: `F:\Repositories\Personal\ng-smz` (ou equivalente).

## Comandos de verificação (raiz do repositório)

| Ação | Comando |
|------|--------|
| Build da lib ngx-smz-ui (produção) | `npm run build-prod-smz-ui` |
| Lint do código da lib ngx-smz-ui | `npm run lint:smz-ui` |

**Critério de sucesso da nova fase**: `npm run build-prod-smz-ui` termina com zero erros **e** `npm run lint:smz-ui` continua a reportar zero problems (FR-005, SC-001, SC-003).

## Onde estão as tarefas

- **Documento de tarefas**: `specs/221-fix-eslint-warnings/tasks.md`
- **Nova fase**: Inserida após a Phase 3 e antes da fase “Comportamento da lib preservado” (ex-US2). A numeração das fases posteriores é ajustada (ex.: nova Phase 4, antiga Phase 4 vira Phase 5).
- **Escopo de código**: `projects/ngx-smz-ui/src` (qualquer correção para erros de build ocorre aqui).

## Fluxo resumido

1. Abrir `specs/221-fix-eslint-warnings/tasks.md` e localizar a nova fase “Resolve ngx-smz-ui build errors” (ou título equivalente).
2. Executar as tarefas da fase na ordem listada.
3. Após cada tarefa (ou batch): rodar `npm run build-prod-smz-ui` e `npm run lint:smz-ui` para validar.
4. Quando o build passar e o lint continuar limpo, a fase está concluída (checkpoint da nova Phase 4).
5. Prosseguir para a fase seguinte (ex.: build demos, smoke-test) conforme tasks.md.

## Referências

- Spec: [spec.md](./spec.md)
- Plan: [plan.md](./plan.md)
- Research: [research.md](./research.md)
- Constitution: `.specify/memory/constitution.md`
