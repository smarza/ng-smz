// O tsconfig dos specs só carrega os tipos do vitest; estes testes leem arquivos do pacote.
/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
// A lógica do CLI é JS puro publicado em bin/ (tipos em smz-theme-migrate.d.mts).
import { SmzMigrationMap, SmzThemeEngine, SmzThemeNode, applyThemePatch, matchSelectorEntries, migrateThemeCss, parseCssRules, parseThemeSource, scanOverrides } from '../../../../bin/smz-theme-migrate.mjs';

const kit = join(__dirname, '..', '..', '..', '..');
const engine = createRequire(__filename)(join(kit, 'tokens', 'theme-engine.cjs')) as SmzThemeEngine;
const map = JSON.parse(readFileSync(join(kit, 'tokens', 'migration-map.json'), 'utf8')) as SmzMigrationMap;

/** Forma do `theme.css` dos apps de vitrine antes do contrato de tema. */
const THEME_CSS = `
/* Tema do app */
:root {
  --smz-color-primary: 151 12 16;
  --smz-color-surface-0: 241 242 247;
  --smz-color-on-primary: 31 41 55;
  --smz-radius-control: 4px;
  --smz-nao-existe: 1px;
  --minha-variavel: red;
  --text-color: #2a2b30;
  --surface-200: #eeeeee;
}

:root.app-dark {
  --smz-color-primary: 229 111 116;
  --smz-color-surface-0: 2 6 23;
  --smz-color-on-primary: 31 41 55;
}

.painel { --smz-color-primary: 0 0 0; }
`;

describe('smz-theme migrate <theme.css>', () => {
  const result = migrateThemeCss(THEME_CSS, { engine, map, name: 'app' });

  it('converte canais em #rrggbb ou em referência a primitivo, por modo', () => {
    expect(result.definition).toEqual({
      name: 'app',
      semantic: {
        color: { primary: { contrast: '{gray.800}' } },
        radius: { control: '4px' },
        light: { color: { primary: { default: '#970c10' }, surface: { 0: '#f1f2f7' }, fg: { default: '#2a2b30' } } },
        dark: { color: { primary: { default: '#e56f74' }, surface: { 0: '{slate.950}' } } },
      },
    });
  });

  it('gera um arquivo que o motor aceita e que o próprio CLI consegue reler', () => {
    expect(result.source).toContain('import { defineSmzTheme } from \'@ngx-smz/ui-kit\';');
    expect(result.source).toContain('export const appTheme = defineSmzTheme({');
    expect(() => engine.defineSmzTheme(result.definition)).not.toThrow();
    expect(Object.keys(applyThemePatch(result.source, { overrides: {} }, { engine }))).toEqual(['source', 'applied']);
  });

  it('relata o que não converteu, em vez de descartar', () => {
    expect(result.report.unknown.map((item) => item.name)).toEqual(['--smz-nao-existe', '--minha-variavel', '--surface-200']);
    expect(result.report.ignoredBlocks).toEqual([{ selector: '.painel', variables: ['--smz-color-primary'] }]);
    expect(result.report.legacy).toEqual([{ name: '--text-color', token: 'color.fg.default' }]);
    expect(result.report.converted).toEqual({ light: 5, dark: 3 });
  });

  it('reconhece os seletores de modo escuro aceitos pelo kit e prefers-color-scheme', () => {
    for (const dark of ['.dark', ':root.dark', '[data-smz-mode="dark"]', ':root[data-smz-mode=\'dark\']', 'html.app-dark']) {
      const { definition } = migrateThemeCss(`${dark} { --smz-color-primary: 1 2 3; }`, { engine, map });
      expect(definition, dark).toEqual({ name: 'app', semantic: { dark: { color: { primary: { default: '#010203' } } } } });
    }
    const media = migrateThemeCss('@media (prefers-color-scheme: dark) { :root { --smz-color-primary: 1 2 3; } }', { engine, map });
    expect(media.definition).toEqual({ name: 'app', semantic: { dark: { color: { primary: { default: '#010203' } } } } });
  });

  // Relatos da validação no app consumidor (smarza/ng-smz#101).
  it('converte um bloco cuja lista de seletores cobre os dois modos, fora de light/dark', () => {
    const css = `
html:root, html:root.app-dark, html:root.dark, html:root[data-smz-mode='dark'] {
  --smz-color-primary: 151 12 16;
  --smz-color-surface-0: 241 242 247;
  --smz-radius-control: 4px;
}`;
    const both = migrateThemeCss(css, { engine, map });
    expect(both.definition).toEqual({
      name: 'app',
      semantic: { color: { primary: { default: '#970c10' }, surface: { 0: '#f1f2f7' } }, radius: { control: '4px' } },
    });
    expect(both.report.ignoredBlocks).toEqual([]);
    expect(both.report.converted).toEqual({ light: 3, dark: 3 });
    expect(() => engine.defineSmzTheme(both.definition)).not.toThrow();
  });

  it('em um bloco claro e um escuro, escreve uma vez fora dos modos o valor igual nos dois', () => {
    const css = `
:root {
  --smz-color-primary: 151 12 16;
  --smz-color-surface-0: 241 242 247;
  --smz-radius-control: 4px;
}
html:root.app-dark {
  --smz-color-primary: 229 111 116;
  --smz-color-surface-0: 241 242 247;
}`;
    expect(migrateThemeCss(css, { engine, map }).definition).toEqual({
      name: 'app',
      semantic: {
        color: { surface: { 0: '#f1f2f7' } },
        radius: { control: '4px' },
        light: { color: { primary: { default: '#970c10' } } },
        dark: { color: { primary: { default: '#e56f74' } } },
      },
    });

    // Bloco dos dois modos seguido de um bloco escuro: o escuro sobrescreve só o modo escuro.
    const cascade = migrateThemeCss(':root, .dark { --smz-color-primary: 1 2 3; } .dark { --smz-color-primary: 4 5 6; }', { engine, map });
    expect(cascade.definition).toEqual({ name: 'app', semantic: { light: { color: { primary: { default: '#010203' } } }, dark: { color: { primary: { default: '#040506' } } } } });
  });

  it('mantém o comportamento anterior: :root sozinho só no claro, lista com seletor que não é raiz ignorada', () => {
    const light = migrateThemeCss(':root { --smz-color-primary: 151 12 16; --smz-radius-control: 4px; }', { engine, map });
    expect(light.definition).toEqual({ name: 'app', semantic: { radius: { control: '4px' }, light: { color: { primary: { default: '#970c10' } } } } });
    expect(light.report.converted).toEqual({ light: 2, dark: 0 });

    const mixed = migrateThemeCss(':root, .painel { --smz-color-primary: 1 2 3; }', { engine, map });
    expect(mixed.definition).toEqual({ name: 'app' });
    expect(mixed.report.ignoredBlocks).toEqual([{ selector: ':root, .painel', variables: ['--smz-color-primary'] }]);
  });
});

describe('smz-theme migrate <theme.css>: variável legada e --smz-* do mesmo token (ng-smz#101)', () => {
  const legacyFirst = migrateThemeCss(':root { --surface-hover: #eeeeee; --smz-color-surface-3: 1 2 3; }', { engine, map, name: 'app' });
  const smzFirst = migrateThemeCss(':root { --smz-color-surface-3: 1 2 3; --surface-hover: #eeeeee; }', { engine, map, name: 'app' });

  it('a --smz-* vale em qualquer ordem', () => {
    for (const result of [legacyFirst, smzFirst]) {
      expect(result.definition).toEqual({ name: 'app', semantic: { light: { color: { surface: { 3: '#010203' } } } } });
      expect(result.report.converted).toEqual({ light: 1, dark: 0 });
    }
  });

  it('relata a legada como ignorada, não como convertida', () => {
    for (const result of [legacyFirst, smzFirst]) {
      expect(result.report.ignoredLegacy).toEqual([{ name: '--surface-hover', token: 'color.surface.3', mode: 'light', winner: '--smz-color-surface-3' }]);
      expect(result.report.legacy).toEqual([]);
      expect(result.report.notes).toEqual([]);
    }
  });

  it('uma legada sem --smz-* do mesmo token continua convertida', () => {
    const result = migrateThemeCss(':root { --surface-hover: #eeeeee; }', { engine, map, name: 'app' });
    expect(result.report.legacy).toEqual([{ name: '--surface-hover', token: 'color.surface.3' }]);
    expect(result.report.ignoredLegacy).toEqual([]);
  });
});

describe('smz-theme migrate --overrides', () => {
  const SHEET = `
.layout-wrapper .topbar { background-color: #970C10 !important; }
.layout-wrapper .topbar .topbar-menu { background-color: #970C10 !important; border-top: 1px solid #970C10 !important; }
.p-datatable .p-datatable-thead>tr>th { background: var(--surface-d) !important; }
.p-button:disabled { opacity: .25 !important; }
.query-tabview {
  .p-tabview-panels { padding: 0.5em 0em !important; }
}
.p-datatable {
  &.p-datatable-sm .p-datatable-header { padding: 0.5rem 0; }
}
.minha-classe { color: var(--secondary-color); @apply bg-surface-a hover:text-text-color border-surface-d; }
// .p-dialog { background: red; }
`;
  const result = scanOverrides(SHEET, { engine, map });

  it('sugere o token e o valor de cada seletor interno', () => {
    expect(result.suggestions.map((item) => [item.selector, item.values])).toEqual([
      ['.layout-wrapper .topbar', { 'layout.topbar.background': '#970c10' }],
      ['.layout-wrapper .topbar .topbar-menu', { 'layout.sidebar.background': '#970c10' }],
      ['.layout-wrapper .topbar .topbar-menu', { 'layout.topbar.separator.borderColor': '#970c10' }],
      ['.p-datatable .p-datatable-thead>tr>th', { 'table.header.background': '{color.line.default}' }],
      ['.p-button:disabled', { 'button.disabled.opacity': '.25' }],
      ['.query-tabview .p-tabview-panels', { 'tabs.panels.padding': '0.5em 0em' }],
      ['.p-datatable.p-datatable-sm .p-datatable-header', { 'table.caption.paddingX': '0', 'table.caption.paddingY': '0.5rem' }],
    ]);
  });

  it('monta um trecho de tema válido com as sugestões', () => {
    expect(result.theme).toMatchObject({ components: { layout: { topbar: { background: '#970c10', separator: { borderColor: '#970c10' } } } } });
    expect(() => engine.defineSmzTheme(result.theme)).not.toThrow();
  });

  it('lista variáveis e utilitários legados com os substitutos, e as variáveis que o mapa não conhece', () => {
    expect(result.variables).toEqual([{ name: '--surface-d', reads: 1, definitions: 0, token: 'color.line.default', kind: 'alias', css: 'var(--smz-line)', note: null }]);
    expect(result.utilities).toEqual([
      { name: 'bg-surface-a', replacement: 'bg-ui-surface-1', uses: 1 },
      { name: 'border-surface-d', replacement: 'border-ui-line', uses: 1 },
      { name: 'text-text-color', replacement: 'text-ui-fg', uses: 1 },
    ]);
    expect(result.unmappedVariables).toEqual([{ name: '--secondary-color', reads: 1 }]);
  });

  it('achata o aninhamento do SCSS e ignora comentários e blocos que não são regra', () => {
    const rules = parseCssRules('@keyframes gira { from { opacity: 0 } } .a { .b, &.c { color: red } &:hover { color: blue } } @media (max-width: 10px) { .d { top: 0 } }');
    expect(rules.map((rule) => [rule.selector, rule.media])).toEqual([['.a .b, .a.c', ''], ['.a:hover', ''], ['.d', '@media (max-width: 10px)']]);
  });

  it('mapeia as linhas pares e ímpares da tabela listrada para os tokens de linha par e ímpar (ng-smz#101)', () => {
    const tokens = (selector: string, property: string): string[] => matchSelectorEntries(map.selectors, selector, property).flatMap((entry) => entry.tokens);
    expect(tokens('.p-datatable-striped .p-datatable-tbody > tr:nth-child(2n)', 'background')).toEqual(['table.row.even.background']);
    expect(tokens('.p-datatable .p-datatable-tbody > tr:nth-child(even)', 'background-color')).toEqual(['table.row.even.background']);
    expect(tokens('.p-datatable-striped .p-datatable-tbody > tr:nth-child(2n+1)', 'background')).toEqual(['table.row.odd.background']);
    expect(tokens('.p-datatable .p-datatable-tbody > tr:nth-child(odd)', 'background')).toEqual(['table.row.odd.background']);
    expect(tokens('.p-datatable .p-datatable-tbody > tr', 'background')).toEqual(['table.row.background']);
    expect(tokens('.p-datatable .p-datatable-tbody > tr:nth-child(2n):hover', 'background')).toEqual(['table.row.hover.background']);
  });

  it('sugere tokens para os seletores comuns de tabela, paginador, árvore, checkbox, botão, diálogo e campo', () => {
    const tokens = (selector: string, property: string): string[] => matchSelectorEntries(map.selectors, selector, property).flatMap((entry) => entry.tokens);
    expect(tokens('.p-datatable .p-paginator', 'border-bottom')).toEqual(['table.paginator.borderColor']);
    expect(tokens('.p-datatable .p-paginator', 'padding')).toEqual(['table.paginator.paddingX', 'table.paginator.paddingY']);
    expect(tokens('.p-paginator .p-paginator-pages .p-paginator-page.p-highlight', 'background')).toEqual(['paginator.page.current.background']);
    expect(tokens('.p-datatable .p-paginator .p-paginator-page.p-highlight', 'color')).toEqual(['table.paginator.page.current.color']);
    expect(tokens('.p-tree .p-treenode-content.p-highlight', 'background')).toEqual(['tree.node.selected.background']);
    expect(tokens('.p-tree .p-tree-toggler', 'width')).toEqual(['tree.toggler.size']);
    expect(tokens('.p-checkbox .p-checkbox-box.p-highlight', 'background')).toEqual(['checkbox.box.checked.background']);
    expect(tokens('.p-radiobutton .p-radiobutton-box.p-highlight', 'background')).toEqual(['radioButton.box.checked.background']);
    expect(tokens('.p-button.p-button-icon-only', 'height')).toEqual(['button.md.iconOnly.height']);
    expect(tokens('.p-dialog .p-dialog-footer', 'border-top')).toEqual(['dialog.footer.borderColor']);
    expect(tokens('.p-inputtext:disabled', 'opacity')).toEqual(['input.disabled.opacity']);
    expect(tokens('.p-datatable .p-datatable-header', 'font-weight')).toEqual(['table.caption.fontWeight']);
  });

  it('não trata como sobrescrita um descendente que só está dentro de um seletor interno', () => {
    expect(matchSelectorEntries(map.selectors, '.p-dialog .minha-classe', 'background')).toEqual([]);
    expect(matchSelectorEntries(map.selectors, '.p-dialog', 'background-color')).toHaveLength(1);
  });
});

describe('smz-theme apply', () => {
  const FILE = `import { defineSmzTheme, smzAthenaPreset } from '@ngx-smz/ui-kit';

/** Vinho da marca. */
const WINE = '#970c10';

// comentário de fora, preservado
export const athenaTheme = defineSmzTheme({
  name: 'athena-app',
  extends: smzAthenaPreset,
  semantic: {
    light: { color: { primary: { default: WINE } } },
    radius: { control: '4px' },
  },
  components: {
    layout: { topbar: { background: WINE } }, // comentário de dentro, perdido
    button: { disabled: { opacity: '0.25' } },
  },
  density: 'compact',
});

export const outraCoisa = 1;
`;

  it('aplica as sobrescritas reescrevendo só o objeto de defineSmzTheme', () => {
    const { source, applied } = applyThemePatch(FILE, {
      name: 'athena-editado',
      overrides: {
        'color.primary.default': { light: '#112233', dark: '{blue.300}' },
        'layout.topbar.background': '#000000',
        'radius.control': { dark: '2px' },
        'table.header.background': { light: '{slate.100}', dark: '{slate.100}' },
      },
    }, { engine });
    expect(applied).toEqual(['color.primary.default', 'layout.topbar.background', 'radius.control', 'table.header.background']);
    expect(source.startsWith(FILE.slice(0, FILE.indexOf('defineSmzTheme({') + 15))).toBe(true);
    expect(source.endsWith(');\n\nexport const outraCoisa = 1;\n')).toBe(true);
    expect(source).toContain('extends: smzAthenaPreset,');
    expect(source).not.toContain('comentário de dentro');

    const { tree } = parseThemeSource(source);
    const plain = (node: SmzThemeNode): unknown => {
      if (node.type === 'object') return Object.fromEntries(node.entries.map((entry) => [entry.key, plain(entry.value)]));

      return node.type === 'raw' ? `<${node.code}>` : node.value;
    };
    expect(plain(tree)).toEqual({
      name: 'athena-editado',
      extends: '<smzAthenaPreset>',
      semantic: {
        radius: { control: '4px' },
        light: { color: { primary: { default: '#112233' } } },
        dark: { color: { primary: { default: '{blue.300}' } }, radius: { control: '2px' } },
      },
      components: {
        layout: { topbar: { background: '#000000' } },
        button: { disabled: { opacity: '0.25' } },
        table: { header: { background: '{slate.100}' } },
      },
      density: 'compact',
    });
    // Os modos ficam por último: o motor lê na ordem, e um valor geral depois de `light`/`dark` os sobrescreveria.
    expect(source.indexOf('radius: {')).toBeLessThan(source.indexOf('light: {'));
  });

  it('mantém a referência a constantes nos valores que não mudaram', () => {
    const { source } = applyThemePatch(FILE, { overrides: { 'button.radius': '2px' } }, { engine });
    expect(source).toContain('default: WINE,');
    expect(source).toContain('background: WINE,');
    expect(source).toContain('radius: \'2px\',');
  });

  it('é idempotente', () => {
    const patch = { overrides: { 'button.radius': '2px', 'color.focus': { dark: '#ffffff' } } };
    const once = applyThemePatch(FILE, patch, { engine }).source;
    expect(applyThemePatch(once, patch, { engine }).source).toBe(once);
  });

  it('aplica density e base.scale do JSON exportado pelo editor', () => {
    const { source, applied } = applyThemePatch(FILE, { overrides: { 'button.radius': '2px' }, density: 'comfortable', base: { scale: 1.1 } }, { engine });
    expect(applied).toEqual(['button.radius']);
    // O arquivo já tinha `density`: o valor é trocado no lugar. `base` não existia: é criado.
    expect(source).toContain('density: \'comfortable\',');
    expect(source).not.toContain('density: \'compact\'');
    expect(source).toMatch(/base: \{\s+scale: 1\.1,\s+\}/);
    expect(applyThemePatch(source, { overrides: {}, density: 'comfortable', base: { scale: 1.1 } }, { engine }).source).toBe(source);

    // Sem as chaves no JSON, o que o arquivo tem fica como está.
    expect(applyThemePatch(FILE, { overrides: { 'button.radius': '2px' } }, { engine }).source).toContain('density: \'compact\',');

    const bare = applyThemePatch('export const t = defineSmzTheme({ name: \'x\' });\n', { overrides: {}, density: 'compact', base: { scale: 0.9 } }, { engine }).source;
    expect(bare).toContain('density: \'compact\',');
    expect(bare).toContain('scale: 0.9,');
  });

  it('recusa density e base.scale inválidos sem mexer no arquivo', () => {
    expect(() => applyThemePatch(FILE, { overrides: {}, density: 'apertada' }, { engine })).toThrow('"density" precisa ser');
    expect(() => applyThemePatch(FILE, { overrides: {}, base: { scale: '1.1' } }, { engine })).toThrow('"base.scale" precisa ser um número maior que zero');
    expect(() => applyThemePatch(FILE, { overrides: {}, base: { scale: 0 } }, { engine })).toThrow('"base.scale" precisa ser um número maior que zero');
    expect(() => applyThemePatch(FILE, { overrides: {}, base: { rootFontSize: 10 } }, { engine })).toThrow('"base" aceita só');
  });

  it('valida caminhos, valores e referências antes de mexer no arquivo', () => {
    expect(() => applyThemePatch(FILE, { overrides: { 'nao.existe': '1' } }, { engine })).toThrow('token desconhecido: "nao.existe"');
    expect(() => applyThemePatch(FILE, { overrides: { 'button.radius': { claro: '1px' } } }, { engine })).toThrow('valor inválido em "button.radius"');
    expect(() => applyThemePatch(FILE, { overrides: { 'button.radius': '{nao.existe}' } }, { engine })).toThrow('{nao.existe}');
    expect(() => applyThemePatch(FILE, { tokens: {} }, { engine })).toThrow('"overrides"');
  });

  it.each([
    ['spread', 'export const t = defineSmzTheme({ ...base, name: "x" });', 'spread'],
    ['variável não literal', 'const c = montar(); export const t = defineSmzTheme({ components: c });', 'não é uma constante literal'],
    ['chamada como valor', 'export const t = defineSmzTheme({ name: nome() });', 'não é uma constante literal'],
    ['expressão', 'export const t = defineSmzTheme({ name: "a" + "b" });', 'expressão'],
    ['array', 'export const t = defineSmzTheme({ defaults: { x: { y: [1] } } });', 'não é literal'],
    ['template com substituição', 'export const t = defineSmzTheme({ name: `a${b}` });', 'template'],
    ['argumento que não é objeto', 'export const t = defineSmzTheme(definicao);', 'não é um objeto literal'],
    ['duas chamadas', 'export const a = defineSmzTheme({}); export const b = defineSmzTheme({});', 'mais de uma chamada'],
    ['nenhuma chamada', 'export const a = 1;', 'não há chamada'],
  ])('recusa arquivo com %s, sem executar nada', (_, file, reason) => {
    expect(() => applyThemePatch(file, { overrides: { 'button.radius': '2px' } }, { engine })).toThrow(reason);
  });

  it('não executa o código do arquivo de tema', () => {
    const marker = '__smzThemeApplyExecuted';
    const file = `(globalThis as any).${marker} = true;\nexport const t = defineSmzTheme({ name: 'x' });\n`;
    applyThemePatch(file, { overrides: { 'button.radius': '2px' } }, { engine });
    expect((globalThis as Record<string, unknown>)[marker]).toBeUndefined();
  });
});
