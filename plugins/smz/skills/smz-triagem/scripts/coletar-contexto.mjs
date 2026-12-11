#!/usr/bin/env node
// Coleta o contexto de um app consumidor de @ngx-smz/* e imprime um JSON.
// Uso (na raiz do app): node coletar-contexto.mjs [--offline]
// Não instala nada, não grava nada e não lê o e-mail do git.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

const root = process.cwd();
const offline = process.argv.includes('--offline');
const SMZ = ['@ngx-smz/ui-kit', '@ngx-smz/core', '@ngx-smz/layout'];
const OTHERS = ['@angular/core', '@angular/cdk', 'tailwindcss', 'rxjs', 'typescript', '@ngxs/store'];
const avisos = [];

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

// Só recebe comandos fixos escritos neste arquivo; nenhum valor vindo do app entra na linha de comando.
function run(command, timeout = 15000) {
  try {
    return execSync(command, { cwd: root, encoding: 'utf8', timeout, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
}

function parse(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)/.exec(String(version ?? ''));
  return match ? match.slice(1).map(Number) : null;
}

function compare(a, b) {
  for (let index = 0; index < 3; index += 1) {
    if (a[index] !== b[index]) {
      return a[index] - b[index];
    }
  }
  return 0;
}

// Cobre as faixas que os pacotes usam: ">=a <b", ">=a", "^a", "~a". Devolve null quando não sabe avaliar.
function satisfies(version, range) {
  const current = parse(version);
  if (!current || !range) {
    return null;
  }
  for (const part of String(range).trim().split(/\s+/)) {
    const match = /^(>=|<=|>|<|\^|~)?(\d+(?:\.\d+){0,2})/.exec(part);
    if (!match) {
      return null;
    }
    const target = parse(`${match[2]}.0.0`.split('.').slice(0, 3).join('.'));
    const diff = compare(current, target);
    const operator = match[1] ?? '=';
    const ok =
      operator === '>=' ? diff >= 0
      : operator === '>' ? diff > 0
      : operator === '<=' ? diff <= 0
      : operator === '<' ? diff < 0
      : operator === '^' ? diff >= 0 && current[0] === target[0]
      : operator === '~' ? diff >= 0 && current[0] === target[0] && current[1] === target[1]
      : diff === 0;
    if (!ok) {
      return false;
    }
  }
  return true;
}

function installed(name) {
  return readJson(join(root, 'node_modules', ...name.split('/'), 'package.json'));
}

const appPackage = readJson(join(root, 'package.json'));
if (!appPackage) {
  console.error('coletar-contexto: não há package.json nesta pasta. Rode na raiz do app consumidor.');
  process.exit(1);
}
const declared = { ...appPackage.devDependencies, ...appPackage.dependencies };

const pacotes = {};
for (const name of SMZ) {
  const manifest = installed(name);
  if (!declared[name] && !manifest) {
    continue;
  }
  const entry = {
    declarada: declared[name] ?? null,
    instalada: manifest?.version ?? null,
    publicada: offline ? null : run(`npm view ${name} version`),
  };
  pacotes[name] = entry;

  if (!manifest) {
    avisos.push(`${name} está no package.json e não está em node_modules: rode a instalação antes da triagem.`);
    continue;
  }
  if (entry.declarada && satisfies(entry.instalada, entry.declarada) === false) {
    avisos.push(`${name}: instalada ${entry.instalada} não atende à faixa declarada "${entry.declarada}" (node_modules desatualizado).`);
  }
  if (entry.publicada && parse(entry.publicada) && compare(parse(entry.instalada), parse(entry.publicada)) < 0) {
    avisos.push(`${name}: instalada ${entry.instalada}, publicada ${entry.publicada}. Confira no CHANGELOG se o problema já foi corrigido.`);
  }
  for (const [peer, range] of Object.entries(manifest.peerDependencies ?? {})) {
    const peerManifest = installed(peer);
    if (!peerManifest) {
      if (!manifest.peerDependenciesMeta?.[peer]?.optional) {
        avisos.push(`${name} pede ${peer} "${range}" e ele não está instalado.`);
      }
    } else if (satisfies(peerManifest.version, range) === false) {
      avisos.push(`${name} pede ${peer} "${range}" e o instalado é ${peerManifest.version}.`);
    }
  }
  for (const other of SMZ) {
    const nested = join(root, 'node_modules', ...name.split('/'), 'node_modules', ...other.split('/'), 'package.json');
    if (other !== name && existsSync(nested)) {
      avisos.push(`${other} está duplicado dentro de ${name} (${readJson(nested)?.version}): dois exemplares do mesmo pacote.`);
    }
  }
}

if (Object.keys(pacotes).length === 0) {
  avisos.push('Nenhum pacote @ngx-smz/* declarado ou instalado: esta pasta não parece ser um app consumidor.');
}

const dependencias = {};
for (const name of OTHERS) {
  const manifest = installed(name);
  if (manifest || declared[name]) {
    dependencias[name] = { declarada: declared[name] ?? null, instalada: manifest?.version ?? null };
  }
}

const temas = [];
for (const candidate of ['src/app/app.theme.ts', 'src/app.theme.ts', 'src/theme/app.theme.ts']) {
  if (existsSync(join(root, candidate))) {
    temas.push(candidate);
  }
}

const remote = run('git config --get remote.origin.url');
const contexto = {
  projeto: {
    nome: appPackage.name ?? null,
    versao: appPackage.version ?? null,
    // Credenciais embutidas na URL do remoto são removidas.
    repositorio: remote ? remote.replace(/\/\/[^/@]+@/, '//') : null,
    branch: run('git rev-parse --abbrev-ref HEAD'),
    commit: run('git rev-parse --short HEAD'),
  },
  desenvolvedor: {
    nome: run('git config --get user.name'),
    github: offline ? null : run('gh api user --jq .login'),
  },
  pacotes,
  dependencias,
  arquivosDeTema: temas,
  ambiente: {
    node: process.version,
    so: `${process.platform} ${process.arch}`,
    gerenciador: existsSync(join(root, 'pnpm-lock.yaml')) ? 'pnpm' : existsSync(join(root, 'yarn.lock')) ? 'yarn' : 'npm',
  },
  avisos,
};

console.log(JSON.stringify(contexto, null, 2));
