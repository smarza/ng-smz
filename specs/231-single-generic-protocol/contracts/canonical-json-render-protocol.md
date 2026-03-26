# Contract: Canonical json-render protocol document (ngx-smz)

**Audience**: Consumers of **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-host**, and **@ngx-smz/ui-spec-render**.  
**Normative reference**: `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` (exact protocol rules, including updates over time).

---

## 1. Interchange contract

### 1.1 Single document kind

Applications and tools **MUST** treat the **generic json-render protocol document** described in the normative documentation as the **only** supported interchange for UI specifications.

- **MUST NOT** require a separate “SMZ JSON” or “native nested” interchange as a peer format for the same screen (**FR-002**–**FR-004**).
- **MAY** use internal representations inside the renderer; those **MUST NOT** be promoted as alternate authoring or storage formats.

### 1.2 Shape alignment

Public TypeScript types and validators exposed by **@ngx-smz/ui-spec** **MUST** match the terminology and composition rules of the normative document (e.g. flat **`elements`** registry and **`children`** as defined there, not legacy field names that contradict the doc — **FR-007**).

### 1.3 Host contract

**@ngx-smz/ui-spec-host** **MUST** accept only documents conforming to **§1.1** (**FR-003**). Hosts **MUST NOT** be required to convert between multiple **public** specification encodings.

### 1.4 Render contract

**@ngx-smz/ui-spec-render** **MUST** map protocol constructs to presentation without mandating a second public JSON interchange (**FR-004**). The standalone **`SmzJsonRendererComponent`** is **not** part of the supported API (**FR-005**).

---

## 2. Validation contract

- Validators **MUST** enforce the same rules as documented in `json-render-documentation.md` for the supported catalog and bindings (**FR-001**, **FR-002**).
- For invalid input, implementations **MUST** surface **structured** validation issues (not silent failure or misleading success UI) — see feature spec **SC-005**.

---

## 3. Breaking change notice

Removal of legacy public types, bridges, or the standalone renderer **MAY** be breaking; consumers **MUST** follow **CHANGELOG.md** and migration notes (**A-001**).

---

## 4. Version pairing

When the normative documentation changes protocol rules, **@ngx-smz/ui-spec** contracts **SHOULD** update in the same release train or carry an explicit dated tracking note — no silent divergence (spec **Edge case: Documentation drift**).
