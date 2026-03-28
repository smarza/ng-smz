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
| `createJsonRenderElement(id, type)` | Factory |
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

### 3.1 Drop redundant `set` on fluent steps

**Decision**: Replace `setProps` / `setVisible` / `setRepeat` / `setWatch` / `setOn` with **noun or short verb methods** that read as “configure this slice” without repeating `set`:

| Current | Proposed | Rationale |
|---------|----------|-----------|
| `setProps` | `props` | Matches JSON `props`; reads as `node.props({ ... })`. |
| `appendChild` | `child` | Single child append; shorter chain than DOM-style `appendChild`. |
| `setVisible` | `visible` | Aligns with optional `visible` field name in protocol. |
| `setRepeat` | `repeat` | Aligns with `repeat` field. |
| `setWatch` | `watch` | Aligns with `watch` field. |
| `setOn` | `on` | Aligns with `on` field; short and matches interchange. |

**Rationale**: The interchange already uses `props`, `visible`, `repeat`, `watch`, `on` as **keys**—method names that mirror those keys improve **scannability** and satisfy **FR-001** (no extra stack prefix).

**Alternatives considered**:

- Keep `set*` everywhere — rejected: spec asks for less verbosity and cleaner chains.
- `withProps` / `withChild` — acceptable but slightly longer; chosen names prioritize **short** call sites over immutable-builder idioms (`With*` is common in immutable .NET builders; this builder is **mutable** via signals).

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

### 3.4 Factory and class names (`createJsonRenderElement`, `JsonRenderElementBuilder`)

**Decision (scope control)**: **No rename** of **`JsonRenderElementBuilder`** or **`createJsonRenderElement`** in the first delivery unless **tasks** explicitly add it—the spec emphasizes **method** names and **FR-001** targets **methods**; class/factory names already carry product context and renames would touch many imports.

**Alternatives considered**: `createElement` — rejected (DOM collision); `uiSpecElement` — viable later with a **major** or clearly marked breaking export alias.

## 4. `UiSpecificationDocumentBuilder` alignment

**Decision**: Update **`setRoot`** usage only as needed to call **`writeInto`** instead of **`materializeSubtreeInto`**. Evaluate **`setVersion` / `setRoot` / `setState`** in a follow-up for the same “drop set*” style (**`version`**, **`root`**, **`state`**) only if spec/tasks expand scope; not required for **FR-001** (element builder focus).

## 5. Documentation and skills

**Decision**: Update **both** `.cursor/skills/builder-code/SKILL.md` and `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md` to list **new** method names; grep **`.github`** for `setProps`, `appendChild`, `materializeSubtreeInto`, etc.

**Rationale**: Spec **FR-004**; parity between Cursor skill and packaged doc reference.

## 6. Resolved items (no remaining NEEDS CLARIFICATION)

All technical-context items are resolved above; implementation may adjust exact spellings (`writeInto` vs `emitInto`) **only** if a naming conflict appears during coding—document in **CHANGELOG** and **contracts** if so.
