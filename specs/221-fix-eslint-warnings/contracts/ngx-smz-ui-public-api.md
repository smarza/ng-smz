# Contract: API pública ngx-smz-ui (compatibilidade)

**Branch**: `221-fix-eslint-warnings` | **Phase 1** | **Spec**: [spec.md](../spec.md)

## Escopo

A biblioteca **ngx-smz-ui** expõe componentes, diretivas, serviços, modelos e funções via seus pontos de entrada públicos (ex.: `public_api.ts`, barrels de módulos). Este contrato não lista assinaturas concretas; define a **obrigação de compatibilidade** durante a feature de correção de ESLint.

## Obrigações

- **Compatibilidade retrógrada**: Nenhuma alteração feita para satisfazer o ESLint pode quebrar a API pública da lib. Assinaturas de funções, métodos, tipos exportados e parâmetros devem permanecer compatíveis com o uso atual pelo consumidor de referência (**demos**).
- **Comportamento observável**: A semântica (comportamento em tempo de execução) do código público não deve mudar. Exceção: remoção de `console.*` ou substituição por mecanismo configurável, quando alinhado à FR-009.
- **Tipagem em fronteiras**: Quando a regra `explicit-module-boundary-types` exigir tipos explícitos em exportações, os tipos devem refletir o comportamento atual; não introduzir tipos mais restritivos que quebrem chamadores existentes.

## Validação

- Build do projeto **demos** que consome ngx-smz-ui deve continuar passando.
- Execução do app **demos** (fluxos usados para smoke test) sem erros de tipo ou runtime atribuíveis às mudanças na lib.

## Fora do escopo

- Projetos **overview** e **playground** não são usados como referência para este contrato (clarificação da spec).
