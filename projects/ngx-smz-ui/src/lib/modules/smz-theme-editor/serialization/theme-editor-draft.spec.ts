import '@angular/compiler';
import { SMZ_DEFAULT_THEME, defineSmzTheme } from '@ngx-smz/ui-kit';
import { describe, expect, it } from 'vitest';
import { SmzThemeEditorDraft } from '../theme-editor.models';
import {
  smzCountChanges,
  smzDiffDraft,
  smzDraftResetGroup,
  smzDraftResetToken,
  smzDraftSetToken,
  smzDraftToDefinition,
  smzDraftToTheme,
  smzDraftsEqual,
  smzEmptyDraft,
  smzPruneDraft,
} from './theme-editor-draft';
import { smzValidateTokenValue } from './theme-editor-validate';

describe('theme editor draft', () => {
  it('sets a token for both modes or for one mode', () => {
    let draft = smzDraftSetToken(smzEmptyDraft(), 'radius.control', '0.25rem');
    draft = smzDraftSetToken(draft, 'color.surface.0', '#17212f', 'dark');
    expect(draft.overrides).toEqual({ 'radius.control': { light: '0.25rem', dark: '0.25rem' }, 'color.surface.0': { dark: '#17212f' } });
  });

  it('always writes both modes for a primitive', () => {
    const draft = smzDraftSetToken(smzEmptyDraft(), 'blue.600', '#123456', 'dark');
    expect(draft.overrides['blue.600']).toEqual({ light: '#123456', dark: '#123456' });
  });

  it('does not mutate the draft it receives', () => {
    const draft = smzEmptyDraft();
    smzDraftSetToken(draft, 'radius.control', '0');
    expect(draft.overrides).toEqual({});
  });

  it('resets a token per mode, a group and keeps the rest', () => {
    let draft = smzDraftSetToken(smzEmptyDraft(), 'color.primary.default', '#970c10');
    draft = smzDraftSetToken(draft, 'color.primary.hover', '#860b0f');
    draft = smzDraftSetToken(draft, 'button.radius', '0');
    expect(smzDraftResetToken(draft, 'color.primary.default', 'dark').overrides['color.primary.default']).toEqual({ light: '#970c10' });
    expect(smzDraftResetToken(draft, 'color.primary.default').overrides['color.primary.default']).toBeUndefined();
    expect(Object.keys(smzDraftResetGroup(draft, 'color.primary').overrides)).toEqual(['button.radius']);
    expect(Object.keys(smzDraftResetGroup(draft, 'button').overrides)).toEqual(['color.primary.default', 'color.primary.hover']);
  });

  it('builds the theme file object with only what changed', () => {
    const draft: SmzThemeEditorDraft = {
      overrides: {
        'radius.control': { light: '0.25rem', dark: '0.25rem' },
        'color.surface.0': { dark: '#17212f' },
        'button.radius': { light: '0', dark: '0.5rem' },
        'blue.600': { light: '#123456', dark: '#123456' },
      },
      density: 'compact',
      scale: 1.1,
    };
    expect(smzDraftToDefinition(draft, 'app')).toEqual({
      name: 'app',
      primitive: { blue: { 600: '#123456' } },
      semantic: { radius: { control: '0.25rem' }, dark: { color: { surface: { 0: '#17212f' } } } },
      components: { light: { button: { radius: '0' } }, dark: { button: { radius: '0.5rem' } } },
      base: { scale: 1.1 },
      density: 'compact',
    });
  });

  it('applies the draft on top of the base theme', () => {
    const base = defineSmzTheme({ name: 'app', semantic: { radius: { card: '0' } } });
    const { theme, issues } = smzDraftToTheme(base, { overrides: { 'radius.control': { light: '2px', dark: '2px' } }, density: 'comfortable' });
    expect(issues).toEqual([]);
    expect(theme.name).toBe('app');
    expect(theme.overrides['radius.card']).toEqual({ light: '0', dark: '0' });
    expect(theme.overrides['radius.control']).toEqual({ light: '2px', dark: '2px' });
    expect(theme.density).toBe('comfortable');
  });

  it('returns the base and an issue when the engine rejects the draft', () => {
    const { theme, issues } = smzDraftToTheme(SMZ_DEFAULT_THEME, { overrides: { 'radius.control': { light: '{nope.nope}' } } });
    expect(theme).toBe(SMZ_DEFAULT_THEME);
    expect(issues.map((issue) => issue.code)).toEqual(['theme-rejected']);
  });

  it('diffs against the base and prunes values equal to it', () => {
    const base = defineSmzTheme({ semantic: { radius: { control: '0.25rem' } } });
    const draft: SmzThemeEditorDraft = {
      overrides: { 'radius.control': { light: '0.25rem', dark: '1rem' }, 'radius.card': { light: '0', dark: '0' } },
      density: 'normal',
      scale: 1,
    };
    const diff = smzDiffDraft(base, draft);
    expect(diff.tokens.map((change) => `${change.path}:${change.mode}:${change.before}>${change.after}`)).toEqual([
      'radius.card:light:0.75rem>0',
      'radius.card:dark:0.75rem>0',
      'radius.control:dark:0.25rem>1rem',
    ]);
    expect(diff.density).toBeUndefined();
    expect(smzCountChanges(diff)).toBe(2);
    expect(smzPruneDraft(base, draft)).toEqual({ overrides: { 'radius.control': { dark: '1rem' }, 'radius.card': { light: '0', dark: '0' } } });
  });

  it('compares drafts regardless of key order', () => {
    const a = smzDraftSetToken(smzDraftSetToken(smzEmptyDraft(), 'radius.card', '0'), 'radius.control', '0');
    const b = smzDraftSetToken(smzDraftSetToken(smzEmptyDraft(), 'radius.control', '0'), 'radius.card', '0');
    expect(smzDraftsEqual(a, b)).toBe(true);
  });
});

describe('theme editor value validation', () => {
  const codes = (path: string, value: unknown): string[] => smzValidateTokenValue(path, value).map((issue) => issue.code);

  it('accepts literals and references that fit the token', () => {
    expect(codes('color.primary.default', '#970c10')).toEqual([]);
    expect(codes('color.primary.default', '{blue.600}')).toEqual([]);
    expect(codes('color.primary.default', 'color-mix(in srgb, {blue.600} 40%, transparent)')).toEqual([]);
    expect(codes('radius.control', '0.25rem')).toEqual([]);
    expect(codes('button.radius', '{radius.card}')).toEqual([]);
    expect(codes('duration.default', '150ms')).toEqual([]);
    expect(codes('text.leading', 1.4)).toEqual([]);
  });

  it('reports unknown tokens, wrong types and values that do not fit the type', () => {
    expect(codes('nope.nope', '1px')).toEqual(['unknown-token']);
    expect(codes('radius.control', true)).toEqual(['invalid-value-type']);
    expect(codes('radius.control', { light: '1px' })).toEqual(['invalid-value-type']);
    expect(codes('radius.control', '')).toEqual(['invalid-value']);
    expect(codes('radius.control', '4px; color: red')).toEqual(['invalid-value']);
    expect(codes('duration.default', 'fast')).toEqual(['invalid-value']);
    expect(codes('color.primary.default', '12')).toEqual(['invalid-value']);
    expect(codes('text.leading', 'abc')).toEqual(['invalid-value']);
  });

  it('reports references that do not exist, point to a later layer or to the token itself', () => {
    expect(codes('color.primary.default', '{nope.600}')).toEqual(['unknown-reference']);
    expect(codes('color.primary.default', '{button.radius}')).toEqual(['invalid-reference-layer']);
    expect(codes('color.primary.default', '{color.primary.default}')).toEqual(['self-reference']);
  });
});
