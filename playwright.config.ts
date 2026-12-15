import { defineConfig, devices } from '@playwright/test';

const isContinuousIntegration = Boolean(process.env.CI);
// E2E_DIST=<pasta do build do demos>: serve o build pronto em vez de compilar com `ng serve`.
// O CI builda o demos uma vez e todos os shards servem os mesmos arquivos (ver .github/workflows/e2e-demos.yml).
const builtDemos = process.env.E2E_DIST;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: isContinuousIntegration,
  retries: isContinuousIntegration ? 1 : 0,
  workers: isContinuousIntegration ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  // Baselines visuais: um arquivo por snapshot e plataforma, na pasta `__screenshots__` ao lado do spec
  // (e2e/layout para o grid, e2e/design-system para a galeria), sem pasta por teste.
  snapshotPathTemplate: '{testDir}/{testFileDir}/__screenshots__/{arg}-{platform}{ext}',
  expect: { toHaveScreenshot: { maxDiffPixels: 0 } },
  use: {
    trace: isContinuousIntegration ? 'retain-on-failure' : 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium-demos',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4105',
      },
      testMatch: /(forms|tables|dialogs|documents|login-return|layout|toast|tooltip|design-system|theme-editor)\/.*\.spec\.ts$/,
    },
  ],
  webServer: {
    command: builtDemos ? `node scripts/serve-static.mjs "${builtDemos}" 4105` : 'npm run start:demos',
    url: 'http://localhost:4105',
    reuseExistingServer: !isContinuousIntegration,
    timeout: 120_000,
  },
});
