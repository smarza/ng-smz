# MVP E2E scenario map

Maps each MVP Playwright test in `e2e/forms/mvp-forms.spec.ts` to **use case id**, **route**, and **builder capabilities** (see `specs/223-playwright-demo-e2e/data-model.md`).

| Test title (Playwright) | `useCaseId` | Route (`baseURL` path) | Builder capabilities exercised |
|---------------------------|-------------|-------------------------|--------------------------------|
| visibility-condition: dependent text appears when multiselect includes Option 1 | `visibility-condition` | `/forms#visibility-condition` | `visibilityFunction`, multiselect, required text |
| text: required field shows validation after touch and empty value | `text` | `/forms#text` | `validators().required()`, text input |
| checkbox: required checkbox shows validation when left unchecked | `checkbox` | `/forms#checkbox` | `validators().required()`, checkbox |
| checkbox-group: required group shows validation when nothing selected | `checkbox-group` | `/forms#checkbox-group` | `validators().required()`, checkbox group |
| multiselect: selecting an option satisfies required multiselect | `multiselect` | `/forms#multiselect` | `validators().required()`, multiselect |
| all-inputs: representative controls render in one grouped demo | `all-inputs` | `/forms#all-inputs` | Layout/group smoke (multiple control types in one form) |

**Default `baseURL`:** `http://localhost:4105` (see `playwright.config.ts`).
