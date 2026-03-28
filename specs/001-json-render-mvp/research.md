# Research: @ngx-smz/ui-spec-render MVP (001-json-render-mvp)

## 1. New library placement and build order

**Decision**: Scaffold **`projects/ngx-smz-ui-spec-render`** with **ng-packagr** (`@angular/build:ng-packagr`), npm name **`@ngx-smz/ui-spec-render`**, output to **`dist/ngx-smz-ui-spec-render`**. Add **`paths`** entry in root `tsconfig.json` for consumers. **Build order**: `ngx-smz-ui` (@ngx-smz/core) **development build first**, then **`ngx-smz-ui-spec-render`**, then **demos** (peer dependency on `@ngx-smz/core`).

**Rationale**: Matches existing workspace pattern for `@ngx-smz/core` / `@ngx-smz/layout`; spec requires a **single deliverable package** and rendering **through** core (**FR-004**).

**Alternatives considered**:

- **Nest inside `projects/ngx-smz-ui`**: Rejected—spec calls for a **separate** `@ngx-smz/ui-spec-render` package (**FR-012**).
- **npm-only workspace package without ng-packagr**: Rejected—Angular library expectations and partial compilation favor ng-packagr.

## 2. Mapping SMZ schema node types to @ngx-smz/core

**Decision**: Implement **internal** node renderers that compose **documented** core capabilities: **`SmzFormBuilder`** + **`smz-form-group`** for form trees; **layout** via Tailwind/PrimeFlex utility classes consistent with existing **login** and **card** patterns in **ngx-smz-ui**; headings/text via semantic HTML + SMZ typography classes. **Do not** re-export PrimeNG symbols from `public-api.ts`. Where core has no single “card” primitive matching `smz.card`, use a **thin presentational wrapper** in json-render that uses the same **visual language** as core cards (document the mapping in implementation notes).

**Rationale**: Aligns with **FR-004** (core as abstraction) and existing **SmzLoginBuilder** / form demos.

**Alternatives considered**:

- **Direct PrimeNG in json-render**: Rejected—violates **FR-004** public contract.
- **Only dynamic `SmzFormBuilder` without structural nodes**: Rejected—spec requires page/container/card/heading composition (**FR-003**).

## 3. Invalid spec surface to host

**Decision**: Expose **`@Output() specificationInvalid`** (name finalized in tasks) emitting **`readonly` array** of structured errors (code + message + optional node id/path). On each **`spec` `input` change**, run validation synchronously; if invalid, emit errors and **do not** render interactive login chrome as valid; if valid, clear errors and render. **Console-only** is insufficient per **FR-011**—console may supplement.

**Rationale**: Matches clarification Session 2026-03-24 (Option B) and **FR-015** (runtime replacement).

**Alternatives considered**:

- **Throw from setter**: Poor fit for Angular template binding; optional throw in dev-only not required by spec.

## 4. User actions: `submit` and `navigate`

**Decision**: **`@Output() action`** (or two outputs—decision in tasks) emits discriminated union: **`{ type: 'submit', … }`** and **`{ type: 'navigate', to: string }`**. **`to`** is validated as **app-relative** per §5. Submit includes **raw** `value` object, **`valid`**, **`dirty`**, **`touched`** (and **formId**).

**Rationale**: Matches **FR-007**–**FR-009** and product brief event shapes.

## 5. App-relative `navigate` validation

**Decision**: Accept strings that:

- Start with **`/`** (single leading slash),
- Contain **no** scheme (`:` before `//` or `javascript:`),
- Reject `//`, `http:`, `https:`, `javascript:`, and backslash paths.

Exact regex / allowlist in implementation; document in **contracts**.

**Rationale**: **FR-009** security posture without embedding a full URL parser.

**Alternatives considered**: Allow query strings (`/path?x=1`)—defer to tasks if spec copy includes them; MVP sample uses plain path.

## 6. Unit testing with Vitest

**Decision**: Add **Vitest** test entry for **`projects/ngx-smz-ui-spec-render`** (config at repo root or project-local `vitest.config.ts` per tasks), **`happy-dom`** or **`jsdom`** for DOM-light tests if needed; **heavy** component tests may use **TestBed** with Vitest runner per Angular 21 docs. Prioritize **pure** validation and form-factory tests first.

**Rationale**: Constitution **Principle V**; workspace already references Vitest in some `tsconfig.spec.json` files.

**Alternatives considered**: Karma for new code—rejected by constitution for new tests.

## 7. E2E with Playwright

**Decision**: Add (or extend) **demos** route **“JSON render / login”** with a **static spec** fixture; Playwright asserts visible labels, submit emits (spy via `page.evaluate` or exposed test hook **only in dev**—minimize test-only API surface), keyboard navigation (**SC-006**), and second spec swap (**SC-007**). Prefer **role/label** selectors; add **`data-testid`** on demos page only if needed.

**Rationale**: Meets **SC-004**, **SC-006**, **SC-007** and constitution E2E expectation for user-facing flows.

## 8. CHANGELOG

**Decision**: On first merge-ready release of the library, add **`CHANGELOG.md`** section **`@ngx-smz/ui-spec-render`** describing initial MVP scope and known limits (**FR-013**).

**Rationale**: Extends repository practice to the new package name.
