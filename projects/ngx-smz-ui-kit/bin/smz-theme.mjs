#!/usr/bin/env node
// CLI do tema do Design System SMZ (@ngx-smz/ui-kit).
//
//   smz-theme build <arquivo-de-tema> [--out tema.css] [--export nome] [--full] [--scope seletor]
//   smz-theme migrate <theme.css> [--out app.theme.ts] [--name nome] [--export nome]
//   smz-theme migrate --overrides <folha.css|scss>
//   smz-theme apply <tema.json> <app.theme.ts> [--out arquivo]
//
// `build` gera o CSS (variáveis --smz-*) de um arquivo de tema, para incluir nos estilos do app e ter o tema no primeiro
// paint, sem depender do runtime. O arquivo pode ser:
//   .json                    o objeto de tema (mesmo formato de defineSmzTheme; ver tokens/theme.schema.json)
//   .ts / .js / .mjs / .cjs  um módulo que exporta o resultado de defineSmzTheme (ex.: src/app/app.theme.ts)
//
// Para módulos, `@ngx-smz/ui-kit` é trocado pelo motor em JS puro (tokens/theme-engine.cjs), então nada de Angular
// é carregado. A compilação usa o esbuild do próprio projeto (o Angular CLI já o instala).
//
// `migrate` e `apply` não executam código do app: leem CSS, JSON e o texto do arquivo de tema (smz-theme-migrate.mjs).
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyThemePatch, formatOverridesReport, migrateThemeCss, scanOverrides } from './smz-theme-migrate.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const enginePath = join(here, '..', 'tokens', 'theme-engine.cjs');
const migrationMapPath = join(here, '..', 'tokens', 'migration-map.json');
const require = createRequire(import.meta.url);

function fail(message) {
  console.error(`smz-theme: ${message}`);
  process.exit(1);
}

function usage() {
  console.log([
    'Uso: smz-theme <comando> [opções]',
    '',
    'Comandos:',
    '  build <arquivo-de-tema>               gera o CSS (variáveis --smz-*) de um arquivo de tema (.ts, .js, .json)',
    '  migrate <theme.css>                   converte um CSS de tema antigo (variáveis --smz-* em :root e no bloco escuro)',
    '                                        em um arquivo de tema com defineSmzTheme',
    '  migrate --overrides <folha.css|scss>  relata o que uma folha de sobrescritas do app deve virar no arquivo de tema',
    '  apply <tema.json> <app.theme.ts>      aplica um JSON de sobrescritas (exportado pelo editor de tema) ao arquivo de tema',
    '  help                                  mostra esta ajuda',
    '',
    'build',
    '  --out <arquivo>     grava o CSS no arquivo (padrão: saída padrão)',
    '  --export <nome>     nome do export do tema no módulo (padrão: o primeiro export que for um tema)',
    '  --full              emite todas as variáveis, e não só as que diferem do preset padrão',
    '  --scope <seletor>   aplica o tema a um contêiner em vez de :root',
    '',
    'migrate <theme.css>',
    '  --out <arquivo>     grava o arquivo de tema (padrão: saída padrão); não sobrescreve um arquivo existente',
    '  --name <nome>       nome do tema (padrão: o nome do arquivo CSS)',
    '  --export <nome>     nome da constante exportada (padrão: appTheme)',
    '  Blocos :root, html e body valem para o modo claro; .app-dark, .dark, [data-smz-mode="dark"] e',
    '  @media (prefers-color-scheme: dark) valem para o escuro. Canais ("151 12 16") viram #rrggbb, ou {paleta.tom}',
    '  quando a cor é igual a um primitivo. Variáveis sem token e blocos com outro seletor são listados, não convertidos.',
    '',
    'migrate --overrides <folha>',
    '  Só relata, não altera o app: seletores internos das libs com o token equivalente e o valor, variáveis legadas',
    '  (--surface-a, --text-color…) e utilitários Tailwind legados (bg-surface-a…) com os substitutos.',
    '  Lê CSS e SCSS simples (aninhamento e &); não resolve variáveis $sass, mixins nem @use.',
    '',
    'apply <tema.json> <app.theme.ts>',
    '  --out <arquivo>     grava em outro arquivo (padrão: reescreve o arquivo de tema)',
    '  JSON: { "name"?: string, "overrides": { "<caminho do token>": string | { "light"?: string, "dark"?: string } },',
    '          "density"?: "compact" | "normal" | "comfortable", "base"?: { "scale": number } }.',
    '  "density" e "base.scale" são escritos em density e base.scale do arquivo de tema.',
    '  Todo caminho é conferido contra o catálogo de tokens. Limites: o arquivo não é executado, é lido; precisa ter uma',
    '  única chamada defineSmzTheme({ … }) com objeto literal de textos, números, booleanos e objetos. Valores podem citar',
    '  constantes literais de topo (const COR = "#970c10") e "extends" pode citar um identificador. Spread, chamadas,',
    '  arrays, templates com ${…} e variáveis não literais são recusados, e nada é gravado. Só o objeto é reescrito:',
    '  o resto do arquivo fica igual, mas os comentários de dentro do objeto se perdem.',
  ].join('\n'));
}

function parseArgs(argv) {
  const options = { positional: [] };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--full') options.full = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--out' || arg === '--export' || arg === '--scope' || arg === '--name' || arg === '--overrides') {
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
  // "extends" em JSON é o nome de um preset do kit (`default`, `legacyPrime`, `athena`, `hephaestus`).
  const preset = parent == null ? undefined : engine.SMZ_THEME_PRESETS?.[parent];
  if (parent != null && preset == null) fail(`preset desconhecido em "extends": ${parent} (existem: ${Object.keys(engine.SMZ_THEME_PRESETS ?? {}).join(', ')})`);

  return engine.defineSmzTheme(preset == null ? definition : { ...definition, extends: preset });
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

function readInput(input, what) {
  const file = resolve(process.cwd(), input);
  if (!existsSync(file)) fail(`${what} não encontrado: ${input}`);

  return readFileSync(file, 'utf8');
}

const loadMigration = () => ({ engine: require(enginePath), map: JSON.parse(readFileSync(migrationMapPath, 'utf8')) });

function migrate(options) {
  if (options.overrides != null) {
    try {
      console.log(formatOverridesReport(scanOverrides(readInput(options.overrides, 'folha de estilo'), loadMigration()), options.overrides));
    } catch (error) {
      fail(error instanceof Error ? error.message : String(error));
    }

    return;
  }
  const [input] = options.positional;
  if (input == null) {
    usage();
    process.exit(1);
  }
  if (options.out != null && existsSync(resolve(process.cwd(), options.out))) fail(`${options.out} já existe. Escolha outro --out ou use "smz-theme apply" para alterar um arquivo de tema.`);
  let result;
  try {
    result = migrateThemeCss(readInput(input, 'CSS de tema'), {
      ...loadMigration(),
      name: options.name ?? basename(input, extname(input)),
      exportName: options.export ?? 'appTheme',
      origin: basename(input),
    });
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
  }
  const { report } = result;
  console.error(`smz-theme: ${report.converted.light} valor(es) do modo claro e ${report.converted.dark} do escuro convertidos.`);
  for (const item of report.legacy) console.error(`smz-theme: aviso: ${item.name} é uma variável legada; virou ${item.token}.`);
  for (const item of report.ignoredLegacy) console.error(`smz-theme: aviso: ${item.name} ignorada (${item.mode === 'light' ? 'claro' : 'escuro'}): ${item.winner} define o mesmo token (${item.token}) e vale no lugar dela.`);
  for (const note of report.notes) console.error(`smz-theme: aviso: ${note}`);
  for (const item of report.unknown) console.error(`smz-theme: não convertida: ${item.name}: ${item.value} (em "${item.selector}"; ${item.reason}).`);
  for (const block of report.ignoredBlocks) console.error(`smz-theme: bloco ignorado: "${block.selector}" (${block.variables.join(', ')}). Para um contêiner, use a diretiva [smzTheme].`);
  if (report.ignoredDeclarations > 0) console.error(`smz-theme: ${report.ignoredDeclarations} declaração(ões) que não são variáveis foram ignoradas; veja "smz-theme migrate --overrides".`);
  if (options.out != null) {
    writeFileSync(resolve(process.cwd(), options.out), result.source);
    console.error(`smz-theme: ${options.out} gravado.`);
  } else {
    process.stdout.write(result.source);
  }
}

function apply(options) {
  const [patchInput, themeInput] = options.positional;
  if (patchInput == null || themeInput == null) {
    usage();
    process.exit(1);
  }
  if (!/\.(ts|mts|js|mjs)$/.test(themeInput)) fail('o arquivo de tema precisa ser .ts ou .js com uma chamada defineSmzTheme({ … }).');
  let patch;
  try {
    patch = JSON.parse(readInput(patchInput, 'JSON de sobrescritas'));
  } catch (error) {
    fail(`${patchInput} não é um JSON válido: ${error instanceof Error ? error.message : String(error)}`);
  }
  let result;
  try {
    result = applyThemePatch(readInput(themeInput, 'arquivo de tema'), patch, { engine: require(enginePath) });
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
  }
  const target = options.out ?? themeInput;
  writeFileSync(resolve(process.cwd(), target), result.source);
  console.error(`smz-theme: ${result.applied.length} token(s) aplicados em ${target}${patch.name != null ? `; nome do tema: ${patch.name}` : ''}${patch.density != null ? `; densidade: ${patch.density}` : ''}${patch.base?.scale != null ? `; escala: ${patch.base.scale}` : ''}.`);
}

const [command, ...rest] = process.argv.slice(2);
const options = parseArgs(rest);
if (command === 'build' && !options.help) await build(options);
else if (command === 'migrate' && !options.help) migrate(options);
else if (command === 'apply' && !options.help) apply(options);
else {
  usage();
  process.exit(command == null || command === 'help' || options.help ? 0 : 1);
}
