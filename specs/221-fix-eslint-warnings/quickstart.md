# Quickstart: Correção de Warnings ESLint no ngx-smz-ui

**Branch**: `221-fix-eslint-warnings` | **Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

Comandos e passos mínimos para desenvolver e validar esta feature.

## Pré-requisitos

- Node e npm instalados (versão alinhada ao workspace).
- Repositório clonado, branch `221-fix-eslint-warnings` ativo.
- `npm install` executado na raiz do repo.

## Comandos principais

| Ação | Comando |
|------|--------|
| Rodar ESLint no ngx-smz-ui | `npm run lint:smz-ui` |
| Aplicar correções automáticas | `npx eslint projects/ngx-smz-ui/src/**/*.ts --fix` (revisar diff depois) |
| Build da lib (produção) | `npm run build-prod-smz-ui` |
| Build do app de referência | `npm run build:demos` |
| Servir app demos (validação manual) | `npm run start:demos` (ex.: http://localhost:4105) |

## Fluxo de trabalho sugerido

1. **Antes de alterar**: Rodar `npm run lint:smz-ui` e (opcional) gerar report para baseline (ex.: `npm run lint:smz-ui > eslint-baseline.txt`).
2. **Correções automáticas**: Rodar ESLint com `--fix` no escopo da lib; revisar diff; rodar `npm run lint:smz-ui` de novo.
3. **Correções manuais**: Por categoria (estilo → tipagem → qualidade), corrigir problemas restantes; **a cada batch**, rodar `npm run lint:smz-ui` para acompanhar a resolução dos warnings (execução periódica) e rodar build demos.
4. **Validação final**: Zero problemas em `npm run lint:smz-ui`; build demos OK; rodar **demos** e fazer smoke test se necessário.

**Execuções periódicas**: Rodar o ESLint no ngx-smz-ui ao fim de cada batch ou tarefa ajuda a acompanhar a evolução da contagem de problemas e a evitar regressões (a contagem deve só diminuir ou ficar estável).

## Referências

- Spec e critérios de sucesso: [spec.md](./spec.md)
- Decisões e ordem de execução: [research.md](./research.md)
- Contrato de compatibilidade: [contracts/ngx-smz-ui-public-api.md](./contracts/ngx-smz-ui-public-api.md)
