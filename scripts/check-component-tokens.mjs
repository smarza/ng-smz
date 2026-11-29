#!/usr/bin/env node
// Confere, sem navegador, a ligacao entre os tokens de componente e o codigo das tres libs (issue #89):
//   1. toda classe `*-ui-<componente>-*` usada no fonte existe como utilitario de um token;
//   2. todo token de componente e usado: por um dos seus utilitarios Tailwind ou lido em CSS (`var(--smz-…)`);
//   3. todo arquivo de src/lib/theme/catalog/components esta registrado em components/index.ts.
//
//   node scripts/check-component-tokens.mjs                 todos os componentes (gate de CI)
//   node scripts/check-component-tokens.mjs select tabs     so esses (aceita arquivo ainda nao registrado no index)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { componentTokenFiles, componentsDir, kebab, loadTokenCatalog, root } from './lib/load-token-catalog.mjs';

const only = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const problems = [];

const registered = readFileSync(join(componentsDir, 'index.ts'), 'utf8');
for (const id of componentTokenFiles()) {
  if (!only.length && !registered.includes(`./${id}'`)) problems.push(`components/${id}.ts nao esta registrado em components/index.ts`);
}

const catalog = await loadTokenCatalog({ synthetic: true });
const tokens = catalog.SMZ_TOKENS.filter((item) => item.layer === 'component');

/** Prefixos de classe do Tailwind por chave do tema. */
const SIDES = '(?:-[trblxyse]{1,2})?';
const PREFIXES = {
  backgroundColor: 'bg', textColor: 'text', borderColor: `(?:border${SIDES}|divide)`, ringColor: 'ring', outlineColor: 'outline',
  fill: 'fill', stroke: 'stroke', borderRadius: `rounded${SIDES}`, boxShadow: 'shadow', padding: 'p[xytblrse]?', margin: '-?m[xytblrse]?',
  inset: '-?(?:inset(?:-[xy])?|top|right|bottom|left|start|end)', gap: 'gap(?:-[xy])?', height: 'h', minHeight: 'min-h', maxHeight: 'max-h',
  width: 'w', minWidth: 'min-w', maxWidth: 'max-w', size: 'size', fontSize: 'text', fontWeight: 'font', fontFamily: 'font',
  lineHeight: 'leading', borderWidth: `border${SIDES}`, ringWidth: 'ring', opacity: 'opacity', transitionDuration: 'duration', zIndex: 'z',
};

/** Fontes das tres libs. Ficam de fora o proprio catalogo e o que esta congelado fora do contrato. */
const ROOTS = [
  'projects/ngx-smz-ui-kit/src/lib',
  'projects/ngx-smz-ui/src/lib',
  'projects/ngx-smz-ui/resources/assets/scss',
  'projects/ngx-smz-ui-layout/src/lib',
  'projects/ngx-smz-ui-layout/resources/layout',
];
const SKIP = [/[\\/]theme[\\/]/, /[\\/]smz-layouts[\\/]/, /[\\/]scss[\\/](?:extras|layouts)[\\/]/, /\.spec\.ts$/];
/**
 * Pecas de `smz-layouts` que continuam vivas fora dos layouts legados: a tela de login (`pages/login` e a casca nova a
 * usam) e a troca de tenant (componente de `Topbar.menuItems`). Entram na conferencia.
 */
const LIVE = [/[\\/]smz-layouts(?:[\\/]features(?:[\\/](?:login|tenant-switch)(?:[\\/].*)?)?)?$/];

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (SKIP.some((pattern) => pattern.test(full)) && !LIVE.some((pattern) => pattern.test(full))) continue;
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(ts|html|css|scss)$/.test(name)) out.push(full);
  }

  return out;
};
const source = ROOTS.flatMap((base) => walk(join(root, base))).map((file) => readFileSync(file, 'utf8')).join('\n');
/** Classes de token de componente usadas no fonte: `hover:bg-ui-button-solid-primary-hover` -> `bg-ui-button-solid-primary-hover`. */
const anyPrefix = [...new Set(Object.values(PREFIXES))].join('|');
const used = new Set(Array.from(source.matchAll(new RegExp(`(?<![\\w-])!?((?:${anyPrefix})-ui-[a-z0-9-]+)(?:\\/\\d+)?(?![\\w-])`, 'g')), (match) => match[1]));
/** Variaveis lidas direto em CSS, SCSS ou estilo inline. */
const usedVars = new Set(Array.from(source.matchAll(/var\(\s*(--smz-[a-z0-9-]+)/g), (match) => match[1]));

const components = [...new Set(tokens.map((item) => item.$components[0]))].filter((id) => !only.length || only.includes(id));
const known = new Set();
for (const item of tokens) {
  const patterns = item.$utilities.map((utility) => new RegExp(`^${PREFIXES[utility.key]}-${utility.name}$`));
  const hits = [...used].filter((name) => patterns.some((pattern) => pattern.test(name)));
  hits.forEach((name) => known.add(name));
  if (hits.length === 0 && !usedVars.has(item.cssVar) && components.includes(item.$components[0])) {
    const example = item.$utilities.map((utility) => `${PREFIXES[utility.key].replace(/\(\?:[^)]*\)\??|\[[^\]]*\]\??|-\?/g, '')}-${utility.name}`).join(' | ');
    problems.push(`token sem uso no fonte: ${item.path}  (esperado: ${example} ou var(${item.cssVar}))`);
  }
}
/** Utilitarios semanticos do preset com prefixo `ui-` nao sao de componente: `bg-ui-primary`, `text-ui-md`, `font-ui`, `duration-ui`. */
const semantic = new Set(catalog.SMZ_TOKENS.filter((item) => item.layer === 'semantic').flatMap((item) => (item.$utilities ?? []).map((utility) => utility.name)));
['ui-xs', 'ui-sm', 'ui-md', 'ui-lg', 'ui-xl'].forEach((name) => semantic.add(name));
for (const name of used) {
  if (known.has(name)) continue;
  const utility = name.slice(name.indexOf('-ui-') + 1);
  if (semantic.has(utility)) continue;
  const component = components.find((id) => utility === `ui-${id}` || utility.startsWith(`ui-${id}-`));
  if (component != null || !only.length) problems.push(`classe sem token: ${name}`);
}

if (problems.length > 0) {
  console.error(`Tokens de componente fora de sincronia com o fonte (${problems.length}):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log(`Tokens de componente em sincronia com o fonte: ${tokens.filter((item) => components.includes(item.$components[0])).length} tokens em ${components.map(kebab).join(', ')}.`);
