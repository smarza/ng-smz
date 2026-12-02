#!/usr/bin/env node
// Inventario do Design System (issue #89, marco M0).
// Conta, por biblioteca e por componente/modulo, os valores de estilo que hoje vivem fora dos tokens `--smz-*`.
// A contagem e por expressao regular: serve de ordem de grandeza e de baseline, nao de analise de CSS.
//
//   node scripts/design-system-inventory.mjs            -> tabela no terminal
//   node scripts/design-system-inventory.mjs --json     -> JSON completo (por grupo e por arquivo)
//   node scripts/design-system-inventory.mjs --md       -> tabelas em markdown (usadas em docs/design-system)
//   node scripts/design-system-inventory.mjs --check    -> gate: falha se a divida de algum grupo subir (npm run check:design-tokens)
//   node scripts/design-system-inventory.mjs --update   -> regrava scripts/design-tokens-baseline.json
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');

const TW_COLOR_PREFIX = '(?:bg|text|border|ring|outline|fill|stroke|divide|from|to|via|placeholder|accent|caret|decoration|shadow)';
const TW_PALETTE = '(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)';
const TW_SPACING_PREFIX = '(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y|h|w|min-w|min-h|max-w|max-h|size|inset|top|right|bottom|left)';

/** Metricas aplicadas a classes utilitarias (templates .html e .ts). */
const classMetrics = {
  // Ja no contrato atual: utilitarios semanticos do preset do kit.
  uiToken: new RegExp(`\\b${TW_COLOR_PREFIX}-ui-[a-z0-9-]+|\\b(?:rounded(?:-[trblse]{1,2})?-(?:control|card|overlay)|shadow-(?:card|overlay)|duration-ui|text-ui-(?:xs|sm|md|lg|xl)|font-ui(?:-mono)?|(?:h|min-h)-control(?:-sm|-lg)?|p[xlrse]?-(?:control|input)-x(?:-sm|-lg)?)\\b`, 'g'),
  // Vocabulario herdado do tailwindcss-primeui, mapeado pelo preset para os mesmos tokens.
  legacyUtility: /(?<![\w-])(?:bg|text|border|ring|outline)-(?:primary(?:-contrast|-hover|-active)?|color|muted-color|surface(?:-border|-\d{1,3})?|emphasis)(?![\w-])|(?<![\w-])rounded-border(?![\w-])/g,
  // Vocabulario do preset do core (aponta para --surface-*, --text-color, --primary-color).
  coreLegacyUtility: /\b(?:bg|text|border)-(?:surface-[a-f]|surface-(?:ground|section|card|overlay|hover)|text-color(?:-secondary)?|primary-color(?:-text)?|secondary-color(?:-text)?)\b/g,
  twPalette: new RegExp(`\\b${TW_COLOR_PREFIX}-(?:${TW_PALETTE}-\\d{2,3}|white|black)\\b`, 'g'),
  twArbitrary: /(?<=[\s"'`:])!?-?[a-z][a-z0-9-]*-\[[^\]\s]+\](?!:|\/[\w-]+:)/g,
  // `rounded-none` e `shadow-none` zeram a propriedade: nao carregam valor de tema e ficam fora da contagem.
  twRadius: /(?<=[\s"'`:])rounded(?:-[trblse]{1,2})?(?:-(?:sm|md|lg|xl|2xl|3xl|full))?(?=[\s"'`])/g,
  twShadow: /(?<=[\s"'`:])(?:shadow(?:-(?:sm|md|lg|xl|2xl|inner))?|drop-shadow(?:-(?:sm|md|lg|xl|2xl))?)(?=[\s"'`])/g,
  twOpacity: /(?<=[\s"'`:])(?:opacity|bg-opacity|text-opacity|border-opacity)-\d{1,3}(?=[\s"'`])/g,
  twFontSize: /(?<=[\s"'`:])text-(?:xs|sm|base|lg|xl|[2-9]xl)(?=[\s"'`])/g,
  twFontWeight: /(?<=[\s"'`:])font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black)(?=[\s"'`])/g,
  twDuration: /(?<=[\s"'`:])(?:duration|delay)-\d{2,4}(?=[\s"'`])/g,
  twSpacing: new RegExp(`(?<=[\\s"'\`:])-?${TW_SPACING_PREFIX}-(?:\\d+(?:\\.5)?|px)(?![\\w-/])`, 'g'),
  // Classes PrimeNG/PrimeFlex ainda usadas como gancho de estilo.
  primeClass: /(?<=[\s"'`.])p-(?!px\b)[a-z]{3,}(?:-[a-z]+)*/g,
};

/** Metricas aplicadas a qualquer fonte (css, scss, html, ts). */
const valueMetrics = {
  hex: /(?<![\w&/-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b(?!\s*[{(=.])/g,
  colorFn: /\b(?:rgba?|hsla?)\(\s*[\d.]/g,
  smzVar: /--smz-[a-z0-9-]+/g,
  legacyVar: /var\(\s*--(?!smz-|tw-)[a-z0-9-]+/g,
};

/** Metricas so de folha de estilo. */
const styleMetrics = {
  important: /!important/g,
  scssColorVar: /\$[a-zA-Z][\w-]*/g,
  // Aparencia escrita direto na folha de estilo: fonte, raio, sombra, opacidade, movimento e borda.
  fixedDecl: /(?:^|[;{\s])(?:font-size|font-weight|line-height|border-radius|box-shadow|opacity|transition(?:-duration)?|animation(?:-duration)?|border(?:-[a-z]+)?)\s*:\s*(?![^;]*(?:var\(|\$|inherit|initial|unset|auto\s*;|none\s*;|100%|\b0\s*;))[^;{}]*\d[^;{}]*;/g,
  // Espacamento e tamanho escritos direto na folha de estilo. Equivalem aos utilitarios de espacamento do Tailwind
  // (`twSpacing`): ficam no relatorio e fora da divida, porque sao estrutura do componente, nao aparencia de tema.
  fixedSize: /(?:^|[;{\s])(?:padding(?:-[a-z]+)?|margin(?:-[a-z]+)?|gap|height|width|min-height|min-width|max-width)\s*:\s*(?![^;]*(?:var\(|\$|inherit|initial|unset|auto\s*;|none\s*;|100%|\b0\s*;))[^;{}]*\d[^;{}]*;/g,
};

const metricNames = [...Object.keys(valueMetrics), ...Object.keys(styleMetrics), ...Object.keys(classMetrics)];

const libs = [
  {
    key: 'ui-kit', pkg: '@ngx-smz/ui-kit', dir: 'projects/ngx-smz-ui-kit',
    group: (p) => (p[0] === 'src' && p[1] === 'lib' ? p[2].replace(/\.ts$/, '') : p[0] === 'src' ? '(raiz)' : p[0]),
  },
  {
    key: 'core', pkg: '@ngx-smz/core', dir: 'projects/ngx-smz-ui',
    group: (p) => {
      if (p[0] === 'resources') return `resources/scss/${p[3] && p.length > 4 ? p[3] : '(raiz)'}`;
      if (p[2] === 'modules') return p[3] === 'smz-layouts' && p[4] === 'layouts' ? `smz-layouts/${p[5]}` : p[3];
      if (p[2] === 'standalones') return `standalones/${p[3]}`;
      return p.length > 3 ? p[2] : '(raiz)';
    },
  },
  {
    key: 'layout', pkg: '@ngx-smz/layout', dir: 'projects/ngx-smz-ui-layout',
    group: (p) => (p[0] === 'resources' ? 'resources/layout (scss)' : p.length < 4 ? '(raiz)' : `${p[2]}${p.length > 4 ? '/' + p[3] : ''}`),
  },
];

/** Fora da contagem: a fonte e os artefatos dos proprios tokens, que sao o lugar certo de um valor literal. */
const TOKEN_SOURCES = [/[\\/]src[\\/]lib[\\/]theme[\\/](?:catalog|generated|presets)[\\/]/, /[\\/]ngx-smz-ui-kit[\\/]themes[\\/]/];

/**
 * Tambem fora da contagem: as entradas da galeria de referencia. Sao dados de exemplo (cor de um grafico, valor de um
 * color-picker, largura de uma caixa de demonstracao), nao estilo de componente.
 */
/**
 * Fora do contrato de tema (ADR 0001): os tres layouts legados do core e as folhas de estilo que so eles usam.
 * Estao congelados e marcados como depreciados; saem na 22.0. Continuam no relatorio (`--all`), nao no gate.
 */
const FROZEN = [
  /[\\/]smz-layouts[\\/]/,
  /[\\/]resources[\\/]assets[\\/]scss[\\/](?:extras|layouts|pages)[\\/]/,
  // Agregador antigo, tipografia dos layouts legados e grade dos dialogos de antes do Tailwind.
  /[\\/]resources[\\/]assets[\\/]scss[\\/](?:smz-ui|smz-contents)\.scss$/,
  /[\\/]resources[\\/]assets[\\/]scss[\\/]dialogs[\\/]responsive\.scss$/,
  // Troca de tema por folha de estilo do PrimeNG (substituida pelo arquivo de tema).
  /[\\/]theme-manager[\\/]/,
  /[\\/]core[\\/]models[\\/]themes\.ts$/,
  /[\\/]color-schemas\.ts$/,
  // Variaveis do vocabulario antigo e folha de compatibilidade dos layouts legados, no `@ngx-smz/layout`.
  /[\\/]resources[\\/]layout[\\/](?:variables[\\/]_legacy-common|legacy-layout)\.scss$/,
];
const includeFrozen = process.argv.includes('--all');

const GALLERY_FIXTURES = [
  /[\\/]smz-design-system[\\/]gallery[\\/]entries[\\/]/,
  /[\\/]ngx-smz-ui-layout[\\/]src[\\/]lib[\\/]gallery[\\/]/,
  /[\\/]resources[\\/]layout[\\/]gallery-stage\.scss$/,
];

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist') continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(ts|html|scss|css)$/.test(name) && !/\.spec\.ts$/.test(name) && ![...TOKEN_SOURCES, ...GALLERY_FIXTURES, ...(includeFrozen ? [] : FROZEN)].some((pattern) => pattern.test(full))) out.push(full);
  }
  return out;
};

const count = (text, regex) => (text.match(regex) ?? []).length;
const stripComments = (text, isStyle, isScript) => {
  const withoutBlocks = text.replace(/\/\*[\s\S]*?\*\//g, '');
  // Comentario de linha (folha de estilo e TypeScript) e comentario HTML (template em arquivo ou embutido no componente).
  const withoutLines = isStyle || isScript ? withoutBlocks.replace(/(^|[^:])\/\/.*$/gm, '$1') : withoutBlocks;
  return isStyle ? withoutLines : withoutLines.replace(/<!--[\s\S]*?-->/g, '');
};

/**
 * Ocorrencias que a contagem por expressao regular nao distingue de uma classe: nome de input ou de propriedade
 * igual ao de um utilitario do Tailwind (`rounded`, `shadow`). Chave: caminho do arquivo dentro da lib.
 */
const FALSE_POSITIVES = {
  // No core entram tambem os `!important` funcionais: regras de estado ou de utilitario que precisam vencer estilo
  // inline e os utilitarios do Tailwind (o preset do core gera todos com `!important`). Nenhum carrega valor de tema.
  core: {
    // Dialogo maximizado (ocupa a tela por cima das medidas inline), mascara livre e toolbar do rodape sem moldura;
    // `font-size: 0.1px` esconde o texto da alca de redimensionar.
    'src/lib/modules/smz-dialogs/dynamicdialog/dialog.css': { important: 8, fixedDecl: 1 },
    // Coluna congelada e linha arrastada (posicao e transformacao por cima do inline); borda transparente que reserva o
    // espaco do foco e a largura por lado das linhas de grade (`0 0 1px 1px`), que e estrutura da grade.
    'src/lib/modules/smz-tables/ui-table/ui-table.css': { important: 2, fixedDecl: 2 },
    // Dialogo minimizado (some), utilitarios `smz-group-right` e `no-padding` e escala do formulario sobre o campo.
    'resources/assets/scss/dialogs/smz-general-styles.scss': { important: 5 },
    // Variavel do campo de conteudo sem selecao de texto e no de arvore nao selecionavel por cima do estilo do no.
    'resources/assets/scss/forms/forms.scss': { important: 3 },
    // `--overlayArrowLeft` e a posicao da seta, calculada em tempo de execucao pelo painel: nao e variavel de tema.
    // O painel tambem e um `.p-dialog`: a sombra propria precisa vencer a do dialogo.
    'resources/assets/scss/overlay-panel/overlay-panel.scss': { legacyVar: 1, important: 1 },
    // Altura minima do dialogo em porcentagem da tela (`min-h-[50vh]` ... `min-h-[90vh]`): a medida e o proprio argumento
    // do builder, nao valor de tema.
    'src/lib/builders/smz-dialogs/dialog-builder.ts': { twArbitrary: 8 },
    // Opcoes `darker()` e `grayscale()` do guia: efeitos de composicao sobre a pagina (escurecer, dessaturar por
    // `mix-blend-saturation`), pedidos explicitamente pelo app.
    'src/lib/builders/smz-ui-guides/base-styles-builder.ts': { twPalette: 2 },
    // Contornos de depuracao, so com `isDebug` ligado (documentos, cards, SVG e colunas de tabela).
    'src/lib/builders/smz-documents/document-content.ts': { twPalette: 1 },
    'src/lib/builders/smz-tables/state-builder.ts': { twPalette: 1 },
    'src/lib/modules/smz-cards/components/types/flip-card/flip-card-type.component.html': { twPalette: 1 },
    'src/lib/modules/smz-cards/components/types/image-with-details/image-with-details-type.component.html': { twPalette: 2 },
    'src/lib/modules/smz-cards/components/types/info-a/info-a-type.component.html': { twPalette: 2 },
    'src/lib/modules/smz-documents/components/content/content.component.html': { twPalette: 3, twOpacity: 1 },
    // Lista de propriedades CSS que o html2canvas le como cor (`'outline-color'` e nome de propriedade, dado do conversor,
    // nao classe aplicada): smarza/ng-smz#129.
    'src/lib/modules/smz-documents/services/html2canvas-colors.ts': { legacyUtility: 1 },
    'src/lib/modules/smz-svg/smz-svg.component.html': { twPalette: 1 },
    'src/lib/modules/smz-svg/smz-svg.component.ts': { twPalette: 2 },
    // Input `[rounded]` do botao do kit e o prefixo `rounded` do tipo de botao da toolbar (`startsWith('rounded')`).
    'src/lib/modules/smz-trees/features/tree/tree.component.html': { twRadius: 7 },
  },
  layout: {
    // Ritmo da animacao do preloader (keyframes): nao e valor de tema. Os ciclos dos loaders `cube` e `square` do mesmo
    // arquivo estao em variaveis Sass (`$preloader-*`), pela mesma razao.
    'resources/layout/_preloading.scss': { fixedDecl: 1 },
  },
  'ui-kit': {
    // Input `rounded` e o token `p-button-rounded` do vocabulario antigo.
    'src/lib/button/button.component.ts': { twRadius: 2 },
    // Input `rounded` (a classe aplicada e `rounded-ui-tag-rounded`, de token).
    'src/lib/tag/tag.component.ts': { twRadius: 1 },
    // Nome do grupo de conflito `rounded` no mini "tailwind-merge": e dado do algoritmo, nao classe aplicada.
    'src/lib/core/merge.ts': { twRadius: 1 },
    // `#000000` e o valor (dado) devolvido ao `<input type="color">` quando o modelo nao tem uma cor valida, nao estilo do componente.
    'src/lib/color-picker/color-picker.component.ts': { hex: 1 },
    // Tabela de nomes de cor do parser (`white`, `black` -> hexadecimal): dado que o motor de tema le, nao estilo.
    'src/lib/theme/engine/color.ts': { hex: 2 },
    // `transition-[width]` / `transition-[height]` dizem qual propriedade CSS anima (o Tailwind nao tem utilitario para largura
    // nem altura); nao carregam valor de estilo. A duracao vem de token (`duration-ui-progress-bar-value`, `duration-ui`).
    'src/lib/progress-bar/progress-bar.component.ts': { twArbitrary: 1 },
    'src/lib/toast/toast.component.ts': { twArbitrary: 1 },
  },
};

/**
 * Tira o valor de reserva de `var(--smz-x, reserva)`. Numa folha de estilo a reserva de um token e a copia do padrao do
 * catalogo, escrita por `scripts/sync-token-css.mjs` (e conferida por `check:design-tokens-generated`): o literal mora
 * no catalogo, nao na folha.
 */
const stripTokenFallbacks = (text) => {
  let out = '';
  let index = 0;
  for (;;) {
    const start = text.indexOf('var(--smz-', index);
    if (start < 0) return out + text.slice(index);
    let depth = 0;
    let comma = -1;
    let end = start + 3;
    for (; end < text.length; end += 1) {
      const char = text[end];
      if (char === '(') depth += 1;
      else if (char === ')') { depth -= 1; if (depth === 0) break; }
      else if (char === ',' && depth === 1 && comma < 0) comma = end;
    }
    out += text.slice(index, comma < 0 ? end + 1 : comma) + (comma < 0 ? '' : ')');
    index = end + 1;
  }
};

/** Declaracoes que zeram ou neutralizam uma propriedade (`border: 0`, `opacity: 1`, `line-height: 1`): nao carregam valor de tema. */
const NEUTRAL_DECLARATION = /:\s*(?:0(?:px|em|rem|%)?(?:\s+0(?:px|em|rem|%)?)*|1)\s*(?:!important\s*)?;$/;

const empty = () => Object.fromEntries([['files', 0], ...metricNames.map((m) => [m, 0])]);
const add = (target, source) => { for (const k of Object.keys(source)) target[k] = (target[k] ?? 0) + source[k]; };

const measure = (file) => {
  const isStyle = /\.(scss|css)$/.test(file);
  const source = stripTokenFallbacks(stripComments(readFileSync(file, 'utf8'), isStyle, /\.ts$/.test(file)));
  // `@font-face` declara a fonte (o `font-weight` ali e um descritor do arquivo), nao estiliza componente.
  const text = isStyle ? source.replace(/@font-face\s*\{[^}]*\}/g, '') : source;
  const result = empty();
  result.files = 1;
  for (const [name, regex] of Object.entries(valueMetrics)) result[name] = count(text, regex);
  if (isStyle) for (const [name, regex] of Object.entries(styleMetrics)) result[name] = (text.match(regex) ?? []).filter((match) => !NEUTRAL_DECLARATION.test(match)).length;
  else for (const [name, regex] of Object.entries(classMetrics)) result[name] = count(text, regex);
  return result;
};

const report = libs.map((lib) => {
  const groups = {};
  const files = {};
  const total = empty();
  for (const file of walk(join(root, lib.dir))) {
    const rel = relative(join(root, lib.dir), file).split(sep);
    if (rel[0] !== 'src' && rel[0] !== 'resources' && rel[0] !== 'themes') continue;
    const result = measure(file);
    for (const [metric, amount] of Object.entries(FALSE_POSITIVES[lib.key]?.[rel.join('/')] ?? {})) result[metric] = Math.max(0, result[metric] - amount);
    const group = lib.group(rel);
    add((groups[group] ??= empty()), result);
    add(total, result);
    files[rel.join('/')] = result;
  }
  return { key: lib.key, pkg: lib.pkg, total, groups, files };
});

/** Soma do que precisa migrar: tudo, menos o que ja e token (`uiToken`, `smzVar`) e a contagem de arquivos. */
/**
 * `primeClass` (classes `p-*`) fica no relatorio e fora da divida: nas tres libs essas classes sao gancho mantido por
 * compatibilidade ou vocabulario antigo que os componentes interpretam. O estilo associado a elas, quando existe, esta
 * em folha de estilo e e contado por `hex`, `colorFn`, `fixedDecl` e `important`.
 */
const NOT_DEBT = ['uiToken', 'smzVar', 'twSpacing', 'fixedSize', 'scssColorVar', 'primeClass'];
const NOT_DEBT_BY_LIB = {};
const debt = (r, lib) => metricNames.filter((m) => !NOT_DEBT.includes(m) && !(NOT_DEBT_BY_LIB[lib] ?? []).includes(m)).reduce((sum, m) => sum + r[m], 0);

const columns = [
  ['files', 'arq.'], ['uiToken', 'ui-*'], ['smzVar', '--smz'], ['hex', 'hex'], ['colorFn', 'rgb()'], ['legacyVar', 'var legada'],
  ['important', '!imp'], ['fixedDecl', 'decl. fixa'], ['fixedSize', 'tam. fixo'], ['twPalette', 'tw cor'], ['twArbitrary', 'tw [x]'], ['twRadius', 'tw raio'],
  ['twShadow', 'tw sombra'], ['twOpacity', 'tw opac.'], ['twFontSize', 'tw fonte'], ['twFontWeight', 'tw peso'], ['twDuration', 'tw dur.'],
  ['legacyUtility', 'util. legado'], ['coreLegacyUtility', 'util. core'], ['primeClass', 'p-*'], ['twSpacing', 'tw espac.'],
];

const toMarkdown = () => {
  const lines = [];
  const header = `| Grupo | ${columns.map(([, label]) => label).join(' | ')} | divida |`;
  const rule = `|---|${columns.map(() => '--:').join('|')}|--:|`;
  const row = (name, r, lib) => `| ${name} | ${columns.map(([key]) => r[key] || '').join(' | ')} | ${debt(r, lib.key)} |`;
  for (const lib of report) {
    lines.push(`### ${lib.pkg}`, '', header, rule);
    for (const [name, r] of Object.entries(lib.groups).sort((a, b) => debt(b[1], lib.key) - debt(a[1], lib.key))) lines.push(row(`\`${name}\``, r, lib));
    lines.push(row('**total**', lib.total, lib), '');
  }
  return lines.join('\n');
};

const baselineFile = join(root, 'scripts/design-tokens-baseline.json');

/** Divida por lib e grupo, so os grupos com divida, em ordem estavel. */
const currentDebt = () => Object.fromEntries(report.map((lib) => [
  lib.key,
  Object.fromEntries(Object.entries(lib.groups).map(([name, r]) => [name, debt(r, lib.key)]).filter(([, value]) => value > 0).sort(([a], [b]) => a.localeCompare(b))),
]));

if (process.argv.includes('--update')) {
  writeFileSync(baselineFile, JSON.stringify(currentDebt(), null, 2) + '\n');
  console.log('Baseline de valores de estilo fixos regravada em scripts/design-tokens-baseline.json.');
} else if (process.argv.includes('--check')) {
  const baseline = JSON.parse(readFileSync(baselineFile, 'utf8'));
  const now = currentDebt();
  const worse = [];
  const better = [];
  for (const [lib, groups] of Object.entries(now)) {
    for (const [group, value] of Object.entries(groups)) {
      const allowed = baseline[lib]?.[group] ?? 0;
      if (value > allowed) worse.push(`  ${lib} / ${group}: ${allowed} -> ${value}`);
      else if (value < allowed) better.push(`  ${lib} / ${group}: ${allowed} -> ${value}`);
    }
  }
  for (const [lib, groups] of Object.entries(baseline)) {
    for (const [group, allowed] of Object.entries(groups)) if (now[lib]?.[group] == null) better.push(`  ${lib} / ${group}: ${allowed} -> 0`);
  }
  if (better.length > 0) console.log(`Grupos com menos valores fixos que a baseline (rode npm run check:design-tokens -- --update):\n${better.join('\n')}`);
  if (worse.length > 0) {
    console.error(`Valores de estilo fixos aumentaram (Design System, ng-smz#89). Use tokens do tema no lugar de cor, raio, sombra, opacidade, fonte ou valor arbitrario:\n${worse.join('\n')}`);
    console.error('Detalhe por coluna: node scripts/design-system-inventory.mjs');
    process.exit(1);
  }
  console.log('Valores de estilo fixos: nenhum grupo acima da baseline.');
} else if (process.argv.includes('--json')) {
  console.log(JSON.stringify(report, null, 2));
} else if (process.argv.includes('--md')) {
  console.log(toMarkdown());
} else {
  for (const lib of report) {
    console.log(`\n${lib.pkg}`);
    console.table(Object.fromEntries(
      [...Object.entries(lib.groups).sort((a, b) => debt(b[1], lib.key) - debt(a[1], lib.key)), ['TOTAL', lib.total]]
        .map(([name, r]) => [name, { ...Object.fromEntries(columns.map(([key, label]) => [label, r[key]])), divida: debt(r, lib.key) }]),
    ));
  }
}
