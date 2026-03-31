# UI spec demo

## Side-effect policy (named actions)

- **Prefer `dispatch`** in production apps: map **`action`** events to NGXS actions or facades so HTTP and domain rules stay in one place.
- **`apiCall`** is for direct HTTP from declarative specs when the team accepts that trade-off; keep **method** and **URL allowlists** in the application registry (see `declarative-action-handlers.service.ts`).
- **`navigate`** should go through the Router with **path allowlists**; refuse unknown destinations (no-op), matching the json-render navigate target policy in **`@ngx-smz/ui-spec-render`**.

Details: `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` (política de actions).
