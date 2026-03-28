# Quickstart: Fluent document builder implementation

**Feature**: `235-fluent-document-builder`  
**Branch**: `235-fluent-document-builder`

## Preconditions

- Read **`spec.md`**, this **`plan.md`**, **`research.md`**, **`data-model.md`**, and **`contracts/fluent-document-builder-public-api.md`**.
- **Build order** (Principle XI): build **`ngx-smz-ui-spec`** before **demo** when validating path-mapped **`dist/`** imports.

## Implementation order

1. **`ui-specification-document-builder.ts`**
   - Add **`root(...)`** with callback; ensure single root and interaction with **`setRoot`** is defined and tested.
   - Add **`build()`** and **`buildSignal()`** sharing one materialization helper.
   - Deprecate **`Build()`**; delegate to **`buildSignal()`**.

2. **Element scope typing**
   - Introduce a narrow **scope** type or use **`JsonRenderElementBuilder`** with **`child`** helpers as needed; satisfy **contracts** without unsafe casts.

3. **`json-render-element-builder.ts`** (only if required)
   - Add or expose helpers for **`child(id, kind, cb)`** if the scope is not implemented purely on the document builder.

4. **Tests — `builders-round-trip.spec.ts`**
   - Add equivalence cases: legacy path vs fluent **`root`/`child`** path.
   - Cover ordering, nesting, **`state`**, and optional node facets per spec testing strategy.

5. **Demo — `build-login-reference-specification.ts`**
   - Add or switch **`buildLoginReferenceSpecificationThroughDocumentBuilder`** (or equivalent) to the fluent API; keep a comment or secondary test referencing legacy pattern if useful for migration.

6. **API surface**
   - **`public-api.ts`**: export new types if publicly needed (minimize per Principle III).

7. **CHANGELOG.md**
   - **@ngx-smz/ui-spec**: document additions + **`Build()`** deprecation.

8. **Skills**
   - **`.cursor/skills/builder-code/SKILL.md`** (and mirrored **`projects/ngx-smz-ui-spec/docs/...`** if present): update examples to fluent document flow.

## Verification

```text
pnpm exec nx run ngx-smz-ui-spec:test
pnpm exec nx run ui-spec-demo:build
```

- **ESLint**: zero problems on touched files.  
- **Manual**: Open ui-spec-ui-render demo; confirm login / validation examples unchanged in behavior.

## Out of scope (unless tasks expand)

- Removing **`setRoot`** or **`Build()`** entirely (major-version follow-up).
- Candidate B **`.up()`** API.
