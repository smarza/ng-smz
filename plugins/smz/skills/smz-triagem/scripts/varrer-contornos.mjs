#!/usr/bin/env node
// Procura, em um app consumidor, código que contorna @ngx-smz/* por fora da API pública.
// Uso (na raiz do app): node varrer-contornos.mjs [pasta ...] [--todos] [--json]
// Sem --todos, os achados de força "fraca" aparecem só na contagem.
// Cada achado é um candidato para a triagem, não um veredito. Não altera nenhum arquivo.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import process from 'node:process';

const root = process.cwd();
const args = process.argv.slice(2);
const asJson = args.includes('--json');
const showAll = args.includes('--todos') || asJson;
const folders = args.filter((arg) => !arg.startsWith('--'));
const targets = folders.length > 0 ? folders : ['src'];

const STYLE = new Set(['.css', '.scss', '.sass', '.less']);
const CODE = new Set(['.ts', '.html']);
const SKIP = new Set(['node_modules', 'dist', '.angular', '.git', 'coverage']);

// Classes, tags e atributos que pertencem ao DOM interno da lib.
const LIB_SELECTOR = /(\.p-[a-z]|\.smz-[a-z]|\[data-smz-|(^|[\s>+~,(])(smz-[a-z][\w-]*|ui-[a-z][\w-]*)(?=[\s{.:,>[]|$))/;
const DECLARATION = /^\s*[\w-]+\s*:[^{]*;\s*$/;
const DEEP_IMPORT = /from\s+['"]@ngx-smz\/(ui-kit|core|layout)\/(?!tailwind|themes\/|tokens\/|package\.json)/;

const findings = [];
function add(file, line, id, forca, text) {
  findings.push({ arquivo: relative(root, file).replaceAll('\\', '/'), linha: line, sinal: id, forca, trecho: text.trim().slice(0, 160) });
}

function scanStyle(file, lines) {
  lines.forEach((text, index) => {
    const isDeclaration = DECLARATION.test(text);
    if (!isDeclaration && LIB_SELECTOR.test(text)) {
      add(file, index + 1, 'css-interno', 'forte', text);
    }
    if (text.includes('::ng-deep')) {
      const reachesLib = lines.slice(index, index + 11).some((next) => !DECLARATION.test(next) && LIB_SELECTOR.test(next));
      add(file, index + 1, 'ng-deep', reachesLib ? 'forte' : 'fraca', text);
    }
    if (/--smz-[\w-]+\s*:/.test(text)) {
      add(file, index + 1, 'var-smz', 'forte', text);
    }
    if (text.includes('!important')) {
      const context = lines.slice(Math.max(0, index - 15), index + 1);
      if (context.some((previous) => !DECLARATION.test(previous) && (LIB_SELECTOR.test(previous) || previous.includes('::ng-deep')))) {
        add(file, index + 1, 'important', 'forte', text);
      }
    }
  });
}

function scanCode(file, lines, usesLib) {
  lines.forEach((text, index) => {
    if (DEEP_IMPORT.test(text)) {
      add(file, index + 1, 'import-profundo', 'forte', text);
    }
    if (/setProperty\(\s*['"]--smz-/.test(text)) {
      add(file, index + 1, 'var-smz', 'forte', text);
    }
    if (!usesLib) {
      return;
    }
    if (text.includes('ViewEncapsulation.None') || text.includes('::ng-deep')) {
      add(file, index + 1, 'ng-deep', 'fraca', text);
    }
    if (/\bas any\b|@ts-ignore|@ts-expect-error|\[['"]_\w+['"]\]/.test(text)) {
      add(file, index + 1, 'privado', 'fraca', text);
    }
    if (/\bsetTimeout\(|\brequestAnimationFrame\(|\bdetectChanges\(\)|\bMutationObserver\b/.test(text)) {
      add(file, index + 1, 'timing', 'fraca', text);
    }
    if (/querySelector(All)?\(\s*['"`][^'"`]*(\.p-[a-z]|\.smz-|data-smz-|\bsmz-|\bui-[a-z])/.test(text)) {
      add(file, index + 1, 'css-interno', 'forte', text);
    }
  });
}

function scanFile(file) {
  const extension = extname(file);
  if (!STYLE.has(extension) && !CODE.has(extension)) {
    return;
  }
  const content = readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);
  lines.forEach((text, index) => {
    if (/TODO\(lib\)/.test(text)) {
      add(file, index + 1, 'todo-lib', /#\d+/.test(text) ? 'rastreado' : 'sem-issue', text);
    }
  });
  if (STYLE.has(extension)) {
    scanStyle(file, lines);
  } else {
    scanCode(file, lines, /@ngx-smz\/|<smz-|<ui-|\bsmz[A-Z]\w*\b/.test(content));
  }
}

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (SKIP.has(entry)) {
      continue;
    }
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full);
    } else {
      scanFile(full);
    }
  }
}

for (const target of targets) {
  const full = join(root, target);
  if (!existsSync(full)) {
    console.error(`varrer-contornos: pasta não encontrada: ${target}`);
    process.exit(1);
  }
  if (statSync(full).isDirectory()) {
    walk(full);
  } else {
    scanFile(full);
  }
}

// Patches de pacote.
const packageFile = join(root, 'package.json');
if (existsSync(packageFile)) {
  readFileSync(packageFile, 'utf8').split(/\r?\n/).forEach((text, index) => {
    if (/patch-package/.test(text) || (/@ngx-smz/.test(text) && /patch/i.test(text))) {
      add(packageFile, index + 1, 'patch', /@ngx-smz/.test(text) ? 'forte' : 'fraca', text);
    }
  });
}
const patchesDir = join(root, 'patches');
if (existsSync(patchesDir)) {
  for (const entry of readdirSync(patchesDir)) {
    if (/ngx-smz/.test(entry)) {
      add(join(patchesDir, entry), 1, 'patch', 'forte', entry);
    }
  }
}

if (asJson) {
  console.log(JSON.stringify({ total: findings.length, achados: findings }, null, 2));
} else if (findings.length === 0) {
  console.log('varrer-contornos: nenhum candidato a contorno encontrado.');
} else {
  const bySignal = {};
  for (const finding of findings) {
    bySignal[finding.sinal] = (bySignal[finding.sinal] ?? 0) + 1;
  }
  console.log(`varrer-contornos: ${findings.length} candidato(s) — ${Object.entries(bySignal).map(([id, count]) => `${id}: ${count}`).join(', ')}`);
  const shown = showAll ? findings : findings.filter((finding) => finding.forca !== 'fraca');
  for (const finding of shown) {
    console.log(`${finding.arquivo}:${finding.linha}  [${finding.sinal}/${finding.forca}]  ${finding.trecho}`);
  }
  const hidden = findings.length - shown.length;
  if (hidden > 0) {
    console.log(`\n${hidden} achado(s) de força "fraca" omitido(s): o sinal está em um arquivo que usa a lib, mas pode não ter relação com ela. Use --todos para listar.`);
  }
}
