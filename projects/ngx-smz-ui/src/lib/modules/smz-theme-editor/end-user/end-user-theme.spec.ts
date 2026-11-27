import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { SMZ_CONTRAST_AA, SMZ_DARK_ROOT_SELECTORS, SMZ_DEFAULT_THEME, SmzTheme, smzContrastRatio, smzLiteralTokenValue, smzParseColor } from '@ngx-smz/ui-kit';
import { SmzThemeEditorStorageLike } from '../persistence/theme-editor-draft-key';
import { smzEndUserColorHex, smzEndUserContrastFailures, smzEndUserTouchedPairs, smzNearestPassingColor } from './end-user-contrast';
import {
  smzApplyEndUserPreferences,
  smzEmptyEndUserPreferences,
  smzEndUserAllowed,
  smzEndUserPreferencesEmpty,
  smzEndUserScale,
  smzEndUserThemeCss,
  smzEndUserWithToken,
  smzSanitizeEndUserPreferences,
  smzValidateEndUserValue,
} from './end-user-theme.logic';
import { SMZ_END_USER_THEME_VERSION } from './end-user-theme.models';
import { smzCreateLocalThemeStore, smzEndUserThemeStorageKey } from './end-user-theme.store';

const PRIMARY = 'color.primary.default';
const ALLOWED = smzEndUserAllowed([PRIMARY, 'radius.control', 'mode', 'density', 'scale', 'not.a.token']);

function memoryStorage(initial: Record<string, string> = {}): SmzThemeEditorStorageLike & { data: Record<string, string> } {
  const data = { ...initial };

  return {
    data,
    getItem: (key) => data[key] ?? null,
    setItem: (key, value): void => {
      data[key] = value;
    },
    removeItem: (key): void => {
      delete data[key];
    },
  };
}

describe('smzEndUserAllowed', () => {
  it('splits tokens from settings and drops what is not in the catalog', () => {
    expect(ALLOWED.tokens.map((item) => item.path)).toEqual([PRIMARY, 'radius.control']);
    expect(Array.from(ALLOWED.settings)).toEqual(['mode', 'density', 'scale']);
    expect(smzEndUserAllowed(undefined).tokens).toEqual([]);
  });
});

describe('smzValidateEndUserValue', () => {
  it('accepts a colour, a reference to a primitive colour and a dimension', () => {
    expect(smzValidateEndUserValue(PRIMARY, '#0f766e', ALLOWED)).toBeNull();
    expect(smzValidateEndUserValue(PRIMARY, '{violet.600}', ALLOWED)).toBeNull();
    expect(smzValidateEndUserValue('radius.control', '0.25rem', ALLOWED)).toBeNull();
  });

  it('refuses a token that was not released', () => {
    expect(smzValidateEndUserValue('color.danger.default', '#0f766e', ALLOWED)).toContain('não está liberado');
    expect(smzValidateEndUserValue('not.a.token', '1', ALLOWED)).toContain('não está liberado');
  });

  it('refuses what is not a colour, an unknown reference and a self reference', () => {
    expect(smzValidateEndUserValue(PRIMARY, 'banana', ALLOWED)).toContain('não é uma cor');
    expect(smzValidateEndUserValue(PRIMARY, '{violet.6000}', ALLOWED)).toContain('não existe');
    expect(smzValidateEndUserValue(PRIMARY, `{${PRIMARY}}`, ALLOWED)).toContain('não pode ser usada');
    expect(smzValidateEndUserValue(PRIMARY, '{button.radius}', ALLOWED)).toContain('não pode ser usada');
  });

  it('refuses a value that could leave its CSS declaration, an empty one and one that is not a text', () => {
    expect(smzValidateEndUserValue('radius.control', '0; } body { display: none', ALLOWED)).toContain('não é um valor válido');
    expect(smzValidateEndUserValue('radius.control', 'url("x")', ALLOWED)).toContain('não é um valor válido');
    expect(smzValidateEndUserValue('radius.control', '  ', ALLOWED)).toContain('não é um valor válido');
    expect(smzValidateEndUserValue('radius.control', 4, ALLOWED)).toContain('precisa ser um texto');
  });
});

describe('smzSanitizeEndUserPreferences', () => {
  it('keeps only released tokens and settings with valid values', () => {
    const clean = smzSanitizeEndUserPreferences({
      version: SMZ_END_USER_THEME_VERSION,
      overrides: {
        [PRIMARY]: { light: ' {teal.700} ', dark: 'banana', sepia: '#000000' },
        'color.danger.default': { light: '#000000' },
        'radius.control': 'not an object',
      },
      mode: 'dark',
      density: 'huge',
      scale: 3,
    }, ALLOWED);

    expect(clean).toEqual({ version: SMZ_END_USER_THEME_VERSION, overrides: { [PRIMARY]: { light: '{teal.700}' } }, mode: 'dark' });
  });

  it('drops settings the app does not release', () => {
    const allowed = smzEndUserAllowed([PRIMARY]);

    expect(smzSanitizeEndUserPreferences({ version: SMZ_END_USER_THEME_VERSION, overrides: {}, mode: 'dark', density: 'compact', scale: 1.1 }, allowed)).toEqual(smzEmptyEndUserPreferences());
  });

  it('returns empty preferences for another version or another shape', () => {
    for (const raw of [null, 'text', [], { version: 99, overrides: { [PRIMARY]: { light: '#000000' } } }]) {
      expect(smzEndUserPreferencesEmpty(smzSanitizeEndUserPreferences(raw, ALLOWED))).toBe(true);
    }
  });

  it('accepts a scale only inside the offered range', () => {
    expect(smzEndUserScale(1.1)).toBe(1.1);
    expect(smzEndUserScale(0.5)).toBeUndefined();
    expect(smzEndUserScale('1.1')).toBeUndefined();
    expect(smzEndUserScale(Number.NaN)).toBeUndefined();
  });
});

describe('smzApplyEndUserPreferences', () => {
  it('returns the same theme for empty preferences', () => {
    expect(smzApplyEndUserPreferences(SMZ_DEFAULT_THEME, smzEmptyEndUserPreferences())).toBe(SMZ_DEFAULT_THEME);
  });

  it('puts the token of one mode on top and leaves the other mode alone', () => {
    const preferences = smzEndUserWithToken(smzEmptyEndUserPreferences(), PRIMARY, '{teal.700}', ['light']);
    const theme = smzApplyEndUserPreferences(SMZ_DEFAULT_THEME, { ...preferences, density: 'compact', scale: 1.1 });

    expect(smzLiteralTokenValue(theme, PRIMARY, 'light')).toBe(smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'teal.700', 'light'));
    expect(smzLiteralTokenValue(theme, PRIMARY, 'dark')).toBe(smzLiteralTokenValue(SMZ_DEFAULT_THEME, PRIMARY, 'dark'));
    expect(theme.density).toBe('compact');
    expect(theme.base.scale).toBe(1.1);
    expect(SMZ_DEFAULT_THEME.overrides[PRIMARY]).toBeUndefined();
  });

  it('adds a mode to a token that already has the other', () => {
    const light = smzEndUserWithToken(smzEmptyEndUserPreferences(), PRIMARY, '{teal.700}', ['light']);

    expect(smzEndUserWithToken(light, PRIMARY, '{teal.300}', ['dark']).overrides[PRIMARY]).toEqual({ light: '{teal.700}', dark: '{teal.300}' });
    expect(light.overrides[PRIMARY]).toEqual({ light: '{teal.700}' });
  });
});

describe('smzEndUserThemeCss', () => {
  it('is empty without token preferences', () => {
    expect(smzEndUserThemeCss(SMZ_DEFAULT_THEME, { ...smzEmptyEndUserPreferences(), density: 'compact', scale: 1.1 })).toBe('');
  });

  it('declares only what changes, and repeats in the dark block what the base block changed', () => {
    const both = smzEndUserThemeCss(SMZ_DEFAULT_THEME, smzEndUserWithToken(smzEmptyEndUserPreferences(), 'radius.control', '0'));

    expect(both).toMatch(/^:root \{\n {2}--smz-radius-control: 0;\n\}/);
    expect(both).toContain(SMZ_DARK_ROOT_SELECTORS[0]);
    expect(both.match(/--smz-radius-control: 0;/g)).toHaveLength(2);
    expect(both).not.toContain('--smz-text-sm');
  });

  it('writes a value of the dark mode only in the dark block', () => {
    const dark = smzEndUserThemeCss(SMZ_DEFAULT_THEME, smzEndUserWithToken(smzEmptyEndUserPreferences(), 'radius.control', '0', ['dark']));

    expect(dark.startsWith(SMZ_DARK_ROOT_SELECTORS[0])).toBe(true);
    expect(dark.match(/--smz-radius-control: 0;/g)).toHaveLength(1);
  });
});

describe('end-user contrast', () => {
  const withPrimary = (value: string): SmzTheme => smzApplyEndUserPreferences(SMZ_DEFAULT_THEME, smzEndUserWithToken(smzEmptyEndUserPreferences(), PRIMARY, value, ['light']));

  it('reports nothing for a theme that did not change', () => {
    expect(smzEndUserContrastFailures(SMZ_DEFAULT_THEME, SMZ_DEFAULT_THEME)).toEqual([]);
  });

  it('accepts a primary colour that keeps the text over it readable', () => {
    expect(smzEndUserContrastFailures(SMZ_DEFAULT_THEME, withPrimary('{teal.700}'), ['light'])).toEqual([]);
  });

  it('reports the text over a yellow primary, worst pair first', () => {
    const failures = smzEndUserContrastFailures(SMZ_DEFAULT_THEME, withPrimary('{yellow.400}'), ['light']);

    expect(failures.length).toBeGreaterThan(0);
    expect(failures[0].ratio).toBeLessThan(SMZ_CONTRAST_AA);
    expect(failures.every((failure) => failure.mode === 'light')).toBe(true);
    expect(failures.some((failure) => failure.foreground === 'color.primary.contrast' && failure.background === PRIMARY)).toBe(true);
    expect([...failures].sort((a, b) => a.ratio - b.ratio)).toEqual(failures);
  });

  it('narrows the check to the pairs the change touches', () => {
    const after = withPrimary('{yellow.400}');
    const touched = smzEndUserTouchedPairs(SMZ_DEFAULT_THEME, after, ['light']);

    expect(touched.length).toBeGreaterThan(0);
    expect(smzEndUserContrastFailures(SMZ_DEFAULT_THEME, after, ['light'], touched)).toEqual(smzEndUserContrastFailures(SMZ_DEFAULT_THEME, after, ['light']));
  });

  it('finds the closest tone that passes', () => {
    const yellow = smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'yellow.400', 'light');
    const fix = smzNearestPassingColor(yellow, (tone) => smzEndUserContrastFailures(SMZ_DEFAULT_THEME, withPrimary(tone), ['light']).length === 0);

    expect(fix).toMatch(/^#[0-9a-f]{6}$/);
    const text = smzParseColor(smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'color.primary.contrast', 'light'));
    const background = smzParseColor(fix as string);
    expect(text != null && background != null && smzContrastRatio(text, background) >= SMZ_CONTRAST_AA).toBe(true);
  });

  it('gives up on a colour it cannot parse or when no tone passes', () => {
    expect(smzNearestPassingColor('banana', () => true)).toBeNull();
    expect(smzNearestPassingColor('#facc15', () => false)).toBeNull();
  });

  it('writes a colour as six hexadecimal digits', () => {
    expect(smzEndUserColorHex('#FACC15')).toBe('#facc15');
    expect(smzEndUserColorHex('#000')).toBe('#000000');
    expect(smzEndUserColorHex('#ffffff')).toBe('#ffffff');
    expect(smzEndUserColorHex('banana')).toBeNull();
  });
});

describe('smzCreateLocalThemeStore', () => {
  const preferences = smzEndUserWithToken(smzEmptyEndUserPreferences(), PRIMARY, '{teal.700}');

  it('saves, loads and clears under the versioned key', async () => {
    const storage = memoryStorage();
    const store = smzCreateLocalThemeStore(smzEndUserThemeStorageKey('demo'), storage);

    expect(await store.load()).toBeNull();
    await store.save(preferences);
    expect(Object.keys(storage.data)).toEqual(['smz-theme:user:v1:demo']);
    expect(await store.load()).toEqual(preferences);
    await store.clear();
    expect(await store.load()).toBeNull();
  });

  it('loads null for a corrupt value and for a blocked storage', async () => {
    expect(await smzCreateLocalThemeStore('k', memoryStorage({ k: '{not json' })).load()).toBeNull();
    expect(await smzCreateLocalThemeStore('k', memoryStorage({ k: '"text"' })).load()).toBeNull();
    expect(await smzCreateLocalThemeStore('k', null).load()).toBeNull();
  });

  it('rejects the save the storage refuses, and never throws on clear', async () => {
    const full: SmzThemeEditorStorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error('quota');
      },
      removeItem: () => {
        throw new Error('blocked');
      },
    };

    await expect(smzCreateLocalThemeStore('k', full).save(preferences)).rejects.toThrow('quota');
    await expect(smzCreateLocalThemeStore('k', null).save(preferences)).rejects.toThrow();
    await expect(smzCreateLocalThemeStore('k', full).clear()).resolves.toBeUndefined();
  });
});
