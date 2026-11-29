import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const localTokenFilePath = path.join(repositoryRoot, '.npm-token');
const localEnvFilePath = path.join(repositoryRoot, '.env');
const npmRegistryUrl = 'https://registry.npmjs.org/';
const npmRegistryAuthEntry = '//registry.npmjs.org/:_authToken';

const packageDefinitions = {
  kit: {
    label: '@ngx-smz/ui-kit',
    buildScriptName: 'build-prod-smz-ui-kit',
    distFolderName: 'ngx-smz-ui-kit',
    sourcePackageJsonPath: path.join(repositoryRoot, 'projects', 'ngx-smz-ui-kit', 'package.json'),
    logPrefix: 'publish:kit',
  },
  core: {
    label: '@ngx-smz/core',
    buildScriptName: 'build-prod-smz-ui',
    distFolderName: 'ngx-smz-ui',
    sourcePackageJsonPath: path.join(repositoryRoot, 'projects', 'ngx-smz-ui', 'package.json'),
    logPrefix: 'publish:smz-ui',
  },
  layout: {
    label: '@ngx-smz/layout',
    buildScriptName: 'build-prod-smz-ui-layout',
    distFolderName: 'ngx-smz-ui-layout',
    sourcePackageJsonPath: path.join(repositoryRoot, 'projects', 'ngx-smz-ui-layout', 'package.json'),
    logPrefix: 'publish:layout',
  },
};

const cliFlags = parseCliFlags(process.argv.slice(2));
const selectedPackage = packageDefinitions[cliFlags.packageName];
const packageLabel = selectedPackage.label;
const buildScriptName = selectedPackage.buildScriptName;
const distFolderPath = path.join(repositoryRoot, 'dist', selectedPackage.distFolderName);
const distPackageJsonPath = path.join(distFolderPath, 'package.json');
const sourcePackageJsonPath = selectedPackage.sourcePackageJsonPath;
const logPrefix = selectedPackage.logPrefix;

let temporaryDirectoryPathToCleanup = null;

function logMessage(message) {
  console.log(`[${logPrefix}] ${message}`);
}

function fail(message, exitCode = 1) {
  console.error(`[${logPrefix}] ${message}`);
  process.exit(exitCode);
}

function parseCliFlags(argumentsList) {
  const flags = {
    dryRun: false,
    skipBuild: false,
    pack: false,
    tag: '',
    packageName: 'core',
  };

  for (let index = 0; index < argumentsList.length; index += 1) {
    const argument = argumentsList[index];

    if (argument === '--dry-run') {
      flags.dryRun = true;
      continue;
    }

    if (argument === '--skip-build') {
      flags.skipBuild = true;
      continue;
    }

    if (argument === '--pack') {
      flags.pack = true;
      continue;
    }

    if (argument === '--package') {
      const packageValue = argumentsList[index + 1];

      if (packageValue == null || packageValue.startsWith('--')) {
        fail('Flag --package requer um valor (kit | core | layout).');
      }

      if (packageDefinitions[packageValue] == null) {
        fail(`Pacote desconhecido: ${packageValue}. Use: kit | core | layout`);
      }

      flags.packageName = packageValue;
      index += 1;
      continue;
    }

    if (argument === '--tag') {
      const tagValue = argumentsList[index + 1];

      if (tagValue == null || tagValue.startsWith('--')) {
        fail('Flag --tag requer um valor (ex.: --tag next).');
      }

      flags.tag = tagValue;
      index += 1;
      continue;
    }

    fail(
      `Argumento desconhecido: ${argument}\nUso: node scripts/publish-smz-ui.mjs [--package kit|core|layout] [--dry-run] [--skip-build] [--pack] [--tag <dist-tag>]`,
    );
  }

  return flags;
}

function runNpm(npmArguments, options = {}) {
  const result = spawnSync('npm', npmArguments, {
    cwd: options.cwd ?? repositoryRoot,
    env: options.env ?? process.env,
    stdio: options.stdio ?? 'inherit',
    shell: true,
    encoding: 'utf8',
  });

  if (result.error != null) {
    fail(result.error.message);
  }

  return result;
}

function stripWrappingQuotes(value) {
  const trimmedValue = value.trim();
  const hasDoubleQuotes = trimmedValue.startsWith('"') && trimmedValue.endsWith('"');
  const hasSingleQuotes = trimmedValue.startsWith("'") && trimmedValue.endsWith("'");

  if (hasDoubleQuotes || hasSingleQuotes) {
    return trimmedValue.slice(1, -1).trim();
  }

  return trimmedValue;
}

function isUsableNpmToken(token) {
  if (token == null) {
    return false;
  }

  const normalizedToken = token.trim();
  const looksLikePlaceholder = /^(your[_-]?token|changeme|todo|xxx+)$/i.test(normalizedToken);
  const looksLikeEnvSubstitution = normalizedToken.startsWith('${') && normalizedToken.endsWith('}');

  if (normalizedToken.length === 0) {
    return false;
  }

  if (looksLikePlaceholder) {
    return false;
  }

  if (looksLikeEnvSubstitution) {
    return false;
  }

  return true;
}

function readTokenFromKeyValueFile(filePath, tokenKeys) {
  if (fs.existsSync(filePath) === false) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const lines = fileContents.split(/\r?\n/);

  for (const line of lines) {
    const trimmedLine = line.trim();
    const isComment = trimmedLine.startsWith('#') || trimmedLine.startsWith(';');

    if (trimmedLine.length === 0 || isComment) {
      continue;
    }

    const separatorIndex = trimmedLine.indexOf('=');

    if (separatorIndex < 0) {
      continue;
    }

    const key = trimmedLine.slice(0, separatorIndex).trim();
    const rawValue = stripWrappingQuotes(trimmedLine.slice(separatorIndex + 1));

    if (tokenKeys.includes(key) && isUsableNpmToken(rawValue)) {
      return rawValue;
    }
  }

  return null;
}

function readRawTokenFile(filePath) {
  if (fs.existsSync(filePath) === false) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const keyValueToken = readTokenFromKeyValueFile(filePath, ['NPM_TOKEN', 'NODE_AUTH_TOKEN']);

  if (keyValueToken != null) {
    return keyValueToken;
  }

  const firstNonCommentLine = fileContents
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.length > 0 && line.startsWith('#') === false);

  if (firstNonCommentLine == null) {
    return null;
  }

  const token = stripWrappingQuotes(firstNonCommentLine);

  if (isUsableNpmToken(token) === false) {
    return null;
  }

  return token;
}

function readTokenFromNpmrc(npmrcPath) {
  if (fs.existsSync(npmrcPath) === false) {
    return null;
  }

  const fileContents = fs.readFileSync(npmrcPath, 'utf8');
  const lines = fileContents.split(/\r?\n/);

  for (const line of lines) {
    const trimmedLine = line.trim();
    const isAuthTokenLine = trimmedLine.startsWith(`${npmRegistryAuthEntry}=`)
      || trimmedLine.startsWith(`${npmRegistryAuthEntry} =`);

    if (isAuthTokenLine === false) {
      continue;
    }

    const separatorIndex = trimmedLine.indexOf('=');
    const token = stripWrappingQuotes(trimmedLine.slice(separatorIndex + 1));

    if (isUsableNpmToken(token)) {
      return token;
    }
  }

  return null;
}

function resolveNpmToken() {
  const environmentToken = process.env.NPM_TOKEN ?? process.env.NODE_AUTH_TOKEN;

  if (isUsableNpmToken(environmentToken)) {
    return {
      token: environmentToken.trim(),
      source: 'variavel de ambiente NPM_TOKEN / NODE_AUTH_TOKEN',
    };
  }

  const localTokenFileValue = readRawTokenFile(localTokenFilePath);

  if (localTokenFileValue != null) {
    return {
      token: localTokenFileValue,
      source: '.npm-token (raiz do repositorio)',
    };
  }

  const localEnvToken = readTokenFromKeyValueFile(localEnvFilePath, ['NPM_TOKEN', 'NODE_AUTH_TOKEN']);

  if (localEnvToken != null) {
    return {
      token: localEnvToken,
      source: '.env (raiz do repositorio)',
    };
  }

  const userNpmrcToken = readTokenFromNpmrc(path.join(os.homedir(), '.npmrc'));

  if (userNpmrcToken != null) {
    return {
      token: userNpmrcToken,
      source: '~/.npmrc',
    };
  }

  return null;
}

function printAuthSetupHelp() {
  console.error(`
Autenticacao npm em falta. Configura um token de automacao UMA vez; o script nao pede login.

1. Em https://www.npmjs.com/settings/~/tokens crie um Granular Access Token:
   - Type: Automation  (bypassa 2FA; tokens "Publish" pedem OTP e quebram o fluxo)
   - Permissions: Read and write
   - Packages: ${packageLabel}

2. Guarda o token num destes sitios (o script procura nesta ordem):
   - Variavel de ambiente persistente NPM_TOKEN  (recomendado no Windows)
   - Ficheiro ${localTokenFilePath}  (gitignored; o token sozinho numa linha)
   - Ficheiro ${localEnvFilePath} com NPM_TOKEN=...
   - ~/.npmrc: ${npmRegistryAuthEntry}=<token>

No Windows, para persistir sem prompts:
  setx NPM_TOKEN "o-teu-token"
  (abre um terminal novo depois do setx)
`);
}

function createTemporaryNpmUserconfig(token) {
  const temporaryDirectoryPath = fs.mkdtempSync(path.join(os.tmpdir(), 'ngx-smz-npm-'));
  const userconfigPath = path.join(temporaryDirectoryPath, '.npmrc');
  const npmrcContents = [
    `${npmRegistryAuthEntry}=${token}`,
    'always-auth=true',
    `registry=${npmRegistryUrl}`,
    '',
  ].join('\n');

  fs.writeFileSync(userconfigPath, npmrcContents, { encoding: 'utf8', mode: 0o600 });

  return {
    temporaryDirectoryPath,
    userconfigPath,
  };
}

function removeTemporaryDirectory(directoryPath) {
  if (directoryPath == null) {
    return;
  }

  fs.rmSync(directoryPath, { recursive: true, force: true });
}

function registerTemporaryNpmUserconfig(directoryPath) {
  temporaryDirectoryPathToCleanup = directoryPath;
}

function cleanupTemporaryNpmUserconfig() {
  if (temporaryDirectoryPathToCleanup == null) {
    return;
  }

  const directoryPath = temporaryDirectoryPathToCleanup;
  temporaryDirectoryPathToCleanup = null;
  removeTemporaryDirectory(directoryPath);
}

process.on('exit', () => {
  cleanupTemporaryNpmUserconfig();
});

process.on('SIGINT', () => {
  cleanupTemporaryNpmUserconfig();
  process.exit(130);
});

process.on('SIGTERM', () => {
  cleanupTemporaryNpmUserconfig();
  process.exit(143);
});

function authenticateWithNpm(token) {
  const { temporaryDirectoryPath, userconfigPath } = createTemporaryNpmUserconfig(token);
  registerTemporaryNpmUserconfig(temporaryDirectoryPath);

  const whoamiResult = runNpm(['whoami', '--userconfig', userconfigPath, '--registry', npmRegistryUrl], {
    stdio: 'pipe',
  });

  if (whoamiResult.status !== 0) {
    const stderrText = String(whoamiResult.stderr ?? '').trim();
    fail(
      `Token npm invalido ou expirado (${stderrText || 'npm whoami falhou'}). Gera um token Automation novo e atualiza NPM_TOKEN / .npm-token.`,
    );
  }

  const npmUser = String(whoamiResult.stdout ?? '').trim();
  logMessage(`Autenticado como ${npmUser}`);

  return userconfigPath;
}

function readDistPackageManifest() {
  if (fs.existsSync(distPackageJsonPath) === false) {
    fail(`Nao existe package.json em ${distFolderPath}. Corre o build ou remove --skip-build.`);
  }

  const packageManifest = JSON.parse(fs.readFileSync(distPackageJsonPath, 'utf8'));
  const packageName = packageManifest.name;
  const packageVersion = packageManifest.version;

  if (packageName !== packageLabel) {
    fail(`O dist aponta para ${packageName}, esperado ${packageLabel}.`);
  }

  if (typeof packageVersion !== 'string' || packageVersion.length === 0) {
    fail('O package.json do dist nao tem version.');
  }

  return { packageName, packageVersion };
}

function isVersionAlreadyPublished(packageName, packageVersion) {
  const viewResult = runNpm(['view', `${packageName}@${packageVersion}`, 'version', '--json'], {
    stdio: 'pipe',
  });

  if (viewResult.status !== 0) {
    const combinedOutput = `${viewResult.stdout ?? ''}\n${viewResult.stderr ?? ''}`;
    const versionDoesNotExist = /E404|404 Not Found|is not in this registry/i.test(combinedOutput);

    if (versionDoesNotExist) {
      return false;
    }

    fail(`Falha ao consultar o npm registry para ${packageName}@${packageVersion}.`);
  }

  const publishedVersion = String(viewResult.stdout ?? '').trim().replace(/^"|"$/g, '');

  return publishedVersion === packageVersion;
}

function buildProductionLibrary() {
  logMessage(`A compilar ${packageLabel} (npm run ${buildScriptName})...`);

  const buildResult = runNpm(['run', buildScriptName]);

  if (buildResult.status !== 0) {
    fail(`Build falhou: npm run ${buildScriptName}`, buildResult.status ?? 1);
  }
}

function publishFromDist(userconfigPath) {
  const { packageName, packageVersion } = readDistPackageManifest();

  logMessage(`Pacote: ${packageName} | versao ${packageVersion}`);
  logMessage(`Pasta:  ${distFolderPath}`);

  // Pre-release (ex.: 0.1.0-next.1) nunca pode virar `latest`: exige dist-tag explicita.
  if (packageVersion.includes('-') && cliFlags.tag.length === 0) {
    fail(`${packageVersion} e uma pre-release: informe --tag (ex.: --tag next) para nao sobrescrever o latest.`);
  }
  if (packageVersion.includes('-') === false && cliFlags.tag.length > 0) {
    logMessage(`Atencao: versao estavel ${packageVersion} publicada com a tag "${cliFlags.tag}".`);
  }

  if (cliFlags.dryRun === false && isVersionAlreadyPublished(packageName, packageVersion)) {
    fail(
      `${packageName}@${packageVersion} ja existe no npm. Incrementa a version em ${sourcePackageJsonPath}.`,
    );
  }

  const publishArguments = ['publish', '--userconfig', userconfigPath, '--registry', npmRegistryUrl];
  const publishSummary = ['publish'];

  if (cliFlags.dryRun) {
    publishArguments.push('--dry-run');
    publishSummary.push('--dry-run');
  }

  if (cliFlags.tag.length > 0) {
    publishArguments.push('--tag', cliFlags.tag);
    publishSummary.push('--tag', cliFlags.tag);
  }

  logMessage(`A executar: npm ${publishSummary.join(' ')}`);

  const publishResult = runNpm(publishArguments, { cwd: distFolderPath });

  if (publishResult.status !== 0) {
    fail(`npm publish falhou para ${packageName}@${packageVersion}.`, publishResult.status ?? 1);
  }

  if (cliFlags.dryRun) {
    logMessage(`Dry-run concluido para ${packageName}@${packageVersion}.`);
    return;
  }

  logMessage(`Publicado ${packageName}@${packageVersion}.`);
}

function packLocalTarball() {
  const { packageName, packageVersion } = readDistPackageManifest();
  const packsFolderPath = path.join(repositoryRoot, 'dist', 'packs');
  fs.mkdirSync(packsFolderPath, { recursive: true });
  const packResult = runNpm(['pack', '--pack-destination', JSON.stringify(packsFolderPath)], { cwd: distFolderPath });

  if (packResult.status !== 0) {
    fail(`npm pack falhou para ${packageName}@${packageVersion}.`, packResult.status ?? 1);
  }

  logMessage(`Tarball gerado em ${packsFolderPath} (instale com: npm i <caminho>.tgz). Nada foi publicado.`);
}

if (cliFlags.pack) {
  if (cliFlags.skipBuild === false) {
    buildProductionLibrary();
  }
  packLocalTarball();
  process.exit(0);
}

const resolvedToken = resolveNpmToken();

if (resolvedToken == null) {
  printAuthSetupHelp();
  fail('Autenticacao npm em falta.');
}

logMessage(`Token npm: ${resolvedToken.source}`);

const userconfigPath = authenticateWithNpm(resolvedToken.token);

if (cliFlags.skipBuild === false) {
  buildProductionLibrary();
}

publishFromDist(userconfigPath);
cleanupTemporaryNpmUserconfig();
