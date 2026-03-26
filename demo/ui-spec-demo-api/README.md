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

**`scripts/start-demo-api.ps1`** (used by **Start: UI spec demo API** / **Run Ui Spec Demo**) **stops any process already listening on 5097**, then runs **`dotnet run`** in **that** terminal. The Kestrel process is part of the same console process tree: **closing that terminal** (or **Ctrl+C** in it) stops the API. There is no separate “stop” task—VS Code compound tasks do not expose a hook that runs when another task’s terminal closes.

To keep the old “do not kill; exit if the port is busy” behavior:  
`powershell -File scripts/start-demo-api.ps1 -KillExistingIfPortInUse:$false`

If **`dotnet run`** fails with **address already in use** after that, find the PID with **`Get-NetTCPConnection -LocalPort 5097`** and stop it manually.

## CORS

**CORS** allows the Angular dev origins **`http://localhost:4105`** (`pnpm run start:demos`) and **`http://localhost:4106`** (`pnpm run start:ui-spec-demo`). The app calls this API by full URL; alternatively you can add a **dev proxy** and use same-origin `/api` (see feature `quickstart.md`).

## curl

```bash
curl -s http://localhost:5097/api/demo/suppliers-list-spec -H "Accept: application/json"
curl -s http://localhost:5097/api/demo/suppliers-create-form-spec -H "Accept: application/json"
```

JSON payloads live under `Specs/` and are copied to the output directory on build.

## CI and merge-blocking E2E

The merge-blocking workflow **`.github/workflows/e2e-demos.yml`** does **not** install .NET or run this API. Playwright scenarios under `e2e/ui-spec-ui-render-*.spec.ts` are **offline-safe**: they exercise tabs and the **API** tab UI without requiring a successful HTTP response from Kestrel. To validate end-to-end fetch from the browser, run **`pnpm run start:ui-spec-demo`** and **`dotnet run`** locally as described above.

Per `specs/230-ui-spec-ui-render/plan.md`, adding **`dotnet build`** to CI for this folder is **optional** and not required for current E2E coverage.
