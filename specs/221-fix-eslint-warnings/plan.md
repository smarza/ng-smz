# Implementation Plan: Correção de Warnings ESLint no ngx-smz-ui

**Branch**: `221-fix-eslint-warnings` | **Date**: 2026-03-04 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/221-fix-eslint-warnings/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Zerar todos os erros e warnings do ESLint no pacote **ngx-smz-ui** sem alterar comportamento nem quebrar a lib, mantendo correções mínimas e revisáveis. Abordagem: aplicar correções automáticas (`--fix`) onde seguro; em seguida tratar por categoria de regra (estilo, tipagem, qualidade); **executar o ESLint periodicamente** (ex.: ao fim de cada batch ou tarefa) para acompanhar a redução dos problemas e evitar regressões; validar com build e app **demos** (constituição: lib sem testes automatizados). Commits regulares por etapa ou tarefa (constituição VI).

## Technical Context

**Language/Version**: TypeScript (versão do workspace Angular 21)
**Primary Dependencies**: Angular 21, ESLint, @typescript-eslint/* (regras do report)
**Storage**: N/A
**Testing**: Validação via build e execução do app **demos**; a lib ngx-smz-ui não possui suíte de testes automatizados (constituição II)
**Target Platform**: Navegador (lib Angular); monorepo Nx/Angular
**Project Type**: Biblioteca (ngx-smz-ui); consumidor de referência: app **demos**
**Performance Goals**: N/A (correções de lint não alteram performance)
**Constraints**: Zero mudança de lógica; sem quebra de API pública; sem overengineering
**Scale/Scope**: Escopo limitado a `projects/ngx-smz-ui/src`; report de referência em `eslint-report.txt`

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constituição ratificada (`.specify/memory/constitution.md` v1.1.0). Princípios aplicáveis a esta feature:

- **II. Preserve Behavior (Lib Without Tests)**: Validação via build e execução do app **demos**, e revisão de código; tarefas de validação (build lib, build demos, smoke) cobrem esse gate.
- **V. Quality Gates**: Lint e build do escopo devem passar; para ngx-smz-ui (sem testes), gate = build da lib OK + build/run **demos** OK + revisão; alinhado a este plano.
- **VI. Regular Commits**: Commits por etapas bem sucedidas ou por tarefas; plano e tasks preveem checkpoints (lint após batch, build após correções) que naturalmente permitem commits regulares.

O plano segue os requisitos da spec (zero problemas ESLint, comportamento preservado, código mantível) e está em conformidade com a constituição.

## Project Structure

### Documentation (this feature)

```text
specs/221-fix-eslint-warnings/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
├── checklists/
│   └── requirements.md
└── tasks.md             # Phase 2 output (/speckit.tasks - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
projects/
├── ngx-smz-ui/                    # Escopo das correções ESLint
│   └── src/
│       └── lib/                   # Código-fonte da lib
├── demos/                         # App de referência para validação (único em escopo)
│   └── src/
├── overview/                      # Fora do escopo desta feature
├── playground/                    # Fora do escopo desta feature
└── ngx-smz-ui-layout/             # Fora do escopo desta feature (plano futuro)
```

**Structure Decision**: Monorepo Angular com múltiplos projetos. A feature altera apenas `projects/ngx-smz-ui`. Validação de “não quebrar a lib” é feita via build e uso no projeto **demos** (overview e playground ignorados conforme clarificação).

## Execução e acompanhamento

- **Execuções periódicas do ESLint**: O plano prevê rodar `npm run lint:smz-ui` de forma periódica ao longo do trabalho (ex.: ao fim de cada batch de correções ou de cada tarefa definida em `tasks.md`), para:
  - Acompanhar a evolução do número de problemas (erros + warnings) e verificar que a contagem só diminui ou permanece estável, nunca aumenta por regressão.
  - Garantir que novas alterações não reintroduzem violações nas áreas já corrigidas.
- **Baseline opcional**: Antes de iniciar, gerar um report (ex.: `npm run lint:smz-ui > eslint-baseline.txt`) para comparação; ao longo do trabalho, reexecutar o lint e comparar o total de problemas com o baseline.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

N/A — Nenhuma violação de constituição.
