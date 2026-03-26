# Contract: workspace integration (demos, scripts, VS Code, CI)

**Audience**: Maintainers implementing **FR-027**–**FR-032** and **SC-011**  
**Normative spec**: `spec.md` section **Workspace integration**

This document mirrors the tables in `spec.md` so tooling reviews have a stable anchor.

## 1. Demo application scope

| Requirement | Rule |
|-------------|------|
| **FR-027** | **`demo/ui-spec-demo`** is the integrated demo for **ui-spec + host + render**. Remove **`/json-render`** route, **`pages/demos/json-render/**`, nav and home references to a standalone JSON-render-only demo. |
| **FR-028** | **Playwright** `chromium-ui-spec-demo` **`testMatch`** must not include standalone **`json-render`** spec files; delete or merge **`e2e/json-render-*.spec.ts`**. |

## 2. Root `package.json` scripts

Map script tokens when **`angular.json`** projects are renamed:

| Legacy token | Target token |
|--------------|----------------|
| `build-watch:json-render` | `build-watch:ui-spec-render` |
| `build-watch:ui-render` | `build-watch:ui-spec-host` |
| `test:json-render*` | `test:ui-spec-render*` |
| `test:ui-render*` | `test:ui-spec-host*` |
| `lint:json-render` | `lint:ui-spec-render` |
| `lint:ui-render` | `lint:ui-spec-host` |

## 3. `.vscode/tasks.json`

| Legacy label | Target label |
|--------------|--------------|
| `Build smz-json-render` | `Build ui-spec-render` |
| `Build ui-render` | `Build ui-spec-host` |
| `Run Ui Spec Demo` `dependsOn` | Includes **`Build ui-spec-render`** and **`Build ui-spec-host`** in order after **ui-spec**. |

## 4. `playwright.config.ts`

- **`chromium-ui-spec-demo.testMatch`**: only **`ui-spec-ui-render`** (and shared helpers if needed)—**not** `json-render` filenames.

## 5. `.github/workflows/e2e-demos.yml`

- **`paths`**: **`projects/ngx-smz-ui-spec-render/**`**, **`projects/ngx-smz-ui-spec-host/**`** (when folders exist) replace **`ngx-smz-ui-spec-render`** / **`ngx-smz-ui-spec-host`**.
- **Build step**: `ng build ngx-smz-ui-spec-render` and `ng build ngx-smz-ui-spec-host` with correct dependency order.

## 6. Root `tsconfig.json` `paths`

| Legacy | Target |
|--------|--------|
| `@ngx-smz/ui-spec-render` → `./dist/ngx-smz-ui-spec-render` | `@ngx-smz/ui-spec-render` → `./dist/ngx-smz-ui-spec-render` |
| `@ngx-smz/ui-spec-host` → `./dist/ngx-smz-ui-spec-host` | `@ngx-smz/ui-spec-host` → `./dist/ngx-smz-ui-spec-host` |

## 7. `projects/demos`

- **FR-032**: Remove **`@ngx-smz/ui-spec-render`** from **`tsconfig.app.eslint.json`** if no source imports.

## 8. `angular.json`

- Rename projects **`ngx-smz-ui-spec-render`** / **`ngx-smz-ui-spec-host`** to match **`ngx-smz-ui-spec-render`** / **`ngx-smz-ui-spec-host`** when executing the package rename.
