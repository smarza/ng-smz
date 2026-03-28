# Research: Fluent JsonRender element builder readability

**Feature**: `232-fluent-json-render-builder`  
**Date**: 2026-03-28

## 1. Goals (from spec)

- Shorter, clearer **method** names on **`JsonRenderElementBuilder`**; **no** `JsonRender` token in method identifiers (**FR-001**).
- Prefer patterns familiar from **fluent / builder** APIs in mainstream .NET docs: imperative verbs, one step per concern, minimal noise at the call site.
- Preserve behavior and document shape (**FR-002**).
- Update consumers and authoring guidance (**FR-003**, **FR-004**).

## 2. Current public surface (baseline)

| Symbol | Role |
|--------|------|
| `createElement(id, type)` | Factory |
| `setProps` | Assign element props |
| `appendChild` | Append child builder |
| `setVisible` | Optional visibility binding |
| `setRepeat` | Repeat config |
| `setWatch` | Watch bindings |
| `setOn` | Action / handler map |
| `materializeSubtreeInto` | Emit subtree into flat `elements` map (used by document builder) |
| `materializeFlat` | Build one node from child ids (public today; only used internally) |
| `Build()` | Reactive `Signal` of root node |

`UiSpecificationDocumentBuilder` calls **`materializeSubtreeInto`** on the root builder.

## 3. Naming decisions

### 3.1 Fluent steps — `With*` naming (Microsoft guideline)

**Decision**: Use **`withProps`**, **`withChild`**, **`withVisible`**, **`withRepeat`**, **`withWatch`**, **`withOn`** for configurators, matching common **.NET** fluent / options patterns (`With*` reads as “apply this aspect” and avoids bare nouns as method names).

| Previous | Current |
|----------|---------|
| `setProps` / bare `props` | `withProps` |
| `appendChild` / bare `child` | `withChild` |
| `setVisible` / bare `visible` | `withVisible` |
| `setRepeat` / bare `repeat` | `withRepeat` |
| `setWatch` / bare `watch` | `withWatch` |
| `setOn` / bare `on` | `withOn` |

**Rationale**: Aligns with **Microsoft** naming guidance for fluent builders; JSON wire keys remain `props`, `visible`, etc.—only **TypeScript** method identifiers use **`with*`**.

**Alternatives considered**:

- Bare `props` / `child` — rejected: too easy to confuse with data or DOM; **`with*`** is clearer at call sites.
- Keep `set*` — rejected: spec asked for less `set` noise.

### 3.2 Subtree emission (`materialize*`)

**Decision**:

- Rename **`materializeSubtreeInto(elements)`** → **`writeInto(elements)`** (or `emitInto` if `writeInto` clashes with future I/O—prefer **`writeInto`** for “write nodes into the registry”).
- Make **`materializeFlat`** **`private`** (or rename to a **private** helper such as `createNode`) since it is **not** referenced outside `json-render-element-builder.ts`—reduces public surface and avoids “materialize” jargon in the public API.

**Rationale**: Document builder only needs one clear entry point to flatten the tree; “write into map” matches mental model of **FR-002** (same output).

**Alternatives considered**:

- Keep public `materializeFlat` for advanced callers — rejected: YAGNI; no in-repo consumers.

### 3.3 `Build()` casing

**Decision**: Keep **`Build()`** with PascalCase for this pass to avoid a second wave of churn across docs/skills that already refer to **`Build()`**; optional follow-up to align with TS **`build()`** convention.

**Alternatives considered**: Rename to `build()` — deferred to reduce scope.

### 3.4 Factory and class names (`createElement`, `JsonRenderElementBuilder`)

**Decision**: Export factory as **`createElement(id, type)`** (no `JsonRender` token in the function name). **`JsonRenderElementBuilder`** class name unchanged. Call sites import from **`@ngx-smz/ui-spec`**, so the name does not collide with `document.createElement` in module scope.

**Alternatives considered**: **`createJsonRenderElement`** — rejected as redundant with package/import context; longer without added clarity.

## 4. `UiSpecificationDocumentBuilder` alignment

**Decision**: Update **`setRoot`** usage only as needed to call **`writeInto`** instead of **`materializeSubtreeInto`**. Evaluate **`setVersion` / `setRoot` / `setState`** in a follow-up for the same “drop set*” style (**`version`**, **`root`**, **`state`**) only if spec/tasks expand scope; not required for **FR-001** (element builder focus).

## 5. Documentation and skills

**Decision**: Update **both** `.cursor/skills/builder-code/SKILL.md` and `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md` to list **new** method names; grep **`.github`** for `setProps`, `appendChild`, `materializeSubtreeInto`, etc.

**Rationale**: Spec **FR-004**; parity between Cursor skill and packaged doc reference.

## 6. Resolved items (no remaining NEEDS CLARIFICATION)

All technical-context items are resolved above; implementation may adjust exact spellings (`writeInto` vs `emitInto`) **only** if a naming conflict appears during coding—document in **CHANGELOG** and **contracts** if so.
