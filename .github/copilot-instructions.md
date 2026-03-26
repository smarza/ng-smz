# GitHub Copilot: `@ngx-smz/ui-spec` + `@ngx-smz/ui-spec-host`

Repository-published instructions mirroring the **Cursor** skills under `projects/ngx-smz-ui-spec/docs/references/skills/`. **Protocol rules and expected outputs** match those skills (**FR-007**); only packaging differs.

**Canonical shared rules**: `projects/ngx-smz-ui-spec/docs/references/skills/_shared/protocol-rules.md`

---

## Spec generation

**Cursor equivalent**: `projects/ngx-smz-ui-spec/docs/references/skills/spec-generation/SKILL.md`  
**Prompt file**: `.github/prompts/ui-spec-spec-generation.prompt.md`

When the user asks for **json-render** UI specification **JSON** (nested document, declarative screen, playground-style spec):

1. Follow **`protocol-rules.md`** (normative doc path, `JsonRenderNestedSpecificationDocument` shape, element nodes, matrix alignment, **FR-004**).
2. Emit **`version`**, **`root`**, optional **`state`**; unique **`id`** per node; **`type`** / **`props`** per `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` and **`@ngx-smz/ui-spec`** types.
3. Use bindings and actions only as documented; check **`specs/230-ui-spec-ui-render/protocol-coverage-matrix.md`** before claiming a **working rendered** result.
4. Output **valid JSON** in a fenced code block.

---

## Builder code

**Cursor equivalent**: `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md`  
**Prompt file**: `.github/prompts/ui-spec-builder-code.prompt.md`

When the user asks for **TypeScript** using **`@ngx-smz/ui-spec`** builders and **`@ngx-smz/ui-spec-host`** hosting:

1. Apply the **same protocol rules** as spec generation; **`Build()`** output must be interchangeable with equivalent JSON (**FR-011**).
2. Use **`createUiSpecificationDocumentBuilder`**, **`UiSpecificationDocumentBuilder`**, **`createJsonRenderNestedElement`**, **`JsonRenderNestedElementBuilder`** from **`@ngx-smz/ui-spec`**.
3. Wire hosts to **`hostOutcome`**, **`action`**, **`stateBindingChange`** per **`projects/ngx-smz-ui-spec-host/docs/host-integration.md`**.
4. Do not leak **`@ngx-smz/core`** symbols into **`ui-spec`** public API layers (**FR-004**).

---

## Platform note

If Copilot cannot load linked files, treat the **Spec generation** and **Builder code** sections above as the minimum behavioral contract; prefer opening the referenced paths in the workspace for full detail.
