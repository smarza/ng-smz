# Data model: JSON-Render product stack (ui-spec + ui-spec-host + ui-spec-render)

**Branch**: `230-ui-spec-ui-render` | **Normative protocol**: `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` (or successor path if relocated)

This document extracts **entities**, **relationships**, and **validation-oriented rules** from the feature spec for implementation and testing. Field names below follow **json-render vocabulary** in public **`@ngx-smz/ui-spec`** APIs (**FR-004**), not SMZ component names.

---

## 1. UI specification (protocol document)

**Description**: The complete declarative value the pipeline validates and renders. **JSON files**, **playground exports**, and **`Build()`** output are the **same logical entity** when semantically equivalent (**FR-001**, **FR-011**).

**Attributes** (non-exhaustive; align with normative doc):

| Aspect | Notes |
|--------|--------|
| **Versioning** | Protocol / document version as documented (for migration and matrix rows). |
| **Tree** | Root and nodes (flat `elements` map and/or nested shapes per workspace-adopted grammar). |
| **Node kinds** | Protocol **types** / kinds (generic vocabulary); **not** SMZ catalog names in **ui-spec** public API. |
| **Props** | Static and expression-bound values per data-binding rules. |
| **State** | Initial and paths (JSON Pointer / documented paths). |
| **Bindings** | One-way (`$state`, `$item`, `$index`, …) and two-way (`$bindState`, `$bindItem`, …) per documentation. |
| **Repeat** | List iteration constructs. |
| **Computed** | Derived values per expression rules. |
| **Visibility** | Conditions controlling node visibility. |
| **Validation** | Built-in and custom validators attached to fields/controls. |
| **Actions** | User-driven (`on`) and watch-driven behavior; parameters as documented. |
| **Watchers** | `watch` and reactions. |
| **Registry** | Declared catalog/registry mapping in spec as per protocol (distinct from SMZ **catalog mapping** below). |

**Rules**:

- **`@ngx-smz/ui-spec`** MUST model **100%** of constructs the normative doc allows (**FR-013**).
- Invalid or oversized specs: validation MUST bound work and return **structured errors** (spec edge cases).

---

## 2. Builder graph

**Description**: Fluent, chain-style composition that produces a **UI specification** without SMZ-specific public types (**FR-002**, **FR-004**).

**Relationships**:

- Composes **nodes**, **bindings**, **validators**, **actions**, **watchers** consistent with §1.
- **`Build()`** yields the reactive **UI specification** value (**FR-002**).

**Rules**:

- Every construct valid in JSON MUST be constructible via builders (**FR-002**).
- No dependency on **`@ngx-smz/core`**, **layout**, or **render** families in **ui-spec** public surface (**FR-004**).

---

## 3. Catalog mapping (SMZ) — `@ngx-smz/ui-spec-render`

**Description**: **`@ngx-smz/ui-spec-render`** maps **generic** protocol **kinds** to **`@ngx-smz/core`** components and props **directly**—**no** mandatory parallel SMZ-only interchange spec as a hand-off (**FR-026**). **`@ngx-smz/ui-spec-host`** orchestrates validation outcomes, bindings, and host channel; it **delegates** tree rendering to **`@ngx-smz/ui-spec-render`** (**FR-005**).

**Relationships**:

- **Input**: validated **UI specification** (§1).
- **Output**: rendered UI + **host-observable outcomes** (actions, validation, navigation intents) via host package.

**Rules**:

- Unsupported kinds: **explicit failure** with structured errors—no silent blank success (**FR-006**, **FR-014**).
- For matrix-**supported** rows: end-to-end bindings and actions (**FR-014**).

---

## 4. Host component

**Description**: Application wrapper that owns navigation, auth, side effects; receives **structured** outcomes from the renderer (**FR-010**, **FR-015**).

**Attributes**:

- Integration with **state** (including NGXS where applicable).
- Subscription to **validation** and **failure** outcomes on the agreed channel (not console-only).

---

## 5. Protocol coverage matrix (artifact)

**Description**: Versioned table mapping **normative protocol capabilities** (from documentation) to **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`** **support status** and **target release** when not supported (**FR-012**).

**Entities (rows)**:

- Capabilities: state model, expressions, repeat, one-way/two-way bindings, computed, visibility, watchers, validation, actions, etc.
- **Excluded** unless explicitly adopted: wire-level **streaming** of partial specs (**A-005**).

**Rules**:

- Update in the **same release** when support changes (**SC-005**).
- No row left in unknown state at ship (**SC-005**).

---

## 6. Core capability gap log (artifact)

**Description**: Register of **`@ngx-smz/core`** gaps affecting protocol or renderer (**FR-016**).

**Fields** (minimum per spec):

| Field | Purpose |
|-------|---------|
| **What** | Missing or insufficient capability. |
| **Blocked need** | Protocol area or renderer feature affected. |
| **Options** | Extend core vs workaround in **ui-spec-host** / **ui-spec-render**. |
| **Decision** | Chosen path. |
| **Risk** | Including breaking-change risk if core changes. |
| **Follow-up** | Future **core** release planning. |

**Rules**:

- No open items without a **recorded decision** at release when they influenced implementation (**SC-006**).
- **A-006**: avoid avoidable **core** breaking changes in the same effort; log instead.

---

## 7. Platform skill bundle

**Description**: Paired **Cursor** + **GitHub Copilot** deliverables for (a) spec generation and (b) builder code generation (**FR-007**).

**Rules**:

- Same behavioral intent; packaging may differ only where required (**User Story 4**).

---

## 8. Demo specification HTTP service (artifact)

**Description**: **Minimal .NET 10** HTTP API **in the repository** that returns JSON **UI specification** documents for the **`demo/ui-spec-demo`** **API** tab (**FR-024**, **Key Entities** in `spec.md`).

**Entities (runtime)**:

| Concept | Notes |
|---------|--------|
| **Suppliers list spec response** | HTTP 200 body: one **UI specification** whose user-visible intent is a **card** with a **list of suppliers**, using **icons** and **colored tags** in the tree. |
| **Create supplier form spec response** | HTTP 200 body: one **UI specification** whose user-visible intent is a **card** with a **form** for **new supplier** entry (pretend create). |

**Relationships**:

- **Independent** of application persistence: **no** required database (**A-010**).
- **Consumed by**: **`demo/ui-spec-demo`** `ui-spec-ui-render` route via **fetch** control (**FR-023**); must conform to §1 before **`ui-spec-host`** accepts it.

**Rules**:

- **No** authentication on the demo API (**A-010**).
- **CORS** or **reverse proxy** must allow **`ui-spec-demo`** local origin (typically port **4106**)—see `contracts/demo-api-contract.md`.

---

## State transitions (validation / render)

1. **Input** → validate (ui-spec rules) → **valid** → render (ui-spec-render + ui-spec-host) → **host outcomes**.
2. **Input** → validate → **invalid** → **structured errors** on host channel; **no** falsely successful interactive UI (**FR-010**).
3. **Runtime spec replacement** → re-validate → update UI or surface errors without requiring host to destroy renderer instance (User Story 3).

---

## Trust and i18n (non-data-model constraints)

- **Trust**: Development-time reviewed assets; **untrusted** runtime JSON is a **host** responsibility (**A-007**, **FR-017**).
- **i18n**: Literals in spec or host-controlled state; first-class renderer i18n deferred (**FR-019**, **A-008**).
