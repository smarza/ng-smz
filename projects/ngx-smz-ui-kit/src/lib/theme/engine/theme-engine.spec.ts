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
});
