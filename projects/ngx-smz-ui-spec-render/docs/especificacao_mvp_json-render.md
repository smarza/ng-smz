# Especificação do MVP — `@ngx-smz/ui-spec-render`

> **Histórico (2026-03-26)** — Documento de arquivo do MVP inicial. O protocolo normativo e o formato de intercâmbio atuais estão em [`json-render-documentation.md`](./json-render-documentation.md). Não use este ficheiro como fonte de requisitos correntes sem cruzar com essa documentação.

## 1. Visão geral

O objetivo deste MVP é criar uma primeira implementação funcional do pacote `@ngx-smz/ui-spec-render`, capaz de receber um spec declarativo baseado no ecossistema `json-render` e renderizar uma interface real em Angular usando `ngx-smz/core` como camada principal de abstração visual e comportamental.

Este MVP não tem como objetivo construir um runtime genérico completo de Generative UI, nem competir com o ecossistema inteiro do `json-render`. O foco é validar a arquitetura, o fluxo de ponta a ponta e a aderência ao stack atual da lib.

A primeira prova de valor será o caso de uso de uma **página de login** gerada a partir de um spec declarativo.

---

## 2. Objetivo do MVP

### Objetivo principal

Permitir que um desenvolvedor renderize uma tela de login declarativa usando um spec JSON e um renderer Angular/SMZ, sem escrever manualmente o template HTML da tela.

### Objetivos secundários

- Validar o `json-render` como padrão-base para Generative UI dentro do ecossistema `ngx-smz`.
- Validar uma arquitetura em que:
  - o spec é declarativo;
  - a renderização acontece em Angular;
  - a implementação visual real é feita via `ngx-smz/core`;
  - PrimeNG permanece encapsulado dentro da lib e não aparece como contrato público do renderer.
- Definir um caminho evolutivo para suportar outros cenários além de login no futuro.
- Criar um contrato inicial simples, estável e testável para o pacote.

---

## 3. Decisões arquiteturais

## 3.1. Standard adotado

O padrão-base adotado para este MVP será o **json-render**.

O OpenUI fica explicitamente fora do escopo do MVP atual.

### Decisão
- O MVP não deve depender de OpenUI.
- O MVP não deve ter adaptadores de OpenUI.
- O MVP deve ser pensado como o primeiro passo de uma implementação `json-render`-oriented para `ngx-smz/core`.

---

## 3.2. Camada de renderização

A renderização final deve acontecer **sempre através de `ngx-smz/core`**.

### Decisão
- O pacote **não renderiza direto para PrimeNG**.
- O pacote **não renderiza direto para componentes HTML arbitrários**, exceto quando necessário para o próprio host estrutural do renderer.
- PrimeNG é detalhe interno da implementação do `ngx-smz/core`.

---

## 3.3. Escopo do pacote

Neste MVP será criado **um único pacote**:

- `@ngx-smz/ui-spec-render`

### Decisão
Neste primeiro momento, **não** separar em:
- `@ngx-smz/ui-spec-render-core`
- `@ngx-smz/ui-spec-render-angular`

A separação só deve acontecer no futuro se o escopo realmente justificar.

---

## 3.4. Contrato interno

Mesmo usando `json-render` como referência conceitual, o pacote deve operar internamente com um **schema próprio SMZ**, pensado para refletir os componentes e builders disponíveis em `ngx-smz/core`.

### Decisão
O MVP **não** deve tentar suportar um schema genérico/universal de terceiros.
O MVP deve trabalhar com um spec SMZ declarativo e bem delimitado.

---

## 3.5. Caso de uso do MVP

O caso de uso oficial do MVP será:

**Renderizar uma página de login simples e funcional**

Essa tela deve conter:

- container central
- card
- título e subtítulo
- campo de email
- campo de senha
- checkbox "remember me"
- botão principal de submit
- link secundário "forgot password"

---

## 4. Não objetivos do MVP

Os itens abaixo estão explicitamente fora do escopo do MVP:

- tabelas
- dialogs
- wizard/steps
- formulários multi-step
- datasource remoto
- async select options
- conditional rendering complexo
- expressões dinâmicas avançadas
- watchers
- streaming incremental
- integração direta com LLM
- playground próprio com prompt
- import de OpenUI
- import automático de specs vindos do playground do `json-render`
- schema builder visual
- composição de layouts complexos
- theming avançado
- suporte genérico a qualquer tipo de formulário
- suporte a catálogo arbitrário/extensível pelo consumidor externo
- renderização SSR/Universal
- persistência automática de estado
- integração com autenticação real
- validações assíncronas
- social login, MFA, captcha, registro e recuperação real de senha

---

## 5. Resultado esperado

Ao final do MVP, deve ser possível:

1. declarar um spec JSON compatível com o schema SMZ do login;
2. passar esse spec para um componente renderer Angular;
3. ver a tela de login renderizada corretamente;
4. preencher os campos;
5. validar os campos com Reactive Forms;
6. disparar ações quando o usuário clicar em submit ou em links de navegação;
7. receber no host da aplicação um evento estruturado com o resultado da ação.

---

## 6. Princípios de implementação

A implementação deve seguir estes princípios:

### 6.1. Simplicidade
O MVP deve priorizar código simples, legível e baixo risco.

### 6.2. Baixo acoplamento
O renderer não deve estar acoplado ao formato externo completo de bibliotecas terceiras.
O contrato central do MVP deve ser um schema SMZ próprio.

### 6.3. Extensibilidade
A solução deve permitir crescimento posterior sem reescrever a base, principalmente em:
- novos componentes;
- novos tipos de ação;
- novos casos de formulário;
- suporte futuro a importadores externos.

### 6.4. Segurança de tipo
Usar TypeScript de forma forte, com contratos claros para:
- spec;
- nós;
- props;
- eventos;
- ações;
- registry;
- contexto de renderização.

### 6.5. Angular-first
A integração com Angular deve ser idiomática:
- standalone components quando fizer sentido;
- Reactive Forms;
- Input/Output bem definidos;
- DI do Angular para registry/services.

---

## 7. Conceitos principais

## 7.1. Spec
O spec é a representação declarativa da UI a ser renderizada.

## 7.2. Node
Cada elemento da UI é representado como um nó.

## 7.3. Renderer
O renderer é o componente/serviço responsável por transformar o spec em UI executável em Angular/SMZ.

## 7.4. Registry
O registry resolve qual renderer específico deve ser usado para cada tipo de nó.

## 7.5. Action
Uma action representa uma intenção disparada a partir da UI, como submit ou navegação.

## 7.6. Render context
Objeto compartilhado entre renderers para acesso a:
- `FormGroup`
- dispatch de ações
- lookup de children
- utilitários comuns

---

## 8. Escopo funcional do MVP

## 8.1. Componentes suportados

O MVP deve suportar apenas os seguintes tipos de nó:

### Estrutura/layout
- `smz.page`
- `smz.centered-container`
- `smz.stack`

### Conteúdo/containers
- `smz.card`
- `smz.heading`
- `smz.text`

### Formulário
- `smz.form`
- `smz.field.email`
- `smz.field.password`
- `smz.field.checkbox`

### Ações
- `smz.button`
- `smz.link`

---

## 8.2. Cenário de tela suportado

A composição de referência será:

- página
  - container central
    - card
      - heading
      - form
        - email
        - password
        - checkbox remember me
        - submit button
        - forgot password link

---

## 8.3. Regras mínimas de validação

O MVP deve suportar as seguintes regras:

- `required`
- `email`
- `minLength`
- `maxLength`

No caso do login, o mínimo obrigatório é:
- email: `required` + `email`
- password: `required`

---

## 8.4. Ações suportadas

O MVP deve suportar apenas estas actions:

- `submit`
- `navigate`

### Semântica
- `submit`: envia o valor do formulário e seu estado de validação.
- `navigate`: informa ao host que o usuário pretende navegar para uma URL/rota.

O renderer **não** deve executar lógica de autenticação nem navegar sozinho por padrão.
Ele apenas emite o evento.
A aplicação host decide o que fazer.

---

## 9. Contrato do spec

## 9.1. Estrutura geral

O spec deve ter formato semelhante a este:

```json
{
  "version": "0.1.0",
  "root": {
    "id": "login-page",
    "type": "smz.page",
    "props": {
      "title": "Login"
    },
    "children": [
      {
        "id": "login-container",
        "type": "smz.centered-container",
        "children": [
          {
            "id": "login-card",
            "type": "smz.card",
            "props": {
              "variant": "default"
            },
            "children": [
              {
                "id": "login-heading",
                "type": "smz.heading",
                "props": {
                  "title": "Sign in",
                  "subtitle": "Access your account"
                }
              },
              {
                "id": "login-form",
                "type": "smz.form",
                "props": {
                  "formId": "login-form"
                },
                "children": [
                  {
                    "id": "email",
                    "type": "smz.field.email",
                    "props": {
                      "name": "email",
                      "label": "Email",
                      "placeholder": "you@example.com",
                      "validators": {
                        "required": true,
                        "email": true
                      }
                    }
                  },
                  {
                    "id": "password",
                    "type": "smz.field.password",
                    "props": {
                      "name": "password",
                      "label": "Password",
                      "placeholder": "Enter your password",
                      "validators": {
                        "required": true
                      }
                    }
                  },
                  {
                    "id": "rememberMe",
                    "type": "smz.field.checkbox",
                    "props": {
                      "name": "rememberMe",
                      "label": "Remember me",
                      "defaultValue": false
                    }
                  },
                  {
                    "id": "submit",
                    "type": "smz.button",
                    "props": {
                      "label": "Sign in",
                      "variant": "primary",
                      "action": {
                        "type": "submit",
                        "formId": "login-form"
                      }
                    }
                  },
                  {
                    "id": "forgot-password",
                    "type": "smz.link",
                    "props": {
                      "label": "Forgot password?",
                      "action": {
                        "type": "navigate",
                        "to": "/forgot-password"
                      }
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
}
```

---

## 9.2. Regras do schema

### Campos obrigatórios por nó

Cada nó deve possuir:

- `id`
- `type`

### Campos opcionais por nó

- `props`
- `children`

### Regras adicionais

- `id` deve ser único dentro do spec.
- `type` deve ser um tipo conhecido pelo registry.
- `children` só pode existir em nós que suportem composição.
- `props.name` é obrigatório para fields.
- `props.action` é obrigatório para nós acionáveis como `button` e `link`.

---

## 10. Modelo TypeScript proposto

### 10.1. Tipos principais

```typescript
export interface SmzJsonRenderSpec {
  version: string;
  root: SmzNode;
}

export interface SmzNode {
  id: string;
  type: SmzNodeType;
  props?: Record<string, unknown>;
  children?: SmzNode[];
}

export type SmzNodeType =
  | 'smz.page'
  | 'smz.centered-container'
  | 'smz.stack'
  | 'smz.card'
  | 'smz.heading'
  | 'smz.text'
  | 'smz.form'
  | 'smz.field.email'
  | 'smz.field.password'
  | 'smz.field.checkbox'
  | 'smz.button'
  | 'smz.link';
```

### 10.2. Tipos de action

```typescript
export type SmzActionDefinition =
  | SmzSubmitActionDefinition
  | SmzNavigateActionDefinition;

export interface SmzSubmitActionDefinition {
  type: 'submit';
  formId: string;
}

export interface SmzNavigateActionDefinition {
  type: 'navigate';
  to: string;
}
```

### 10.3. Evento emitido pelo renderer

```typescript
export type SmzRendererActionEvent =
  | SmzSubmitActionEvent
  | SmzNavigateActionEvent;

export interface SmzSubmitActionEvent {
  type: 'submit';
  formId: string;
  value: Record<string, unknown>;
  valid: boolean;
  touched: boolean;
  dirty: boolean;
}

export interface SmzNavigateActionEvent {
  type: 'navigate';
  to: string;
}
```

### 10.4. Validators declarativos

```typescript
export interface SmzValidatorsConfig {
  required?: boolean;
  email?: boolean;
  minLength?: number;
  maxLength?: number;
}
```

### 10.5. Props especializadas

É recomendado criar tipos específicos por componente, por exemplo:

```typescript
export interface SmzHeadingProps {
  title: string;
  subtitle?: string;
}

export interface SmzEmailFieldProps {
  name: string;
  label: string;
  placeholder?: string;
  validators?: SmzValidatorsConfig;
}

export interface SmzPasswordFieldProps {
  name: string;
  label: string;
  placeholder?: string;
  validators?: SmzValidatorsConfig;
}

export interface SmzCheckboxFieldProps {
  name: string;
  label: string;
  defaultValue?: boolean;
}

export interface SmzButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'link';
  action: SmzActionDefinition;
}

export interface SmzLinkProps {
  label: string;
  action: SmzNavigateActionDefinition;
}
```

---

## 11. API pública do pacote

### 11.1. Componente principal

O pacote deve expor um componente renderer principal.

**Nome sugerido:** `SmzJsonRendererComponent`

**API sugerida:**

```typescript
@Component({
  selector: 'smz-json-renderer',
  standalone: true
})
export class SmzJsonRendererComponent {
  @Input({ required: true }) spec!: SmzJsonRenderSpec;
  @Output() action = new EventEmitter<SmzRendererActionEvent>();
}
```

**Uso esperado:**

```html
<smz-json-renderer
  [spec]="loginSpec"
  (action)="onRendererAction($event)">
</smz-json-renderer>
```

### 11.2. Serviços públicos opcionais

| Serviço | Responsabilidade |
|--------|------------------|
| `SmzJsonRenderValidationService` | Validar o spec antes da renderização. |
| `SmzJsonRenderRegistry` | Resolver renderers por tipo de nó. |
| `SmzJsonRenderActionDispatcher` | Centralizar o dispatch das actions. |
| `SmzJsonRenderFormFactory` | Criar `FormGroup` a partir de nós de formulário. |

---

## 12. Arquitetura interna

### 12.1. Fluxo de execução

Fluxo esperado do renderer:

1. receber o spec via `@Input`;
2. validar estrutura mínima do spec;
3. montar contexto de renderização;
4. identificar o nó root;
5. renderizar recursivamente a árvore;
6. criar `FormGroup` ao encontrar `smz.form`;
7. associar campos ao formulário;
8. associar botões/links às actions;
9. emitir evento ao host quando uma action ocorrer.

### 12.2. Registry

O pacote deve usar um registry interno em vez de um grande `switch` espalhado pelo código.

**Interface sugerida:**

```typescript
export interface SmzNodeRenderer {
  supports(type: SmzNodeType): boolean;
  render(node: SmzNode, context: SmzRenderContext): unknown;
}
```

**Objetivo:**

- manter a arquitetura modular;
- facilitar evolução futura;
- permitir testes unitários isolados por renderer.

### 12.3. Render context

O contexto de renderização deve encapsular os dados compartilhados necessários.

**Interface sugerida:**

```typescript
export interface SmzRenderContext {
  forms: Map<string, FormGroup>;
  dispatchAction(event: SmzRendererActionEvent): void;
  getChildren(node: SmzNode): SmzNode[];
}
```

Pode ser expandido no futuro, mas o MVP deve manter esse contexto pequeno.

### 12.4. Form factory

A criação de formulários deve ser centralizada em uma factory própria.

**Responsabilidades:**

- criar `FormGroup`;
- criar `FormControl` a partir dos nodes;
- aplicar validators declarativos;
- popular valores default quando existirem.

**Regras:**

- somente nós dentro de `smz.form` participam do formulário;
- `smz.button` com `action.type = submit` deve associar-se ao `formId`;
- se o `formId` não existir, o renderer deve falhar de forma controlada.

---

## 13. Mapeamento funcional para ngx-smz/core

A implementação do renderer deve usar `ngx-smz/core` como camada de UI.

### Exemplo de intenção de mapeamento

| Tipo de nó | Mapeamento |
|------------|------------|
| `smz.page` | container/page wrapper da lib |
| `smz.centered-container` | layout centralizado vertical/horizontal |
| `smz.card` | card da lib |
| `smz.heading` | header/título/subtítulo da lib |
| `smz.form` | estrutura de formulário da lib + `FormGroup` |
| `smz.field.email` | input da lib configurado como email |
| `smz.field.password` | input da lib configurado como password |
| `smz.field.checkbox` | checkbox da lib |
| `smz.button` | button da lib |
| `smz.link` | link/action secondary da lib |

### Regra importante

Se `ngx-smz/core` já possui builders reutilizáveis para algum desses elementos, o MVP deve preferir usar esses builders em vez de criar um fluxo paralelo desnecessário.

---

## 14. Estratégia de validação do spec

### 14.1. Validação mínima obrigatória

Antes de renderizar, o pacote deve validar:

- existência do objeto `spec`;
- existência de `spec.root`;
- presença de `id` e `type` em todos os nós;
- unicidade de `id`;
- nós com `type` conhecido;
- coerência de props obrigatórias por tipo;
- coerência de action por tipo;
- coerência de `formId` em submit.

### 14.2. Comportamento em caso de erro

Para o MVP, em caso de spec inválido:

- deve haver erro claro e previsível;
- a falha não deve gerar comportamento silencioso difícil de diagnosticar;
- erros devem ser úteis para o dev.

**Abordagem recomendada:** criar erros específicos, por exemplo:

- `SmzSpecValidationError`
- `SmzUnknownNodeTypeError`
- `SmzMissingRequiredPropError`
- `SmzFormNotFoundError`

---

## 15. Comportamento esperado por componente

### 15.1. `smz.page`

- funciona como root visual;
- pode aceitar props leves como `title`;
- renderiza seus `children`.

### 15.2. `smz.centered-container`

- centraliza conteúdo na tela;
- deve ser útil para tela de login;
- renderiza seus `children`.

### 15.3. `smz.stack`

- organiza `children` verticalmente;
- pode ser usado internamente mesmo que o login simples não precise inicialmente.

### 15.4. `smz.card`

- renderiza um card/container visual;
- aceita `children`.

### 15.5. `smz.heading`

- renderiza título;
- opcionalmente subtítulo.

### 15.6. `smz.form`

- cria/associa um `FormGroup`;
- renderiza `children` relacionados ao formulário.

### 15.7. `smz.field.email`

- cria `FormControl`;
- usa tipo email;
- aplica validators.

### 15.8. `smz.field.password`

- cria `FormControl`;
- usa tipo password;
- aplica validators.

### 15.9. `smz.field.checkbox`

- cria `FormControl<boolean>`;
- suporta `defaultValue`.

### 15.10. `smz.button`

- renderiza botão;
- dispara action;
- em caso de submit, deve usar o estado do formulário associado.

### 15.11. `smz.link`

- renderiza link/action secundária;
- emite action de navegação.

---

## 16. Layout e UX do MVP

A UI não precisa ser sofisticada, mas deve ser coerente e utilizável.

### Expectativas mínimas

- card centralizado em viewport;
- espaçamento consistente;
- labels claras;
- inputs organizados verticalmente;
- feedback básico de validação;
- botão principal visualmente destacado;
- link secundário visível.

### Observação

O foco do MVP é provar arquitetura e fluxo declarativo, não design pixel-perfect.

---

## 17. Estratégia de ações

### 17.1. Sem side-effects implícitos

O renderer **não** deve:

- chamar API;
- navegar sozinho;
- autenticar usuário;
- manipular session storage;
- conhecer regras de negócio da aplicação.

### 17.2. Responsabilidade do host

O host da aplicação decide o que fazer com o evento emitido.

**Exemplo:** ao receber:

```json
{
  "type": "submit",
  "formId": "login-form",
  "value": {
    "email": "john@doe.com",
    "password": "123",
    "rememberMe": true
  },
  "valid": true,
  "touched": true,
  "dirty": true
}
```

o host decide se vai:

- chamar serviço de login;
- navegar;
- mostrar toast;
- etc.

---

## 18. Estratégia de Reactive Forms

O MVP deve usar Reactive Forms, não template-driven forms.

### Regras

- um `smz.form` resulta em um `FormGroup`;
- os field nodes viram `FormControl`s;
- submit deve considerar o `FormGroup` correspondente;
- o renderer pode marcar o formulário como touched no submit inválido.

### Comportamento recomendado

Se clicar no botão submit e o form estiver inválido:

- marcar todos os controls como `touched`;
- emitir evento com `valid: false`;
- permitir que o host decida o que fazer.

---

## 19. Testes obrigatórios

### 19.1. Testes unitários

Deve haver testes unitários para:

- validação do spec;
- criação do `FormGroup`;
- mapeamento de validators;
- dispatch de action de submit;
- dispatch de action de navigate;
- erro quando `formId` não existe;
- erro quando `type` não é suportado;
- comportamento de `defaultValue` no checkbox.

### 19.2. Testes de integração/componentes

Deve haver testes de integração para:

- renderização da tela de login a partir de spec;
- preenchimento dos campos;
- submit com formulário válido;
- submit com formulário inválido;
- clique no link "forgot password".

### 19.3. Demo/manual validation

Deve existir uma demo simples ou página interna de teste que:

- carrega um spec estático de login;
- renderiza a tela;
- loga os eventos de action em tela ou console.

---

## 20. Estrutura sugerida de arquivos

A estrutura exata pode ser adaptada ao monorepo existente, mas a organização lógica deve ser algo próximo disto:

```text
libs/
  ngx-smz/
    json-render/
      src/
        lib/
          components/
            smz-json-renderer.component.ts
          models/
            smz-json-render-spec.ts
            smz-node.ts
            smz-actions.ts
            smz-validators.ts
          renderers/
            smz-node-renderer.ts
            smz-page.renderer.ts
            smz-card.renderer.ts
            smz-heading.renderer.ts
            smz-form.renderer.ts
            smz-email-field.renderer.ts
            smz-password-field.renderer.ts
            smz-checkbox-field.renderer.ts
            smz-button.renderer.ts
            smz-link.renderer.ts
          services/
            smz-json-render-registry.service.ts
            smz-json-render-validation.service.ts
            smz-json-render-form-factory.service.ts
            smz-json-render-action-dispatcher.service.ts
          errors/
            smz-spec-validation.error.ts
            smz-unknown-node-type.error.ts
            smz-missing-required-prop.error.ts
            smz-form-not-found.error.ts
          testing/
            login.spec.fixture.ts
          public-api.ts
```

---

## 21. Critérios de aceite do MVP

O MVP será considerado concluído quando todos os critérios abaixo forem atendidos:

### Funcionais

- é possível passar um spec de login para o renderer;
- a tela de login é renderizada corretamente;
- email e senha possuem validação;
- checkbox possui valor default funcional;
- botão de submit emite evento com payload completo;
- link de navegação emite evento correto.

### Técnicos

- o renderer usa Angular + `ngx-smz/core`;
- o renderer não expõe PrimeNG como contrato público;
- existe validação de spec;
- existe suíte mínima de testes;
- a arquitetura está preparada para crescimento.

### Documentação

- existe ao menos um exemplo documentado de spec de login;
- a API pública do componente está clara.

---

## 22. Roadmap pós-MVP

Os itens abaixo ficam como evolução natural após o MVP:

### Fase 2

- `smz.field.text`
- `smz.field.select`
- `smz.field.textarea`
- `smz.field.date`
- mensagens de erro por campo mais ricas
- layout actions/footer mais explícito
- suporte a forms não-login

### Fase 3

- conditional rendering simples
- ações customizadas
- catálogo expansível
- suporte a import externo
- spec builder utilities
- integração real com `@json-render/core` em nível mais profundo, se necessário

### Fase 4

- tabelas
- dialogs
- steps
- schemas mais complexos
- runtime declarativo avançado
- streaming/LLM-driven generation

---

## 23. Riscos e mitigação

### 23.1. Risco: superengenharia cedo demais

**Mitigação:** manter o escopo estrito em login e poucos node types.

### 23.2. Risco: acoplar direto em PrimeNG

**Mitigação:** obrigar a implementação a passar por `ngx-smz/core`.

### 23.3. Risco: criar um schema genérico demais

**Mitigação:** usar schema SMZ próprio e pequeno.

### 23.4. Risco: action engine complexa no MVP

**Mitigação:** limitar actions a submit e navigate.

### 23.5. Risco: dificuldade de evolução

**Mitigação:** usar registry modular por node type.

---

## 24. Decisão final resumida

Este MVP deve implementar um `@ngx-smz/ui-spec-render` com as seguintes características:

- baseado conceitualmente em json-render;
- independente de OpenUI;
- Angular-first;
- usando `ngx-smz/core` como camada oficial de UI;
- com schema SMZ próprio;
- focado exclusivamente no caso de uso de login;
- com Reactive Forms;
- com actions simples;
- com arquitetura modular e extensível.

---

## 25. Especificação final do MVP em uma frase

Construir um renderer Angular chamado `@ngx-smz/ui-spec-render` que receba um spec declarativo SMZ, renderize uma página de login usando `ngx-smz/core`, valide o formulário com Reactive Forms e emita eventos de ação estruturados para a aplicação host.

