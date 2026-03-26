# Data model: Single generic json-render protocol

Describes conceptual entities for **231-single-generic-protocol**. Field-level detail defers to **`projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`** as normative.

---

## 1. Canonical protocol document (interchange)

**Purpose**: The only supported value exchanged between authors, agents, APIs, hosts, and persistence.

**Normative structure** (summary — see doc for full rules):

| Concept | Description |
|--------|-------------|
| **Version** | Protocol / document version string (as defined in normative doc). |
| **Root** | Entry element id (`string`) referencing a key in `elements`. |
| **Elements** | Flat map of element id → element node (normative doc uses `elements` for the registry). |
| **Element node** | Has `type`, `props`, `children` (child ids), optional `visible`, repeat/binding/watch/`on` per doc. |
| **State** | Optional initial or runtime state bag for bindings (`$state` paths), per doc. |

**Relationships**:

- Root id **must** exist in `elements`.
- **Children** are **references** (ids) to other entries in `elements`, not a nested-only parallel tree as the sole interchange rule.

**Validation rules** (product-level):

- Must pass `@ngx-smz/ui-spec` / `@ngx-smz/ui-spec-render` validation aligned with **FR-001** (same rules as documentation).
- Invalid documents: structured issues (codes/messages/node ids), no silent “success” rendering (**SC-005**).

---

## 2. Legacy interchange (deprecated — retired by this feature)

**Purpose**: Previously supported parallel encodings removed from the public story.

**Examples called out in spec / codebase**:

- Nested-only `SmzJsonRenderSpec` with `root: SmzNode` and recursive `children?: SmzNode[]` as **interchange**.
- SMZ-prefixed interchange node vocabularies promoted as a **second** authoring format alongside the generic protocol.
- Host-level distinction between “generic” vs “SMZ-native” **public** documents.

**State transition**: **Not accepted** as peer interchange after this feature; migration via docs and CHANGELOG only (**FR-006**, **FR-007**).

---

## 3. Catalog mapping (internal only)

**Purpose**: Association from protocol element **kind** (catalog string) to SMZ UI components and form/render behavior.

**Rules**:

- Not a second on-the-wire or on-disk specification format (**FR-004**).
- May use SMZ-oriented **internal** names; must not be **required** knowledge for application authors (**A-002**).

---

## 4. Host-visible validation issue

**Purpose**: Structured failure information when a document fails validation.

**Fields** (existing product type — keep consistent):

- Code, human-readable message, optional node id reference.

**Rules**:

- Preserved for invalid protocol documents; aligns with **Edge case** “Invalid documents” in spec.

---

## 5. Removed surface: standalone renderer component

**Entity**: `SmzJsonRendererComponent` / selector `smz-json-renderer`.

**Lifecycle**: **Removed** from codebase and public API (**FR-005**). Not part of the data model going forward; rendering flows through **host + render** integration only.
