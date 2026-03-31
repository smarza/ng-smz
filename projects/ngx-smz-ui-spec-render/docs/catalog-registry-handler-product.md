# Catálogo, registry e handlers — visão de produto (stack SMZ / json-render)

Este documento regista o desenho alvo alinhado à documentação conceptual do **json-render** (ações no catálogo, registry de implementações, handlers no runtime) e lista, **por tópico**, o que falta implementar para um **produto final completo**.

**Premissa:** não há obrigação de compatibilidade com formatos legados — a biblioteca ainda não foi lançada; podemos evoluir o protocolo e quebrar shapes antigos se o contrato for atualizado de forma explícita.

### Rastreio incremental (Spec Kit / backlog vivo)

Use **este ficheiro** para acompanhar o que falta e o que já está feito no eixo **catálogo, registry, handlers, validação de actions, eventos do host, E2E e demos** (§5–§8). Marque `- [x]` quando o item estiver **integrado no repositório** (idealmente com testes). Peça ao Spec Kit **incrementos pequenos** e atualize as caixas no **mesmo PR** que entrega a feature.

**Documento irmão:** [json-render-protocol-coverage-gap.md](./json-render-protocol-coverage-gap.md) cobre o outro eixo — **kinds do protocolo**, `SmzControlType`, módulos `@ngx-smz/core`, PrimeNG, layouts. Os dois em conjunto fecham o mapa “UI declarativa + ações + lacunas de plataforma”.

### Política de actions (SMZ)

- **Preferir `dispatch`** para a maior parte dos efeitos colaterais na aplicação Angular: comandos NGXS, refresh de listas, carregamentos que já passam por **store + effects** (HTTP fica nos effects, não obrigatoriamente na spec).
- **`apiCall`** fica como ação de catálogo para **HTTP direto desde a spec** quando fizer sentido (integrações sem passar pela store, protótipos, ferramentas internas). Não é o caminho por omissão se já tiveres NGXS modelado.

---

## 1. Resumo executivo

| Conceito json-render | Significado |
|----------------------|-------------|
| **Catálogo** | Contrato versionado: quais **componentes** (kinds) e **ações** existem, com **schema de props** e **params** por ação. |
| **Spec** | Documento JSON (`root` + `elements`) que **instancia** UI e referencia ações **por nome** + `params` válidos face ao catálogo. |
| **Registry** | Na aplicação: mapeamento **ação nomeada → implementação** (HTTP, router, comandos NGXS, etc.). |
| **Handler** | Função que executa o efeito colateral; recebe contexto (payload do form, `params`, ambiente). |

No stack (**@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**), a **UI** segue kinds de protocolo; **ações** passam a ser **só** o modelo json-render de **nome de catálogo + `params`** (Spec Kit `236`, **FR-003** — sem wire paralelo `type: 'submit' | 'navigate'`). Completar o produto exige **catálogo de ações**, **validação de params**, **eventos de host** com `actionName` + contexto de form, e **registry** como API de primeira classe (ou padrão documentado).

---

## 2. Alinhamento com a documentação json-render (referência interna)

No ficheiro [json-render-documentation.md](./json-render-documentation.md):

- Ações são **definidas no catálogo** (ex.: **`dispatch`** (NGXS), `navigate`, `apiCall` com `endpoint` + `method`, `submit_form` com `formId`).
- O **renderer** dispara execução; a ligação concreta a HTTP/navegação é **handlers + registry**, não necessariamente URLs soltas na spec.
- Schema é **agnóstico**; catálogo + validação fecham o vocabulário.

Lista fechada alvo para o produto SMZ (incl. `setState`, `validateForm`, extensões NGXS): ver **[§5.12](#512-actions-suportadas-no-catálogo-produto-final)**.

Este documento assume que o produto SMZ **reutiliza essa separação de responsabilidades**, adaptada a Angular + SMZ forms.

---

## 3. Arquitetura alvo (fluxo)

```mermaid
flowchart TB
  subgraph contract["Contrato publicado"]
    CAT["Catálogo versionado\n(components + actions + schemas)"]
  end

  subgraph spec_layer["Spec"]
    DOC["JSON flat: root + elements + state"]
  end

  subgraph packages["Pacotes"]
    VAL["@ngx-smz/ui-spec — validação contra catálogo"]
    REN["@ngx-smz/ui-spec-render — árvore + eventos"]
    HOST["@ngx-smz/ui-spec-host — renderer + canal host"]
  end

  subgraph app["Aplicação"]
    REG["Registry: actionName → handler"]
    H["Handlers: HttpClient, Router, store…"]
  end

  CAT --> VAL
  DOC --> VAL
  VAL -->|válido| REN
  REN --> HOST
  HOST -->|action / stateBindingChange| REG
  REG --> H
```

---

## 4. Baseline de código vs alvo (Spec Kit 236)

**Alvo (contrato v1, greenfield):** em botões/links, **`action`** na spec é **apenas** `action: { name, params }` com `name` registado no catálogo (`submit_form`, `navigate`, `dispatch`, …). O host expõe **`actionName` + `params`** (+ contexto de formulário quando aplicável). **Não** há formato legado paralelo no wire da spec.

**Estado do repositório (Speckit 236 — US2):** o host emite **`SmzRendererActionEvent`** com **`actionName` + `params`** (+ **`formContext`** para **`submit_form`**; **`navigate`** inclui **`destination`** resolvido a partir de **`params.to`** / **`params.url`**). O wire da spec permanece **`action: { name, params }` apenas** (**FR-003**).

- **Kinds de UI** de protocolo (`Page`, `Card`, `Form`, `Input`, …) com normalização para árvore interna.
- **`$bindState` / `stateBindingChange`** para patches de estado no host (com debounce e FormGroup live do SMZ).
- **Validação** de spec alinhada ao protocolo; em curso: **catálogo de ações** + validação de `params` por nome (**US1** / fase foundational no speckit).

---

## 5. Tópicos e recursos para produto final

Cada secção lista o que entra num **produto completo** nesse tema. Itens podem ser entregues em fases; a lista pretende ser **exaustiva** para planeamento.

### 5.1 Modelo de ação na spec (protocolo)

**Objetivo:** ações **nomeadas** com `params` tipados (como no json-render), **unicamente** via catálogo — **sem** `type: 'submit' | 'navigate'` como formato de wire.

Recursos:

- [ ] Shape canónico único: `action: { name: string, params?: Record<string, unknown> }` (aliases de nome/params definidos no catálogo, não segundo discriminant paralelo).
- [ ] Regras de composição com **Form** (quais ações exigem `formId`, quais recebem `value` no evento).
- [ ] Suporte a **múltiplas ações** no mesmo ecrã (vários botões, vários `formId`).
- [ ] **Metadados opcionais** para o host (ex.: `operationId`, `intent`, `idempotencyKey`) sempre como parte do schema do catálogo, não chaves livres sem validação.
- [ ] Documentação de exemplos (login, wizard, submit + download).

---

### 5.2 Catálogo versionado

**Objetivo:** um único sítio que define o que é “válido” para IA e para CI.

Recursos:

- [ ] Formato do catálogo (JSON Schema, Zod serializado, ou pacote TS gerado).
- [ ] **Versionamento** (`catalogId` + `catalogVersion` ou semver).
- [ ] Entradas **components** alinhadas aos kinds SMZ + props permitidas.
- [ ] Entradas **actions** com schema de `params` por nome (`dispatch`, `submit_form`, `navigate`, `apiCall`, … — ver [§5.12](#512-actions-suportadas-no-catálogo-produto-final)).
- [ ] Política de **extensão** (como adicionar ações só na app sem fork do pacote base).
- [ ] Publicação do catálogo como artefacto (npm, bundle na app, ou URL assinada).

---

### 5.3 Validação (`@ngx-smz/ui-spec`)

**Objetivo:** toda spec inválida falha antes de render, com issues acionáveis.

**Entrada:** `validateUiSpecification(spec, options?)` em `@ngx-smz/ui-spec` (`public-api`). Sem **`options.catalog`**, o validador aplica o **protocolo json-render** (root/`elements`, kinds do protocolo, forma de `props.action`, `submit_form` ↔ `formId`, expressões). Com **`options.catalog`** (`catalogId`, `catalogVersion`, `actions`, opcional `allowedElementKinds`), aplicam-se também **nome de ação no catálogo**, **params obrigatórios** por ação e **allowlist de kinds** quando definida.

**`props.action` (wire único):** apenas `{ name, params? }` (**FR-003**). Não usar `type: 'submit' | 'navigate'` nem outras chaves em `action`. **`props.action` só em elementos de protocolo `Button` e `Link`**; noutros kinds → código `UNSUPPORTED_ACTION_ON_ELEMENT`.

**Códigos estáveis (subset):** `UNKNOWN_ACTION`, `ACTION_PARAMS`, `UNKNOWN_CATALOG_KIND`, `INVALID_ACTION_WIRE_SHAPE`, `UNSUPPORTED_ACTION_ON_ELEMENT`, `FORM_NOT_FOUND`, mais códigos estruturais do protocolo (`UNSUPPORTED_ELEMENT_KIND`, `INVALID_SPEC_SHAPE`, `INVALID_EXPRESSION`, …). Ver constante **`UiSpecificationValidationIssueCode`** no pacote.

**Testes:** matriz Vitest primária em `projects/ngx-smz-ui-spec/src/lib/validation/validate-catalog-actions.spec.ts` (comentário SC-003); overflow em `negative-validation.spec.ts`.

Recursos adicionais (roadmap):

- [ ] Validação de **props** por kind além das regras de `action` (schema por componente no catálogo).
- [ ] Validação de expressões **`$state` / `$bindState` / `$item`** contra paths e tipos esperados (onde aplicável) além das regras atuais.

---

### 5.4 Tipos de eventos e canal host (`@ngx-smz/ui-spec-render` + host)

**Objetivo:** o host recebe um evento rico o suficiente para o registry sem reinterpretar a spec.

Recursos:

- [ ] Evento unificado ou família de eventos: incluir **`actionName`**, **`params`**, **contexto de form** (`formId`, `value`, `valid`, `validationErrors`) quando aplicável.
- [ ] Evento de **navegação** com `to` + opcionalmente params de catálogo.
- [ ] **Metadados de origem** (opcional): `nodeId` do botão, `specVersion`).
- [ ] Contrato estável exportado no `public-api` e documentado em [host-integration.md](../../ngx-smz-ui-spec-host/docs/host-integration.md).
- [ ] Garantias de **ordem** (ex.: submit após validação) e interação com `updateOn` / debounce de state binding.

---

### 5.5 Mapeamento no renderer (protocolo → árvore SMZ)

**Objetivo:** preservar `name` + `params` até ao clique.

Recursos:

- [ ] `mapButton` / nós relevantes a passarem `action` completo para nós SMZ.
- [ ] Alinhamento com **smz-form-group** (submit lê `FormGroup` live).
- [ ] Testes de integração renderer → evento emitido com payload completo.

---

### 5.6 Registry e handlers na aplicação

**Objetivo:** padrão de produto para “o que fazer” quando `action` dispara.

Recursos:

- [ ] API de registry: registo por `name`, injeção de dependências, **prioridade** se múltiplos handlers (ou um único mapa).
- [ ] **Resolução de `operationId` / path** para URL real (ambiente, allowlist).
- [ ] Política de **segurança**: allowlist de hosts/paths, bloqueio de SSRF, validação de método HTTP.
- [ ] Integração com **HttpClient** (timeouts, retry, cancelamento), **Router**, **NGXS** / signals.
- [ ] Tratamento de **erro de servidor** (mapeamento para mensagens na spec ou `state`).

**Referência implementada (demo `ui-spec-demo`):** o registry (`declarative-action-handlers.service.ts`) aplica **allowlist** de método HTTP (`GET` / `POST`), **prefixos de origem** para URLs de `apiCall`, e **prefixos de caminho** para destinos `navigate`. Pedidos fora da política são **no-op** (sem rede, sem navegação), reduzindo risco de SSRF e de navegação arbitrária a partir de JSON não confiável.

---

### 5.7 Estado, bindings e submit (coerência)

**Objetivo:** `$bindState` + submit + catálogo a trabalharem juntos sem duplicar fontes de verdade.

Recursos:

- [ ] Regras claras: quando o host deve **aplicar patch** de `stateBindingChange` vs quando **só** submit envia à API.
- [ ] **Sincronização** opcional: após POST bem-sucedido, atualizar `state` / nova spec.
- [ ] **Reset** de form e dirty/touched após submit com sucesso (contrato com SMZ).

---

### 5.8 Ferramentas e DX

Recursos:

- [ ] **CLI** ou schematic para gerar skeleton de catálogo + registry.
- [ ] **Lint** de spec contra catálogo em CI (e opcionalmente no editor).
- [ ] **Snapshot** de spec válida por versão de catálogo.
- [ ] Ver secção [8. Demos isolados e cobertura E2E (TDD)](#8-demos-isolados-e-cobertura-e2e-tdd) para a matriz demo + Playwright obrigatória.

---

### 5.9 Documentação e IA

Recursos:

- [ ] Atualização de [json-render-documentation.md](./json-render-documentation.md) com secção **SMZ: catálogo e ações**.
- [ ] Skills Cursor / Copilot (spec + builder) alinhadas ao novo `action`.
- [ ] Exemplos de **catálogo mínimo** + **spec mínima** + **handler** no demo.

---

### 5.10 Observabilidade e operação

Recursos:

- [ ] **Logging** estruturado de ações (nome, params redigidos se sensíveis).
- [ ] **Métricas** (contagem de submits, falhas de validação, latência de handler).
- [ ] **Feature flags** para rollout de novas ações no catálogo.

---

### 5.11 Itens transversais de produto

Recursos:

- [ ] **i18n** de mensagens de validação e labels gerados por spec (se aplicável).
- [ ] **Acessibilidade** (ações com teclado, foco após erro de API).
- [ ] **A11y + testes** nos fluxos declarativos.
- [ ] **Governança**: quem pode publicar catálogo, assinatura de specs em ambientes regulados (opcional).

---

### 5.12 Actions suportadas no catálogo (produto final)

Esta secção fixa o **vocabulário de ações** que o produto pretende suportar (validação de spec, prompts de IA, registry e E2E). Baseia-se em [json-render-documentation.md](./json-render-documentation.md) (exemplos de catálogo, `on` / `watch`, `validateForm` / `submitForm`, `setState`) e completa com o que o stack SMZ precisa (**`dispatch` NGXS**, `navigate`, `submit_form`, exportação, etc.) **todos** como entradas de catálogo com `name` + `params`.

**Ordem de prioridade na app:** **`dispatch` primeiro** para comandos de domínio e refreshes; **`apiCall`** quando a spec dispara HTTP sem modelo NGXS (ver a secção **Rastreio incremental** no topo deste documento).

#### 5.12.1 Nomes canónicos vs documentação json-render “genérica”

| Nome canónico (catálogo SMZ v1) | Nomes ou variantes na doc json-render | Notas |
|---------------------------------|----------------------------------------|-------|
| **`dispatch`** | *(não aparece no excerpt genérico)* | **Ação SMZ de primeira classe:** `store.dispatch` + payload; preferida para a maior parte dos fluxos com NGXS. |
| `navigate` | `navigate` (params `url` nos exemplos TS) | O schema do catálogo deve aceitar **`url` ou `to`** como **alias documentados** nos `params` (ver validador). |
| `submit_form` | `submit_form` (Zod no exemplo de catálogo) | Ação de catálogo para submissão de formulário (`params` incl. `formId` conforme schema); **não** há `type: 'submit'` no wire da spec. |
| `apiCall` | `apiCall` | `endpoint`, `method`; uso **secundário** quando não quiseres passar pela store (ver política acima). |
| `export_data` | `export_data` | `format`: `csv` \| `pdf` \| `json` (como no exemplo da doc). |
| `setState` | `setState` | Mutação de estado em `watch` / encadeamentos; pode ser **primitivo do runtime** (handler interno) em vez de registo obrigatório na app. |
| `validateForm` | `validateForm` | Validação de formulário em lote; escreve resultado num `statePath`. |
| `submitForm` | `submitForm` (exemplo em cadeia com `validateForm`) | Na doc upstream usa **camelCase**; o produto pode **unificar** para `submit_form` apenas, ou aceitar **ambos** como alias no validador. |

Ações **puramente ilustrativas** na doc (`loadCities`, `validateDateRange`, `recalculateTotal`, `checkInventory`) são **padrões de domínio**: não fazem parte do núcleo fixo; são **ações nomeadas** registadas pela aplicação (mesmo mecanismo que **`dispatch`** ou `apiCall`, conforme o handler).

#### 5.12.2 Núcleo do catálogo (v1) — ordem e rastreio

Estas entradas devem existir no **catálogo de referência** (ou equivalente gerado), com **schema de `params`** + **semântica** documentada. A coluna **Implementado** é o teu controlo manual (marcar `[x]` quando existir no código + testes alinhados a §8 quando aplicável).

| # | Action | Params (mínimo conceptual) | Onde entra no produto | Implementado |
|---|--------|-----------------------------|------------------------|--------------|
| 1 | **`dispatch`** | Tipo/nome da ação NGXS + `payload` tipado (schema no catálogo) | §5.6 store, §8 handler NGXS, refresh de dados, comandos de domínio | [x] |
| 2 | `navigate` | Destino (`url`/`to`), opcional query/fragment se o schema o permitir | §5.4 evento de navegação, §5.6 Router, §8 matriz E2E Router | [x] |
| 3 | `submit_form` | `formId` (+ metadados opcionais acordados no catálogo) | §5.1, §5.4 payload de form, §5.7, §8 matriz `submit_form` | [x] |
| 4 | `apiCall` | `endpoint`, `method`; extensível para body, headers, `operationId` | §5.6 HttpClient direto, allowlist, §8 handler HTTP | [x] |
| 5 | `export_data` | `format` (`csv` \| `pdf` \| `json`) | Exportação; alinhamento com doc json-render | [x] |
| 6 | `setState` | `statePath`, `value` | Watchers em cascata, reset de campo (ex.: doc `city`/`country`) | [x] |
| 7 | `validateForm` | `statePath` (resultado `{ valid: boolean }` ou equivalente) | §5.3 validação, §5.7 coerência com submit | [x] |
| 8 | `submitForm` | Alias / cadeia com `validateForm` | Encadeamento na doc upstream; alinhar com `submit_form` | [x] |

**Extensão de aplicação:** qualquer outro `name` (ex.: `loadCities`) é válido se **constar no catálogo** da app e tiver handler no registry (§5.2 política de extensão).

#### 5.12.3 Opcional (stack SMZ / produto)

| # | Action | Params (mínimo conceptual) | Motivo | Implementado |
|---|--------|-----------------------------|--------|----------------|
| O1 | `log_event` / `analytics` | Nome do evento + payload não sensível | §5.10 só se quiseres telemetria declarativa na spec | [x] **Excluído** no demo/registry de referência v1: sem linha dedicada em §8.2; telemetria fica em código de aplicação ou handler opcional registado pela app (**FR-017** — sem estado “talvez depois”). |

**UI declarativa avançada (diálogo, drawer):** a doc json-render não fixa nomes para “abrir modal”. O produto pode:

- **Opção A:** modelar só com `setState` + visibilidade (`$cond`/state); ou  
- **Opção B:** acrescentar `open_dialog` / `close_dialog` ao catálogo SMZ quando a spec precisar de intenção explícita.

Isto deve ser decidido **antes** de congelar a v1 do catálogo (ver [json-render-protocol-coverage-gap.md](./json-render-protocol-coverage-gap.md) — `Dialog`/`Drawer`).

#### 5.12.4 O que *não* é action de catálogo

| Mecanismo | Motivo |
|-----------|--------|
| `stateBindingChange` (evento do host) | Sincronização `$bindState` ↔ estado; não é disparo por `action` nomeada. |
| `$computed` / funções do catálogo | Funções de validação/transformação, não “actions” de utilizador. |
| `watch` | Campo de elemento que **invoca** actions já listadas; não é um tipo de action novo. |

#### 5.12.5 Verificação cruzada: features do documento → actions necessárias

| Feature / secção neste doc | Actions cobertas | Risco de lacuna |
|----------------------------|------------------|-----------------|
| Catálogo versionado + validação (§5.2–5.3) | Todas as actions referenciadas na spec devem existir no catálogo | Nenhuma action em falta se o núcleo estiver completo. |
| Evento rico no host (§5.4) | `actionName` + `params` para qualquer entrada do §5.12.2 (e opcional §5.12.3) | Garantir que `setState` / `validateForm` propagam contexto se forem runtime internos. |
| Registry HTTP (§5.6, §8) | Preferir **`dispatch`** → effect NGXS; `apiCall` quando HTTP direto da spec | OK; política explícita no topo deste doc. |
| Registry Router (§5.6, §8) | `navigate` | OK. |
| Registry NGXS (§5.6, §8) | **`dispatch`** (primeira classe no §5.12.2) | Catálogo de referência deve listar `dispatch` antes de `apiCall`. |
| `watch` / selects em cascata (doc json-render) | `setState` + **`dispatch`** ou domínio (`loadCities`) | OK se `watch` estiver no renderer e o registry tratar a ação. |
| Submit + validação em lote (doc) | `validateForm` + `submit_form` / `submitForm` | Unificar naming e testes E2E. |
| Exportação (demo / produto) | `export_data` | OK. |
| Observabilidade (§5.10) | Opcional `log_event` | Lacuna só se quiser **action** em spec; caso contrário só código no handler. |

**Conclusão:** o núcleo inclui **`dispatch`** (prioridade SMZ), depois `navigate`, `submit_form`, `apiCall`, `export_data`, `setState`, `validateForm`, `submitForm`/`submit_form`, mais extensões de domínio. A doc json-render genérica não lista `dispatch`; o catálogo SMZ **deve** listá-lo. Decisões em aberto: **alias `submitForm` ↔ `submit_form`**, **params `navigate` (`url` vs `to`)**, e se **diálogo** fica só por estado ou **actions dedicadas**.

---

## 6. Critério de “produto final completo”

Considera-se o tema **fechado** para v1 de produto quando:

1. Existe **catálogo versionado** + **validação** obrigatória na pipeline.
2. **Specs** podem referenciar **ações nomeadas** com `params` validados.
3. O **host** expõe eventos com informação suficiente e um **registry** documentado cobre HTTP, navegação e comandos de domínio.
4. **Documentação** + **exemplos** + **testes E2E** cobrem o happy path e falhas de validação.
5. **Segurança** (allowlist, sem execução arbitrária a partir de JSON não confiável) está documentada e aplicada nos handlers de referência.
6. Cumpre a secção **[8. Demos isolados e cobertura E2E (TDD)](#8-demos-isolados-e-cobertura-e2e-tdd)**: demos e Playwright alinhados à matriz de superfícies (componentes, ações, handlers).

---

## 7. Referências cruzadas

- [json-render-documentation.md](./json-render-documentation.md) — conceptual json-render.
- [§5.12 Actions suportadas no catálogo (produto final)](#512-actions-suportadas-no-catálogo-produto-final) — vocabulário canónico de actions + verificação contra features.
- [json-render-protocol-coverage-gap.md](./json-render-protocol-coverage-gap.md) — lacunas: kinds atuais vs `@ngx-smz/core`, formulários, PrimeNG, layouts.
- [host-integration.md](../../ngx-smz-ui-spec-host/docs/host-integration.md) — integração no host (`action` nomeadas, `stateBindingChange`).
- Especificação de projeto / US: `specs/230-ui-spec-ui-render/` (se aplicável).

---

## 8. Demos isolados e cobertura E2E (TDD)

**Requisito de arquitetura:** tudo o que é **mapeável** no registry e exposto ao utilizador através da spec — **componentes** (kinds do catálogo), **tipos de ação**, **handlers** (HTTP, `Router`, comandos NGXS, outros side-effects) — deve ter **demo dedicada** e **testes E2E** (Playwright) que validem o comportamento observável. O objetivo é **TDD saudável**: especificação executável por superfície, regressões detetadas no CI, e exemplos vivos para documentação.

### 8.1 Princípios

- **Um foco por demo:** cada demo trata de **uma** superfície (ou um conjunto mínimo coeso), evitando páginas “god demo” onde falhas se misturam.
- **E2E como contrato:** o ficheiro `e2e/*.spec.ts` é a prova de que o renderer + host + registry fazem o prometido no browser (não só unit tests em Vitest).
- **Ordem TDD recomendada:** onde fizer sentido, **escrever o E2E (ou um teste que falhe) antes** da implementação da feature; depois implementar até **verde**.
- **Estabilidade:** `data-testid` estáveis, `baseURL` e projeto Playwright já definidos em `playwright.config.ts` (ex.: `chromium-ui-spec-demo` para `demo/ui-spec-demo`).

### 8.2 Matriz mínima de cobertura (evoluir com o catálogo)

Cada linha deve ter **rota ou secção de demo** + **ficheiro E2E** quando a feature existir.

| Superfície | O que validar | Demo (alvo) | E2E (alvo) |
|------------|----------------|-------------|------------|
| **Kinds de UI** (ex.: `Page`, `Card`, `Form`, `Input`, `Checkbox`, `Button`, `Link`, …) | Render + interação mínima quando aplicável | Rotas ou tabs em `ui-spec-demo` | Um ou mais `.spec.ts` por área (smoke por kind crítico) |
| **Ação de catálogo `submit_form`** | Payload, `valid`, erros de validação | Formulário login (evoluir para `name`/`params` conforme §5.1) | `ui-spec-ui-render-actions.spec.ts` |
| **Ação de catálogo `navigate`** | Destino (`url` / `to` nos `params`) e navegação observável | Link forgot password | mesmo ficheiro |
| **`stateBindingChange`** | Patches após edição | Login com `$bindState` | `ui-spec-ui-render-state-binding.spec.ts` |
| **Handler HTTP** (registry → `HttpClient`) | GET/POST allowlisted (rede observável) | `/demos/registry-http` (`registry-http-demo`) | `e2e/ui-spec-registry-http.spec.ts` |
| **Handler Router** (registry → `Router`) | `navigateByUrl` para rota allowlisted | `/demos/registry-router` (`registry-router-demo`) | `e2e/ui-spec-registry-router.spec.ts` |
| **Handler dispatch** (NGXS-style `dispatch` → `Store.dispatch` na app) | `Store.dispatch` para `[UiSpecDemo] RegistryDispatch`; payload no action log | `/demos/registry-dispatch` (`registry-dispatch-demo`) | `e2e/ui-spec-registry-dispatch.spec.ts` |
| **`export_data`** | Download de ficheiro (formato allowlisted no handler de referência) | `/demos/registry-export` (`registry-export-demo`) | `e2e/ui-spec-registry-export.spec.ts` |
| **`setState`** | Merge de `statePath` + `value` no `spec.state` do host de demo | `/demos/registry-set-state` (`registry-set-state-demo`) | `e2e/ui-spec-registry-set-state.spec.ts` |
| **`validateForm` + `submit_form` (cadeia)** | `validateForm` via `on.press` + patch de estado; `submit_form` com `afterValidateStatePath` | `/demos/registry-validate-form` (`registry-validate-form-demo`) | `e2e/ui-spec-registry-validate-form.spec.ts` |
| **`log_event` / `analytics` (opcional)** | Ver **§5.12.3 O1** — excluído no registry de referência v1 | — | — |

*Novas linhas de handler ou ações §5.12 seguem o mesmo critério: **demo isolada** + **E2E** antes de considerar a superfície fechada.*

### 8.3 Convenções de repositório

- [ ] **Localização E2E:** `e2e/` na raiz do monorepo; `testMatch` por projeto em `playwright.config.ts`.
- [ ] **Nomes:** `e2e/<domínio>-<superfície>.spec.ts` (ex.: `ui-spec-registry-http.spec.ts`).
- [ ] **CI:** `pnpm run e2e:ci` (ou equivalente) executa **todos** os E2E relevantes; falha de E2E = merge bloqueado.
- [ ] **Documentação:** cada nova demo referenciada neste documento ou em README curto da pasta `demo/ui-spec-demo`.

### 8.4 Checklist de completude (TDD / produto)

- [ ] Cada **kind** de componente de protocolo **prioritário** tem smoke em demo + E2E (ou justificativa escrita se for só presentacional e coberto por outro teste).
- [ ] Cada **tipo de `action`** suportado pelo host tem pelo menos **um** cenário E2E (sucesso; falha opcional mas desejável).
- [ ] Cada **família de handler** no registry (HTTP, Router, NGXS, …) tem **demo isolada** + **E2E** que assegura o efeito colateral (rede mockada, URL atual, estado da store, etc.).
- [ ] Nenhuma PR que introduza handler novo **sem** atualizar esta matriz ou o índice de demos.

---

*Última atualização: documento de trabalho para alinhamento de roadmap; revisar antes de release público da lib.*
