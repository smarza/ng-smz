# Research: Correção de Warnings ESLint no ngx-smz-ui

**Branch**: `221-fix-eslint-warnings` | **Phase 0** | **Spec**: [spec.md](./spec.md)

## Objetivo da pesquisa

Resolver NEEDS CLARIFICATION inexistentes na spec e definir abordagem técnica para zerar o report ESLint sem quebrar a lib e sem overengineering.

## Decisões

### 1. Ordem de execução das correções

**Decision**: Aplicar primeiro todas as correções automáticas seguras (`eslint --fix`); em seguida tratar manualmente por categoria de regra, priorizando estilo e depois tipagem/qualidade.

**Rationale**: O report indica ~18k problemas potencialmente fixáveis com `--fix` (indent, semi, brace-style, arrow-body-style, etc.). Aplicar `--fix` primeiro reduz volume e expõe apenas o que exige intervenção manual. Agrupar por regra permite revisão consistente e evita misturar mudanças de tipo com mudanças de estilo.

**Alternatives considered**: Corrigir arquivo a arquivo (rejeitado: difícil de revisar e priorizar); desligar regras (rejeitado pela spec: configuração permanece, código é que deve ser adequado).

### 2. Categorias de regras e prioridade

**Decision**: Agrupar em (1) Estilo (indent, semi, brace-style, arrow-body-style, eqeqeq); (2) Tipagem e segurança (@typescript-eslint/no-explicit-any, no-unsafe-*, explicit-module-boundary-types); (3) Qualidade (no-useless-constructor, no-shadow, no-unused-vars, no-console). Ordem de ataque: 1 → 2 → 3 dentro de cada batch de arquivos ou por módulo.

**Rationale**: Estilo é em grande parte auto-fixável e de baixo risco; tipagem pode afetar assinaturas (cuidado em APIs públicas); qualidade é local e previsível. Resolver estilo primeiro deixa o diff mais limpo para as mudanças de tipo.

**Alternatives considered**: Ordem inversa (rejeitada: tipo primeiro gera conflitos com auto-fix de estilo); uma regra por vez em todo o codebase (aceitável mas mais lento; pode ser opção por regra específica se necessário).

### 3. Validação e execuções periódicas do ESLint

**Decision**: Executar o ESLint no ngx-smz-ui **periodicamente** ao longo do trabalho: ao fim de cada batch de correções (ou de cada tarefa), rodar `npm run lint:smz-ui` para acompanhar a resolução dos warnings e garantir que a contagem de problemas só diminui (ou fica estável), nunca aumenta por regressão. Após cada batch relevante (ou ao final): rodar testes do ngx-smz-ui se existirem; rodar `npm run build:demos` e validar que o app **demos** sobe e funciona.

**Rationale**: Acompanhar a evolução do report evita retrabalho e deixa explícito o progresso em direção a zero problemas (SC-001). Spec exige ainda SC-002 (testes passando) e SC-003 (demos não quebra). Usar apenas **demos** como consumidor de referência (overview e playground fora do escopo).

**Alternatives considered**: Incluir overview/playground (rejeitado pela clarificação do usuário); só rodar lint no final (rejeitado: não permite acompanhar resolução nem detectar regressões cedo); só build sem rodar app (aceito como mínimo; rodar demos é recomendado para fluxos críticos).

### 4. Tratamento de `any` e tipos fracos

**Decision**: Preferir tipos concretos ou genéricos já existentes na lib ou em Angular/TypeScript; criar tipos novos apenas quando estritamente necessário e documentar; em fronteiras de módulo (exportações), garantir que assinaturas públicas não mudem para não quebrar consumidores.

**Rationale**: Alinhado à spec (FR-003, FR-006) e às premissas (tipos existentes reutilizados, mínima criação de tipos). Evita overengineering e quebra de contrato.

**Alternatives considered**: Introduzir tipos genéricos novos em todo lugar (rejeitado: overengineering); manter `any` e desligar regras (rejeitado pela spec).

### 5. Ferramenta e escopo de lint

**Decision**: Usar o comando existente do workspace: `npm run lint:smz-ui` (ESLint em `projects/ngx-smz-ui/src/**/*.ts`). Configuração em `.eslintrc.js` na raiz; não alterar configuração nesta feature.

**Rationale**: Spec assume que o report de referência é o do ngx-smz-ui e que a configuração permanece; o package.json já expõe o script adequado.

**Alternatives considered**: Alterar escopo ou config do ESLint (rejeitado: fora do escopo).
