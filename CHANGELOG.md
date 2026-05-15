# Changelog — workspace ng-smz

Índice dos registos de alterações por pacote publicável e secção para o **resto do monorepo** (json-render / **ui-spec**, demos, tooling).

O formato segue [Keep a Changelog](https://keepachangelog.com) e [Semantic Versioning](https://semver.org).

## Onde documentar o quê

| Pacote | Ficheiro |
|--------|----------|
| **@ngx-smz/core** | [`projects/ngx-smz-ui/CHANGELOG.md`](projects/ngx-smz-ui/CHANGELOG.md) |
| **@ngx-smz/layout** | [`projects/ngx-smz-ui-layout/CHANGELOG.md`](projects/ngx-smz-ui-layout/CHANGELOG.md) |
| **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**, demos, CI, scripts | Secção **[Unreleased]** abaixo (e futuras secções versionadas neste ficheiro, se aplicável) |

Histórico antigo **antes desta divisão** (um único ficheiro, pesquisável): [`docs/CHANGELOG-legacy-unified.md`](docs/CHANGELOG-legacy-unified.md).

[Unreleased]

### Adicionado
- **`@ngx-smz/ui-spec-render`**: tipos e evento de pré-execução de ações de catálogo (**`SmzBeforeCatalogActionEvent`**, **`SmzBeforeCatalogActionMetadata`**) em **`json-render-events.types.ts`**, reexportados em **`public-api.ts`**, para observabilidade e **`cancelDefault()`** síncrono antes do handler por defeito.
- **`@ngx-smz/ui-spec-host`**: saída **`beforeCatalogAction`** em **`UiDeclarativeRendererComponent`**, fluxo de cancelamento pré-execução (**FR-003**), delegação de ações por defeito para registo em **`declarative-default-actions/`**, falha estruturada quando falta handler (**FR-006**), e paridade **Link**/**Button** para **`navigate`** (**A-002**). Reexporta tipos de pré-execução e **`DeclarativeCatalogActionHandlerContext`** (e relacionados) em **`public-api.ts`**.

### Alterado
- **`@ngx-smz/ui-spec` / `@ngx-smz/ui-spec-render`**: **`SmzOtherCatalogRendererActionName`** (evento **`SmzOtherNamedCatalogRendererActionEvent`**) passa a ser o subconjunto canónico **`JsonRenderHostOtherCatalogActionName`** (`apiCall`, `dispatch`, `export_data`, `setState`), alinhado ao que o host emite após fluxos dedicados (**`submit_form`** / **`submitForm`**, **`validateForm`**, **`navigate`**). Novos identificadores: **`JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES`**, **`isJsonRenderHostOtherCatalogActionName`**. O host deixa de usar asserções de tipo para esse ramo e trata **`navigate`** em **`Button`** com o mesmo destino resolvido que em **`Link`**.
- **`@ngx-smz/ui-spec`**: testes de validação negativa passam documentos inválidos como **`unknown`** para **`validateUiSpecification`** (fronteira explícita, sem dupla asserção).

### Adicionado
- **`@ngx-smz/ui-spec`**: fluxo fluente de documento com **`root`**, **`UiSpecificationElementScope.child`**, materialização síncrona **`build()`**, leitura reativa **`buildSignal()`**; **`Build()`** permanece como delegado para **`buildSignal()`** e está marcado como obsoleto (preferir **`build()`** / **`buildSignal()`**).

### Alterado (breaking)

- **`@ngx-smz/ui-spec`**: peer **`@ngx-smz/ui-spec-render`** (canonical protocol kinds). `JsonRenderElementNode.type` and **`createElement(id, type)`** use **`JsonRenderProtocolElementKind`** (not arbitrary strings). **`validateUiSpecification`** emits **`UNSUPPORTED_ELEMENT_KIND`** for non-protocol `type` values (including legacy `smz.*`). Re-exports **`JsonRenderProtocolElementKind`** and **`JSON_RENDER_PROTOCOL_ELEMENT_KINDS`** from **`@ngx-smz/ui-spec-render`**.
- **`@ngx-smz/ui-spec-host`**: **`isSupportedUiRenderKind`** accepts only json-render protocol element kinds; legacy flat **`smz.*`** types are no longer treated as supported. Migrate stored documents to protocol `type` strings (`Page`, `Form`, …).
- **`@ngx-smz/ui-spec-render`**: **`normalizeJsonRenderTreeInput`** accepts flat documents with **protocol** `type` values only; legacy **`smz.*`** flat documents must be converted explicitly via new **`migrateLegacySmzFlatSpecification`** (or pre-migrate JSON offline).
- **`@ngx-smz/ui-spec`** (`JsonRenderElementBuilder`): fluent API uses **`with*`** method names (`withProps`, `withChild`, `withVisible`, `withRepeat`, `withWatch`, `withOn`); subtree emission remains **`writeInto`**; `materializeFlat` is not public. Factory renamed **`createJsonRenderElement`** → **`createElement`**. **`UiSpecificationDocumentBuilder`** calls **`writeInto`** on the root builder.
- **`@ngx-smz/ui-spec`**: interchange público alinhado ao protocolo json-render **canônico** (`version`, `root` como **id de elemento** em string, mapa **`elements`**, `children` como **ids**). Tipos e builders renomeados (`JsonRenderSpecificationDocument`, `JsonRenderElementNode`, `JsonRenderElementBuilder`, `createElement`); removidos o modelo aninhado anterior como formato público.
- **`@ngx-smz/ui-spec-render`**: o catálogo de tipos de elemento é **`JSON_RENDER_PROTOCOL_ELEMENT_KINDS`** / `isJsonRenderProtocolElementKind` (nomes de protocolo: `Page`, `Form`, …). Tipos e normalização renomeados: `JsonRenderTreeSpec`, `JsonRenderTreeNode`, `normalizeJsonRenderTreeInput`; removidos `SmzJsonRenderSpec`, `SmzNode`, `SmzNodeType`, `isSmzNodeType`, `SMZ_KNOWN_NODE_TYPES`, `normalizeSmzJsonRenderSpecInput`. A árvore aninhada preserva `type` do protocolo; o mapeamento antigo `map-protocol-to-smz-tree` foi substituído por `build-protocol-render-tree.ts`. Documentação e CHANGELOG descrevem a migração.
- **`@ngx-smz/ui-spec-host`**: `normalizeValidatedUiSpecificationToJsonRenderTree` substitui `convertValidatedUiSpecificationToSmzJsonRenderSpec`. O catálogo de suporte (`isSupportedUiRenderKind`) alinha-se ao protocolo json-render documentado.

### Alterado
- **Pacotes publicados**: renomeação coordenada **`@ngx-smz/json-render`** → **`@ngx-smz/ui-spec-render`** e **`@ngx-smz/ui-render`** → **`@ngx-smz/ui-spec-host`**; pastas **`projects/ngx-smz-ui-spec-render`** e **`projects/ngx-smz-ui-spec-host`**; `tsconfig` **`paths`**, **`angular.json`**, scripts npm, workflow **E2E**, e tarefas VS Code atualizados (**A-011**, **FR-029**–**FR-031**).
- **`demo/ui-spec-demo`**: removida a rota e a página dedicadas **`/json-render`**; o fluxo integrado permanece em **`/ui-spec-ui-render`** (**FR-027**).

### Adicionado
- App **demos** (rota **`ui-spec-ui-render`**): página com **PrimeNG Tabs** (`p-tabs`) em três abas—JSON estático de **`/assets/ui-spec/login-spec-playground.json`**, especificação equivalente via **`Build()`**, e aba **API** que só carrega especificação após **fetch** explícito; base HTTP configurável em `projects/demos/src/app/pages/demos/ui-spec-ui-render/ui-spec-demo-api.config.ts`. E2E: `e2e/ui-spec-ui-render-tabs.spec.ts`.
- **`demo/ui-spec-demo-api`**: API HTTP mínima **.NET 10** (sem autenticação) com dois endpoints JSON de especificação UI para a aba API; ver `demo/ui-spec-demo-api/README.md` e `specs/230-ui-spec-ui-render/contracts/demo-api-contract.md`.
- Bibliotecas **`@ngx-smz/ui-spec`** (contratos e validação json-render alinhados a `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`, builders com `Build()` reativo) e **`@ngx-smz/ui-spec-host`** (mapeamento de protocolo para **`@ngx-smz/core`**, canal estruturado para o host). Matriz de cobertura: [`specs/230-ui-spec-ui-render/protocol-coverage-matrix.md`](specs/230-ui-spec-ui-render/protocol-coverage-matrix.md).
- Documentação de consumo: [`specs/230-ui-spec-ui-render/quickstart.md`](specs/230-ui-spec-ui-render/quickstart.md); skills Cursor/Copilot em `projects/ngx-smz-ui-spec/docs/references/skills/` e `.github/copilot-instructions.md`.
- Biblioteca **`@ngx-smz/ui-spec-render`**: renderização declarativa do cenário de login de referência a partir de especificação JSON (nós SMZ), formulários reativos com validadores MVP, canal `specificationInvalid` para specs inválidas, e emissão de ações `submit` / `navigate` para o host; integração de demonstração no app **demos** (rota json-render). Testes unitários com Vitest e E2E com Playwright conforme a feature `001-json-render-mvp`.
- Suíte E2E com Playwright para o app **demos** (`e2e/`), scripts `e2e` / `e2e:ci`, e workflow de CI em `.github/workflows/e2e-demos.yml` (Chromium, cenários offline-safe).

### Alterado
- **`@ngx-smz/ui-spec-render`**: `validateSpec` delega validação estrutural e de protocolo a **`validateUiSpecification`** (`@ngx-smz/ui-spec`, **A-002**); mantém regras específicas do catálogo **SMZ** (`smz.*`, props obrigatórias, alvo de navegação). Peer **`@ngx-smz/ui-spec`** adicionado.
