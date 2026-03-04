# Feature Specification: Intermediate Tasks to Resolve ngx-smz-ui Build Errors

**Feature Branch**: `222-fix-ngx-smz-ui-build`  
**Created**: 2025-03-04  
**Status**: Draft  
**Input**: User description: "Depois de ter executado as tarefas até a conclusao da Phase 3, todos os warnings do eslint foram resolvidos. Antes de passar para a proxima fase de tarefas, precisamos adicionar novas tarefas intermediarias para resolver os erros de build do projeto ngx-smz-ui."

## Clarifications

### Session 2025-03-04

- Q: Onde as novas tarefas intermediárias devem ficar documentadas? → A: Inserir nova fase no tasks.md do spec 221 (ex.: specs/221-fix-eslint-warnings/tasks.md) — um único documento de tarefas para o fluxo ESLint + build.
- Q: O sucesso desta feature exige build passar em CI ou apenas localmente? → A: Apenas local: sucesso = build passa na máquina do mantenedor após executar as tarefas; CI fica fora do escopo desta feature.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Build do projeto ngx-smz-ui conclui com sucesso (Priority: P1)

Como mantenedor do repositório, após executar as novas tarefas intermediárias, o projeto ngx-smz-ui deve compilar sem erros, permitindo que o próximo passo do fluxo (ex.: build da aplicação consumidora ou smoke tests) seja executado.

**Why this priority**: Sem build limpo da biblioteca, não é possível validar o restante do pipeline nem entregar uma versão utilizável.

**Independent Test**: Executar o comando de build da biblioteca ngx-smz-ui a partir da raiz do repositório; o resultado deve ser sucesso (zero erros de build).

**Acceptance Scenarios**:

1. **Given** Phase 3 concluída (ESLint sem warnings), **When** as tarefas intermediárias de correção de build forem executadas, **Then** o build do projeto ngx-smz-ui termina com sucesso (zero erros).
2. **Given** o build do ngx-smz-ui está falhando, **When** um mantenedor executa a sequência de tarefas definidas para erros de build, **Then** todos os erros de build reportados são eliminados.

---

### User Story 2 - Tarefas intermediárias documentadas e ordenadas (Priority: P2)

Como mantenedor, preciso que as novas tarefas para resolver erros de build estejam documentadas e posicionadas após a Phase 3 e antes da próxima fase do fluxo existente, para que a ordem de execução fique clara.

**Why this priority**: Garante reprodutibilidade e evita pular ou duplicar passos ao seguir o fluxo.

**Independent Test**: O tasks.md do spec 221 exibe uma fase ou bloco dedicado à correção de erros de build do ngx-smz-ui, situado entre a Phase 3 e a fase seguinte.

**Acceptance Scenarios**:

1. **Given** a especificação ou plano de tarefas do fluxo, **When** um mantenedor consulta a ordem das fases, **Then** existe uma fase intermediária explícita para “resolver erros de build do ngx-smz-ui” após a Phase 3.
2. **Given** as tarefas intermediárias definidas, **When** um mantenedor executa apenas essa fase, **Then** cada tarefa é verificável de forma independente (ex.: rodando o build ou um subconjunto relevante).

---

### Edge Cases

- O que fazer quando um erro de build é causado por dependência externa (versão de pacote, breaking change)? Considerar tarefas de atualização ou pinagem de versões dentro do escopo “build errors”.
- Como garantir que as correções de build não reintroduzem violações de lint (estado “ESLint zero warnings” mantido)? Incluir verificação de lint após correções quando fizer sentido.
- Build em CI fica fora do escopo desta feature; critério de sucesso é o build passar localmente na máquina do mantenedor.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O conjunto de tarefas MUST incluir pelo menos uma fase (ou agrupamento equivalente) dedicada a resolver erros de build do projeto ngx-smz-ui.
- **FR-002**: A execução das tarefas de resolução de erros de build MUST resultar em build do projeto ngx-smz-ui concluído com sucesso (zero erros de build).
- **FR-003**: As tarefas intermediárias MUST ser ordenadas após a conclusão da Phase 3 (warnings do ESLint resolvidos) e antes da próxima fase do fluxo existente.
- **FR-004**: Cada tarefa MUST ser verificável de forma independente (ex.: executando o build ou um passo que demonstre que o erro foi corrigido).
- **FR-005**: As correções aplicadas para erros de build MUST preservar o estado de zero warnings do ESLint no escopo já coberto pela Phase 3 (não introduzir novos warnings).

### Key Entities

- **Fase / conjunto de tarefas**: Agrupamento de passos executáveis, ordenados no fluxo (após Phase 3, antes da próxima fase). Documentado no tasks.md do spec 221 (único documento de tarefas do fluxo ESLint + build).
- **Resultado de build**: Sucesso ou falha do comando de build do ngx-smz-ui, com zero erros como critério de sucesso.
- **Projeto ngx-smz-ui**: Escopo da biblioteca cujo build deve passar; consumidores (ex.: aplicação de demos) podem ser validados na fase seguinte.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mantenedores conseguem executar o comando de build do ngx-smz-ui e obter build bem-sucedido (zero erros) após concluir as novas tarefas intermediárias.
- **SC-002**: O tasks.md do spec 221 exibe de forma explícita um conjunto de tarefas intermediárias para erros de build, posicionado entre a Phase 3 e a fase seguinte.
- **SC-003**: As correções feitas para erros de build não reintroduzem warnings de lint no escopo já coberto pela Phase 3 (verificável ao rodar o lint após as correções).

## Assumptions

- O repositório já possui Phase 3 concluída (ESLint sem warnings para o escopo acordado).
- O comando de build do ngx-smz-ui e o escopo do projeto estão definidos e estáveis (ex.: script npm ou equivalente na raiz).
- As tarefas intermediárias de build serão inseridas como nova fase no tasks.md do spec 221 (specs/221-fix-eslint-warnings/tasks.md), mantendo um único documento de tarefas para o fluxo.
- Erros de build referem-se a falhas de compilação/transpilação do projeto ngx-smz-ui, não a falhas de testes ou de aplicações consumidoras (estas podem ser fase posterior).
- Sucesso do build é verificado apenas localmente (execução do comando de build na máquina do mantenedor); CI não é critério de Done desta feature.
