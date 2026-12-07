import { describe, expect, it } from 'vitest';
import { SMZ_TOKENS, smzFindToken, smzTokenCssVar, smzTokenVarExpression } from '../catalog/catalog';
import { SMZ_CONTRAST_AA, smzContrastRatio, smzParseColor, smzToChannels } from './color';
import { SMZ_DEFAULT_THEME, defineSmzTheme, smzTokenReferences } from './define';
import { SMZ_THEME_MODES } from './theme.models';
import { smzLiteralTokenValue, smzThemeCssBlocks, smzThemeToCss } from './to-css';

describe('catálogo de tokens', () => {
  it('não repete caminho nem variável CSS', () => {
    const paths = SMZ_TOKENS.map((item) => item.path);
    const variables = SMZ_TOKENS.filter((item) => item.layer !== 'primitive').flatMap((item) => [item.cssVar, ...(item.$legacyChannels ? [item.$legacyChannels] : [])]);
    expect(new Set(paths).size).toBe(paths.length);
    expect(new Set(variables).size).toBe(variables.length);
  });

  it('só referencia tokens que existem, da mesma camada ou da anterior', () => {
    const order = { primitive: 0, semantic: 1, component: 2 };
    for (const item of SMZ_TOKENS) {
      const values = typeof item.$value === 'string' ? [item.$value] : [item.$value.light, item.$value.dark];
      for (const reference of values.flatMap(smzTokenReferences)) {
        const target = smzFindToken(reference);
        expect(target, `${item.path} -> {${reference}}`).toBeDefined();
        expect(order[target?.layer ?? 'component'], `${item.path} -> {${reference}}`).toBeLessThanOrEqual(order[item.layer]);
      }
    }
  });

  it('token de componente tem um valor só (sem variação por modo) e nunca referencia primitivo', () => {
    for (const item of SMZ_TOKENS.filter((candidate) => candidate.layer === 'component')) {
      expect(typeof item.$value, item.path).toBe('string');
      for (const reference of smzTokenReferences(item.$value as string)) {
        expect(smzFindToken(reference)?.layer, `${item.path} -> {${reference}}`).not.toBe('primitive');
      }
      // O utilitário lê a variável com o padrão como fallback; a expressão precisa fechar sem erro.
      expect(smzTokenVarExpression(item), item.path).toContain(item.cssVar);
    }
  });

  it('deriva o nome da variável do caminho', () => {
    expect(smzTokenCssVar('select.option.selected.background')).toBe('--smz-select-option-selected-background');
    expect(smzTokenCssVar('button.fontWeight')).toBe('--smz-button-font-weight');
    expect(smzTokenCssVar('table.row.default.background')).toBe('--smz-table-row-background');
  });

  it('declara contraste só contra tokens de cor existentes', () => {
    for (const item of SMZ_TOKENS.filter((candidate) => candidate.$contrast != null)) {
      expect(smzFindToken(item.$contrast ?? '')?.$type, item.path).toBe('color');
    }
  });
});

describe('cores', () => {
  it('lê hexadecimal, rgb() e canais', () => {
    expect(smzParseColor('#2563eb')).toEqual({ r: 37, g: 99, b: 235, a: 1 });
    expect(smzParseColor('#fff')).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(smzParseColor('rgb(37 99 235 / 0.5)')).toEqual({ r: 37, g: 99, b: 235, a: 0.5 });
    expect(smzParseColor('rgba(100,181,246,.16)')).toEqual({ r: 100, g: 181, b: 246, a: 0.16 });
    expect(smzParseColor('37 99 235')).toEqual({ r: 37, g: 99, b: 235, a: 1 });
    expect(smzParseColor('oklch(60% 0.2 250)')).toBeNull();
    expect(smzParseColor('var(--x)')).toBeNull();
  });

  it('calcula o contraste WCAG', () => {
    const white = { r: 255, g: 255, b: 255, a: 1 };
    const black = { r: 0, g: 0, b: 0, a: 1 };
    expect(smzContrastRatio(black, white)).toBeCloseTo(21, 5);
    expect(smzContrastRatio(white, white)).toBeCloseTo(1, 5);
  });
});

/**
 * Pares do preset padrão que hoje ficam abaixo de AA. O preset reproduz a aparência anterior ao contrato de tema,
 * então corrigi-los muda o visual e é decisão do marco de presets (ng-smz#99). A lista só pode diminuir.
 */
const KNOWN_CONTRAST_FAILURES: string[] = [
  'color.success.contrast sobre color.success.default (light): 3.30',
  'color.success.contrast sobre color.success.default (dark): 3.30',
];

describe('preset padrão', () => {
  const blocks = smzThemeCssBlocks(SMZ_DEFAULT_THEME, { full: true });

  it('mantém as variáveis em canais e define a cor completa a partir delas', () => {
    expect(blocks.light['--smz-color-primary']).toBe('37 99 235');
    expect(blocks.light['--smz-primary']).toBe('rgb(var(--smz-color-primary))');
    expect(blocks.dark['--smz-color-primary']).toBe('96 165 250');
    expect(blocks.dark['--smz-primary']).toBeUndefined();
    expect(blocks.light['--smz-input-px']).toBe('var(--smz-control-px)');
  });

  it('gera os blocos de densidade', () => {
    expect(blocks.density.compact?.['--smz-control-h']).toBe('2rem');
    expect(blocks.density.comfortable?.['--smz-control-h']).toBe('3rem');
  });

  it('passa em contraste AA nos pares declarados, em claro e escuro, fora as exceções conhecidas', () => {
    const failures: string[] = [];
    for (const item of SMZ_TOKENS.filter((candidate) => candidate.$contrast != null)) {
      for (const mode of SMZ_THEME_MODES) {
        const text = smzParseColor(smzLiteralTokenValue(SMZ_DEFAULT_THEME, item.path, mode));
        const background = smzParseColor(smzLiteralTokenValue(SMZ_DEFAULT_THEME, item.$contrast ?? '', mode));
        expect(text, item.path).not.toBeNull();
        expect(background, item.$contrast).not.toBeNull();
        if (text != null && background != null && smzContrastRatio(text, background) < SMZ_CONTRAST_AA) {
          failures.push(`${item.path} sobre ${item.$contrast} (${mode}): ${smzContrastRatio(text, background).toFixed(2)}`);
        }
      }
    }
    expect(failures).toEqual(KNOWN_CONTRAST_FAILURES);
  });
});

describe('defineSmzTheme', () => {
  it('não emite nada para um tema sem sobrescrita', () => {
    expect(smzThemeToCss(defineSmzTheme({}))).toBe('');
  });

  it('recusa caminho, camada e referência inválidos', () => {
    expect(() => defineSmzTheme({ semantic: { radius: { inexistente: '1px' } } as never })).toThrow(/token desconhecido/);
    expect(() => defineSmzTheme({ components: { radius: { control: '1px' } } as never })).toThrow(/camada component/);
    expect(() => defineSmzTheme({ semantic: { radius: { control: '{nao.existe}' } } })).toThrow(/não existe/);
  });

  it('emite só o que muda, e repete no modo escuro o que vale para os dois modos', () => {
    const blocks = smzThemeCssBlocks(defineSmzTheme({ semantic: { color: { primary: { default: '#ff0000' } }, radius: { control: '0' } } }));
    expect(blocks.light).toEqual({ '--smz-color-primary': '255 0 0', '--smz-radius-control': '0' });
    // O bloco escuro do preset define --smz-color-primary com especificidade maior: o tema precisa repetir.
    expect(blocks.dark).toEqual({ '--smz-color-primary': '255 0 0' });
  });

  it('aplica sobrescrita por modo', () => {
    const blocks = smzThemeCssBlocks(defineSmzTheme({ semantic: { dark: { color: { surface: { 0: '#17212f' } } } } }));
    expect(blocks.light).toEqual({});
    expect(blocks.dark).toEqual({ '--smz-color-surface-0': smzToChannels({ r: 0x17, g: 0x21, b: 0x2f, a: 1 }) });
  });

  it('aceita cor com alfa e cor que só o navegador resolve', () => {
    const alpha = smzThemeCssBlocks(defineSmzTheme({ semantic: { color: { line: { default: 'rgba(100,181,246,.16)' } } } }));
    expect(alpha.light['--smz-line']).toBe('rgba(100,181,246,.16)');
    expect(alpha.light['--smz-color-line']).toBe('100 181 246');
    const mix = smzThemeCssBlocks(defineSmzTheme({ semantic: { color: { line: { default: 'color-mix(in oklch, red, blue)' } } } }));
    expect(mix.light['--smz-line']).toBe('color-mix(in oklch, red, blue)');
    expect(mix.light['--smz-color-line']).toBeUndefined();
    expect(mix.warnings.length).toBeGreaterThan(0);
  });

  it('propaga a troca de um primitivo aos semânticos que o referenciam', () => {
    const blocks = smzThemeCssBlocks(defineSmzTheme({ primitive: { blue: { 600: '#0000ff' } } }));
    expect(blocks.light['--smz-color-primary']).toBe('0 0 255');
    expect(blocks.light['--smz-color-focus']).toBe('0 0 255');
  });

  it('herda de outro tema', () => {
    const base = defineSmzTheme({ name: 'base', semantic: { radius: { control: '0' } }, defaults: { button: { variant: 'outlined' } } });
    const child = defineSmzTheme({ extends: base, semantic: { radius: { card: '0' } }, defaults: { button: { severity: 'secondary' } } });
    expect(smzThemeCssBlocks(child).light).toEqual({ '--smz-radius-control': '0', '--smz-radius-card': '0' });
    expect(child.defaults).toEqual({ button: { variant: 'outlined', severity: 'secondary' } });
    expect(child.name).toBe('base');
  });

  it('converte as dimensões para a raiz do app', () => {
    const blocks = smzThemeCssBlocks(defineSmzTheme({ base: { rootFontSize: 14 } }));
    expect(blocks.light['--smz-control-h']).toBe('2.85714rem');
    expect(blocks.light['--smz-text-lg']).toBe('1.14286rem');
    expect(blocks.density.compact?.['--smz-control-h']).toBe('2.28571rem');
    expect(blocks.light['--smz-leading']).toBeUndefined();
  });

  it('em um escopo, redeclara o que depende do que foi sobrescrito', () => {
    const css = smzThemeToCss(defineSmzTheme({ semantic: { color: { primary: { default: '#ff0000' } }, control: { paddingX: { md: '2rem' } } } }), { scope: '[data-x]' });
    expect(css).toContain('[data-x] {');
    expect(css).toContain('--smz-color-primary: 255 0 0;');
    expect(css).toContain('--smz-primary: rgb(var(--smz-color-primary));');
    expect(css).toContain('--smz-input-px: var(--smz-control-px);');
    expect(css).toContain(':root[data-smz-mode=\'dark\'] [data-x]');
  });
});

describe('precedência entre a raiz da camada e os modos (smarza/ng-smz#101, varejo-101-precedencia)', () => {
  const SORTED = 'table.header.sorted.color';
  const VAR = '--smz-table-header-sorted-color';
  const value = (definition: Parameters<typeof defineSmzTheme>[0]): { light: string; dark: string } => {
    const theme = defineSmzTheme(definition);

    return { light: smzLiteralTokenValue(theme, SORTED, 'light'), dark: smzLiteralTokenValue(theme, SORTED, 'dark') };
  };

  it('raiz + dark na mesma definição: o dark vence no modo escuro, qualquer que seja a ordem das chaves', () => {
    const rootFirst = { components: { table: { header: { sorted: { color: '#111111' } } }, dark: { table: { header: { sorted: { color: '#eeeeee' } } } } } };
    const darkFirst = { components: { dark: { table: { header: { sorted: { color: '#eeeeee' } } } }, table: { header: { sorted: { color: '#111111' } } } } };
    for (const definition of [rootFirst, darkFirst]) {
      expect(value(definition)).toEqual({ light: '#111111', dark: '#eeeeee' });
      const blocks = smzThemeCssBlocks(defineSmzTheme(definition));
      expect(blocks.light[VAR]).toBe('#111111');
      expect(blocks.dark[VAR]).toBe('#eeeeee');
    }
  });

  it('raiz + light na mesma definição: o light vence no modo claro, a raiz vale no escuro', () => {
    const definition = { components: { light: { table: { header: { sorted: { color: '#222222' } } } }, table: { header: { sorted: { color: '#111111' } } } } };
    expect(value(definition)).toEqual({ light: '#222222', dark: '#111111' });
  });

  it('só a raiz: vale nos dois modos', () => {
    expect(value({ components: { table: { header: { sorted: { color: '#111111' } } } } })).toEqual({ light: '#111111', dark: '#111111' });
  });

  it('só dark: o modo claro segue o padrão do catálogo', () => {
    const fallback = smzLiteralTokenValue(SMZ_DEFAULT_THEME, SORTED, 'light');
    expect(value({ components: { dark: { table: { header: { sorted: { color: '#eeeeee' } } } } } })).toEqual({ light: fallback, dark: '#eeeeee' });
  });

  it('vale também para a camada semântica', () => {
    const theme = defineSmzTheme({ semantic: { dark: { color: { surface: { 0: '#17212f' } } }, color: { surface: { 0: '#fafafa' } } } });
    expect(smzLiteralTokenValue(theme, 'color.surface.0', 'light')).toBe('#fafafa');
    expect(smzLiteralTokenValue(theme, 'color.surface.0', 'dark')).toBe('#17212f');
  });

  it('extends: a raiz do filho sobrescreve o modo do pai nos dois modos', () => {
    const parent = defineSmzTheme({ components: { dark: { table: { header: { sorted: { color: '#eeeeee' } } } } } });
    const child = defineSmzTheme({ extends: parent, components: { table: { header: { sorted: { color: '#111111' } } } } });
    expect(smzLiteralTokenValue(child, SORTED, 'light')).toBe('#111111');
    expect(smzLiteralTokenValue(child, SORTED, 'dark')).toBe('#111111');
  });

  it('extends: o modo do filho sobrescreve só aquele modo da raiz do pai', () => {
    const parent = defineSmzTheme({ components: { table: { header: { sorted: { color: '#111111' } } } } });
    const child = defineSmzTheme({ extends: parent, components: { dark: { table: { header: { sorted: { color: '#eeeeee' } } } } } });
    expect(smzLiteralTokenValue(child, SORTED, 'light')).toBe('#111111');
    expect(smzLiteralTokenValue(child, SORTED, 'dark')).toBe('#eeeeee');
  });

  it('extends: raiz + dark no filho sobre um pai com os dois', () => {
    const parent = defineSmzTheme({ components: { table: { header: { sorted: { color: '#000001' } } }, dark: { table: { header: { sorted: { color: '#000002' } } } } } });
    const child = defineSmzTheme({ extends: parent, components: { dark: { table: { header: { sorted: { color: '#eeeeee' } } } }, table: { header: { sorted: { color: '#111111' } } } } });
    expect(smzLiteralTokenValue(child, SORTED, 'light')).toBe('#111111');
    expect(smzLiteralTokenValue(child, SORTED, 'dark')).toBe('#eeeeee');
  });
});

describe('escopo com modo fixo (smarza/ng-smz#101, varejo-101-escopo-claro)', () => {
  const SCOPE = '[data-smz-theme-scope="s"]';
  const declarations = (css: string): Record<string, string> => {
    const body = css.match(/^\[data-smz-theme-scope="s"\] \{\n([\s\S]*?)\n\}/)?.[1] ?? '';

    return Object.fromEntries(body.split('\n').map((line) => line.trim().replace(/;$/, '').split(/:\s(.*)/s).slice(0, 2) as [string, string]));
  };
  const channels = (theme: ReturnType<typeof defineSmzTheme>, path: string, mode: 'light' | 'dark'): string => smzToChannels(smzParseColor(smzLiteralTokenValue(theme, path, mode)) ?? { r: 0, g: 0, b: 0, a: 0 });

  it('escopo claro: um bloco só no escopo, com os valores claros do que muda entre os modos e os aliases', () => {
    const theme = defineSmzTheme({});
    const css = smzThemeToCss(theme, { scope: SCOPE, mode: 'light' });
    expect(css).not.toContain('data-smz-mode');
    expect(css.match(/\{/g)).toHaveLength(1);
    const values = declarations(css);
    expect(values['--smz-color-surface-1']).toBe(channels(theme, 'color.surface.1', 'light'));
    expect(values['--smz-color-fg']).toBe(channels(theme, 'color.fg.default', 'light'));
    expect(values['--smz-fg']).toBe('rgb(var(--smz-color-fg))');
    expect(values['--smz-primary']).toBe('rgb(var(--smz-color-primary))');
    // Igual nos dois modos e sem mudança no tema: continua vindo da raiz.
    expect(values['--smz-radius-control']).toBeUndefined();
    expect(values['--smz-color-danger']).toBeUndefined();
  });

  it('escopo escuro: os valores escuros, no mesmo bloco do escopo (vence a raiz clara)', () => {
    const theme = defineSmzTheme({});
    const values = declarations(smzThemeToCss(theme, { scope: SCOPE, mode: 'dark' }));
    expect(values['--smz-color-surface-1']).toBe(channels(theme, 'color.surface.1', 'dark'));
    expect(values['--smz-color-primary']).toBe(channels(theme, 'color.primary.default', 'dark'));
    expect(values['--smz-surface-1']).toBe('rgb(var(--smz-color-surface-1))');
  });

  it('leva as sobrescritas do tema naquele modo, inclusive de componente e o que vale nos dois modos', () => {
    const theme = defineSmzTheme({
      semantic: { radius: { control: '0' } },
      components: { table: { header: { sorted: { color: '#111111' } } }, dark: { table: { header: { sorted: { color: '#eeeeee' } } } } },
    });
    const light = declarations(smzThemeToCss(theme, { scope: SCOPE, mode: 'light' }));
    const dark = declarations(smzThemeToCss(theme, { scope: SCOPE, mode: 'dark' }));
    expect(light['--smz-table-header-sorted-color']).toBe('#111111');
    expect(dark['--smz-table-header-sorted-color']).toBe('#eeeeee');
    expect(light['--smz-radius-control']).toBe('0');
    expect(dark['--smz-radius-control']).toBe('0');
  });

  it('redeclara o que depende de uma variável que muda entre os modos', () => {
    const values = declarations(smzThemeToCss(defineSmzTheme({ components: { button: { solid: { primary: { background: '{color.primary.default}' } } } } }), { scope: SCOPE, mode: 'light' }));
    expect(values['--smz-button-solid-primary-background']).toBe('var(--smz-primary)');
  });

  it('é bem menor que o conjunto completo do modo', () => {
    const theme = defineSmzTheme({});
    const small = Object.keys(declarations(smzThemeToCss(theme, { scope: SCOPE, mode: 'light' }))).length;
    const full = Object.keys(declarations(smzThemeToCss(theme, { scope: SCOPE, mode: 'light', full: true }))).length;
    expect(small).toBeGreaterThan(0);
    expect(small).toBeLessThan(full / 2);
  });

  it('sem modo, o escopo segue o modo da raiz como antes', () => {
    const css = smzThemeToCss(defineSmzTheme({ semantic: { radius: { control: '0' } } }), { scope: SCOPE });
    expect(css).toBe(`${SCOPE} {\n  --smz-radius-control: 0;\n}\n`);
  });
});

describe('tokens de componente', () => {
  it('o preset padrão não declara token de componente: vale o fallback do utilitário', () => {
    const css = smzThemeToCss(SMZ_DEFAULT_THEME, { full: true });
    expect(css).not.toContain('--smz-button-');
  });

  it('o fallback do utilitário encadeia até o semântico', () => {
    const item = smzFindToken('button.solid.primary.background');
    expect(item && smzTokenVarExpression(item)).toBe('var(--smz-button-solid-primary-background, var(--smz-primary))');
  });

  it('tema que sobrescreve um token de componente emite só essa variável', () => {
    const theme = defineSmzTheme({ components: { button: { radius: '2px', solid: { primary: { background: '{color.danger.default}' } } } } });
    const css = smzThemeToCss(theme);
    expect(css).toContain('--smz-button-radius: 2px;');
    expect(css).toContain('--smz-button-solid-primary-background: var(--smz-danger);');
    expect(css).not.toContain('--smz-button-gap');
  });

  it('referência a outro token de componente leva o padrão dele como fallback', () => {
    const theme = defineSmzTheme({ components: { button: { rounded: { radius: '{button.radius}' } } } });
    expect(smzThemeToCss(theme)).toContain('--smz-button-rounded-radius: var(--smz-button-radius, var(--smz-radius-control));');
  });

  it('mudar a escala declara as dimensões literais em rem dos componentes', () => {
    const theme = defineSmzTheme({ base: { scale: 2 } });
    expect(smzThemeToCss(theme)).toContain('--smz-button-gap: 1rem;');
  });

  describe('layout.root.fontSize (smarza/ng-smz#101)', () => {
    it('o padrão segue text.md e não é declarado nem com raiz e escala próprias', () => {
      const item = smzFindToken('layout.root.fontSize');
      expect(item && smzTokenVarExpression(item)).toBe('var(--smz-layout-root-font-size, var(--smz-text-md))');
      const blocks = smzThemeCssBlocks(defineSmzTheme({ base: { rootFontSize: 14, scale: 1.1 } }));
      expect(blocks.light['--smz-layout-root-font-size']).toBeUndefined();
    });

    it('o valor do tema sai como está, sem a conversão de base.rootFontSize e base.scale', () => {
      const px = smzThemeCssBlocks(defineSmzTheme({ base: { rootFontSize: 14 }, components: { layout: { root: { fontSize: '14px' } } } }));
      expect(px.light['--smz-layout-root-font-size']).toBe('14px');
      const rem = smzThemeCssBlocks(defineSmzTheme({ base: { rootFontSize: 14, scale: 2 }, components: { layout: { root: { fontSize: '0.875rem' } } } }));
      expect(rem.light['--smz-layout-root-font-size']).toBe('0.875rem');
      // As demais dimensões seguem convertidas.
      expect(rem.light['--smz-text-md']).toBe('2rem');
    });
  });

  describe('token que só existe quando o app o define: padding do diálogo do core (smarza/ng-smz#160)', () => {
    const HEADER = '--smz-dynamic-dialog-header-padding';
    const FOOTER = '--smz-dynamic-dialog-footer-padding';

    it('o fallback passa pela variável do padrão convertido', () => {
      const item = smzFindToken('dynamicDialog.header.padding');
      expect(item && smzTokenVarExpression(item)).toBe(`var(${HEADER}, var(${HEADER}-default, 1.25rem 1.25rem 0))`);
    });

    it('com rootFontSize 14 e sem token no tema, a escala vai para a variável -default e a do token não existe', () => {
      for (const blocks of [
        smzThemeCssBlocks(defineSmzTheme({ base: { rootFontSize: 14 } })),
        smzThemeCssBlocks(defineSmzTheme({ base: { rootFontSize: 14 } }), { full: true }),
      ]) {
        expect(blocks.light[HEADER]).toBeUndefined();
        expect(blocks.light[FOOTER]).toBeUndefined();
        expect(blocks.light[`${HEADER}-default`]).toBe('1.42857rem 1.42857rem 0');
        expect(blocks.light[`${FOOTER}-default`]).toBe('1.42857rem');
      }
      const scoped = smzThemeToCss(defineSmzTheme({ base: { scale: 1.2 } }), { scope: '[data-x]' });
      expect(scoped).toContain(`${HEADER}-default: 1.5rem 1.5rem 0;`);
      expect(scoped).not.toContain(`${HEADER}:`);
    });

    it('com o token no tema (raiz 14 ou 16, escopo), declara a variável do token convertida e não a -default', () => {
      const components = { dynamicDialog: { header: { padding: '0.75rem 1rem' }, footer: { padding: '1rem' } } };
      const root14 = smzThemeCssBlocks(defineSmzTheme({ base: { rootFontSize: 14 }, components }));
      expect(root14.light[HEADER]).toBe('0.85714rem 1.14286rem');
      expect(root14.light[FOOTER]).toBe('1.14286rem');
      expect(root14.light[`${HEADER}-default`]).toBeUndefined();
      expect(smzThemeCssBlocks(defineSmzTheme({ components })).light[HEADER]).toBe('0.75rem 1rem');
      expect(smzThemeToCss(defineSmzTheme({ components }), { scope: '[data-x]' })).toContain(`${HEADER}: 0.75rem 1rem;`);
    });

    it('sem escala nem token, nenhuma das duas variáveis é declarada', () => {
      const blocks = smzThemeCssBlocks(SMZ_DEFAULT_THEME, { full: true });
      expect(Object.keys(blocks.light).filter((name) => name.startsWith('--smz-dynamic-dialog-'))).toEqual([]);
    });
  });
});
