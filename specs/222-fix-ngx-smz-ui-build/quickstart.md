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
- **Nova fase**: **Phase 4: Resolve ngx-smz-ui build errors (intermediate)**, inserida após Phase 3 e antes de Phase 5 (Comportamento da lib preservado). Tarefas da nova fase: **T009**, **T010**, **T011**. As fases seguintes são Phase 5 (T012–T014), Phase 6 (T015), Phase 7 (T016–T017).
- **Escopo de código**: `projects/ngx-smz-ui/src` (qualquer correção para erros de build ocorre aqui).

## Fluxo resumido

1. Abrir `specs/221-fix-eslint-warnings/tasks.md` e localizar **Phase 4: Resolve ngx-smz-ui build errors (intermediate)** (tarefas T009, T010, T011).
2. Executar T009 (run build e documentar erros), depois T010 (corrigir erros em batches com build+lint após cada batch), depois T011 (confirmar lint zero).
3. Após cada tarefa ou batch: rodar `npm run build-prod-smz-ui` e `npm run lint:smz-ui` para validar.
4. Quando o build passar e o lint continuar limpo, a Phase 4 está concluída.
5. Prosseguir para Phase 5 (build demos, smoke-test) conforme tasks.md.

## Baseline (quickstart validation — T009)

**Data**: 2025-03-04. Comandos executados na raiz do repositório:

- **`npm run build-prod-smz-ui`**: Falha. Erros de TypeScript em `projects/ngx-smz-ui/src` (ex.: `form-viewdata.ts`, componentes em `smz-forms` — tipos `Record<string, unknown>`, `FormControl`/`AbstractControl`, `SmzDropDownControl`, `Event`). Estabelece baseline para quem for executar T009–T011.
- **`npm run lint:smz-ui`**: Sucesso (zero problems).

## Referências

- Spec: [spec.md](./spec.md)
- Plan: [plan.md](./plan.md)
- Research: [research.md](./research.md)
- Constitution: `.specify/memory/constitution.md`
