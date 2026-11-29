#!/usr/bin/env node
/**
 * Catraca do grid legado (ng-smz#26/#30): encontra classes do clone do primeflex (`grid`, `grid-nogutter`, `col`,
 * `col-N`, `col-fixed`, `col-offset-N`, variantes `sm:`/`md:`/`lg:`/`xl:`, `flex-gap-N`, aliases `p-grid`/`p-col-*`/
 * `p-fluid`/`ui-fluid`) em templates HTML e em strings de TS.
 *
 * A deteccao e por TOKEN de classe (ordem e vizinhanca nao importam: `grid p-2 bg-x grid-nogutter` conta igual).
 * Classes montadas em `[ngClass]`, `[class.x]`, interpolacao ou concatenacao sao listadas como "dinamicas" para revisao
 * manual, porque nao da para provar por regex o que o template renderiza.
 *
 * Uso:
 *   node scripts/check-legacy-grid.mjs            # falha se houver ocorrencias fora do baseline
 *   (consumidor) node node_modules/@ngx-smz/core/scripts/check-legacy-grid.mjs [--roots src] [--baseline scripts/legacy-grid-baseline.json]
 *   node scripts/check-legacy-grid.mjs --report   # inventario completo (por pacote, token e arquivo), nao falha
 *   node scripts/check-legacy-grid.mjs --update   # regrava scripts/legacy-grid-baseline.json com o estado atual
 */
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Raiz = diretorio de onde o comando roda (o repo do consumidor). Baseline em `scripts/legacy-grid-baseline.json`
 * dessa raiz, ou `--baseline <arquivo>`. Pastas varridas: `src` (consumidor) ou `projects` + `demo` (esta lib);
 * `--roots a,b` sobrescreve.
 */
const root = process.cwd();
const baselineFlag = process.argv.indexOf('--baseline');
const baselinePath = baselineFlag >= 0 ? join(root, process.argv[baselineFlag + 1]) : join(root, 'scripts', 'legacy-grid-baseline.json');
const rootsFlag = process.argv.indexOf('--roots');
const ignoredDirs = new Set(['node_modules', 'dist', 'out-tsc', '.nx', '.angular', '.git', 'playwright-report', 'test-results', '__geometry__', '__screenshots__']);
const roots = rootsFlag >= 0 ? process.argv[rootsFlag + 1].split(',') : (existsSync(join(root, 'projects')) ? ['projects', 'demo'] : ['src']);

/** Token legado, com ou sem prefixo responsivo. `grid` sozinho so conta como legado quando NAO ha `grid-cols-*` no mesmo atributo. */
const LEGACY = /^(?:sm:|md:|lg:|xl:)?(?:grid-nogutter|col|col-fixed|col-\d{1,2}|col-offset-\d{1,2}|flex-gap-\d|p-grid|p-fluid|ui-fluid|p-col(?:-[a-z0-9-]+)?)$/;
const GRID = /^(?:sm:|md:|lg:|xl:)?grid$/;
const TAILWIND_GRID_HINT = /^(?:sm:|md:|lg:|xl:)?grid-(?:cols|rows|flow)-/;

/** Atributos class="..." estaticos (HTML e templates inline em TS). */
const CLASS_ATTR = /\bclass\s*=\s*(["'])([^"']*)\1/g;
/** Strings TS/HTML com cara de lista de classes (fora de class=...): `'col-12 lg:col-6'`, `styleClass: 'grid'`. */
const CLASS_STRING = /(["'`])([^"'`\n]{1,200})\1/g;
/** Ligacoes dinamicas que podem gerar classes legadas em runtime. */
const DYNAMIC = /\[ngClass\]|\[class\.[^\]]+\]|\[class\]|class\s*=\s*"[^"]*\{\{|ngClass\s*=/;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (ignoredDirs.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) { if (name === 'assets') continue; yield* walk(full); } // assets estaticos (mocks HTML) nao sao templates Angular
    else if ((name.endsWith('.ts') && !name.endsWith('.d.ts') && !name.endsWith('.spec.ts')) || name.endsWith('.html')) yield full;
  }
}

function legacyTokensIn(classList) {
  const tokens = classList.split(/\s+/).filter(Boolean);
  const hasTailwindGrid = tokens.some((token) => TAILWIND_GRID_HINT.test(token));
  return tokens.filter((token) => LEGACY.test(token) || (GRID.test(token) && !hasTailwindGrid));
}

/** Remove comentarios de linha e de bloco do TS, para nao contar exemplos escritos em JSDoc. */
function stripComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
}

function scan(file) {
  const raw = readFileSync(file, 'utf8');
  const text = file.endsWith('.ts') ? stripComments(raw) : raw.replace(/<!--[\s\S]*?-->/g, ''); // HTML comentado nao renderiza
  const hits = new Map(); // token -> count
  const add = (tokens) => tokens.forEach((token) => hits.set(token, (hits.get(token) ?? 0) + 1));

  for (const match of text.matchAll(CLASS_ATTR)) add(legacyTokensIn(match[2]));
  if (file.endsWith('.ts')) {
    // strings soltas em TS (styleClass, setLayout, row: 'col-6'...): so contam se TODO o conteudo parecer lista de classes
    for (const match of text.matchAll(CLASS_STRING)) {
      const value = match[2];
      if (!/^[\w:\-\/\[\]. ]+$/.test(value) || !/(?:^|\s)(?:sm:|md:|lg:|xl:)?(?:grid|col|p-col|p-grid|flex-gap)/.test(value)) continue;
      // `role="grid"`, `layout === 'grid'`, `type: 'grid'`: a palavra sozinha so conta como classe quando o contexto fala em classe/layout
      const before = text.slice(Math.max(0, match.index - 40), match.index);
      if (/^(?:sm:|md:|lg:|xl:)?grid$/.test(value)) continue; // `grid` sozinho em TS e sempre ambiguo (role, layout, template); so conta em class="...".
      if (/role\s*=|aria-|type\s*[:=]|mode\s*[:=]|===?\s*$|\|\s*$|export type/.test(before)) continue; // uniao de tipos (documents 'col-6') nao e classe
      // 'col-N' sozinho em setWidth(...) (largura de celula de documento) ou em listas do protocolo ui-spec e valor semantico, nao classe
      if (/^(?:col|col-\d{1,2})$/.test(value.trim()) && !/class/i.test(before)) continue; // so conta como classe com contexto de class/styleClass (let-col="col", setWidth('col-6')...)
      add(legacyTokensIn(value));
    }
  }
  // dinamico: ha ligacao de classe em runtime E alguma string do arquivo contem token legado (revisao manual)
  const dynamic = DYNAMIC.test(text) && [...text.matchAll(CLASS_STRING)].some((match) => legacyTokensIn(match[2]).some((token) => !GRID.test(token)));
  return { hits, dynamic };
}

const results = [];
for (const base of roots) {
  const dir = join(root, base);
  if (!existsSync(dir)) continue;
  for (const file of walk(dir)) {
    const { hits, dynamic } = scan(file);
    if (hits.size === 0 && !dynamic) continue;
    results.push({ file: relative(root, file).split(sep).join('/'), hits: Object.fromEntries([...hits].sort()), dynamic });
  }
}
results.sort((a, b) => a.file.localeCompare(b.file));

const packageOf = (file) => file.split('/').slice(0, 2).join('/');
const offenders = results.filter((entry) => Object.keys(entry.hits).length > 0);

if (process.argv.includes('--report')) {
  const byPackage = new Map();
  const byToken = new Map();
  for (const entry of offenders) {
    const pkg = packageOf(entry.file);
    const bucket = byPackage.get(pkg) ?? { files: 0, occurrences: 0 };
    bucket.files += 1;
    for (const [token, count] of Object.entries(entry.hits)) {
      bucket.occurrences += count;
      byToken.set(token, (byToken.get(token) ?? 0) + count);
    }
    byPackage.set(pkg, bucket);
  }
  console.log(`Arquivos com grid legado: ${offenders.length} (${results.filter((entry) => entry.dynamic).length} com classes dinamicas a revisar)\n`);
  console.log('Por pacote:');
  for (const [pkg, bucket] of [...byPackage].sort()) console.log(`  ${pkg.padEnd(36)} ${String(bucket.files).padStart(4)} arquivos ${String(bucket.occurrences).padStart(6)} ocorrencias`);
  console.log('\nPor token:');
  for (const [token, count] of [...byToken].sort((a, b) => b[1] - a[1])) console.log(`  ${token.padEnd(20)} ${count}`);
  if (process.argv.includes('--json')) writeFileSync(join(root, 'scripts', 'legacy-grid-report.json'), JSON.stringify(results, null, 1) + '\n');
  process.exit(0);
}

// Fase D (ng-smz#30): o CSS legado nao pode voltar.
const cssProblems = [];
const isLibRepo = existsSync(join(root, 'projects', 'ngx-smz-ui'));
if (isLibRepo && existsSync(join(root, 'projects', 'ngx-smz-ui', 'resources', 'assets', 'scss', 'prime-grid'))) cssProblems.push('projects/ngx-smz-ui/resources/assets/scss/prime-grid existe (deve ser apagado)');
for (const scss of isLibRepo ? ['projects/ngx-smz-ui/resources/assets/scss/styles.scss', 'projects/ngx-smz-ui/resources/assets/scss/dialogs/responsive.scss'] : []) {
  const text = existsSync(join(root, scss)) ? readFileSync(join(root, scss), 'utf8') : '';
  if (/prime-grid|\.grid\s*\{|\.flex-gap-\d|\.col-\d/.test(text)) cssProblems.push(`${scss} ainda define/importa o grid legado`);
}
if (cssProblems.length > 0 && !process.argv.includes('--report')) {
  console.error('CSS do grid legado detectado:');
  for (const problem of cssProblems) console.error(`  - ${problem}`);
  process.exit(1);
}

const current = offenders.map((entry) => entry.file);
if (process.argv.includes('--update')) {
  writeFileSync(baselinePath, JSON.stringify(current, null, 2) + '\n');
  console.log(`Baseline atualizado: ${current.length} arquivos ainda usam o grid legado.`);
  process.exit(0);
}

const baseline = new Set(existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, 'utf8')) : []);
const added = current.filter((file) => !baseline.has(file));
const migrated = [...baseline].filter((file) => !current.includes(file));
if (migrated.length > 0) console.log(`${migrated.length} arquivo(s) ja nao usam o grid legado. Rode "npm run check:legacy-grid -- --update" para atualizar o baseline.`);
if (added.length > 0) {
  console.error('Classes do grid legado (grid/grid-nogutter/col/col-N/flex-gap-N/p-col...) nao sao permitidas (ng-smz#26):');
  for (const file of added) console.error(`  - ${file}: ${Object.entries(offenders.find((entry) => entry.file === file).hits).map(([token, count]) => `${token}x${count}`).join(' ')}`);
  process.exit(1);
}
console.log(`check:legacy-grid ok (${current.length} arquivo(s) no baseline, 0 novos).`);
