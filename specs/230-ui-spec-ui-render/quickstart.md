# Quickstart: JSON-Render product stack (ui-spec + ui-spec-host + ui-spec-render)

**Branch**: `230-ui-spec-ui-render` | **Spec**: `spec.md`

High-level workflow for consumer teams: **prompt → spec → builder code → host components using the host package** (User Story 5, **SC-002**). This document names **npm packages** (target: **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`**; legacy names may still appear in the repo per **A-011**), **Angular CLI project names**, **build order**, and **demo** routes so a new developer can run the sample screen without MVP-only shortcuts.

**Primary demo app**: **`demo/ui-spec-demo`** (`pnpm run start:ui-spec-demo`, port **4106**). The **integrated** ui-spec + host + render surface is **`/ui-spec-ui-render`** (not the removed standalone **`/json-render`** route—**FR-027**).

---

## Prerequisites

- Workspace or consumer app on **Angular ^21** aligned with this repo.
- **`@ngx-smz/core`** (`ngx-smz-ui` build output) available for **`@ngx-smz/ui-spec-host`** (published today as **`@ngx-smz/ui-spec-host`** until rename).
- Local development: root `tsconfig` path mappings to `dist/<library>`; run **`ng build`** for each path-mapped library in **dependency order** before `ng serve` or Playwright (Constitution **Principle XI**).

### Package names vs Angular workspace projects

| npm package | `tsconfig` path | Angular `ng build` project |
|-------------|-----------------|----------------------------|
| **`@ngx-smz/core`** | `./dist/ngx-smz-ui` | `ngx-smz-ui` |
| **`@ngx-smz/layout`** | `./dist/ngx-smz-ui-layout` | `ngx-smz-ui-layout` |
| **`@ngx-smz/ui-spec-render`** → **`@ngx-smz/ui-spec-render`** | `./dist/ngx-smz-ui-spec-render` → `./dist/ngx-smz-ui-spec-render` | `ngx-smz-ui-spec-render` → `ngx-smz-ui-spec-render` |
| **`@ngx-smz/ui-spec`** | `./dist/ngx-smz-ui-spec` | `ngx-smz-ui-spec` |
| **`@ngx-smz/ui-spec-host`** → **`@ngx-smz/ui-spec-host`** | `./dist/ngx-smz-ui-spec-host` → `./dist/ngx-smz-ui-spec-host` | `ngx-smz-ui-spec-host` → `ngx-smz-ui-spec-host` |

**Build order (conceptual)**:

1. `ngx-smz-ui` (**@ngx-smz/core**)
2. `ngx-smz-ui-layout` when a consuming app imports **`@ngx-smz/layout`**
3. **`ngx-smz-ui-spec-render`** (**target: `@ngx-smz/ui-spec-render`**) — peers **`@ngx-smz/core`**, **`@ngx-smz/ui-spec`**
4. **`ngx-smz-ui-spec`** (**@ngx-smz/ui-spec**) — no other `@ngx-smz/*` runtime deps except allowed peers
5. **`ngx-smz-ui-spec-host`** (**target: `@ngx-smz/ui-spec-host`**) — peers **`@ngx-smz/core`**, **`@ngx-smz/ui-spec-render`** (→ ui-spec-render), **`@ngx-smz/ui-spec`**

CI: when adding or renaming path-mapped packages consumed by **`demo/ui-spec-demo`** or **`projects/demos`**, update **`.github/workflows/e2e-demos.yml`** build steps and `paths:` filters (**FR-031**).

### One-shot library builds (repository root)

Run after cloning or when library sources change (PowerShell or bash):

```bash
ng build ngx-smz-ui
ng build ngx-smz-ui-layout
ng build ngx-smz-ui-spec-render
ng build ngx-smz-ui-spec
ng build ngx-smz-ui-spec-host
```

Omit **`ngx-smz-ui-layout`** only if nothing you are running resolves **`@ngx-smz/layout`**. **`demo/ui-spec-demo`** needs the full chain for **host + render** libraries.

### Watch mode (optional)

From `package.json` at the repo root:

- `pnpm run build-watch:ui-spec` — `ng build ngx-smz-ui-spec --watch`
- `pnpm run build-watch:ui-render` — `ng build ngx-smz-ui-spec-host --watch` (→ **`build-watch:ui-spec-host`** after rename)
- `pnpm run build-watch:json-render` — `ng build ngx-smz-ui-spec-render --watch` (→ **`build-watch:ui-spec-render`** after rename)

Start **`ngx-smz-ui`** (and layout) in watch mode with **`pnpm run build-watch:smz-ui`** / **`build-watch:smz-ui-layout`** when you change those libraries.

---

## End-to-end workflow (repeatable)

1. **Prompt → spec artifact**  
   Use AI skills (**Skills** below) or hand-author JSON that conforms to `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` and **`@ngx-smz/ui-spec`** types. Validate with **`validateUiSpecification`** (or your pipeline) before treating the document as production-ready.

2. **Spec → builder (optional)**  
   Mirror the same screen with **`@ngx-smz/ui-spec`** fluent builders; **`Build()`** must stay semantically equivalent to the JSON (**FR-011**).

3. **Builder or JSON → host**  
   Pass either shape into **`@ngx-smz/ui-spec-host`** (today **`@ngx-smz/ui-spec-host`**) using the single canonical specification input (**FR-011**). Implement subscriptions per **`projects/ngx-smz-ui-spec-host/docs/host-integration.md`** (**FR-015**).

4. **Outcomes**  
   Subscribe to the **structured channel** for validation and interaction results (**FR-010**); see `contracts/renderer-host-channel.md`.

5. **Parity check**  
   Compare static JSON and **`Build()`** for the same screen; use **`specs/230-ui-spec-ui-render/protocol-coverage-matrix.md`** so you only rely on **supported** renderer capabilities.

---

## Demo entry points (this repository)

### `demo/ui-spec-demo` (primary for ui-spec + host + render)

```bash
pnpm run start:ui-spec-demo
```

- **Dev server**: [http://localhost:4106/](http://localhost:4106/) (port **4106**).
- **UI spec + UI render** sample: [http://localhost:4106/ui-spec-ui-render](http://localhost:4106/ui-spec-ui-render) — **`demo/ui-spec-demo/src/app/app.routes.ts`**. **PrimeNG** tabbed demo (**FR-022**–**FR-024**). **No** standalone **`/json-render`** route (**FR-027**).

Rebuild libraries (`ng build` chain) before **`start:ui-spec-demo`** when library sources change.

### `projects/demos` (forms and other SMZ demos; port 4105)

```bash
pnpm run start:demos
```

- **Dev server**: [http://localhost:4105/](http://localhost:4105/). Used by Playwright **forms** E2E. Not the primary **ui-spec** stack demo unless your team still mirrors a route there—**spec** normative demo is **`ui-spec-demo`** above.

### Demo API (.NET 10, local)

For the **API** tab (**FR-024**), start the minimal service **Kestrel** (default **`http://localhost:5097`**, see `demo/ui-spec-demo-api/Properties/launchSettings.json`):

```bash
dotnet run --project demo/ui-spec-demo-api/UiSpecDemoApi.csproj
```

- **Contract**: `specs/230-ui-spec-ui-render/contracts/demo-api-contract.md`.
- **Demos base URL for HTTP calls**: `projects/demos/src/app/pages/demos/ui-spec-ui-render/ui-spec-demo-api.config.ts` exports **`UI_SPEC_DEMO_API_BASE_URL`** (`http://localhost:5097`); must stay aligned with Kestrel.
- **Browser access**: the demo API should enable **CORS** for **`http://localhost:4106`** ( **`ui-spec-demo`** ) and **`http://localhost:4105`** if **`projects/demos`** still calls the API. The app may call the API by **absolute URL**. See **`demo/ui-spec-demo`** API config files for the canonical base URL.

---

## Workflow (summary)

1. **Author or generate a spec**  
   Use AI skills (Cursor + Copilot) or hand-write JSON that conforms to `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` and **`@ngx-smz/ui-spec`** types.

2. **Optional: maintain with builders**  
   Compose **`@ngx-smz/ui-spec`** fluent builders; call **`Build()`** to obtain the reactive spec value.

3. **Host**  
   Pass the spec into **`@ngx-smz/ui-spec-host`** (single entry point for JSON **or** builder output—**FR-011**).

4. **Wire state and actions**  
   Follow the documented **host integration model** (**FR-015**): NGXS or other state aligned with **`@ngx-smz/core`** patterns.

5. **Handle outcomes**  
   Subscribe to the **structured channel** for validation errors and interaction outcomes (**FR-010**); see `contracts/renderer-host-channel.md`.

---

## Parity checks

- Compare **playground-style** JSON and **builder** output for the same screen (login reference: **FR-009**, **SC-001**).
- Consult the **protocol coverage matrix** for what is **supported** vs **explicit failure** in the current **ui-spec-host** / **ui-spec-render** release.

---

## Skills

Use repository-published **Cursor** and **GitHub Copilot** skill artifacts (**FR-007**): one skill for **spec generation**, one for **builder code**—same rules, platform-specific packaging only when required.

| Platform | Spec generation | Builder code | Parity notes |
|----------|-------------------|--------------|--------------|
| **Cursor** (SKILL-style) | `projects/ngx-smz-ui-spec/docs/references/skills/spec-generation/SKILL.md` | `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md` | Shared rules: `projects/ngx-smz-ui-spec/docs/references/skills/_shared/protocol-rules.md` |
| **GitHub Copilot** | `.github/copilot-instructions.md` (section **Spec generation**); `.github/prompts/ui-spec-spec-generation.prompt.md` | `.github/copilot-instructions.md` (section **Builder code**); `.github/prompts/ui-spec-builder-code.prompt.md` | `specs/230-ui-spec-ui-render/skills-parity.md` |

---

## Where to look next

| Topic | Location |
|--------|----------|
| Protocol details | `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` |
| Entities & rules | `data-model.md` |
| Design decisions | `research.md` |
| Implementation tasks | `tasks.md` (from `/speckit.tasks`, not created by `/speckit.plan`) |
| Cursor vs Copilot skills | `skills-parity.md` |
