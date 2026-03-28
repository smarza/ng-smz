---
description: "Task list for feature 230-ui-spec-ui-render (JSON-Render product stack)"
---

# Tasks: JSON-Render product stack (ui-spec + ui-spec-host + ui-spec-render)

**Input**: Design documents from `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Per `spec.md` and `.specify/memory/constitution.md`: **Vitest** for libraries; **Playwright** for merge-blocking E2E (`e2e/`).

**CI**: Update `F:\Repositories\Lib\ng-smz\.github\workflows\e2e-demos.yml` when path-mapped libraries or demo apps change (**FR-031**, Principle XI).

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Parallelizable (different files, no blocking dependency on incomplete sibling tasks)
- **[Story]**: `[US1]`–`[US7]`, `[US3b]`, or **`[WI]`** = workspace integration (**FR-027**–**FR-032**, **SC-011**)
- Every open task includes at least one **absolute file path**

---

## Archive: Phases 1–11 (completed — T001–T063)

**Status**: **63** tasks **completed** (all `[X]`). Covered: **`@ngx-smz/ui-spec`** and **`@ngx-smz/ui-spec-host`** library setup, validation, builders, declarative renderer, catalog, host channel, bindings, skills, quickstart, **demo/ui-spec-demo-api** (.NET 10), TabView demo work, polish (CI, CHANGELOG, ESLint). Historical detail: git history / previous revision of this file.

**Note**: Later **spec** updates (**2026-03-26**) require **`demo/ui-spec-demo`** as the **primary** integrated demo (port **4106**), removal of the standalone **`/json-render`** demo, and target package names **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`**. The following **Phase 12** tasks align the repository with `spec.md`, `plan.md`, and `contracts/workspace-integration.md`.

---

## Phase 12: Workspace integration (spec FR-027–FR-032, SC-011)

**Purpose**: Remove the **json-render-only** demo surface; align **npm scripts**, **VS Code tasks**, **Playwright**, **CI**, and **tsconfig** with **`ui-spec-host`** / **`ui-spec-render`** naming; verify **`demo/ui-spec-demo`** (not a duplicate under **`projects/demos`**).

**Checkpoint**: No **`/json-render`** route in **`demo/ui-spec-demo`**; **`e2e:ci`** green; **`playwright.config.ts`** `chromium-ui-spec-demo` matches only **`ui-spec-ui-render`** specs.

### Tests (Workspace integration)

- [X] T064 [P] [WI] Update Playwright project `chromium-ui-spec-demo` in `F:\Repositories\Lib\ng-smz\playwright.config.ts` so `testMatch` excludes standalone `json-render` filenames and only includes `ui-spec-ui-render` specs (**FR-028**)
- [X] T065 [P] [WI] Merge any still-needed keyboard/action coverage from `F:\Repositories\Lib\ng-smz\e2e\json-render-keyboard.spec.ts`, `F:\Repositories\Lib\ng-smz\e2e\json-render-actions.spec.ts`, and `F:\Repositories\Lib\ng-smz\e2e\json-render-login-layout.spec.ts` into `F:\Repositories\Lib\ng-smz\e2e\ui-spec-ui-render-keyboard.spec.ts` and/or `F:\Repositories\Lib\ng-smz\e2e\ui-spec-ui-render-tabs.spec.ts`, then delete the obsolete `json-render-*.spec.ts` files (**FR-028**)

### Implementation (Workspace integration)

- [X] T066 [WI] Remove lazy route `path: 'json-render'` and its `loadComponent` import from `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo\src\app\app.routes.ts` (**FR-027**)
- [X] T067 [P] [WI] Delete `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo\src\app\pages\demos\json-render\json-render-demo.component.ts`, `json-render-demo.component.html`, and `json-render-demo.component.scss` (**FR-027**)
- [X] T068 [WI] Remove **JSON Render** nav item from `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo\src\app\layout\demo-nav.config.ts` (**FR-027**)
- [X] T069 [P] [WI] Update copy in `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo\src\app\pages\home\home.component.html` so it does not advertise a separate **json-render-only** path (**FR-027**)
- [X] T070 [P] [WI] Remove unused assets under `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo\src\assets\json-render\` or relocate fixtures used by **`ui-spec-ui-render`** tests to an agreed path under `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo\src\assets\` (**FR-027**)
- [X] T071 [P] [WI] Remove unused **`@ngx-smz/ui-spec`** / **`@ngx-smz/ui-spec-render`** / **`@ngx-smz/ui-spec-host`** path mappings from `F:\Repositories\Lib\ng-smz\projects\demos\tsconfig.app.eslint.json` if no source file imports them (**FR-032**)
- [X] T072 [WI] When **`angular.json`** projects are renamed to `ngx-smz-ui-spec-render` and `ngx-smz-ui-spec-host`, update root `F:\Repositories\Lib\ng-smz\package.json` scripts: `build-watch:json-render` → `build-watch:ui-spec-render`, `build-watch:ui-render` → `build-watch:ui-spec-host`, and matching `test:*` / `lint:*` keys (**FR-029**)
- [X] T073 [WI] Rename tasks **Build smz-json-render** / **Build ui-render** and **`Run Ui Spec Demo`** `dependsOn` in `F:\Repositories\Lib\ng-smz\.vscode\tasks.json` to match new npm script names (**FR-030**)
- [X] T074 [WI] Update `paths:` filters and `pnpm exec ng build` lines in `F:\Repositories\Lib\ng-smz\.github\workflows\e2e-demos.yml` for renamed library folders and project keys (**FR-031**)
- [X] T075 [WI] Add or adjust `paths` entries in root `F:\Repositories\Lib\ng-smz\tsconfig.json` for `@ngx-smz/ui-spec-render` and `@ngx-smz/ui-spec-host` pointing at `./dist/...` outputs when package rename ships (**FR-031**)
- [X] T076 [P] [WI] Update `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo\tailwind.config.js` content globs if library source folders are renamed (**FR-032**)
- [X] T077 [WI] Ensure **CORS** (or documented proxy) allows **`http://localhost:4106`** for **`ui-spec-demo`** in `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo-api\` (e.g. `Program.cs` or middleware) per **`quickstart.md`** (**SC-010** alignment)

### Polish (Workspace integration)

- [X] T078 [P] [WI] Update `F:\Repositories\Lib\ng-smz\CHANGELOG.md` for demo route removal, script renames, and npm package rename (**A-011**)
- [X] T079 [P] [WI] Amend `F:\Repositories\Lib\ng-smz\.specify\memory\constitution.md` to include **`@ngx-smz/ui-spec-host`** and **`@ngx-smz/ui-spec-render`** in Principles I, V, VI, VIII, XI when those packages replace **`@ngx-smz/ui-render`** / **`@ngx-smz/json-render`** in the workspace
- [X] T080 [WI] Run `pnpm run e2e:ci` from `F:\Repositories\Lib\ng-smz` after **T064**–**T077** and fix regressions until green (**SC-011**)

---

## Phase 13: Architecture — single generic spec catalog (FR-025, FR-026)

**Purpose**: **`@ngx-smz/ui-spec-render`** maps **generic** protocol kinds to **`@ngx-smz/core`** **without** a mandatory intermediate SMZ-only interchange document; **`@ngx-smz/ui-spec-host`** stays the integration boundary (**spec.md** architecture update).

**Checkpoint**: **FR-026** satisfied for supported paths or documented interim conversion with exit criteria in **`protocol-coverage-matrix.md`**.

### Implementation

- [X] T081 [P] Refactor `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\catalog\convert-validated-ui-specification-to-smz-spec.ts` and related catalog modules so rendering does not **require** a distinct SMZ-only public interchange shape where the spec forbids it (**FR-026**); prefer direct kind → component dispatch in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\` or merged render package as designed
- [X] T082 Update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\README.md` and `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\protocol-coverage-matrix.md` to describe **FR-025** / **FR-026** behavior and any transitional **`SmzJsonRenderSpec`** usage (**internal only**)
- [X] T083 [P] Add or extend Vitest coverage under `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\catalog\` for direct-mapping assumptions (**FR-026**)

---

## Dependencies and execution order

### Phase dependencies

| Phase | Depends on |
|-------|------------|
| **Phase 12 (WI)** | May start immediately; **T080** depends on **T064**–**T077** |
| **Phase 13 (FR-025/026)** | May overlap **Phase 12** only where file conflicts are avoided; **T081**–**T083** touch **`ngx-smz-ui-spec-host`** / **`ngx-smz-ui-spec-render`** |

### Parallel opportunities (Phase 12)

- **T064** parallel with **T066**–**T070** (different files) after route removal plan is agreed
- **T071** parallel with **T076**
- **T078** parallel with **T079**

### Suggested order

1. **T066** → **T067** → **T068**–**T070** (demo cleanup)
2. **T064**–**T065** (Playwright)
3. **T072**–**T075** (tooling + CI + tsconfig) when rename is executed
4. **T076**–**T077**
5. **T078**–**T080**
6. Phase 13 when Phase 12 is stable or in parallel by developer

---

## Implementation strategy

### MVP increment (workspace)

Complete **Phase 12** (**T064**–**T080**) before shipping renamed packages so **SC-011** holds.

### Architecture increment

**Phase 13** may follow a **major/minor** version bump for **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`** consumers (**A-011**).

---

## Task summary

| Metric | Value |
|--------|------:|
| **Archived complete** | 63 (T001–T063) |
| **Open (Phase 12–13)** | 0 (T064–T083 completed) |
| **Phase 12** | 17 |
| **Phase 13** | 3 |

### Task count per track

| Track | Open tasks |
|-------|:----------:|
| **Workspace integration [WI]** | 0 |
| **Architecture FR-025/026** | 0 |

### Format validation

- Completed tasks use `- [X]` with sequential IDs **T064**–**T083**.
- **[P]** only on parallel-safe tasks.
- **[WI]** on workspace integration tasks tied to **FR-027**–**FR-032**.
- Each task includes at least one **absolute path** under `F:\Repositories\Lib\ng-smz\`.

---

## Notes

- **Package/folder rename** (**T072**–**T075**) should be one coordinated PR: update **`angular.json`**, **`ng-package.json`**, **`package.json`** names, imports, and **`dist/`** paths together.
- If **Phase 13** **`T081`** risks large churn, split into sub-PRs per catalog kind with matrix updates.
