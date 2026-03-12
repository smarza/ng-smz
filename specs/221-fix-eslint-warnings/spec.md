# Feature Specification: Correção de Warnings ESLint no ngx-smz-ui

**Feature Branch**: `221-fix-eslint-warnings`  
**Created**: 2026-03-04  
**Status**: Draft  
**Input**: User description: "Segue o report de eslint do projeto ngx-smz-ui. Preciso criar um plano para resolver todos os warnings sem mudar a lógica ou quebrar a lib. As correções devem ser feitas sem overengineer, vamos manter o código limpo e fácil de manter."

## Clarifications

### Session 2026-03-04

- Q: Quais projetos de demo devem ser usados para validar que a lib não quebrou? → A: Apenas o projeto **demos**; ignorar os projetos overview e playground.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Build limpo sem erros nem warnings (Priority: P1)

Como mantenedor do projeto, quero que o ESLint do ngx-smz-ui não reporte erros nem warnings, para que o build e os checks de qualidade passem de forma consistente e a base de código siga um padrão único.

**Why this priority**: É o resultado direto solicitado; sem isso a feature não entrega valor.

**Independent Test**: Executar o linter no escopo do ngx-smz-ui e verificar que a saída reporta zero problemas (erros e warnings).

**Acceptance Scenarios**:

1. **Given** o projeto ngx-smz-ui, **When** o comando de lint é executado no escopo da lib, **Then** nenhum erro é reportado.
2. **Given** o projeto ngx-smz-ui, **When** o comando de lint é executado no escopo da lib, **Then** nenhum warning é reportado.

---

### User Story 2 - Comportamento da lib preservado (Priority: P1)

Como consumidor da lib ngx-smz-ui, quero que as correções de lint não alterem o comportamento público da biblioteca, para que aplicações que a utilizam continuem funcionando sem mudanças.

**Why this priority**: Quebrar a lib invalida o objetivo; deve ser garantido em paralelo ao P1.

**Independent Test**: Build da lib e do app consumidor (**demos**) concluem com sucesso; execução do demos e smoke manual confirmam que o comportamento observável permanece o mesmo. (A lib ngx-smz-ui não possui suíte de testes automatizados; validação é feita via build e execução do consumidor de referência.)

**Acceptance Scenarios**:

1. **Given** o build da lib ngx-smz-ui, **When** as correções de ESLint forem aplicadas, **Then** o build conclui com sucesso.
2. **Given** o projeto **demos** que consome a lib, **When** as correções forem aplicadas e a lib reconstruída, **Then** o comportamento observável (validado por build e execução do demos) permanece o mesmo.

---

### User Story 3 - Código mantível e sem overengineering (Priority: P2)

Como desenvolvedor que vai manter o código, quero que as correções sejam simples e alinhadas às regras do ESLint sem introduzir complexidade desnecessária, para que o código continue fácil de ler e evoluir.

**Why this priority**: Qualidade de implementação; suporta manutenção a longo prazo.

**Independent Test**: Revisão de código das alterações: tipagens mínimas necessárias, estilo consistente, sem refators pesados só para satisfazer o linter.

**Acceptance Scenarios**:

1. **Given** um arquivo alterado para corrigir ESLint, **When** um revisor analisa a mudança, **Then** não há refators que mudem estrutura ou fluxo além do estritamente necessário para a regra.
2. **Given** uso de `any` ou tipos fracos, **When** for corrigido, **Then** a solução usa tipos concretos ou genéricos existentes quando possível, sem criar tipos ou abstrações novas desnecessárias.

---

### Edge Cases

- Comparações com `==` que dependem de coerção (ex.: `value == null`) devem ser tratadas com cuidado ao aplicar `eqeqeq`; usar `===` com checagem explícita quando não houver intenção de coerção.
- Tipagem de parâmetros/retornos em fronteiras de módulo (ex.: APIs públicas da lib): garantir que tipos expostos não quebrem assinaturas usadas por consumidores.
- `console` em código de lib: preferir remoção quando for apenas debug; quando for necessário logging, substituir por mecanismo configurável; evitar deixar `console` em produção na lib.
- Variáveis declaradas e não usadas (`no-unused-vars`): remover quando possível; quando for parâmetro obrigatório de interface (não utilizável), usar prefixo `_` (ex.: `_unused`) conforme convenção do projeto.
- Construtores vazios ou que apenas repassam `super`: remover quando a regra exigir, sem alterar a hierarquia de classes.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Todas as ocorrências reportadas pelo ESLint no escopo do ngx-smz-ui (erros e warnings) devem ser resolvidas de forma que o linter reporte zero problemas.
- **FR-002**: Correções de estilo (indentação, ponto e vírgula, brace-style, arrow-body-style, etc.) devem seguir as regras configuradas do ESLint sem alterar a lógica do código.
- **FR-003**: Uso de `any` e violações de tipo (@typescript-eslint/no-explicit-any, no-unsafe-assignment, no-unsafe-call, no-unsafe-member-access, no-unsafe-return) devem ser corrigidos com tipos adequados ou genéricos existentes, sem mudar comportamento nem assinaturas públicas da lib quando isso quebrar consumidores. Preferir tipos já existentes na lib ou em Angular/TypeScript; criar tipo novo apenas quando estritamente necessário, com justificativa.
- **FR-004**: Comparações devem usar estrita igualdade (`===`/`!==`) onde a regra eqeqeq exigir, exceto quando houver necessidade explícita de coerção documentada.
- **FR-005**: Construtores inúteis (no-useless-constructor) devem ser removidos; exportações e hierarquia de classes devem ser preservadas.
- **FR-006**: Retornos e parâmetros de funções em fronteira de módulo devem ter tipos explícitos quando a regra explicit-module-boundary-types exigir, sem alterar contratos públicos.
- **FR-007**: Nomes que sombreiam variáveis de escopo superior (no-shadow) devem ser renomeados ou escopo ajustado sem alterar a lógica.
- **FR-008**: Declarações de variáveis não usadas (no-unused-vars) devem ser removidas ou tratadas conforme convenção do projeto.
- **FR-009**: Chamadas a `console` em código da lib devem ser removidas ou substituídas por mecanismo adequado (ex.: logger injetável ou removido se for apenas debug).
- **FR-010**: Onde o ESLint oferecer correção automática (`--fix`), pode ser usada desde que o resultado seja revisado e não altere lógica nem quebre a lib.

### Key Entities *(include if feature involves data)*

- **ESLint report**: Listagem de arquivos do ngx-smz-ui com linha, coluna, severidade (erro/warning) e regra violada.
- **Regras envolvidas**: Incluem estilo (indent, semi, brace-style, arrow-body-style, eqeqeq), tipagem e segurança de tipos (@typescript-eslint/no-explicit-any, no-unsafe-*, explicit-module-boundary-types), qualidade (no-useless-constructor, no-shadow, no-unused-vars, no-console).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ao executar o linter no escopo do ngx-smz-ui, o número total de problemas (erros + warnings) reportados é zero.
- **SC-002**: O build da lib ngx-smz-ui conclui com sucesso antes e depois das correções. (A lib não possui suíte de testes automatizados; validação de comportamento é feita via build e execução do app **demos** — ver SC-003.)
- **SC-003**: Nenhuma alteração quebra o build ou o uso da lib no projeto de exemplo **demos**, que depende do ngx-smz-ui (projetos overview e playground ficam fora do escopo desta validação).
- **SC-004**: As alterações são revisáveis em tempo razoável: correções por categoria de regra ou por arquivo, sem refators massivos desnecessários; cada batch ou fase deve ser revisável em uma passada de revisão, indicando abordagem mantível e sem overengineering.

## Assumptions

- A lib ngx-smz-ui não possui suíte de testes automatizados; a validação de preservação de comportamento é feita via build da lib, build e execução do app **demos**, e revisão de código (conforme constituição do projeto).
- O report de referência é o contido em `eslint-report.txt` (projeto ngx-smz-ui); o plano cobre todos os arquivos e regras ali listados.
- A configuração do ESLint do projeto permanece a mesma; não se trata de relaxar regras para zerar o report, e sim de adequar o código.
- Tipos e interfaces já existentes na lib ou no Angular/TypeScript podem ser reutilizados para substituir `any` onde fizer sentido; criação de tipos novos deve ser mínima e justificada.
- O foco é apenas no pacote/source do ngx-smz-ui; outros projetos do monorepo podem ter seu próprio plano de lint posteriormente.
- **Fora do escopo para validação**: os projetos de demo **overview** e **playground** não são usados para verificar se a lib continua funcionando; apenas o projeto **demos** é o referência.
