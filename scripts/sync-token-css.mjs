#!/usr/bin/env node
// Tokens de componente lidos direto em CSS (issue #89). O preset padrao nao declara variavel de componente, entao
// quem le uma em CSS, SCSS ou estilo inline precisa do padrao do catalogo como fallback:
//
//   background: var(--smz-table-header-background);                         <- o que se escreve
//   background: var(--smz-table-header-background, var(--smz-surface-1));   <- o que este script grava
//
// O fallback e sempre o do catalogo: mudar o padrao de um token e rodar o script atualiza todos os usos.
//
//   node scripts/sync-token-css.mjs           reescreve os usos
//   node scripts/sync-token-css.mjs --check   falha se algum uso estiver defasado ou citar variavel --smz-* inexistente
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { loadTokenCatalog, root } from './lib/load-token-catalog.mjs';

const check = process.argv.includes('--check');
const catalog = await loadTokenCatalog();
const byVar = new Map(catalog.SMZ_TOKENS.filter((item) => item.layer !== 'primitive').map((item) => [item.cssVar, item]));
/** Variaveis conhecidas que nao sao token: canais legados e as que o servico de tema escreve. */
const known = new Set(catalog.SMZ_TOKENS.map((item) => item.$legacyChannels).filter(Boolean));
/** Padrao convertido pela escala dos tokens que so existem quando o app os define (`$appDefinedOnly`). */
catalog.SMZ_TOKENS.filter((item) => item.$appDefinedOnly === true).forEach((item) => known.add(catalog.smzTokenDefaultVar(item)));
/** Variaveis internas que um componente escreve em runtime para o proprio CSS (posicao calculada): nao sao tema. */
['--smz-tooltip-arrow', '--smz-tooltip-x', '--smz-tooltip-y'].forEach((name) => known.add(name));
/** Variaveis que os servicos de dialogo e de formulario do core escrevem em runtime a partir do preset do app: nao sao tema. */
['--smz-dialog-padding', '--smz-spacer'].forEach((name) => known.add(name));

/** Onde tokens de componente sao lidos fora dos utilitarios Tailwind. As pastas depreciadas ficam de fora. */
const ROOTS = [
  'projects/ngx-smz-ui/src/lib',
  'projects/ngx-smz-ui/resources/assets/scss',
  'projects/ngx-smz-ui-layout/src/lib',
  'projects/ngx-smz-ui-layout/resources/layout',
  'projects/ngx-smz-ui-kit/src/lib',
];
const SKIP = [/[\\/]smz-layouts[\\/]/, /[\\/]scss[\\/](?:extras|layouts)[\\/]/, /[\\/]theme[\\/]/, /\.spec\.ts$/];

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (SKIP.some((pattern) => pattern.test(full))) continue;
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(css|scss|ts|html)$/.test(name)) out.push(full);
  }

  return out;
};

/** Indice do `)` que fecha o `(` em `open`. */
function closing(text, open) {
  let depth = 0;
  for (let index = open; index < text.length; index++) {
    if (text[index] === '(') depth += 1;
    else if (text[index] === ')' && --depth === 0) return index;
  }

  return -1;
}

const unknown = [];
/** Reescreve cada `var(--smz-<token de componente>[, …])` com a expressao do catalogo. */
function sync(text, file) {
  let out = '';
  let cursor = 0;
  const pattern = /var\(\s*(--smz-[a-z0-9-]+)/g;
  for (let match = pattern.exec(text); match != null; match = pattern.exec(text)) {
    if (match.index < cursor) continue;
    const name = match[1];
    const item = byVar.get(name);
    if (item == null) {
      if (!known.has(name)) unknown.push(`${relative(root, file)}: ${name}`);
      continue;
    }
    if (item.layer !== 'component') continue;
    const end = closing(text, match.index + 3);
    if (end < 0) continue;
    out += text.slice(cursor, match.index) + catalog.smzTokenVarExpression(item);
    cursor = end + 1;
    pattern.lastIndex = cursor;
  }

  return out + text.slice(cursor);
}

const stale = [];
for (const base of ROOTS) {
  for (const file of walk(join(root, base))) {
    const text = readFileSync(file, 'utf8');
    if (!text.includes('--smz-')) continue;
    const next = sync(text, file);
    if (next === text) continue;
    stale.push(relative(root, file));
    if (!check) writeFileSync(file, next);
  }
}

if (unknown.length > 0) {
  console.error(`Variaveis --smz-* que nao existem no catalogo de tokens (${unknown.length}):`);
  for (const line of [...new Set(unknown)]) console.error(`  - ${line}`);
  process.exit(1);
}
if (check && stale.length > 0) {
  console.error('Usos de token de componente em CSS com fallback defasado. Rode `npm run build:design-tokens`:');
  for (const file of stale) console.error(`  - ${file}`);
  process.exit(1);
}
console.log(check ? 'Tokens de componente lidos em CSS: fallbacks em dia.' : `Tokens de componente lidos em CSS: ${stale.length} arquivo(s) atualizado(s).`);
