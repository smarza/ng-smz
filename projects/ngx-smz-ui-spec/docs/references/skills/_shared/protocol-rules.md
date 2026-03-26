# Shared protocol rules (Cursor + Copilot)

These rules apply to **both** spec-generation and builder-code skills. Packaging differs by platform; **behavioral rules do not** unless a product cannot represent a capability (document in `specs/230-ui-spec-ui-render/skills-parity.md`).

## Normative references (read before generating output)

| Topic | Location |
|--------|----------|
| Protocol semantics and vocabulary | `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` |
| TypeScript contracts | `projects/ngx-smz-ui-spec/src/lib/types/` |
| Renderer support vs gaps | `specs/230-ui-spec-ui-render/protocol-coverage-matrix.md` |

## Document shape (canonical json-render)

Output MUST be expressible as **`JsonRenderSpecificationDocument`**:

- **`version`**: Non-empty string (e.g. `0.1.0`).
- **`root`**: Non-empty string — the **element id** of the entry node in the `elements` map (same pattern as upstream json-render: string pointer, not an embedded object tree).
- **`elements`**: Flat map of element id → node (registry). Each node has **`type`**, optional **`props`**, optional **`children`** as an ordered list of **child element ids** (strings referencing keys in `elements`).
- **`state`**: Optional initial state object when the screen reads defaults via **`$state`** / bindings per the normative doc.

Fluent **`UiSpecificationDocumentBuilder`** / **`JsonRenderElementBuilder`** in **`@ngx-smz/ui-spec`** materialize this same canonical shape.

## Element node shape (registry entry)

Each value in **`elements`** supports at least:

- **`type`**: Protocol element kind (workspace json-render vocabulary — see normative doc and ui-spec types; do not invent ad hoc catalog names outside documented kinds).
- **`props`**: Optional object; bindings use documented forms (e.g. **`$state`**, **`$bindState`** where applicable).
- **`children`**: Optional ordered list of **child element ids** (strings), not nested node objects.
- **`visible`**, **`repeat`**, **`watch`**, **`on`**: Only when required by the feature; must match validator expectations in **`@ngx-smz/ui-spec`**.

Element **identity** is the map key (`elements[elementId]`); do not rely on a duplicate `id` field inside the node unless the normative doc requires it.

## Public API vocabulary (**FR-004**)

- **`@ngx-smz/ui-spec`** public **TypeScript** exports use **generic json-render vocabulary** — no SMZ component implementation names in **public API identifiers**.
- Generated **JSON** uses **protocol `type` strings** allowed by the normative specification for this workspace (flat `root` + `elements`). Align with **`projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`**; do not present a second “SMZ-only” on-the-wire interchange.

## Validation and renderer truth

- Prefer outputs that pass **`validateUiSpecification`** from **`@ngx-smz/ui-spec`** (or equivalent checks in the consumer).
- For **“working rendered screen”** claims, restrict to constructs marked **supported** in the **protocol coverage matrix** for the target **`@ngx-smz/ui-spec-host`** release. Unsupported constructs MUST be treated as **explicit failure** paths in the product — do not imply full parity for **visibility**, **watchers**, **repeat**, etc., unless the matrix says so.

## Security and trust (**FR-017**)

Specs are **trusted application data** in the intended workflow. Do not instruct hosts to execute arbitrary code embedded in specs; follow the declarative protocol only.
