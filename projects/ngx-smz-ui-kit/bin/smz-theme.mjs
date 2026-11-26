#!/usr/bin/env node
// CLI do tema do Design System SMZ (@ngx-smz/ui-kit).
//
//   smz-theme build <arquivo-de-tema> [--out tema.css] [--export nome] [--full] [--scope seletor]
//
// Gera o CSS (variáveis --smz-*) de um arquivo de tema, para incluir nos estilos do app e ter o tema no primeiro
// paint, sem depender do runtime. O arquivo pode ser:
//   .json                    o objeto de tema (mesmo formato de defineSmzTheme; ver tokens/theme.schema.json)
//   .ts / .js / .mjs / .cjs  um módulo que exporta o resultado de defineSmzTheme (ex.: src/app/app.theme.ts)
//
// Para módulos, `@ngx-smz/ui-kit` é trocado pelo motor em JS puro (tokens/theme-engine.cjs), então nada de Angular
// é carregado. A compilação usa o esbuild do próprio projeto (o Angular CLI já o instala).
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const enginePath = join(here, '..', 'tokens', 'theme-engine.cjs');
const require = createRequire(import.meta.url);

function fail(message) {
  console.error(`smz-theme: ${message}`);
  process.exit(1);
}

function usage() {
  console.log([
    'Uso: smz-theme build <arquivo-de-tema> [opções]',
    '',
    '  --out <arquivo>     grava o CSS no arquivo (padrão: saída padrão)',
    '  --export <nome>     nome do export do tema no módulo (padrão: o primeiro export que for um tema)',
    '  --full              emite todas as variáveis, e não só as que diferem do preset padrão',
    '  --scope <seletor>   aplica o tema a um contêiner em vez de :root',
  ].join('\n'));
}

function parseArgs(argv) {
  const options = { positional: [] };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--full') options.full = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--out' || arg === '--export' || arg === '--scope') {
      index += 1;
      if (argv[index] == null) fail(`falta o valor de ${arg}`);
      options[arg.slice(2)] = argv[index];
    } else if (arg.startsWith('--')) fail(`opção desconhecida: ${arg}`);
    else options.positional.push(arg);
  }

  return options;
}

const isTheme = (value) => value != null && typeof value === 'object' && typeof value.overrides === 'object' && typeof value.name === 'string';

async function loadModuleTheme(file, exportName) {
  let esbuild;
  try {
    esbuild = createRequire(join(process.cwd(), 'package.json'))('esbuild');
  } catch {
    fail('o esbuild não foi encontrado no projeto. Instale-o (npm i -D esbuild) ou use um tema em .json.');
  }
  const outdir = mkdtempSync(join(tmpdir(), 'smz-theme-'));
  const outfile = join(outdir, 'theme.cjs');
  try {
    await esbuild.build({
      entryPoints: [file],
      bundle: true,
      platform: 'node',
      format: 'cjs',
      outfile,
      logLevel: 'silent',
      plugins: [{
        name: 'smz-theme-engine',
        setup(build) {
          build.onResolve({ filter: /^@ngx-smz\/ui-kit$/ }, () => ({ path: enginePath }));
        },
      }],
    });
    const exported = require(outfile);
    const candidates = exportName != null ? [exported[exportName]] : [exported.default, ...Object.values(exported)];
    const theme = candidates.find(isTheme);
    if (theme == null) {
      fail(exportName != null
        ? `o export "${exportName}" de ${file} não é um tema (resultado de defineSmzTheme).`
        : `${file} não exporta um tema (resultado de defineSmzTheme).`);
    }

    return theme;
  } finally {
    rmSync(outdir, { recursive: true, force: true });
  }
}

function loadJsonTheme(file, engine) {
  const { $schema: _schema, extends: parent, ...definition } = JSON.parse(readFileSync(file, 'utf8'));
  if (parent != null && parent !== 'default') fail(`preset desconhecido em "extends": ${parent}`);

  return engine.defineSmzTheme(definition);
}

async function build(options) {
  const [input] = options.positional;
  if (input == null) {
    usage();
    process.exit(1);
  }
  const file = resolve(process.cwd(), input);
  const engine = require(enginePath);
  let theme;
  try {
    theme = extname(file) === '.json' ? loadJsonTheme(file, engine) : await loadModuleTheme(file, options.export);
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
  }
  for (const warning of engine.smzThemeCssBlocks(theme, { full: options.full }).warnings) console.error(`smz-theme: aviso: ${warning}`);
  const css = `/* Tema "${theme.name}" gerado por smz-theme build. Não edite: altere o arquivo de tema e gere de novo. */\n${engine.smzThemeToCss(theme, { full: options.full, scope: options.scope })}`;
  if (options.out != null) {
    writeFileSync(resolve(process.cwd(), options.out), css);
    console.error(`smz-theme: ${options.out} gravado.`);
  } else {
    process.stdout.write(css);
  }
}

const [command, ...rest] = process.argv.slice(2);
const options = parseArgs(rest);
if (command === 'build' && !options.help) await build(options);
else {
  usage();
  process.exit(command == null || command === 'help' || options.help ? 0 : 1);
}
