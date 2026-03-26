# UI spec demo API (local only)

Minimal **ASP.NET Core** service for the **ng-smz** `ui-spec-ui-render` **demos** page (**API** tab). **No authentication**. Not for production.

- **Spec**: `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\contracts\demo-api-contract.md`
- **Default URL**: `http://localhost:5097` (see `Properties/launchSettings.json`)

## Run

From the repository root:

```bash
dotnet run --project demo/ui-spec-demo-api/UiSpecDemoApi.csproj
```

Or from this folder:

```bash
dotnet run
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/demo/suppliers-list-spec` | JSON UI spec: supplier **list** with **tags** (tones + icon glyphs). |
| `GET` | `/api/demo/suppliers-create-form-spec` | JSON UI spec: **create supplier** form (pretend submit). |

## Port already in use (5097)

If **`dotnet run`** fails with **address already in use**, another process (often a previous demo API from **Run Demos** or a terminal) is still bound to **5097**. Stop that process, or use the VS Code task **Start: UI spec demo API** / **Run Demos**: it runs `scripts/start-demo-api.ps1`, which **skips** starting a second listener when port **5097** is already accepting connections and still prints the line VS Code expects so **`start:demos`** can proceed.

## CORS

**CORS** allows the **demos** dev origin **`http://localhost:4105`** (`pnpm run start:demos`). The Angular app calls this API by full URL; alternatively you can add a **dev proxy** in `projects/demos` and use same-origin `/api` (see feature `quickstart.md`).

## curl

```bash
curl -s http://localhost:5097/api/demo/suppliers-list-spec -H "Accept: application/json"
curl -s http://localhost:5097/api/demo/suppliers-create-form-spec -H "Accept: application/json"
```

JSON payloads live under `Specs/` and are copied to the output directory on build.

## CI and merge-blocking E2E

The merge-blocking workflow **`.github/workflows/e2e-demos.yml`** does **not** install .NET or run this API. Playwright scenarios under `e2e/ui-spec-ui-render-*.spec.ts` are **offline-safe**: they exercise tabs and the **API** tab UI without requiring a successful HTTP response from Kestrel. To validate end-to-end fetch from the browser, run **`pnpm run start:demos`** and **`dotnet run`** locally as described above.

Per `specs/230-ui-spec-ui-render/plan.md`, adding **`dotnet build`** to CI for this folder is **optional** and not required for current E2E coverage.
