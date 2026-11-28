import '@angular/compiler';
import { SMZ_DEFAULT_THEME, SMZ_TOKENS, SmzCatalogToken, smzLiteralTokenValue, smzRawTokenValue } from '@ngx-smz/ui-kit';
import { describe, expect, it } from 'vitest';
import { smzHighlightToken, smzNormalizeTokenQuery, smzSearchTokens, smzTokenSearchReason, smzTokenSearchSummary } from './token-search';

const valuesOf = (token: SmzCatalogToken): string[] => [
  smzRawTokenValue(SMZ_DEFAULT_THEME, token, 'light'),
  smzRawTokenValue(SMZ_DEFAULT_THEME, token, 'dark'),
  smzLiteralTokenValue(SMZ_DEFAULT_THEME, token.path, 'light'),
  smzLiteralTokenValue(SMZ_DEFAULT_THEME, token.path, 'dark'),
];

const fake = (path: string, layer: SmzCatalogToken['layer'], value: string, components?: string[]): SmzCatalogToken => ({
  path,
  layer,
  cssVar: `--${path}`,
  $type: 'color',
  $value: value,
  $description: path,
  ...(components ? { $components: components } : {}),
});

describe('smzTokenSearchReason', () => {
  const values = (token: SmzCatalogToken): string[] => [String(token.$value)];

  it('says path, component or value', () => {
    expect(smzTokenSearchReason(fake('color.primary.hover', 'semantic', '{blue.700}'), 'hover', values)).toBe('path');
    expect(smzTokenSearchReason(fake('table.header.background', 'component', '{color.surface.1}', ['table']), 'table', values)).toBe('component');
    expect(smzTokenSearchReason(fake('table.header.background', 'component', '{color.surface.1}', ['table']), 'header', values)).toBe('path');
    expect(smzTokenSearchReason(fake('color.primary.default', 'semantic', '{blue.600}'), 'blue.6', values)).toBe('value');
    expect(smzTokenSearchReason(fake('color.primary.default', 'semantic', '{blue.600}'), 'primery', values)).toBeNull();
  });

  it('matches a component by its kebab id and a semantic token by the components it lists', () => {
    expect(smzTokenSearchReason(fake('selectButton.gap', 'component', '0', ['select-button']), 'select-button', values)).toBe('component');
    expect(smzTokenSearchReason(fake('radius.control', 'semantic', '0.5rem', ['button', 'input']), 'button', values)).toBe('component');
  });

  it('does not read values when the path already matches', () => {
    let calls = 0;
    smzTokenSearchReason(fake('radius.control', 'semantic', '0.5rem'), 'radius', () => {
      calls += 1;

      return [];
    });

    expect(calls).toBe(0);
  });
});

describe('smzSearchTokens', () => {
  it('matches nothing for an empty query', () => {
    expect(smzSearchTokens(SMZ_TOKENS, '   ', valuesOf).matches).toEqual([]);
    expect(smzNormalizeTokenQuery('  Hover ')).toBe('hover');
  });

  it('finds tokens of the catalog by path, ignoring case', () => {
    const result = smzSearchTokens(SMZ_TOKENS, 'Hover.Background', valuesOf);

    expect(result.query).toBe('hover.background');
    expect(result.matches.length).toBeGreaterThan(0);
    expect(result.matches.every((match) => match.token.path.toLowerCase().includes('hover.background'))).toBe(true);
  });

  it('finds a component and says so', () => {
    const result = smzSearchTokens(SMZ_TOKENS, 'table', valuesOf);

    expect(result.counts.component).toBeGreaterThan(0);
    expect(result.matches.some((match) => match.token.path.startsWith('table.') && match.reason === 'component')).toBe(true);
  });

  it('finds by resolved value and by reference', () => {
    const primary = smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'color.primary.default', 'light');
    const byValue = smzSearchTokens(SMZ_TOKENS, primary, valuesOf);
    const byReference = smzSearchTokens(SMZ_TOKENS, '{color.primary', valuesOf);

    expect(byValue.matches.find((match) => match.token.path === 'color.primary.default')?.reason).toBe('value');
    expect(byReference.counts.value).toBeGreaterThan(0);
    expect(byReference.counts.path).toBe(0);
  });

  it('keeps the counts in step with the matches', () => {
    const result = smzSearchTokens(SMZ_TOKENS, 'radius', valuesOf);

    expect(result.counts.path + result.counts.component + result.counts.value).toBe(result.matches.length);
    expect(smzTokenSearchSummary(result)).toBe(`${result.matches.length} tokens · ${result.counts.path} por caminho, ${result.counts.component} por componente, ${result.counts.value} por valor`);
  });

  it('returns nothing for a typo', () => {
    expect(smzSearchTokens(SMZ_TOKENS, 'primery', valuesOf).matches).toEqual([]);
  });
});

describe('smzHighlightToken', () => {
  it('splits around the first occurrence', () => {
    expect(smzHighlightToken('button.Hover.background', 'hover')).toEqual([
      { text: 'button.', hit: false },
      { text: 'Hover', hit: true },
      { text: '.background', hit: false },
    ]);
    expect(smzHighlightToken('hover', 'hover')).toEqual([{ text: 'hover', hit: true }]);
  });

  it('returns the text whole when there is no match or no query', () => {
    expect(smzHighlightToken('radius.control', 'zzz')).toEqual([{ text: 'radius.control', hit: false }]);
    expect(smzHighlightToken('radius.control', '')).toEqual([{ text: 'radius.control', hit: false }]);
  });
});
