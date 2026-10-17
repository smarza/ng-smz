import { defineConfig, devices } from '@playwright/test';

const isContinuousIntegration = Boolean(process.env.CI);

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: isContinuousIntegration,
  retries: isContinuousIntegration ? 1 : 0,
  workers: isContinuousIntegration ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  // Baselines visuais do grid (e2e/layout): um arquivo por snapshot e plataforma, sem pasta por teste.
  snapshotPathTemplate: '{testDir}/layout/__screenshots__/{arg}-{platform}{ext}',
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
      testMatch: /(forms|tables|dialogs|login-return|layout)\/.*\.spec\.ts$/,
    },
    {
      name: 'chromium-ui-spec-demo',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4106',
      },
      testMatch: /(ui-spec-ui-render|ui-spec-registry-|ui-spec-protocol-).*\.spec\.ts$/,
    },
    {
      name: 'chromium-harness',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4107',
      },
      testMatch: /harness\/.*\.spec\.ts$/,
    },
  ],
  webServer: [
    {
      command: 'npm run start:demos',
      url: 'http://localhost:4105',
      reuseExistingServer: !isContinuousIntegration,
      timeout: 120_000,
    },
    {
      command: 'npm run start:ui-spec-demo',
      url: 'http://localhost:4106',
      reuseExistingServer: !isContinuousIntegration,
      timeout: 120_000,
    },
    {
      command: 'npm run start:e2e-builder-harness',
      url: 'http://localhost:4107',
      reuseExistingServer: !isContinuousIntegration,
      timeout: 120_000,
    },
  ],
});
