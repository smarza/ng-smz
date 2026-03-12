<!--
  Sync Impact Report
  Version change: 1.0.0 → 1.1.0 (new principle: Regular Commits)
  Modified principles: None
  Added sections: Core Principles — VI. Regular Commits
  Removed sections: None
  Templates: plan-template.md ✅ (Constitution Check unchanged);
    spec-template.md ✅ (no change);
    tasks-template.md ✅ (already has "Commit after each task or logical group" — aligned)
  Follow-up TODOs: None
-->

# ng-smz Constitution

## Core Principles

### I. Library-First

A biblioteca **ngx-smz-ui** é o núcleo do workspace. Funcionalidades e trabalho de qualidade (ex.: lint, refatoração) têm como escopo prioritário a lib. Aplicações consumidoras (ex.: **demos**) servem para validar uso e compatibilidade. Mudanças que afetem a lib devem ser validadas no contexto de pelo menos um consumidor em uso (conforme definido por feature ou spec).

### II. Preserve Behavior (Lib Without Tests)

A lib **ngx-smz-ui** ainda não possui suíte de testes automatizados. Por isso, é obrigatório ter muito cuidado para não quebrar o comportamento existente.

- Todas as alterações na lib MUST preservar o comportamento observável atual, salvo quando a spec ou o plano definirem explicitamente mudança de comportamento.
- Validação MUST ser feita via: build e execução de aplicações consumidoras (ex.: **demos**), smoke test manual quando aplicável, e revisão de código que confirme ausência de mudança de lógica.
- Nenhuma alteração pode ser considerada concluída se houver risco de regressão sem validação por build/execução de consumidor ou revisão explícita.

**Rationale**: Sem testes automatizados, a única garantia contra regressão é validação via consumidores reais e revisão cuidadosa; ignorar isso quebra a confiança na lib.

### III. Public API Stability

A API pública e os contratos exportados da **ngx-smz-ui** não devem ser quebrados sem mudança de versão deliberada e plano de migração documentado. Assinaturas de funções, tipos exportados e parâmetros públicos MUST permanecer compatíveis com o uso atual pelos consumidores em escopo (ex.: app **demos**), exceto em releases major com documentação de breaking changes.

### IV. Simplicity and Maintainability

Preferir soluções mínimas e fáceis de manter; evitar overengineering. O código MUST permanecer legível e simples de evoluir. Refatorações ou adições que aumentem complexidade sem necessidade explícita da spec devem ser evitadas. YAGNI aplica-se: não introduzir abstrações ou infraestrutura “para o futuro” sem justificativa.

### V. Quality Gates

- Lint e build do escopo afetado MUST passar antes de considerar a alteração concluída.
- Onde existir suíte de testes, os testes MUST passar.
- Para a lib **ngx-smz-ui** (sem testes automatizados), o gate de “não quebrar comportamento” é: build da lib OK, build e execução do app consumidor de referência (ex.: **demos**) OK, e revisão que ateste ausência de mudança de lógica quando aplicável.

### VI. Regular Commits

Commits MUST ser realizados de forma regular durante o desenvolvimento. O ritmo pode ser por **etapas bem sucedidas** (ex.: após concluir uma fase ou checkpoint com build/lint OK) ou por **tarefas** (ex.: um commit por tarefa ou grupo lógico de tarefas). Evitar longos períodos sem commit; isso facilita revisão, rollback e rastreabilidade.

**Rationale**: Histórico granular e frequente reduz risco de perda de trabalho, simplifica code review e mantém o repositório em estados consistentes e testáveis.

## Additional Constraints

- Tecnologia: TypeScript/Angular (versão do workspace); ESLint para qualidade de código. Configuração de lint não deve ser relaxada para esconder problemas; o código deve ser adequado às regras.
- Escopo de validação: qual app consumidor conta como referência (ex.: apenas **demos**) pode ser definido por spec ou clarificação; overview e playground podem ficar fora do escopo conforme decisão do time.

## Development Workflow

- Features seguem spec (spec.md) e plano (plan.md) quando existirem; clarificações e critérios de sucesso devem ser respeitados.
- Alterações na **ngx-smz-ui** exigem validação via consumidor (build + execução) e revisão de código antes de merge, dado o princípio “Preserve Behavior (Lib Without Tests)”.
- Commits devem ser feitos regularmente, por etapas bem sucedidas ou por tarefas (princípio “Regular Commits”).
- Execuções periódicas de lint (ex.: ao fim de batches ou tarefas) são recomendadas para acompanhar progresso e evitar regressões em iniciativas de correção de qualidade.

## Governance

- Esta constituição tem precedência sobre práticas ad hoc quando houver conflito; exceções devem ser documentadas e justificadas.
- Emendas exigem: documentação da mudança, versão atualizada (MAJOR/MINOR/PATCH conforme impacto), e data de última alteração.
- Revisões de PR e planejamento de features devem verificar conformidade com os princípios; complexidade adicional deve ser justificada.

**Version**: 1.1.0 | **Ratified**: 2026-03-04 | **Last Amended**: 2026-03-04
