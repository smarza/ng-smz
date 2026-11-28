import {
  SMZ_DARK_ROOT_SELECTORS,
  SMZ_DEFAULT_THEME,
  SMZ_THEME_MODES,
  SmzCatalogToken,
  SmzDensity,
  SmzTheme,
  SmzThemeMode,
  SmzTokenLayer,
  SmzTokenOverride,
  smzFindToken,
  smzLiteralTokenValue,
  smzParseColor,
  smzThemeCssBlocks,
  smzTokenReferences,
} from '@ngx-smz/ui-kit';
import { SMZ_END_USER_THEME_SETTINGS, SMZ_END_USER_THEME_VERSION, SmzEndUserThemePreferences, SmzEndUserThemeSetting } from './end-user-theme.models';

/** Range of the scale the end user can pick. */
export const SMZ_END_USER_SCALE = { min: 0.9, max: 1.2, step: 0.05 } as const;

const DENSITIES: readonly SmzDensity[] = ['compact', 'normal', 'comfortable'];
const LAYER_RANK: Record<SmzTokenLayer, number> = { primitive: 0, semantic: 1, component: 2 };
const REFERENCE = /\{[^{}]+\}/g;
/** What a value may contain besides references: no `;`, braces, quotes, `<`, `>`, `\` or `@`, so it cannot leave its declaration. */
const SAFE_VALUE = /^[\w\s.,%()+\-*/#]*$/;
const MAX_VALUE_LENGTH = 200;

/** What the app released to the end user, read from the `tokens` option. Unknown entries are left out. */
export interface SmzEndUserThemeAllowed {
  /** Released tokens, in the order the app listed them. */
  tokens: SmzCatalogToken[];
  paths: ReadonlySet<string>;
  settings: ReadonlySet<SmzEndUserThemeSetting>;
}

export function smzEndUserAllowed(tokens: readonly string[] | null | undefined): SmzEndUserThemeAllowed {
  const settings = new Set<SmzEndUserThemeSetting>();
  const found = new Map<string, SmzCatalogToken>();
  for (const entry of tokens ?? []) {
    if ((SMZ_END_USER_THEME_SETTINGS as readonly string[]).includes(entry)) {
      settings.add(entry as SmzEndUserThemeSetting);
      continue;
    }
    const item = smzFindToken(entry);
    if (item != null) found.set(item.path, item);
  }

  return { tokens: Array.from(found.values()), paths: new Set(found.keys()), settings };
}

export function smzEmptyEndUserPreferences(): SmzEndUserThemePreferences {
  return { version: SMZ_END_USER_THEME_VERSION, overrides: {} };
}

export function smzEndUserPreferencesEmpty(preferences: SmzEndUserThemePreferences): boolean {
  return Object.keys(preferences.overrides).length === 0 && preferences.mode == null && preferences.density == null && preferences.scale == null;
}

/**
 * Checks a value the end user wants for a token. Returns the reason it is refused (pt-BR), or `null` when accepted.
 * Stricter than the editor: the token must be released, a colour must be a plain colour (or a reference to one),
 * and the text may not carry anything that could close its CSS declaration.
 */
export function smzValidateEndUserValue(path: string, value: unknown, allowed: SmzEndUserThemeAllowed): string | null {
  const item = allowed.paths.has(path) ? smzFindToken(path) : undefined;
  if (item == null) return `O token "${path}" não está liberado.`;
  if (typeof value !== 'string') return `O valor de "${path}" precisa ser um texto.`;
  const text = value.trim();
  if (text === '' || text.length > MAX_VALUE_LENGTH || !SAFE_VALUE.test(text.replace(REFERENCE, ''))) return `"${text.slice(0, 40)}" não é um valor válido para "${path}".`;
  for (const reference of smzTokenReferences(text)) {
    const target = smzFindToken(reference);
    if (target == null) return `A referência {${reference}} não existe.`;
    if (target.path === path || LAYER_RANK[target.layer] > LAYER_RANK[item.layer] || item.layer === 'primitive') return `A referência {${reference}} não pode ser usada em "${path}".`;
  }
  if (item.$type === 'color') {
    const literal = text.replace(/\{([^{}]+)\}/g, (_, reference: string) => smzLiteralTokenValue(SMZ_DEFAULT_THEME, reference, 'light'));
    if (smzParseColor(literal) == null) return `"${text.slice(0, 40)}" não é uma cor.`;
  }

  return null;
}

const isRecord = (value: unknown): value is Record<string, unknown> => value != null && typeof value === 'object' && !Array.isArray(value);

/** Scale inside the range offered to the end user, or `undefined` for anything else. */
export function smzEndUserScale(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= SMZ_END_USER_SCALE.min && value <= SMZ_END_USER_SCALE.max ? value : undefined;
}

/**
 * Preferences read from a store, reduced to what the app releases today: unknown shape, another version, a token
 * or a setting that is not released and an invalid value are all dropped. Never throws.
 */
export function smzSanitizeEndUserPreferences(raw: unknown, allowed: SmzEndUserThemeAllowed): SmzEndUserThemePreferences {
  const clean = smzEmptyEndUserPreferences();
  if (!isRecord(raw) || raw['version'] !== SMZ_END_USER_THEME_VERSION) return clean;
  if (isRecord(raw['overrides'])) {
    for (const [path, override] of Object.entries(raw['overrides'])) {
      if (!isRecord(override)) continue;
      const kept: SmzTokenOverride = {};
      for (const mode of SMZ_THEME_MODES) {
        const value = override[mode];
        if (value != null && smzValidateEndUserValue(path, value, allowed) == null) kept[mode] = (value as string).trim();
      }
      if (Object.keys(kept).length > 0) clean.overrides[path] = kept;
    }
  }
  if (allowed.settings.has('mode') && (SMZ_THEME_MODES as string[]).includes(raw['mode'] as string)) clean.mode = raw['mode'] as SmzThemeMode;
  if (allowed.settings.has('density') && (DENSITIES as string[]).includes(raw['density'] as string)) clean.density = raw['density'] as SmzDensity;
  if (allowed.settings.has('scale')) {
    const scale = smzEndUserScale(raw['scale']);
    if (scale != null) clean.scale = scale;
  }

  return clean;
}

/** The theme of the app with the preferences of the end user on top. Empty preferences return the same theme object. */
export function smzApplyEndUserPreferences(base: SmzTheme, preferences: SmzEndUserThemePreferences): SmzTheme {
  if (Object.keys(preferences.overrides).length === 0 && preferences.density == null && preferences.scale == null) return base;
  const overrides: Record<string, SmzTokenOverride> = { ...base.overrides };
  for (const [path, override] of Object.entries(preferences.overrides)) overrides[path] = { ...overrides[path], ...override };

  return {
    ...base,
    overrides,
    density: preferences.density ?? base.density,
    base: { ...base.base, scale: preferences.scale ?? base.base.scale },
  };
}

/** A copy of the preferences with one token set in the given modes (the other mode keeps what it had). */
export function smzEndUserWithToken(preferences: SmzEndUserThemePreferences, path: string, value: string, modes: readonly SmzThemeMode[] = SMZ_THEME_MODES): SmzEndUserThemePreferences {
  const override: SmzTokenOverride = { ...preferences.overrides[path] };
  for (const mode of modes) override[mode] = value;

  return { ...preferences, overrides: { ...preferences.overrides, [path]: override } };
}

/**
 * CSS of the token preferences of the end user, to sit after the style sheet of the app theme: only the variables
 * whose value the preferences change, in the base block and in the dark block. Empty when nothing changes.
 * The app theme itself is not replaced, so the preferences never get mixed into it (nor into the theme editor).
 */
export function smzEndUserThemeCss(theme: SmzTheme, preferences: SmzEndUserThemePreferences): string {
  const after = smzApplyEndUserPreferences(theme, { version: preferences.version, overrides: preferences.overrides });
  if (after === theme) return '';
  const from = smzThemeCssBlocks(theme, { full: true });
  const to = smzThemeCssBlocks(after, { full: true });
  const light: string[] = [];
  const dark: string[] = [];
  const changed = new Set<string>();
  for (const [name, value] of Object.entries(to.light)) {
    if (from.light[name] === value) continue;
    changed.add(name);
    light.push(`  ${name}: ${value};`);
  }
  // The dark block of the app theme is more specific than a base block: what changed there is repeated here.
  for (const name of new Set([...Object.keys(to.light), ...Object.keys(to.dark)])) {
    const value = to.dark[name] ?? to.light[name];
    if (changed.has(name) || value !== (from.dark[name] ?? from.light[name])) dark.push(`  ${name}: ${value};`);
  }
  const blocks: string[] = [];
  if (light.length > 0) blocks.push(`:root {\n${light.join('\n')}\n}`);
  if (dark.length > 0) blocks.push(`${SMZ_DARK_ROOT_SELECTORS.join(',\n')} {\n${dark.join('\n')}\n}`);

  return blocks.length === 0 ? '' : `${blocks.join('\n')}\n`;
}
