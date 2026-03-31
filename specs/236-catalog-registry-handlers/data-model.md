# Data model: Catalog, registry and handlers

Derived from `spec.md` Key Entities and functional requirements. This describes **logical** structures for design and contracts; implementation types live in `@ngx-smz/ui-spec` / render / host packages.

---

## Catalog

**Purpose**: Single versioned contract for what may appear in declarative UI documents.

| Field / concept | Description |
|-----------------|-------------|
| `catalogId` | Stable identifier for the catalog family (e.g. `smz-json-render`). |
| `catalogVersion` | Semantic or incremental version string for migration and CI snapshots. |
| `components` | Map or list of **component kinds** with allowed **props** schema (or equivalent constraints). |
| `actions` | Map from **action name** (string) to **parameter schema** + optional documentation hints. |
| **Extension policy** | How apps add names (merge with base catalog at build or runtime) without forking core types—documented in contracts. |

**Relationships**: Referenced by validation of every **Declarative UI document** before render. Consumed by authoring tools and CI.

---

## Declarative UI document (instance)

**Purpose**: Screen definition: elements, state, root, and **action references** on controls.

| Field / concept | Description |
|-----------------|-------------|
| `version` | Document format version. |
| `state` | Serializable state snapshot for bindings. |
| `root` | Entry element id. |
| `elements` | Flat map of id → element (kind, props, children). |
| **Action reference** | On relevant nodes (e.g. `Button`): **`name`** + **`params`** (per catalog), subject to validation. |

**Relationships**: Validated against **Catalog**; rendered to internal tree by **ui-spec-render**; must not reach live controls if validation fails.

---

## Validation issue

**Purpose**: Structured failure for authors and automation.

| Field / concept | Description |
|-----------------|-------------|
| `code` | Stable machine-readable code (`UNKNOWN_KIND`, `UNKNOWN_ACTION`, `ACTION_PARAMS`, …). |
| `message` | Human-readable explanation. |
| `path` | JSON Pointer or element id when applicable. |
| **Severity** | Error vs warning if the pipeline supports warnings. |

**Relationships**: Emitted by validation; surfaced via **host outcome** channel and unit tests.

---

## Host action event

**Purpose**: Runtime notification from renderer/host to application when a user triggers an action.

| Field / concept | Description |
|-----------------|-------------|
| **Discriminator** | **Named catalog action** only: `actionName`, `params` (e.g. `submit_form`, `navigate` as catalog names — not a separate legacy document-level `type: 'submit' | 'navigate'`). |
| **Form context** | When relevant: `formId`, `value`, `valid`, `dirty`, `touched`, `validationErrors`. |
| **Origin (optional)** | `nodeId`, `specVersion` for debugging and analytics. |

**Relationships**: Consumed by **Registry** resolution in the app.

---

## Registry entry

**Purpose**: Application binding from catalog action name to executable behavior.

| Field / concept | Description |
|-----------------|-------------|
| `name` | Must match catalog action name (or registered extension). |
| `handler` | Pure/imperative function with agreed **context** (params, form context, injected services). |
| **Priority / override** | If multiple registrations: documented merge rule (single map wins or ordered list). |

**Relationships**: Not stored in the declarative document; **app configuration** only.

---

## Demo surface

**Purpose**: One isolated route or section proving one capability.

| Field / concept | Description |
|-----------------|-------------|
| `surfaceId` | Short id (e.g. `registry-http`, `action-dispatch`). |
| `demoRoute` | Path in `demo/ui-spec-demo`. |
| `e2eSpecPath` | Path under `e2e/*.spec.ts`. |

**Relationships**: Rows in the **coverage matrix** (FR-010).

---

## State transitions (validation vs runtime)

1. **Authoring / CI**: Document + Catalog → **valid** or **invalid** (list of **Validation issues**).
2. **Runtime (valid only)**: User interaction → **Host action event** → **Registry** → side effects / state updates.
3. **Invalid**: No interactive render; host shows structured outcome (per existing host-observable channel behavior).
