---
name: ngx-smz-ui-spec-builder-code
description: >-
  Generates TypeScript that composes @ngx-smz/ui-spec fluent builders and wires host components to pass build() / buildSignal()
  output into @ngx-smz/ui-spec-host. Same protocol rules as spec-generation. Use when the user asks for maintainable builder
  code, reactive specs, UiSpecificationDocumentBuilder, or TypeScript that mirrors an existing JSON specification.
---

# Builder code for `@ngx-smz/ui-spec` + `@ngx-smz/ui-spec-host`

## When to use this skill

Apply when the user wants **TypeScript** that builds a **`JsonRenderSpecificationDocument`** via **`UiSpecificationDocumentBuilder`**, **`JsonRenderElementBuilder`**, and **`createElement`**, and passes the result to the declarative renderer host.

## Rules you MUST follow

Read and apply **[protocol rules](../_shared/protocol-rules.md)**. The **logical screen** MUST match what you would have produced with the **spec-generation** skill for the same intent (**FR-011** interchangeability).

## API surface (imports)

From **`@ngx-smz/ui-spec`** (adjust path aliases to the consumer project):

- **`createUiSpecificationDocumentBuilder`**, **`UiSpecificationDocumentBuilder`**, **`UiSpecificationElementScope`**
- **`createElement`**, **`JsonRenderElementBuilder`**
- **`validateUiSpecification`** when validating before bind

Prefer **`build()`** for a synchronous snapshot or **`buildSignal()`** for a **Signal**; deprecated **`Build()`** delegates to **`buildSignal()`**. Hosts pass the **specification value** into **`@ngx-smz/ui-spec-host`** using the same **canonical input** type as static JSON (**FR-011**).

## Workflow

1. **Mirror structure**  
   Prefer document-first authoring: **`root(id, kind, scope => { ... })`** with nested **`scope.child(...)`** for hierarchy; alternatively compose **`JsonRenderElementBuilder`** with **`createElement`** + **`withProps`**, **`withChild`**, and optional **`withVisible`**, **`withRepeat`**, **`withWatch`**, **`withOn`**, then **`setRoot`**. Subtree emission uses **`writeInto`** when the document is materialized.

2. **Document builder**  
   - **`setVersion`**, **`setState`** as needed; define the tree with **`root`** / **`child`** or **`setRoot`**.  
   - Terminate with **`build()`** or expose **`buildSignal()`** (or deprecated **`Build()`**) to the host template or a **computed**/`signal` bridge.

3. **Host wiring**  
   - Pass **`buildSignal()`** (or **`build()`**’s value) into **`@ngx-smz/ui-spec-host`**’s documented component API.  
   - Subscribe to **`hostOutcome`**, **`action`**, and **`stateBindingChange`** per **`projects/ngx-smz/ui-spec-host/docs/host-integration.md`**.

4. **Imports**  
   - Do **not** import SMZ catalog implementation types into **`@ngx-smz/ui-spec`**-level modules — keep builder code free of **`@ngx-smz/core`** symbols in the same files as public re-exports if your layering forbids it (**FR-004**).

## Output format

- TypeScript in fenced blocks with **explicit imports** and **minimal** working example (component or factory) the user can paste and adapt.  
- Mention **coverage matrix** limitations if the screen uses protocol features not yet **supported** in **`@ngx-smz/ui-spec-host`**.

## Do not

- Set **`type`** on builders to **`smz.*`** strings for **new** screens — use **protocol** element kinds (`Page`, `Form`, …) per **`json-render-documentation.md`** (legacy flat `smz.*` may still exist in older JSON).  
- Hand-roll JSON strings as the primary artifact when the user asked for **builders**.  
- Duplicate **protocol rules** that already live in **`../_shared/protocol-rules.md`** — link mentally and stay consistent.

## Related

- **JSON artifact**: `../spec-generation/SKILL.md`
- **Copilot mirror**: `.github/copilot-instructions.md` (section “Builder code”) and `.github/prompts/ui-spec-builder-code.prompt.md` (repository root)
