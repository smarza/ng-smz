# Contract: UI spec demo HTTP API (local only)

**Audience**: Implementers of the **.NET 10** demo service (**FR-024**) and **demos** developers wiring the **API** tab (**FR-023**).

**Normative payload**: Each successful response body is a **complete** **UI specification** value conforming to `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` and **`@ngx-smz/ui-spec`**—the same logical entity as JSON assets and **`Build()`** output (**FR-011**).

**Security**: **No** authentication (**A-010**). **Not** a production API.

---

## Endpoints

| Order | Method | Path (suggested) | Response | Purpose |
|-------|--------|------------------|----------|---------|
| 1 | `GET` | `/api/demo/suppliers-list-spec` | `200` + JSON UI spec | Card with a **list of suppliers**; presentation MUST include **icons** and **colored tags** (**FR-024**). |
| 2 | `GET` | `/api/demo/suppliers-create-form-spec` | `200` + JSON UI spec | Card with a **form** representing **create new supplier** (pretend; **no** persistence required). |

**Headers**: `Content-Type: application/json; charset=utf-8` on success.

**Errors**: For demo scope, **500** with a plain or JSON error body is acceptable if generation fails; **demos** **API** tab MUST still surface **user-visible** failure per **FR-010** / spec edge cases when the client receives non-conformant JSON.

---

## CORS (browser)

The **demos** app runs on **`http://localhost:4105`** (`pnpm run start:demos`). The API MUST allow browser requests from that origin during local development **or** the **demos** app MUST proxy **`/api`** to the Kestrel port so CORS is unnecessary. Document the chosen approach in **`quickstart.md`**.

---

## Versioning

Path names are **stable for this feature**; if renamed, update **`quickstart.md`** and **demos** environment/base URL in the same change set.
