#!/usr/bin/env node
// Gera, a partir do catálogo de tokens do kit (projects/ngx-smz-ui-kit/src/lib/theme/catalog), os artefatos
// versionados do Design System (issue #89):
//
//   themes/default.css                       CSS do preset padrão (todas as variáveis --smz-*)
//   tokens/tokens.json                       catálogo legível por máquina
//   tokens/theme.schema.json                 JSON Schema do arquivo de tema em JSON
//   tokens/tailwind-tokens.cjs               entradas do theme.extend, lidas por tailwind.preset.js
//   tokens/theme-engine.cjs                  catálogo e motor em JS puro, usados pelo CLI smz-theme
//   src/lib/theme/generated/theme-types.ts   tipos do arquivo de tema, com JSDoc por token
//
//   node scripts/build-design-tokens.mjs           grava os artefatos
//   node scripts/build-design-tokens.mjs --check   falha se algum artefato estiver defasado (gate de CI)
import { build } from 'esbuild';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const kit = join(root, 'projects/ngx-smz-ui-kit');
const themeDir = join(kit, 'src/lib/theme');
const check = process.argv.includes('--check');

/**
 * Compila o catálogo e o motor (TS puro, sem Angular) para um único módulo CommonJS.
 * O mesmo texto é carregado aqui e publicado em `tokens/theme-engine.cjs`, que o CLI `smz-theme` usa em Node.
 */
async function bundleEngine() {
  const result = await build({
    stdin: {
      contents: [
        "export * from './catalog/catalog';",
        "export * from './catalog/token.models';",
        "export * from './engine/color';",
        "export * from './engine/define';",
        "export * from './engine/to-css';",
        "export * from './presets/index';",
      ].join('\n'),
      resolveDir: themeDir,
      loader: 'ts',
    },
    // Os comentários de origem do bundle são relativos a este diretório: fixo, para o artefato não variar com o cwd.
    absWorkingDir: root,
    bundle: true,
    platform: 'node',
    format: 'cjs',
    target: 'node18',
    charset: 'utf8',
    write: false,
    logLevel: 'silent',
  });

  return result.outputFiles[0].text.replace(/\r\n/g, '\n').replace(/^\/\/ .*$/gm, (line) => (line.includes(':\\') || line.includes('<stdin>') ? '' : line));
}

function loadModule(code) {
  const outdir = mkdtempSync(join(tmpdir(), 'smz-tokens-'));
  const outfile = join(outdir, 'theme.cjs');
  try {
    writeFileSync(outfile, code);

    return createRequire(import.meta.url)(outfile);
  } finally {
    rmSync(outdir, { recursive: true, force: true });
  }
}

const engineCode = await bundleEngine();
const theme = loadModule(engineCode);

function themeEngine() {
  return [
    '// ARQUIVO GERADO: nao edite. Fonte: src/lib/theme (rode `npm run build:design-tokens`).',
    '// Catalogo de tokens e motor de tema do @ngx-smz/ui-kit em JavaScript puro, sem Angular: usado pelo CLI smz-theme.',
    engineCode,
  ].join('\n');
}
const tokens = theme.SMZ_TOKENS;

// ---------------------------------------------------------------------------------------------- default.css

function defaultCss() {
  const header = [
    '/*',
    ' * Tema padrao do @ngx-smz/ui-kit. ARQUIVO GERADO: nao edite.',
    ' * Fonte: src/lib/theme/catalog (rode `npm run build:design-tokens`).',
    ' *',
    ' * Cada cor existe em duas variaveis: a cor completa (--smz-primary), que os componentes leem, e os canais RGB',
    ' * (--smz-color-primary: 37 99 235), mantidos para temas anteriores ao arquivo de tema. No preset padrao a',
    ' * primeira e definida a partir da segunda, entao sobrescrever os canais continua funcionando.',
    ' * Para criar um tema, use defineSmzTheme (arquivo de tema) em vez de copiar este arquivo.',
    ' */',
    '',
  ].join('\n');

  return header + theme.smzThemeToCss(theme.SMZ_DEFAULT_THEME, { full: true });
}

// ---------------------------------------------------------------------------------------------- tokens.json

const modeValue = (value) => (typeof value === 'string' ? value : { light: value.light, dark: value.dark });

function tokensJson() {
  const items = tokens.map((item) => ({
    path: item.path,
    layer: item.layer,
    type: item.$type,
    description: item.$description,
    value: modeValue(item.$value),
    ...(item.layer === 'primitive' ? {} : { cssVar: item.cssVar }),
    ...(item.$legacyChannels ? { legacyChannels: item.$legacyChannels } : {}),
    ...(item.$density ? { density: item.$density } : {}),
    ...(item.$utilities ? { utilities: item.$utilities } : {}),
    ...(item.$contrast ? { contrast: item.$contrast } : {}),
    ...(item.$components ? { components: item.$components } : {}),
    ...(item.$deprecated ? { deprecated: item.$deprecated } : {}),
  }));

  return JSON.stringify({ $schemaVersion: 1, summary: theme.smzCatalogSummary(), galleryEntries: theme.SMZ_TOKEN_GALLERY_ENTRIES, tokens: items }, null, 2) + '\n';
}

// ---------------------------------------------------------------------------------------------- tailwind

/** Cor com opacidade do Tailwind (`bg-ui-primary/10`) sobre qualquer valor CSS de cor. */
const tailwindColor = (expression) => `color-mix(in srgb, ${expression} calc(<alpha-value> * 100%), transparent)`;
const COLOR_KEYS = new Set(['colors', 'backgroundColor', 'textColor', 'borderColor', 'ringColor', 'outlineColor', 'fill', 'stroke']);

function tailwindTokens() {
  const extend = {};
  for (const item of tokens) {
    for (const utility of item.$utilities ?? []) {
      const expression = theme.smzTokenVarExpression(item);
      const value = COLOR_KEYS.has(utility.key) ? tailwindColor(expression) : utility.key === 'fontSize' ? [expression, 'var(--smz-leading)'] : expression;
      const group = (extend[utility.key] ??= {});
      if (utility.name in group) throw new Error(`Design tokens: utilitario ${utility.key}.${utility.name} declarado duas vezes (${item.path}).`);
      group[utility.name] = value;
    }
  }
  const body = JSON.stringify(extend, null, 2);

  return [
    '// ARQUIVO GERADO: nao edite. Fonte: src/lib/theme/catalog (rode `npm run build:design-tokens`).',
    '// Entradas do theme.extend do Tailwind para os tokens do Design System; lido por tailwind.preset.js.',
    `module.exports = ${body};`,
    '',
  ].join('\n');
}

// ---------------------------------------------------------------------------------------------- tipos e schema

const layerKeys = { primitive: 'primitive', semantic: 'semantic', component: 'components' };

function tree(layer) {
  const out = {};
  for (const item of tokens.filter((candidate) => candidate.layer === layer)) {
    const segments = item.path.split('.');
    let node = out;
    for (const segment of segments.slice(0, -1)) node = node[segment] ??= {};
    node[segments.at(-1)] = item;
  }

  return out;
}

const isToken = (node) => typeof node.$type === 'string';
const propertyName = (key) => (/^[A-Za-z_$][\w$]*$/.test(key) ? key : `'${key}'`);
const describeValue = (value) => (typeof value === 'string' ? value : `claro ${value.light}, escuro ${value.dark}`);

function typeBody(node, indent) {
  const pad = '  '.repeat(indent);
  const lines = [];
  for (const [key, child] of Object.entries(node)) {
    if (isToken(child)) {
      const doc = [child.$description, `Padrão: \`${describeValue(child.$value)}\`.`];
      if (child.layer !== 'primitive') doc.push(`Variável CSS: \`${child.cssVar}\`.`);
      if (child.$deprecated) doc.push(`@deprecated ${child.$deprecated}`);
      lines.push(`${pad}/** ${doc.join(' ')} */`, `${pad}${propertyName(key)}?: string;`);
    } else {
      lines.push(`${pad}${propertyName(key)}?: {`, typeBody(child, indent + 1), `${pad}};`);
    }
  }

  return lines.join('\n');
}

function themeTypes() {
  const part = (name, layer, doc) => {
    const body = typeBody(tree(layer), 1);

    return `/** ${doc} */\nexport interface ${name} {${body === '' ? '' : `\n${body}\n`}}\n`;
  };

  return [
    '// ARQUIVO GERADO: não edite. Fonte: src/lib/theme/catalog (rode `npm run build:design-tokens`).',
    '/* eslint-disable max-len, @typescript-eslint/no-empty-object-type */',
    '',
    part('SmzPrimitiveTheme', 'primitive', 'Camada primitiva do arquivo de tema: paletas e escalas brutas.'),
    part('SmzSemanticTheme', 'semantic', 'Camada semântica do arquivo de tema: papéis.'),
    part('SmzComponentsTheme', 'component', 'Camada de componente do arquivo de tema: partes e estados de cada componente.'),
  ].join('\n');
}

function schemaNode(node) {
  const properties = {};
  for (const [key, child] of Object.entries(node)) {
    properties[key] = isToken(child)
      ? { type: 'string', description: `${child.$description} Padrão: ${describeValue(child.$value)}.` }
      : schemaNode(child);
  }

  return { type: 'object', additionalProperties: false, properties };
}

function themeSchema() {
  const layer = (name) => {
    const node = schemaNode(tree(name));

    return { ...node, properties: { ...node.properties, light: node, dark: node } };
  };
  const schema = {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    $id: 'https://github.com/smarza/ng-smz/blob/main/projects/ngx-smz-ui-kit/tokens/theme.schema.json',
    title: 'Tema SMZ',
    description: 'Arquivo de tema do Design System SMZ em JSON (equivalente ao objeto passado a defineSmzTheme).',
    type: 'object',
    additionalProperties: false,
    properties: {
      $schema: { type: 'string' },
      name: { type: 'string' },
      extends: { type: 'string', description: 'Nome do preset de que o tema parte.' },
      [layerKeys.primitive]: schemaNode(tree('primitive')),
      [layerKeys.semantic]: layer('semantic'),
      [layerKeys.component]: layer('component'),
      base: {
        type: 'object',
        additionalProperties: false,
        properties: { rootFontSize: { type: 'number' }, scale: { type: 'number' } },
      },
      density: { enum: ['compact', 'normal', 'comfortable'] },
      defaults: { type: 'object', additionalProperties: { type: 'object' } },
    },
  };

  return JSON.stringify(schema, null, 2) + '\n';
}

// ---------------------------------------------------------------------------------------------- saída

const artifacts = [
  ['themes/default.css', defaultCss()],
  ['tokens/tokens.json', tokensJson()],
  ['tokens/theme.schema.json', themeSchema()],
  ['tokens/tailwind-tokens.cjs', tailwindTokens()],
  ['tokens/theme-engine.cjs', themeEngine()],
  ['src/lib/theme/generated/theme-types.ts', themeTypes()],
];

const normalize = (text) => text.replace(/\r\n/g, '\n');
const stale = [];
for (const [relative, content] of artifacts) {
  const file = join(kit, relative);
  const current = existsSync(file) ? normalize(readFileSync(file, 'utf8')) : null;
  if (current === content) continue;
  stale.push(relative);
  if (!check) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
}

const summary = theme.smzCatalogSummary();
const count = `${summary.primitive} primitivos, ${summary.semantic} semanticos, ${summary.component} de componente`;
if (check && stale.length > 0) {
  console.error(`Artefatos do Design System defasados em projects/ngx-smz-ui-kit:\n${stale.map((item) => `  - ${item}`).join('\n')}`);
  console.error('Rode `npm run build:design-tokens` e inclua o resultado no commit.');
  process.exit(1);
}
console.log(check ? `Artefatos do Design System em dia (${count}).` : `Design tokens: ${count}; ${stale.length} arquivo(s) atualizado(s).`);
