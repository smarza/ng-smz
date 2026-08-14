import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const repositoryRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const skipBrowserDownload = process.env.PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD === '1';
const isContinuousIntegration = process.env.CI === 'true';

if (skipBrowserDownload || isContinuousIntegration) {
  const skipReason = skipBrowserDownload
    ? 'PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1'
    : 'CI=true (E2E workflow installs Chromium explicitly)';

  console.log(`Skipping Playwright Chromium install (${skipReason}).`);
  process.exit(0);
}

const require = createRequire(import.meta.url);
let playwrightCliPath;

try {
  playwrightCliPath = require.resolve('@playwright/test/cli');
} catch (error) {
  console.error('Could not resolve @playwright/test. Run npm/pnpm install from the repository root first.');
  console.error(error);
  process.exit(1);
}

const installResult = spawnSync(
  process.execPath,
  [playwrightCliPath, 'install', 'chromium'],
  {
    cwd: repositoryRoot,
    stdio: 'inherit',
    env: process.env,
  },
);

if (installResult.error != null) {
  console.error(installResult.error);
  process.exit(1);
}

if (installResult.status !== 0) {
  process.exit(installResult.status ?? 1);
}
