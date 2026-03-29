# Contract: Application registry pattern

**Scope**: Consumer applications and **demo**; not a single exported class inside `@ngx-smz/ui-spec` (Principle XIII).

## Responsibilities

1. Applications provide a **registry**: **`actionName` → handler** where the name matches the **catalog** (including app-extended names).
2. Handlers receive a **context object** that includes at least **params**, **form context** (when relevant), and dependency injection surfaces **provided by the app** (e.g. `Router`, `HttpClient`, store dispatch functions).
3. **Security**: Handlers that perform **HTTP** or **external navigation** MUST enforce **allowlist** and **method** policy; failing closed is acceptable and MUST be documented for integrators.
4. **Errors**: Handler failures map to **user-visible messages** or **declarative state** updates per app policy (FR-005); the registry contract does not mandate a specific UI framework.

## Reference material

- Demos in **`demo/ui-spec-demo`** SHOULD provide **copy-pastable** registration examples for:
  - **Domain dispatch** (preferred path per FR-007),
  - **Router** navigation,
  - **Direct HTTP** from declarative action (secondary path),
  - **Form submit** continuation after validation.

## Optional library helpers

`@ngx-smz/ui-spec-host` or a small optional package MAY export **types** and **factory helpers** that accept injected services, but MUST NOT hard-wire NGXS or `HttpClient` inside **ui-spec**.
