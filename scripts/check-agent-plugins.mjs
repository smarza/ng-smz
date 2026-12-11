#!/usr/bin/env node
// Confere o marketplace de agentes (plugins/) publicado para Claude Code, Cursor e GitHub Copilot:
// os três catálogos e os três manifestos de cada plugin em sincronia, o frontmatter de skills e agents
// e os links relativos dos arquivos markdown.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_DIRS = ['.claude-plugin', '.cursor-plugin', '.github/plugin'];
const SEMVER = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;
const EXTRA_DOCS = ['docs/agente-smz-para-consumidores.md'];
const problems = [];
const fail = (file, message) => problems.push(`${relative(root, file).replaceAll('\\', '/')}: ${message}`);

function readJson(file) {
  if (!existsSync(file)) {
    fail(file, 'arquivo ausente');
    return null;
  }
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    fail(file, `JSON inválido (${error.message})`);
    return null;
  }
}

function frontmatter(file) {
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!match) {
    fail(file, 'sem frontmatter');
    return { data: {}, body: text };
  }
  const data = {};
  for (const line of match[1].split('\n')) {
    const pair = /^([A-Za-z-]+):\s*(.*)$/.exec(line);
    if (pair) {
      data[pair[1]] = pair[2].replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1');
    }
  }
  return { data, body: text.slice(match[0].length) };
}

function checkLinks(file, boundary) {
  const text = readFileSync(file, 'utf8');
  for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1].split('#')[0];
    if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) {
      continue;
    }
    const resolved = resolve(dirname(file), target);
    if (!existsSync(resolved)) {
      fail(file, `link quebrado: ${match[1]}`);
    } else if (boundary && relative(boundary, resolved).startsWith('..')) {
      fail(file, `link sai do plugin (só o plugin é distribuído): ${match[1]}`);
    }
  }
}

function walk(dir, visit) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full, visit);
    } else {
      visit(full);
    }
  }
}

// Catálogos
const catalogs = MANIFEST_DIRS.map((dir) => ({ file: join(root, dir, 'marketplace.json') }));
for (const catalog of catalogs) {
  catalog.json = readJson(catalog.file);
}
const reference = catalogs[0].json;
for (const { file, json } of catalogs) {
  if (!json || !reference) {
    continue;
  }
  if (json.name !== reference.name) {
    fail(file, `name "${json.name}" difere de "${reference.name}"`);
  }
  if (json.metadata?.version !== reference.metadata?.version) {
    fail(file, 'metadata.version difere entre os catálogos');
  }
  if (!SEMVER.test(json.metadata?.version ?? '')) {
    fail(file, 'metadata.version não é SemVer');
  }
}

const pluginsDir = join(root, 'plugins');
const pluginNames = existsSync(pluginsDir)
  ? readdirSync(pluginsDir).filter((name) => statSync(join(pluginsDir, name)).isDirectory())
  : [];
if (pluginNames.length === 0) {
  fail(pluginsDir, 'nenhum plugin encontrado');
}

for (const { file, json } of catalogs) {
  const listed = (json?.plugins ?? []).map((plugin) => plugin.name).sort();
  if (JSON.stringify(listed) !== JSON.stringify([...pluginNames].sort())) {
    fail(file, `plugins listados (${listed.join(', ')}) diferem das pastas de plugins/ (${pluginNames.join(', ')})`);
  }
}

const seenNames = new Map();
function unique(kind, name, file) {
  const key = `${kind}:${name}`;
  if (seenNames.has(key)) {
    fail(file, `${kind} "${name}" repetido`);
  }
  seenNames.set(key, file);
}

for (const name of pluginNames) {
  const pluginDir = join(pluginsDir, name);
  if (!existsSync(join(pluginDir, 'README.md'))) {
    fail(join(pluginDir, 'README.md'), 'arquivo ausente');
  }

  const manifests = MANIFEST_DIRS.map((dir) => ({ file: join(pluginDir, dir, 'plugin.json') }));
  for (const manifest of manifests) {
    manifest.json = readJson(manifest.file);
  }
  const base = manifests[0].json;
  for (const { file, json } of manifests) {
    if (!json || !base) {
      continue;
    }
    for (const key of ['name', 'description', 'version']) {
      if (json[key] !== base[key]) {
        fail(file, `${key} difere entre os três plugin.json`);
      }
    }
    if (json.name !== name) {
      fail(file, `name "${json.name}" difere da pasta "${name}"`);
    }
    if (!SEMVER.test(json.version ?? '')) {
      fail(file, 'version não é SemVer');
    }
  }
  for (const { file, json } of catalogs) {
    const entry = (json?.plugins ?? []).find((plugin) => plugin.name === name);
    if (!entry || !base) {
      continue;
    }
    for (const key of ['description', 'version']) {
      if (entry[key] !== base[key]) {
        fail(file, `${key} do plugin "${name}" difere do plugin.json`);
      }
    }
    if (String(entry.source).replace(/^\.\//, '') !== `plugins/${name}`) {
      fail(file, `source do plugin "${name}" deveria apontar para plugins/${name}`);
    }
  }

  let artifacts = 0;
  const skillsDir = join(pluginDir, 'skills');
  if (existsSync(skillsDir)) {
    for (const skill of readdirSync(skillsDir)) {
      const file = join(skillsDir, skill, 'SKILL.md');
      if (!existsSync(file)) {
        fail(file, 'arquivo ausente');
        continue;
      }
      artifacts += 1;
      const { data, body } = frontmatter(file);
      if (data.name !== skill) {
        fail(file, `name "${data.name}" difere da pasta "${skill}"`);
      }
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(skill) || skill.length > 64) {
        fail(file, 'nome da skill deve ser kebab-case com até 64 caracteres');
      }
      if (!data.description || data.description.length > 1024) {
        fail(file, 'description ausente ou com mais de 1.024 caracteres');
      }
      if (body.split('\n').length > 500) {
        fail(file, 'corpo com mais de 500 linhas');
      }
      unique('skill', skill, file);
    }
  }
  const agentsDir = join(pluginDir, 'agents');
  if (existsSync(agentsDir)) {
    for (const entry of readdirSync(agentsDir)) {
      const file = join(agentsDir, entry);
      if (!entry.endsWith('.agent.md')) {
        fail(file, 'agent deve se chamar <nome>.agent.md');
        continue;
      }
      artifacts += 1;
      const { data } = frontmatter(file);
      const agent = entry.slice(0, -'.agent.md'.length);
      if (data.name !== agent) {
        fail(file, `name "${data.name}" difere do arquivo "${agent}"`);
      }
      if (!data.description) {
        fail(file, 'description ausente');
      }
      unique('agent', agent, file);
    }
  }
  if (artifacts === 0) {
    fail(pluginDir, 'plugin sem skill e sem agent');
  }

  walk(pluginDir, (file) => {
    if (file.endsWith('.md')) {
      checkLinks(file, pluginDir);
    }
  });
}

for (const doc of EXTRA_DOCS) {
  const file = join(root, doc);
  if (!existsSync(file)) {
    fail(file, 'arquivo ausente');
  } else {
    checkLinks(file, null);
  }
}

if (problems.length > 0) {
  console.error(`check-agent-plugins: ${problems.length} problema(s)`);
  for (const problem of problems) {
    console.error(`  - ${problem}`);
  }
  process.exit(1);
}
console.log(`check-agent-plugins: nenhum problema (${pluginNames.length} plugin(s)).`);
