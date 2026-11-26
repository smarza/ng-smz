#!/usr/bin/env node
// Confere, sem navegador, a ligacao entre os tokens de componente do kit e as classes dos componentes (issue #89):
//   1. toda classe `*-ui-<componente>-*` usada em projects/ngx-smz-ui-kit/src/lib existe como utilitario de um token;
//   2. todo token de componente tem pelo menos um dos seus utilitarios usado no fonte;
//   3. todo arquivo de src/lib/theme/catalog/components esta registrado em components/index.ts.
//
//   node scripts/check-component-tokens.mjs                 todos os componentes (gate de CI)
//   node scripts/check-component-tokens.mjs select tabs     so esses (aceita arquivo ainda nao registrado no index)
import { build } from 'esbuild';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const kitLib = join(root, 'projects/ngx-smz-ui-kit/src/lib');
const catalogDir = join(kitLib, 'theme/catalog');
const componentsDir = join(catalogDir, 'components');
const only = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));

const camel = (id) => id.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase());
const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const constant = (id) => `${id.toUpperCase().replace(/-/g, '_')}_TOKENS`;

const files = readdirSync(componentsDir).filter((name) => name.endsWith('.ts') && !['index.ts', 'helpers.ts'].includes(name)).map((name) => name.slice(0, -3));
const registered = readFileSync(join(componentsDir, 'index.ts'), 'utf8');
const problems = [];
for (const id of files) {
  if (!only.length && !registered.includes(`./${id}'`)) problems.push(`components/${id}.ts nao esta registrado em components/index.ts`);
}

/** Indice sintetico com todos os arquivos presentes, para um arquivo novo poder ser conferido antes do registro. */
const syntheticIndex = [
  ...files.map((id) => `import { ${constant(id)} } from './${id}';`),
  `export const SMZ_COMPONENT_TOKENS = { ${files.map((id) => `'${camel(id)}': ${constant(id)}`).join(', ')} };`,
].join('\n');

const bundle = await build({
  stdin: { contents: "export * from './catalog';", resolveDir: catalogDir, loader: 'ts' },
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'node',
  logLevel: 'silent',
  plugins: [{
    name: 'synthetic-components-index',
    setup(api) {
      api.onLoad({ filter: /[\\/]components[\\/]index\.ts$/ }, () => ({ contents: syntheticIndex, loader: 'ts', resolveDir: componentsDir }));
    },
  }],
});
const loaded = { exports: {} };
new Function('module', 'exports', 'require', bundle.outputFiles[0].text)(loaded, loaded.exports, createRequire(import.meta.url));
const tokens = loaded.exports.SMZ_TOKENS.filter((item) => item.layer === 'component');

/** Prefixos de classe do Tailwind por chave do tema. */
const SIDES = '(?:-[trblxyse]{1,2})?';
const PREFIXES = {
  backgroundColor: 'bg', textColor: 'text', borderColor: `(?:border${SIDES}|divide)`, ringColor: 'ring', outlineColor: 'outline',
  fill: 'fill', stroke: 'stroke', borderRadius: `rounded${SIDES}`, boxShadow: 'shadow', padding: 'p[xytblrse]?', margin: '-?m[xytblrse]?',
  inset: '-?(?:inset(?:-[xy])?|top|right|bottom|left|start|end)', gap: 'gap(?:-[xy])?', height: 'h', minHeight: 'min-h', maxHeight: 'max-h',
  width: 'w', minWidth: 'min-w', maxWidth: 'max-w', size: 'size', fontSize: 'text', fontWeight: 'font', fontFamily: 'font',
  lineHeight: 'leading', borderWidth: `border${SIDES}`, ringWidth: 'ring', opacity: 'opacity', transitionDuration: 'duration', zIndex: 'z',
};

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) { if (name !== 'theme') walk(full, out); }
    else if (/\.(ts|html)$/.test(name) && !name.endsWith('.spec.ts')) out.push(full);
  }

  return out;
};
const source = walk(kitLib).map((file) => readFileSync(file, 'utf8')).join('\n');
/** Classes de token de componente usadas no fonte: `hover:bg-ui-button-solid-primary-hover` -> `bg-ui-button-solid-primary-hover`. */
const used = new Set(Array.from(source.matchAll(/(?<![\w-])!?(-?[a-z][a-z-]*?-ui-[a-z0-9-]+)(?:\/\d+)?(?![\w-])/g), (match) => match[1]));

const components = [...new Set(tokens.map((item) => item.$components[0]))].filter((id) => !only.length || only.includes(id));
const known = new Set();
for (const item of tokens) {
  const patterns = item.$utilities.map((utility) => new RegExp(`^${PREFIXES[utility.key]}-${utility.name}$`));
  const hits = [...used].filter((name) => patterns.some((pattern) => pattern.test(name)));
  hits.forEach((name) => known.add(name));
  if (hits.length === 0 && components.includes(item.$components[0])) {
    const example = item.$utilities.map((utility) => `${PREFIXES[utility.key].replace(/\(\?:[^)]*\)\??|\[[^\]]*\]\??|-\?/g, '')}-${utility.name}`).join(' | ');
    problems.push(`token sem classe no fonte: ${item.path}  (esperado: ${example})`);
  }
}
/** Utilitarios semanticos do preset com prefixo `ui-` nao sao de componente: `bg-ui-primary`, `text-ui-md`, `font-ui`, `duration-ui`. */
const semantic = new Set(loaded.exports.SMZ_TOKENS.filter((item) => item.layer === 'semantic').flatMap((item) => (item.$utilities ?? []).map((utility) => utility.name)));
['ui-xs', 'ui-sm', 'ui-md', 'ui-lg', 'ui-xl'].forEach((name) => semantic.add(name));
for (const name of used) {
  if (known.has(name)) continue;
  const utility = name.slice(name.indexOf('-ui-') + 1);
  if (semantic.has(utility)) continue;
  const component = components.find((id) => utility === `ui-${id}` || utility.startsWith(`ui-${id}-`));
  if (component != null || (!only.length && !semantic.has(utility))) problems.push(`classe sem token: ${name}`);
}

if (problems.length > 0) {
  console.error(`Tokens de componente fora de sincronia com as classes (${problems.length}):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log(`Tokens de componente em sincronia com as classes: ${tokens.filter((item) => components.includes(item.$components[0])).length} tokens em ${components.map(kebab).join(', ')}.`);
