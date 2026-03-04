# Data Model: Correção de Warnings ESLint no ngx-smz-ui

**Branch**: `221-fix-eslint-warnings` | **Phase 1** | **Spec**: [spec.md](./spec.md)

Esta feature não introduz entidades de domínio nem persistência. O “modelo” abaixo descreve os conceitos usados para planejamento e execução das correções.

## Conceitos de planejamento

### Problema (ESLint)

- **Arquivo**: Caminho em `projects/ngx-smz-ui/src` (ex.: `lib/builders/common/utils.ts`).
- **Linha/Coluna**: Posição do report.
- **Severidade**: `error` ou `warning`.
- **Regra**: Identificador da regra (ex.: `indent`, `@typescript-eslint/no-explicit-any`).
- **Auto-fixável**: Sim/não (conforme report: “potentially fixable with the `--fix` option”).

Nenhum estado persistido; o report é insumo e o resultado é “zero problemas” no re-lint.

### Agrupamento por categoria (para execução)

| Categoria   | Regras (exemplos)                                                                 | Estratégia principal   |
|------------|------------------------------------------------------------------------------------|------------------------|
| Estilo     | indent, semi, brace-style, arrow-body-style, eqeqeq                                | `--fix` + revisão      |
| Tipagem    | no-explicit-any, no-unsafe-*, explicit-module-boundary-types                       | Tipos explícitos/existentes |
| Qualidade  | no-useless-constructor, no-shadow, no-unused-vars, no-console                     | Remoção/renomeação/ajuste local |

Relação: muitos **Problemas** por **Arquivo**; cada problema pertence a uma **Regra**; regras são agrupadas em **Categoria** para ordem de trabalho.

### Contrato de saída (validação)

- **Lint**: Contagem de problemas = 0 ao rodar `npm run lint:smz-ui`.
- **Testes**: Resultado da suíte do ngx-smz-ui inalterado (todos passando).
- **Consumidor**: Build e execução do app **demos** sem regressão (overview e playground fora do escopo).

Nenhuma transição de estado formal; são critérios de aceite binários (pass/fail).

## Regras de validação (da spec)

- Correções não alteram lógica nem assinaturas públicas da lib.
- Tipos novos só quando estritamente necessário; preferência por tipos já existentes.
- `console`: remover ou substituir por mecanismo adequado (ex.: removido se for só debug).

## Relacionamentos

- **Report** → lista de **(Arquivo, Linha, Coluna, Severidade, Regra)**.
- **Arquivo** ⊂ `projects/ngx-smz-ui/src/**/*.ts`.
- **Regra** → **Categoria** (estilo / tipagem / qualidade) para fins de ordem de execução e revisão.
