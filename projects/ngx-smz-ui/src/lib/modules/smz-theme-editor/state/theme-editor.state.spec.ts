import '@angular/compiler';
import { SMZ_DEFAULT_THEME, SmzTheme, defineSmzTheme, smzAthenaPreset } from '@ngx-smz/ui-kit';
import { describe, expect, it } from 'vitest';
import { SmzThemeEditorStorageLike, smzCreateDraftStorage } from '../persistence/theme-editor-draft-storage';
import { SmzThemeEditorState, SmzThemeEditorTarget } from './theme-editor.state';

interface Harness {
  state: SmzThemeEditorState;
  applied: SmzTheme[];
  target: SmzThemeEditorTarget;
  data: Record<string, string>;
}

function harness(base: SmzTheme = SMZ_DEFAULT_THEME, data: Record<string, string> = {}): Harness {
  let current = base;
  const applied: SmzTheme[] = [];
  const target: SmzThemeEditorTarget = {
    theme: () => current,
    setTheme: (theme): void => {
      current = theme;
      applied.push(theme);
    },
  };
  const memory: SmzThemeEditorStorageLike = {
    getItem: (key) => data[key] ?? null,
    setItem: (key, value): void => {
      data[key] = value;
    },
    removeItem: (key): void => {
      delete data[key];
    },
  };
  const storage = smzCreateDraftStorage('draft', memory, () => new Date('2026-03-10T12:00:00Z'));

  return { state: new SmzThemeEditorState({ target, storage, historyLimit: 5 }), applied, target, data };
}

describe('SmzThemeEditorState', () => {
  it('starts clean on the theme of the app', () => {
    const base = defineSmzTheme({ name: 'app', semantic: { radius: { card: '0' } } });
    const { state, applied } = harness(base);
    expect(state.base()).toBe(base);
    expect(state.theme()).toBe(base);
    expect(state.status()).toBe('clean');
    expect(state.changeCount()).toBe(0);
    expect(state.history().map((entry) => entry.label)).toEqual(['Ponto de partida']);
    expect(state.canUndo()).toBe(false);
    expect(applied).toEqual([]);
  });

  it('applies an edit live as the base theme plus the draft', () => {
    const base = defineSmzTheme({ name: 'app', semantic: { radius: { card: '0' } } });
    const { state, applied } = harness(base);
    expect(state.setToken('radius.control', '0.25rem')).toEqual([]);
    expect(state.setToken('color.surface.0', '#17212f', 'dark')).toEqual([]);
    expect(applied).toHaveLength(2);
    expect(applied[1].name).toBe('app');
    expect(applied[1].overrides).toEqual({
      'radius.card': { light: '0', dark: '0' },
      'radius.control': { light: '0.25rem', dark: '0.25rem' },
      'color.surface.0': { dark: '#17212f' },
    });
    expect(state.draft().overrides).toEqual({ 'radius.control': { light: '0.25rem', dark: '0.25rem' }, 'color.surface.0': { dark: '#17212f' } });
    expect(state.rawValue('radius.control', 'light')).toBe('0.25rem');
    expect(state.resolvedValue('button.radius', 'light')).toBe('0.25rem');
    expect(state.isChanged('color.surface.0', 'light')).toBe(false);
    expect(state.isChanged('color.surface.0', 'dark')).toBe(true);
    expect(state.changeCount()).toBe(2);
    expect(state.changesIn('color')).toBe(1);
    expect([...state.changedPaths()].sort()).toEqual(['color.surface.0', 'radius.control']);
    expect(state.status()).toBe('draft');
  });

  it('refuses invalid input with issues and changes nothing', () => {
    const { state, applied } = harness();
    expect(state.setToken('nope.nope', '1px').map((issue) => issue.code)).toEqual(['unknown-token']);
    expect(state.setToken('color.primary.default', '{nope.600}').map((issue) => issue.code)).toEqual(['unknown-reference']);
    expect(state.setToken('duration.default', 'fast').map((issue) => issue.code)).toEqual(['invalid-value']);
    expect(state.setTokens([{ path: 'radius.control', value: '0' }, { path: 'radius.card', value: '' }], 'Lote').map((issue) => issue.code)).toEqual(['invalid-value']);
    expect(state.setScale(-1).map((issue) => issue.code)).toEqual(['invalid-value']);
    expect(applied).toEqual([]);
    expect(state.status()).toBe('clean');
    expect(state.history()).toHaveLength(1);
  });

  it('drops an override typed back to the base value', () => {
    const { state } = harness();
    state.setToken('radius.control', '0');
    state.setToken('radius.control', '0.5rem');
    expect(state.draft().overrides).toEqual({});
    expect(state.status()).toBe('clean');
    expect(state.theme()).toBe(SMZ_DEFAULT_THEME);
  });

  it('previews without history and commits one entry', () => {
    const { state, applied } = harness();
    state.previewToken('radius.control', '1px');
    state.previewToken('radius.control', '2px');
    expect(applied).toHaveLength(2);
    expect(state.history()).toHaveLength(1);
    state.commit('Raio do controle');
    state.commit('Raio do controle');
    expect(state.history().map((entry) => entry.label)).toEqual(['Ponto de partida', 'Raio do controle']);
  });

  it('records a batch as a single history entry', () => {
    const { state } = harness();
    state.setTokens([
      { path: 'color.primary.default', value: '{blue.700}', scope: 'light' },
      { path: 'color.primary.hover', value: '{blue.800}', scope: 'light' },
    ], 'Aplicar paleta');
    expect(state.history().map((entry) => entry.label)).toEqual(['Ponto de partida', 'Aplicar paleta']);
    expect(state.changeCount()).toBe(2);
  });

  it('undoes, redoes and jumps in the history', () => {
    const { state, target } = harness();
    state.setToken('radius.control', '1px');
    state.setToken('radius.card', '2px');
    state.setDensity('compact');
    expect(state.historyIndex()).toBe(3);
    state.undo();
    expect(state.draft().density).toBeUndefined();
    expect(target.theme().density).toBe('normal');
    expect(state.canRedo()).toBe(true);
    state.goTo(1);
    expect(state.draft().overrides).toEqual({ 'radius.control': { light: '1px', dark: '1px' } });
    expect(state.history()).toHaveLength(4);
    state.redo();
    expect(Object.keys(state.draft().overrides)).toEqual(['radius.control', 'radius.card']);
    state.undo();
    state.setToken('radius.pill', '3px');
    expect(state.history().map((entry) => entry.label)).toEqual(['Ponto de partida', 'Alterar radius.control', 'Alterar radius.pill']);
    expect(state.canRedo()).toBe(false);
    state.undo();
    state.undo();
    state.undo();
    expect(state.historyIndex()).toBe(0);
    expect(target.theme()).toBe(SMZ_DEFAULT_THEME);
  });

  it('limits the history and keeps the starting point', () => {
    const { state } = harness();
    for (let step = 1; step <= 8; step += 1) state.setToken('radius.control', `${step}px`, 'both', `Passo ${step}`);
    expect(state.history().map((entry) => entry.label)).toEqual(['Ponto de partida', 'Passo 5', 'Passo 6', 'Passo 7', 'Passo 8']);
  });

  it('resets a token, a group and everything', () => {
    const { state, target } = harness();
    state.setToken('color.primary.default', '#970c10');
    state.setToken('color.primary.hover', '#860b0f');
    state.setToken('button.radius', '0');
    state.setScale(1.1);
    state.resetToken('color.primary.default', 'dark');
    expect(state.draft().overrides['color.primary.default']).toEqual({ light: '#970c10' });
    state.resetGroup('color.primary');
    expect(Object.keys(state.draft().overrides)).toEqual(['button.radius']);
    state.resetGroup('button');
    expect(state.changeCount()).toBe(1);
    state.resetAll();
    expect(state.status()).toBe('clean');
    expect(target.theme()).toBe(SMZ_DEFAULT_THEME);
    state.undo();
    expect(state.draft().scale).toBe(1.1);
  });

  it('tracks what was saved to the theme file', () => {
    const { state } = harness();
    state.setToken('radius.control', '1px');
    state.markSaved();
    expect(state.status()).toBe('saved');
    state.setToken('radius.control', '2px');
    expect(state.status()).toBe('draft');
    state.undo();
    expect(state.status()).toBe('saved');
  });

  it('persists the draft on every confirmed edit and restores it', () => {
    const first = harness();
    first.state.previewToken('radius.control', '1px');
    expect(first.data).toEqual({});
    first.state.commit('Raio');
    first.state.setDensity('compact');
    expect(JSON.parse(first.data['draft'])).toMatchObject({ version: 1, saved: false, draft: { overrides: { 'radius.control': { light: '1px', dark: '1px' } }, density: 'compact' } });

    const second = harness(SMZ_DEFAULT_THEME, first.data);
    expect(second.state.restoreDraft()).toBe(true);
    expect(second.state.restoredAt()).toBe('2026-03-10T12:00:00.000Z');
    expect(second.target.theme().overrides['radius.control']).toEqual({ light: '1px', dark: '1px' });
    expect(second.target.theme().density).toBe('compact');
    expect(second.state.history().map((entry) => entry.label)).toEqual(['Ponto de partida', 'Rascunho restaurado']);
    second.state.undo();
    expect(second.state.status()).toBe('clean');
    second.state.redo();
    second.state.discardDraft();
    expect(second.data).toEqual({});
    expect(harness(SMZ_DEFAULT_THEME, second.data).state.restoreDraft()).toBe(false);
  });

  it('loads an imported draft by replacing or merging', () => {
    const { state } = harness();
    state.setToken('radius.control', '1px');
    state.loadDraft({ overrides: { 'radius.card': { light: '2px', dark: '2px' } } }, 'Importar', 'merge');
    expect(Object.keys(state.draft().overrides)).toEqual(['radius.control', 'radius.card']);
    state.loadDraft({ overrides: { 'radius.pill': { dark: '3px' } }, density: 'compact' }, 'Importar');
    expect(state.draft()).toEqual({ overrides: { 'radius.pill': { dark: '3px' } }, density: 'compact' });
    expect(state.loadDraft({ overrides: { 'nope.nope': { light: '1px' } } }, 'Importar')).toEqual([]);
    expect(state.loadDraft({ overrides: { 'radius.pill': { light: '{nope.nope}' } } }, 'Importar').map((issue) => issue.code)).toEqual(['theme-rejected']);
    expect(state.history().map((entry) => entry.label)).toEqual(['Ponto de partida', 'Alterar radius.control', 'Importar', 'Importar', 'Importar']);
  });

  it('changes the base theme, keeping or discarding the draft', () => {
    const { state, target } = harness();
    state.setToken('radius.control', '1px');
    state.setBase(smzAthenaPreset, { keepDraft: true });
    expect(state.base()).toBe(smzAthenaPreset);
    expect(target.theme().overrides['radius.control']).toEqual({ light: '1px', dark: '1px' });
    expect(target.theme().overrides['color.primary.default']).toEqual({ light: '#970c10', dark: '#e56f74' });
    expect(state.changeCount()).toBe(1);
    expect(state.history()).toHaveLength(1);
    state.setBase(SMZ_DEFAULT_THEME);
    expect(state.status()).toBe('clean');
    expect(target.theme()).toBe(SMZ_DEFAULT_THEME);
  });

  it('adopts a theme applied by someone else as the new base, keeping the draft on top', () => {
    const { state, target } = harness();
    state.setToken('radius.control', '1px');
    target.setTheme(smzAthenaPreset);
    state.syncTarget();
    expect(state.base()).toBe(smzAthenaPreset);
    expect(target.theme().overrides['radius.control']).toEqual({ light: '1px', dark: '1px' });
    expect(target.theme().name).toBe('athena');
    expect(state.changeCount()).toBe(1);
  });

  it('turns an outside change of density or scale into an edit of the draft', () => {
    const { state, target } = harness();
    state.setToken('radius.control', '1px');
    target.setTheme(defineSmzTheme({ extends: target.theme(), density: 'compact' }));
    state.syncTarget();
    expect(state.base()).toBe(SMZ_DEFAULT_THEME);
    expect(state.draft()).toEqual({ overrides: { 'radius.control': { light: '1px', dark: '1px' } }, density: 'compact' });
    expect(state.changeCount()).toBe(2);
  });

  it('keeps the panel state', () => {
    const { state } = harness();
    expect(state.isOpen()).toBe(false);
    state.openPanel('changes');
    expect(state.isOpen()).toBe(true);
    expect(state.activeTab()).toBe('changes');
    state.togglePanel();
    expect(state.isOpen()).toBe(false);
    state.setTabBadge('contrast', 3);
    expect(state.tabBadges()).toEqual({ contrast: 3 });
    state.setTabBadge('contrast', 0);
    expect(state.tabBadges()).toEqual({});
  });

  it('asks the tokens tab for a token and forgets the request once taken', () => {
    const { state } = harness();
    state.selectTab('contrast');
    state.goToToken('color.primary.contrast');
    expect(state.activeTab()).toBe('tokens');
    expect(state.tokenRequest()).toBe('color.primary.contrast');
    state.clearTokenRequest();
    expect(state.tokenRequest()).toBeNull();
  });

  it('stamps history entries with the given clock', () => {
    let minute = 0;
    const target: SmzThemeEditorTarget = { theme: () => SMZ_DEFAULT_THEME, setTheme: (): void => undefined };
    const state = new SmzThemeEditorState({ target, now: (): Date => new Date(Date.UTC(2026, 2, 10, 12, (minute += 1))) });
    state.setToken('radius.control', '1px');
    expect(state.history().map((entry) => entry.at)).toEqual(['2026-03-10T12:01:00.000Z', '2026-03-10T12:02:00.000Z']);
  });

  it('resets a group in one layer only', () => {
    const { state } = harness();
    state.setToken('radius.control', '1px');
    state.setToken('button.radius', '2px');
    state.resetGroup('radius', 'component');
    expect(Object.keys(state.draft().overrides).sort()).toEqual(['button.radius', 'radius.control']);
    state.resetGroup('button', 'component');
    expect(Object.keys(state.draft().overrides)).toEqual(['radius.control']);
    state.resetGroup('radius', 'semantic');
    expect(state.draft().overrides).toEqual({});
  });
});
