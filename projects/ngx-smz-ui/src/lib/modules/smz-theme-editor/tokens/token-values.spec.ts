import '@angular/compiler';
import { SMZ_DEFAULT_THEME, SMZ_TOKENS, SmzCatalogToken, smzFindToken, smzLiteralTokenValue, smzParseColor, smzRawTokenValue } from '@ngx-smz/ui-kit';
import { describe, expect, it } from 'vitest';
import {
  smzCanReference,
  smzColorHex,
  smzColorRgbText,
  smzColorText,
  smzCssColor,
  smzFormatNumber,
  smzFormatShadowLayers,
  smzParseShadowLayers,
  smzReadReferenceInput,
  smzReferenceChain,
  smzSingleReference,
  smzSplitTopLevel,
  smzSuggestTokenPath,
  smzToMs,
  smzToPx,
  smzToRem,
  smzTokenControlKind,
  smzTokenEditScope,
  smzTokenRange,
  smzTokenSliderText,
  smzTokenSliderValue,
} from './token-values';

const token = (path: string): SmzCatalogToken => smzFindToken(path) as SmzCatalogToken;

describe('smzTokenControlKind', () => {
  it('picks the control from the type and the path', () => {
    expect(smzTokenControlKind({ path: 'color.primary.default', $type: 'color' })).toBe('color');
    expect(smzTokenControlKind({ path: 'input.borderColor', $type: 'color' })).toBe('borderColor');
    expect(smzTokenControlKind({ path: 'radius.control', $type: 'dimension' })).toBe('radius');
    expect(smzTokenControlKind({ path: 'text.md', $type: 'dimension' })).toBe('fontSize');
    expect(smzTokenControlKind({ path: 'themeEditor.title.fontSize', $type: 'dimension' })).toBe('fontSize');
    expect(smzTokenControlKind({ path: 'message.borderWidth', $type: 'dimension' })).toBe('borderWidth');
    expect(smzTokenControlKind({ path: 'control.height.md', $type: 'dimension' })).toBe('dimension');
    expect(smzTokenControlKind({ path: 'opacity.disabled', $type: 'number' })).toBe('opacity');
    expect(smzTokenControlKind({ path: 'text.leading', $type: 'number' })).toBe('lineHeight');
    expect(smzTokenControlKind({ path: 'themeEditor.zIndex', $type: 'number' })).toBe('text');
    expect(smzTokenControlKind({ path: 'button.fontWeight', $type: 'fontWeight' })).toBe('fontWeight');
    expect(smzTokenControlKind({ path: 'font.sans', $type: 'fontFamily' })).toBe('fontFamily');
    expect(smzTokenControlKind({ path: 'shadow.card', $type: 'shadow' })).toBe('boxShadow');
    expect(smzTokenControlKind({ path: 'duration.default', $type: 'duration' })).toBe('duration');
  });

  it('gives every token of the catalog a control', () => {
    for (const item of SMZ_TOKENS) expect(smzTokenControlKind(item), item.path).toBeTypeOf('string');
  });
});

describe('smzTokenEditScope', () => {
  it('writes both modes unless the modes differ', () => {
    expect(smzTokenEditScope({ layer: 'primitive' }, 'a', 'b', 'dark')).toBe('both');
    expect(smzTokenEditScope({ layer: 'semantic' }, '{blue.600}', '{blue.400}', 'dark')).toBe('dark');
    expect(smzTokenEditScope({ layer: 'semantic' }, '0.5rem', '0.5rem', 'light')).toBe('both');
  });
});

describe('lengths, times and sliders', () => {
  it('reads rem, px, ms and s', () => {
    expect(smzToRem('0.5rem')).toBe(0.5);
    expect(smzToRem('8px')).toBe(0.5);
    expect(smzToRem('0')).toBe(0);
    expect(smzToRem('50%')).toBeNull();
    expect(smzToRem('calc(1rem + 2px)')).toBeNull();
    expect(smzToPx('1rem')).toBe(16);
    expect(smzToMs('150ms')).toBe(150);
    expect(smzToMs('0.2s')).toBe(200);
    expect(smzToMs('0')).toBe(0);
    expect(smzToMs('fast')).toBeNull();
  });

  it('formats numbers without float noise', () => {
    expect(smzFormatNumber(0.1 + 0.2)).toBe('0.3');
    expect(smzFormatNumber(2)).toBe('2');
  });

  it('places a value on the slider only when it fits', () => {
    const radius = smzTokenRange('radius');
    const duration = smzTokenRange('duration');
    const opacity = smzTokenRange('opacity');
    if (radius == null || duration == null || opacity == null) throw new Error('missing range');

    expect(smzTokenSliderValue('0.5rem', radius)).toBe(0.5);
    expect(smzTokenSliderValue('9999px', radius)).toBeNull();
    expect(smzTokenSliderValue('50%', radius)).toBeNull();
    expect(smzTokenSliderValue('150ms', duration)).toBe(150);
    expect(smzTokenSliderValue('0.5', opacity)).toBe(0.5);
    expect(smzTokenSliderText(0.0625 * 3, radius)).toBe('0.1875rem');
    expect(smzTokenSliderText(120, duration)).toBe('120ms');
    expect(smzTokenSliderText(0.35, opacity)).toBe('0.35');
  });

  it('has a range for the slider controls only', () => {
    expect(smzTokenRange('borderWidth')?.unit).toBe('px');
    expect(smzTokenRange('dimension', 'control.height.md')?.max).toBe(5);
    expect(smzTokenRange('color')).toBeNull();
    expect(smzTokenRange('text')).toBeNull();
  });
});

describe('colours', () => {
  it('writes hexadecimal when opaque and functional notation with alpha', () => {
    const opaque = { r: 37, g: 99, b: 235, a: 1 };

    expect(smzColorHex(opaque)).toBe('#2563eb');
    expect(smzColorText(opaque)).toBe('#2563eb');
    expect(smzColorRgbText(opaque)).toBe('rgb(37 99 235)');
    expect(smzColorText({ ...opaque, a: 0.5 })).toBe('rgb(37 99 235 / 0.5)');
  });

  it('round-trips through the parser of the kit', () => {
    const half = smzParseColor(smzColorText({ r: 1, g: 2, b: 3, a: 0.25 }));

    expect(half).toEqual({ r: 1, g: 2, b: 3, a: 0.25 });
    expect(smzParseColor(smzColorHex({ r: 255, g: 0, b: 128, a: 1 }))).toEqual({ r: 255, g: 0, b: 128, a: 1 });
  });

  it('wraps bare channels for a style binding', () => {
    expect(smzCssColor('37 99 235')).toBe('rgb(37 99 235)');
    expect(smzCssColor(' #fff ')).toBe('#fff');
  });
});

describe('references', () => {
  const rawOf = (path: string): string => {
    const item = smzFindToken(path);

    return item == null ? '' : smzRawTokenValue(SMZ_DEFAULT_THEME, item, 'light');
  };
  const resolvedOf = (path: string): string => smzLiteralTokenValue(SMZ_DEFAULT_THEME, path, 'light');

  it('reads a value that is one reference', () => {
    expect(smzSingleReference('{blue.600}')).toBe('blue.600');
    expect(smzSingleReference(' {blue.600} ')).toBe('blue.600');
    expect(smzSingleReference('color-mix(in srgb, {blue.600} 10%, transparent)')).toBeNull();
    expect(smzSingleReference('0.5rem')).toBeNull();
  });

  it('follows the chain down to the literal', () => {
    const chain = smzReferenceChain('color.primary.default', rawOf, resolvedOf);

    expect(chain[0]).toBe('{blue.600}');
    expect(chain[chain.length - 1]).toBe(resolvedOf('blue.600'));
    expect(chain.length).toBe(2);
    expect(smzReferenceChain('radius.control', rawOf, resolvedOf)).toEqual(['0.5rem']);
  });

  it('stops on a cycle', () => {
    const loop = (path: string): string => (path === 'a' ? '{b}' : '{a}');

    expect(smzReferenceChain('a', loop, () => '')).toEqual(['{b}', '{a}']);
  });

  it('allows same type and same or earlier layer only', () => {
    expect(smzCanReference(token('color.primary.default'), token('blue.600'))).toBe(true);
    expect(smzCanReference(token('color.primary.default'), token('color.primary.default'))).toBe(false);
    expect(smzCanReference(token('color.primary.default'), token('radius.control'))).toBe(false);
    expect(smzCanReference(token('blue.600'), token('color.primary.default'))).toBe(false);
  });

  it('accepts a path with or without braces', () => {
    expect(smzReadReferenceInput(token('color.primary.default'), '{blue.700}', SMZ_TOKENS)).toEqual({ value: '{blue.700}' });
    expect(smzReadReferenceInput(token('color.primary.default'), ' blue.700 ', SMZ_TOKENS)).toEqual({ value: '{blue.700}' });
  });

  it('refuses an unknown path and suggests the closest one', () => {
    const result = smzReadReferenceInput(token('color.primary.default'), '{blue.650}', SMZ_TOKENS);

    expect(result.value).toBeUndefined();
    expect(result.message).toContain('{blue.650} não existe');
    expect(result.message).toMatch(/Você quis dizer \{blue\.\d+\}\?/);
    expect(result.message).toContain('O valor anterior foi mantido.');
  });

  it('refuses a token of another type, itself, and a later layer', () => {
    expect(smzReadReferenceInput(token('color.primary.default'), '{radius.control}', SMZ_TOKENS).message).toContain('é do tipo dimensão, e este espera cor');
    expect(smzReadReferenceInput(token('color.primary.default'), '{color.primary.default}', SMZ_TOKENS).message).toContain('a si mesmo');
    expect(smzReadReferenceInput(token('blue.600'), '{color.primary.default}', SMZ_TOKENS).message).toContain('primitivo não pode referenciar');
  });

  it('suggests only within three edits', () => {
    expect(smzSuggestTokenPath('radius.contrl', ['radius.control', 'radius.card'])).toBe('radius.control');
    expect(smzSuggestTokenPath('zzzzzzzz', ['radius.control'])).toBeNull();
  });
});

describe('layered values', () => {
  it('splits outside parentheses', () => {
    expect(smzSplitTopLevel('0 1px 2px rgb(0 0 0 / 0.06), 0 1px 3px rgb(0 0 0 / 0.1)', ',')).toEqual(['0 1px 2px rgb(0 0 0 / 0.06)', '0 1px 3px rgb(0 0 0 / 0.1)']);
    expect(smzSplitTopLevel('0 1px  rgb(0 0 0 / 0.06)', ' ')).toEqual(['0', '1px', 'rgb(0 0 0 / 0.06)']);
  });

  it('reads the layers of the default card value and writes them back', () => {
    const value = smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'shadow.card', 'light');
    const layers = smzParseShadowLayers(value);

    expect(layers?.length).toBe(2);
    expect(layers?.[0]).toEqual({ inset: false, x: '0', y: '1px', blur: '2px', spread: '0', color: 'rgb(0 0 0 / 0.06)' });
    expect(smzParseShadowLayers(smzFormatShadowLayers(layers ?? []))).toEqual(layers);
  });

  it('handles none, inset and what it cannot read', () => {
    expect(smzParseShadowLayers('none')).toEqual([]);
    expect(smzFormatShadowLayers([])).toBe('none');
    expect(smzParseShadowLayers('inset 0 0 0 1px red')).toEqual([{ inset: true, x: '0', y: '0', blur: '0', spread: '1px', color: 'red' }]);
    expect(smzFormatShadowLayers([{ inset: true, x: '0', y: '0', blur: '0', spread: '1px', color: 'red' }])).toBe('inset 0 0 0 1px red');
    expect(smzParseShadowLayers('var(--x)')).toBeNull();
    expect(smzParseShadowLayers('')).toBeNull();
  });
});
