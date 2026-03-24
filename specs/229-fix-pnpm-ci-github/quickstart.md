# Quickstart: Verify the pnpm CI fix

## Prerequisites

- Git checkout of branch **`229-fix-pnpm-ci-github`** (or `main` after merge).
- Local **Node** compatible with the repo (see root `package.json` / Volta / team docs if present).

## 1. Confirm single pnpm pin (review)

1. Open **root** `package.json` and locate **`packageManager`** — should be a single `pnpm@…` line.
2. Open **`.github/workflows/e2e-demos.yml`** and confirm the **`Setup pnpm`** step does **not** duplicate a conflicting `version` next to that pin (after implementation: typically no `version` under `pnpm/action-setup`).

## 2. Local smoke (optional)

From the repository root:

```bash
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm run e2e:ci
```

Use a local pnpm version compatible with `packageManager` (e.g. Corepack `corepack enable` then `corepack prepare` as per Node docs, or install matching pnpm).

## 3. CI verification (authoritative)

1. Push the branch or open a PR that touches a path watched by `e2e-demos` (see workflow `paths`), or run **workflow_dispatch** on **E2E Demos (Playwright)** if you have rights.
2. Confirm the run passes **Setup pnpm** and proceeds to **Install dependencies**.

## 4. Success criteria mapping

| Spec ID | How to check |
|---------|----------------|
| SC-001 | Three successful runs; pnpm step green each time. |
| SC-003 | Observe job timeline: setup step stays within a couple of minutes under normal load. |
