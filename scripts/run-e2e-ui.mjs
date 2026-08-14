import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const angularCliPath = require.resolve('@angular/cli/bin/ng');
const playwrightCliPath = require.resolve('@playwright/test/cli');
const serverReadyTimeoutInMilliseconds = 120_000;
const serverPollIntervalInMilliseconds = 1_000;

const workspaceLibraries = [
  'ngx-smz-ui',
  'ngx-smz-ui-layout',
  'ngx-smz-ui-spec',
  'ngx-smz-ui-spec-render',
  'ngx-smz-ui-spec-host',
];

const e2eApplications = [
  { projectName: 'demos', port: 4105 },
  { projectName: 'ui-spec-demo', port: 4106 },
  { projectName: 'e2e-builder-harness', port: 4107 },
];

const startedServerProcesses = [];

function logMessage(message) {
  console.log(`[e2e:ui] ${message}`);
}

function fail(message, exitCode = 1) {
  console.error(`[e2e:ui] ${message}`);
  stopStartedServers();
  process.exit(exitCode);
}

function runNodeCli(cliPath, cliArguments) {
  const result = spawnSync(process.execPath, [cliPath, ...cliArguments], {
    cwd: repositoryRoot,
    stdio: 'inherit',
    env: process.env,
  });

  if (result.error != null) {
    fail(result.error.message);
  }

  if (result.status !== 0) {
    fail(`Command failed: ${path.basename(cliPath)} ${cliArguments.join(' ')}`, result.status ?? 1);
  }
}

function ensurePlaywrightBrowsers() {
  logMessage('Ensuring Playwright Chromium is installed...');
  runNodeCli(path.join(repositoryRoot, 'scripts', 'install-playwright-browsers.mjs'), []);
}

function libraryDistPackagePath(projectName) {
  return path.join(repositoryRoot, 'dist', projectName, 'package.json');
}

function ensureWorkspaceLibraries() {
  const firstMissingIndex = workspaceLibraries.findIndex((projectName) => {
    return fs.existsSync(libraryDistPackagePath(projectName)) === false;
  });

  if (firstMissingIndex < 0) {
    logMessage('Workspace libraries already built in dist/.');
    return;
  }

  for (let index = firstMissingIndex; index < workspaceLibraries.length; index += 1) {
    const projectName = workspaceLibraries[index];

    logMessage(`Building ${projectName} (development)...`);
    runNodeCli(angularCliPath, ['build', projectName, '--configuration', 'development']);
  }
}

async function isHttpUrlReachable(url) {
  try {
    const response = await fetch(url, { redirect: 'manual' });

    return response.status < 500;
  } catch {
    return false;
  }
}

async function waitForHttpUrl(url) {
  const deadline = Date.now() + serverReadyTimeoutInMilliseconds;

  while (Date.now() < deadline) {
    const isReachable = await isHttpUrlReachable(url);

    if (isReachable) {
      return;
    }

    await new Promise((resolve) => {
      setTimeout(resolve, serverPollIntervalInMilliseconds);
    });
  }

  fail(`Timed out after ${serverReadyTimeoutInMilliseconds / 1000}s waiting for ${url}`);
}

function prefixChildOutput(childProcess, label) {
  const writePrefixedLines = (chunk, outputStream) => {
    const text = chunk.toString();
    const lines = text.split(/\r?\n/);

    for (const line of lines) {
      if (line.length > 0) {
        outputStream.write(`[${label}] ${line}\n`);
      }
    }
  };

  childProcess.stdout?.on('data', (chunk) => {
    writePrefixedLines(chunk, process.stdout);
  });

  childProcess.stderr?.on('data', (chunk) => {
    writePrefixedLines(chunk, process.stderr);
  });
}

function startApplicationServer(application) {
  const childProcess = spawn(
    process.execPath,
    [angularCliPath, 'serve', '--project', application.projectName, '--port', String(application.port), '--no-hmr'],
    {
      cwd: repositoryRoot,
      env: process.env,
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );

  prefixChildOutput(childProcess, application.projectName);

  childProcess.on('exit', (code, signal) => {
    const stillTracked = startedServerProcesses.includes(childProcess);

    if (stillTracked && code !== 0 && signal == null) {
      fail(`${application.projectName} exited before becoming ready (code ${code}).`);
    }
  });

  startedServerProcesses.push(childProcess);
}

function stopStartedServers() {
  const processesToStop = startedServerProcesses.splice(0, startedServerProcesses.length);

  for (const childProcess of processesToStop) {
    if (childProcess.pid == null) {
      continue;
    }

    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/pid', String(childProcess.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
      continue;
    }

    childProcess.kill('SIGTERM');
  }
}

async function ensureApplicationServers() {
  for (const application of e2eApplications) {
    const url = `http://localhost:${application.port}`;
    const alreadyRunning = await isHttpUrlReachable(url);

    if (alreadyRunning) {
      logMessage(`Reusing ${application.projectName} at ${url}`);
      continue;
    }

    logMessage(`Starting ${application.projectName} at ${url}...`);
    startApplicationServer(application);
  }

  for (const application of e2eApplications) {
    const url = `http://localhost:${application.port}`;

    logMessage(`Waiting for ${url}...`);
    await waitForHttpUrl(url);
  }
}

function openPlaywrightUi() {
  const extraArguments = process.argv.slice(2);

  logMessage('Opening Playwright UI...');

  const result = spawnSync(
    process.execPath,
    [playwrightCliPath, 'test', '--ui', ...extraArguments],
    {
      cwd: repositoryRoot,
      stdio: 'inherit',
      env: process.env,
    },
  );

  if (result.error != null) {
    fail(result.error.message);
  }

  stopStartedServers();
  process.exit(result.status ?? 0);
}

process.on('SIGINT', () => {
  stopStartedServers();
  process.exit(130);
});

process.on('SIGTERM', () => {
  stopStartedServers();
  process.exit(143);
});

ensurePlaywrightBrowsers();
ensureWorkspaceLibraries();
await ensureApplicationServers();
openPlaywrightUi();
