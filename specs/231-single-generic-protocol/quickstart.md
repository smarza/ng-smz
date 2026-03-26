# Quickstart: Implementing 231-single-generic-protocol

Use this note during implementation and validation. Paths are from the repository root.

---

## 1. Read first

1. Feature spec: `specs/231-single-generic-protocol/spec.md`
2. Normative protocol: `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`
3. Plan: `specs/231-single-generic-protocol/plan.md`
4. Research decisions: `specs/231-single-generic-protocol/research.md`

---

## 2. Build order (path-mapped libraries)

When validating **demos** or E2E, respect peer/import order (constitution Principle XI). Typical sequence:

1. `ngx-smz-ui` (**@ngx-smz/core**) as needed by SMZ components
2. `ngx-smz-ui-spec` (**@ngx-smz/ui-spec**)
3. `ngx-smz-ui-spec-render` (**@ngx-smz/ui-spec-render**)
4. `ngx-smz-ui-spec-host` (**@ngx-smz/ui-spec-host**)
5. Consumer app (e.g. **demos**)

If CI or `e2e-demos` gains new path-mapped dependencies, update `.github/workflows/e2e-demos.yml` build steps and `paths:` filters.

---

## 3. Implementation focus areas

| Area | Project path (approx.) | Intent |
|------|-------------------------|--------|
| Remove standalone renderer | `projects/ngx-smz-ui-spec-render/src/lib/json-renderer/` | Delete component, styles, tests; remove `public-api` exports |
| Public types | `projects/ngx-smz-ui-spec/src/lib/types/`, `projects/ngx-smz-ui-spec-render/src/lib/types/` | Align names and shapes with normative `elements` / flat tree rules |
| Validation | `projects/ngx-smz-ui-spec-render/src/lib/validation/`, `projects/ngx-smz-ui-spec/src/lib/validation/` | Single rule set; structured errors |
| Bridges | `projects/ngx-smz-ui-spec-render/src/lib/import/json-render-dev-to-smz.ts` | Remove or internalize dual-shape normalization |
| Host shape detection | `projects/ngx-smz-ui-spec-host/src/lib/catalog/ui-specification-document-shape.ts` | Collapse multi-public-shape paths |
| Docs & skills | `docs/`, `.cursor/skills/`, `specs/` | One protocol story; historical banners on archived specs |

---

## 4. Quality gates (before merge)

- ESLint: **zero** warnings on touched TypeScript (constitution Principle II).
- `ng build` / TypeScript: success for affected projects.
- Vitest: relevant unit tests pass; migrate tests away from removed component.
- Playwright: E2E in scope pass when demo routes change.
- **CHANGELOG.md**: breaking removals and consumer-facing type changes (Principle VIII).
- Consumer smoke: run **demos** (or spec-narrowed app) against built `dist/` libraries.

---

## 5. Definition of done (cross-check)

- [ ] No public `SmzJsonRendererComponent` / `smz-json-renderer` export or primary doc path
- [ ] Single interchange contract documented; `contracts/canonical-json-render-protocol.md` satisfied
- [ ] No required dual “generic vs SMZ-native” public conversion
- [ ] Negative tests still yield structured validation failures
