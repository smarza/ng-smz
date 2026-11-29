#!/usr/bin/env node
// Gera docs/design-system/catalogo.md a partir do catálogo publicado do kit
// (projects/ngx-smz-ui-kit/tokens/tokens.json, produzido por `npm run build:design-tokens`).
//
//   node scripts/build-token-catalog-doc.mjs           grava o arquivo
//   node scripts/build-token-catalog-doc.mjs --check   falha (exit 1) se o arquivo em disco estiver defasado
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = 'projects/ngx-smz-ui-kit/tokens/tokens.json';
const target = 'docs/design-system/catalogo.md';
const check = process.argv.includes('--check');

const catalog = JSON.parse(readFileSync(join(root, source), 'utf8'));
const tokens = catalog.tokens;
const galleryEntries = catalog.galleryEntries ?? {};

const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const cell = (text) => String(text).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const code = (text) => `\`${cell(text)}\``;

/** Valor padrão: um só quando não varia por modo, `claro … / escuro …` quando varia. */
function defaultValue(value) {
  if (typeof value === 'string') return code(value);
  if (value.light === value.dark) return code(value.light);

  return `claro ${code(value.light)}<br>escuro ${code(value.dark)}`;
}

function description(item) {
  const parts = [cell(item.description)];
  if (item.density) {
    const levels = Object.entries(item.density).map(([level, value]) => `${level} ${code(value)}`).join(', ');
    parts.push(`Por densidade: ${levels}.`);
  }
  if (item.contrast) parts.push(`Contraste AA conferido sobre ${code(item.contrast)}.`);
  if (item.deprecated) parts.push(`Depreciado: ${cell(item.deprecated)}`);

  return parts.join(' ');
}

function cssVariable(item) {
  if (item.cssVar == null) return 'não vira variável';

  return item.legacyChannels ? `${code(item.cssVar)}<br>canais: ${code(item.legacyChannels)}` : code(item.cssVar);
}

/** Agrupa pelo primeiro segmento do caminho, na ordem do catálogo. */
function groupByRoot(items) {
  const groups = new Map();
  for (const item of items) {
    const name = item.path.split('.')[0];
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(item);
  }

  return groups;
}

function table(items, withCssVar) {
  const head = withCssVar
    ? ['| Caminho | Variável CSS | Tipo | Padrão | Descrição |', '|---|---|---|---|---|']
    : ['| Caminho | Tipo | Padrão | Descrição |', '|---|---|---|---|'];
  const rows = items.map((item) => (withCssVar
    ? `| ${code(item.path)} | ${cssVariable(item)} | ${item.type} | ${defaultValue(item.value)} | ${description(item)} |`
    : `| ${code(item.path)} | ${item.type} | ${defaultValue(item.value)} | ${description(item)} |`));

  return [...head, ...rows].join('\n');
}

/** Entradas da galeria de um grupo de componente: o mapa do catálogo ou, na falta, o próprio nome em kebab-case. */
function galleryOf(group) {
  const id = kebab(group);

  return galleryEntries[id] ?? [id];
}

const galleryText = (entries) => (entries.length === 0 ? 'sem entrada na galeria' : entries.map(code).join(', '));

const layers = {
  primitive: tokens.filter((item) => item.layer === 'primitive'),
  semantic: tokens.filter((item) => item.layer === 'semantic'),
  component: tokens.filter((item) => item.layer === 'component'),
};
const primitiveGroups = groupByRoot(layers.primitive);
const semanticGroups = groupByRoot(layers.semantic);
const componentGroups = groupByRoot(layers.component);

const out = [];
out.push('# Catálogo de tokens');
out.push('');
out.push(`<!-- ARQUIVO GERADO: não edite. Fonte: ${source}. Gere de novo com \`node scripts/build-token-catalog-doc.mjs\`. -->`);
out.push('');
out.push(`Lista de todos os tokens do contrato de tema, gerada de \`${source}\` (o mesmo arquivo publicado em \`@ngx-smz/ui-kit/tokens/tokens.json\`). Não edite este arquivo: altere o catálogo em \`projects/ngx-smz-ui-kit/src/lib/theme/catalog\`, rode \`npm run build:design-tokens\` e depois \`node scripts/build-token-catalog-doc.mjs\`.`);
out.push('');
out.push('Como ler:');
out.push('');
out.push('- **Caminho** é o que se escreve no arquivo de tema, dentro da camada: `semantic.radius.control`, `components.button.fontWeight`. Em uma referência o caminho vai sem a camada: `\'{radius.control}\'`.');
out.push('- **Variável CSS** é o que o motor emite. Primitivos não viram variável. Cores semânticas têm também a variável em canais RGB, mantida como alias na linha 21.x.');
out.push('- **Padrão** é o valor do preset padrão. Quando o valor muda com o modo, aparecem o claro e o escuro.');
out.push('- **Galeria** é o id da entrada da galeria de referência que mostra o componente (`design-system/gallery/<id>`).');
out.push('');
out.push('## Resumo');
out.push('');
out.push('| Camada | Tokens | Grupos |');
out.push('|---|---|---|');
out.push(`| Primitivo | ${layers.primitive.length} | ${primitiveGroups.size} |`);
out.push(`| Semântico | ${layers.semantic.length} | ${semanticGroups.size} |`);
out.push(`| Componente | ${layers.component.length} | ${componentGroups.size} |`);
out.push(`| Total | ${tokens.length} | |`);
out.push('');
out.push(`Versão do formato do catálogo (\`$schemaVersion\`): ${catalog.$schemaVersion}.`);
out.push('');
out.push('### Componentes');
out.push('');
out.push('| Componente | Tokens | Galeria |');
out.push('|---|---|---|');
for (const [name, items] of componentGroups) out.push(`| [\`${name}\`](#c-${kebab(name)}) | ${items.length} | ${galleryText(galleryOf(name))} |`);
out.push('');

out.push('## Camada primitiva');
out.push('');
out.push('Paletas e escalas brutas. Não variam por modo e não viram variável CSS: existem para os semânticos e os temas referenciarem.');
out.push('');
for (const [name, items] of primitiveGroups) {
  out.push(`### Primitivo \`${name}\``);
  out.push('');
  out.push(table(items, false));
  out.push('');
}

out.push('## Camada semântica');
out.push('');
out.push('Papéis: superfícies, texto, bordas, primária e severidades, fonte, controle, raios, sombras.');
out.push('');
for (const [name, items] of semanticGroups) {
  out.push(`### Semântico \`${name}\``);
  out.push('');
  out.push(table(items, true));
  out.push('');
}

out.push('## Camada de componente');
out.push('');
out.push('Partes e estados de cada componente. O preset padrão não declara estas variáveis: o componente lê a variável com o padrão do catálogo como fallback, e o tema do app só emite o que sobrescreve.');
out.push('');
for (const [name, items] of componentGroups) {
  out.push(`<a id="c-${kebab(name)}"></a>`);
  out.push('');
  out.push(`### Componente \`${name}\``);
  out.push('');
  out.push(`Galeria: ${galleryText(galleryOf(name))}. Tokens: ${items.length}.`);
  out.push('');
  out.push(table(items, true));
  out.push('');
}

const content = `${out.join('\n').trimEnd()}\n`;
const file = join(root, target);

if (check) {
  const current = existsSync(file) ? readFileSync(file, 'utf8').replace(/\r\n/g, '\n') : null;
  if (current !== content) {
    console.error(`${target} está defasado em relação a ${source}. Rode: node scripts/build-token-catalog-doc.mjs`);
    process.exit(1);
  }
  console.log(`${target} em dia (${tokens.length} tokens).`);
} else {
  writeFileSync(file, content);
  console.log(`${target} gravado (${tokens.length} tokens).`);
}
