# Quickstart: Implementing builder renames

**Feature**: `232-fluent-json-render-builder`  
**Branch**: `232-fluent-json-render-builder`

## Preconditions

- On feature branch; read **`spec.md`**, **`plan.md`**, **`research.md`**, and **`contracts/json-render-element-builder-public-api.md`**.
- Build order for local validation: build **`ngx-smz-ui-spec`** before **demo** when using path-mapped `dist/` (see constitution Principle XI).

## Implementation order

1. **`projects/ngx-smz-ui-spec/src/lib/builders/json-render-element-builder.ts`**  
   - Apply renames per **contracts**; make **`materializeFlat`** non-public.  
   - Update class JSDoc if it references old method names.

2. **`projects/ngx-smz-ui-spec/src/lib/builders/ui-specification-document-builder.ts`**  
   - Call **`writeInto`** (or final chosen name from contracts) instead of **`materializeSubtreeInto`**.

3. **Tests**  
   - Update **`builders-round-trip.spec.ts`** (and any other `*.spec.ts` under `ngx-smz-ui-spec` that reference old names).

4. **Demo**  
   - Update **`demo/ui-spec-demo/.../build-login-reference-specification.ts`** — mechanical replace of method chains.

5. **Package surface**  
   - **`public-api.ts`**: only if exports or re-exports change (factory/class renames are **out of scope** unless added later).  
   - **`README.md`**: mention new method names in the builder paragraph.

6. **Changelog**  
   - Root **`CHANGELOG.md`**: **@ngx-smz/ui-spec** entry with **breaking** rename table (old → new).

7. **Skills & prompts**  
   - `.cursor/skills/builder-code/SKILL.md`  
   - `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md`  
   - Grep **`.github`** for old method strings; update **copilot** prompts / **agents** if present.

## Verification

```text
# From repo root (adjust to workspace scripts)
pnpm exec nx run ngx-smz-ui-spec:test
pnpm exec nx run ui-spec-demo:build   # or serve + smoke the ui-spec-ui-render demo
```

- **ESLint**: zero issues on touched files.  
- **Manual**: Open demo page that uses **`build-login-reference-specification`**; confirm same UI behavior.

## Out of scope (unless tasks add)

- Renaming **`JsonRenderElementBuilder`** / **`createJsonRenderElement`**.  
- Renaming **`UiSpecificationDocumentBuilder`** `setVersion` / `setRoot` / `setState`.  
- Changing **`Build()`** casing.
