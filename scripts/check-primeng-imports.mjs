#!/usr/bin/env node
/**
 * Catraca de migracao: impede NOVOS imports de PrimeNG enquanto o plano em docs/primeng-exit-plan.md avanca.
 *
 * - Falha se um arquivo que nao esta em scripts/primeng-baseline.json importar `primeng/*` ou `@primeuix/*`.
 * - Arquivos migrados (que estao no baseline mas nao importam mais) sao apenas avisados:
 *   rode `npm run check:primeng -- --update` para remove-los do baseline.
 *
 * O ngx-smz-ui-kit nunca deve importar PrimeNG, entao nunca entra no baseline.
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(import.meta.url), '..', '..');
const baselinePath = join(root, 'scripts', 'primeng-baseline.json');
const ignoredDirs = new Set(['node_modules', 'dist', 'out-tsc', '.nx', '.angular', '.git', 'playwright-report', 'test-results']);
const primeImport = /(?:from\s+|import\s*\(\s*|import\s+)['"](?:primeng|@primeuix)\//;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (ignoredDirs.has(name)) continue;
    const full = join(dir, name);
    const info = statSync(full);
    if (info.isDirectory()) yield* walk(full);
    else if (name.endsWith('.ts') && !name.endsWith('.d.ts')) yield full;
  }
}

const offenders = [];
for (const base of ['projects', 'demo']) {
  try {
    for (const file of walk(join(root, base))) {
      if (primeImport.test(readFileSync(file, 'utf8'))) {
        offenders.push(relative(root, file).split(sep).join('/'));
      }
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
offenders.sort();

if (process.argv.includes('--update')) {
  writeFileSync(baselinePath, JSON.stringify(offenders, null, 2) + '\n');
  console.log(`Baseline atualizado: ${offenders.length} arquivos ainda importam PrimeNG.`);
  process.exit(0);
}

const baseline = new Set(JSON.parse(readFileSync(baselinePath, 'utf8')));
const added = offenders.filter((file) => !baseline.has(file));
const migrated = [...baseline].filter((file) => !offenders.includes(file));

if (migrated.length > 0) {
  console.log(`${migrated.length} arquivo(s) ja nao importam PrimeNG. Rode "npm run check:primeng -- --update" para atualizar o baseline.`);
}

if (added.length > 0) {
  console.error('Novos imports de PrimeNG nao sao permitidos (veja docs/primeng-exit-plan.md):');
  for (const file of added) console.error(`  - ${file}`);
  process.exit(1);
}

console.log(`OK: ${offenders.length} arquivos no baseline, nenhum import novo de PrimeNG.`);

// Classes de ripple do PrimeNG (`p-ripple` / `p-ink`): o CSS delas morreu com o Prime, entao um `<span class="p-ink">`
// vira item solto no layout. Use a diretiva `smzRipple` do kit (ou nada).
const rippleClass = /p-(?:ripple|ink)/;
const rippleOffenders = [];
for (const base of ['projects/ngx-smz-ui/src', 'projects/ngx-smz-ui-layout/src', 'projects/ngx-smz-ui-kit/src']) {
  try {
    for (const file of walkMarkup(join(root, base))) {
      if (rippleClass.test(readFileSync(file, 'utf8'))) rippleOffenders.push(relative(root, file).split(sep).join('/'));
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

function* walkMarkup(dir) {
  for (const name of readdirSync(dir)) {
    if (ignoredDirs.has(name)) continue;
    const full = join(dir, name);
    const info = statSync(full);
    if (info.isDirectory()) yield* walkMarkup(full);
    else if (name.endsWith('.ts') || name.endsWith('.html')) yield full;
  }
}

if (rippleOffenders.length > 0) {
  console.error('Classes p-ripple/p-ink nao tem mais CSS (use smzRipple do kit):');
  for (const file of rippleOffenders) console.error(`  - ${file}`);
  process.exit(1);
}
