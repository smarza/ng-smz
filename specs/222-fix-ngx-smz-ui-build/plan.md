# Implementation Plan: Intermediate Tasks to Resolve ngx-smz-ui Build Errors

**Branch**: `222-fix-ngx-smz-ui-build` | **Date**: 2025-03-04 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/222-fix-ngx-smz-ui-build/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Adicionar uma fase intermediária de tarefas no `tasks.md` do spec 221, posicionada após a Phase 3 (ESLint zero warnings) e antes da Phase 4 atual (comportamento da lib preservado), com o objetivo de resolver todos os erros de build do projeto ngx-smz-ui. O comando de build canônico é `npm run build-prod-smz-ui` (raiz do repositório). Sucesso é verificado apenas localmente; as correções devem preservar zero warnings de ESLint (FR-005, SC-003).

## Technical Context

**Language/Version**: TypeScript ~5.9.3, Angular 21.x (workspace existente)  
**Primary Dependencies**: Angular CLI, ng-packagr, ESLint; build via `ng build ngx-smz-ui --configuration=production`  
**Storage**: N/A (apenas artefatos de documentação e código fonte existente)  
**Testing**: Validação por build local e lint (npm scripts); sem suíte de testes na lib (constitution: preserve behavior via consumidor)  
**Target Platform**: Node/npm local (build da lib Angular para distribuição)  
**Project Type**: Documentação de fluxo + correções de código na lib ngx-smz-ui (sem novo serviço ou app)  
**Performance Goals**: N/A para esta feature (foco em build que passe)  
**Constraints**: Não introduzir novos warnings de ESLint; sucesso apenas local (CI fora do escopo)  
**Scale/Scope**: Um documento de tarefas (tasks.md do 221), uma fase nova; escopo de código = `projects/ngx-smz-ui/src`

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|--------|
| I. Library-First | OK | Escopo é a lib ngx-smz-ui; tarefas garantem build da lib. |
| II. Preserve Behavior (Lib Without Tests) | OK | Correções de build devem ser apenas para compilação; validação via build + consumidor (demos) na fase seguinte. |
| III. Public API Stability | OK | Nenhuma mudança de API pública planejada; correções são internas (tipos, imports, etc.) para o build passar. |
| IV. Simplicity and Maintainability | OK | Fase mínima: tarefas para corrigir erros de build e revalidar lint. |
| V. Quality Gates | OK | Lint e build do ngx-smz-ui MUST passar após a fase (FR-005, SC-001, SC-003). |
| VI. Regular Commits | OK | Tarefas devem permitir commits por etapa (ex.: após cada grupo de erros corrigidos). |

**Result**: All gates pass. No violations.

## Project Structure

### Documentation (this feature)

```text
specs/222-fix-ngx-smz-ui-build/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks — NOT created by /speckit.plan)
```

**Target for task list changes**: `specs/221-fix-eslint-warnings/tasks.md` (single source of truth for ESLint + build flow).

### Source Code (repository root)

Nenhuma nova pasta criada por esta feature. Alterações de código ocorrem em:

```text
projects/ngx-smz-ui/src/    # Código da lib (corrigido ao executar as tarefas da nova fase)
```

Comandos de validação executados na raiz do repositório:

- Build da lib: `npm run build-prod-smz-ui`
- Lint da lib: `npm run lint:smz-ui`

**Structure Decision**: A feature altera apenas documentação (nova fase em 221/tasks.md) e, quando as tarefas forem executadas, o código em `projects/ngx-smz-ui/src`. Estrutura do repositório permanece a atual.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

Not applicable — no violations.
