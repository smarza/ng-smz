import { SMZ_THEME_MODES, smzFindToken } from '@ngx-smz/ui-kit';
import { SmzThemeEditorDraft, SmzThemeEditorIssue } from '../theme-editor.models';
import { SMZ_THEME_LAYER_KEYS, smzCloneDraft } from './theme-editor-draft';
import { SmzTsObjectNode, smzFindThemeCalls, smzParseTsObject, smzRenderTsNode, smzTsDeletePath, smzTsSetPath } from './theme-editor-ts-literal';
import { smzThemeEditorIssue } from './theme-editor-validate';

export type SmzThemeSourceResult = { ok: true; source: string; applied: string[] } | { ok: false; issues: SmzThemeEditorIssue[] };

const LAYER_ORDER = ['name', 'extends', 'primitive', 'semantic', 'components', 'base', 'density', 'defaults'];

/** Indentation of the line where the `defineSmzTheme(` call sits, so the rewritten object lines up with it. */
function lineIndent(source: string, index: number): string {
  const start = source.lastIndexOf('\n', index) + 1;

  return /^[ \t]*/.exec(source.slice(start, index))?.[0] ?? '';
}

/**
 * Applies a draft to the text of a theme file, in the browser, the way `smz-theme apply` does in Node.
 *
 * The file is read, not run. It needs a single `defineSmzTheme({ … })` call whose object is made of text, numbers,
 * booleans, nested objects and identifiers. Only the object is rewritten: the rest of the file stays the same, and
 * comments inside the object are lost. A token under an identifier (`components: sharedComponents`) cannot be
 * written; the result then lists the issues and the caller falls back to the CLI.
 */
export function smzApplyDraftToThemeSource(source: string, draft: SmzThemeEditorDraft): SmzThemeSourceResult {
  const calls = smzFindThemeCalls(source);
  if (calls.length !== 1) {
    return {
      ok: false,
      issues: [smzThemeEditorIssue('unsupported', calls.length === 0
        ? 'O arquivo não tem uma chamada defineSmzTheme({ … }).'
        : 'O arquivo tem mais de uma chamada defineSmzTheme({ … }); o editor não sabe qual alterar.')],
    };
  }
  const parsed = smzParseTsObject(source, calls[0]);
  if ('error' in parsed) {
    return { ok: false, issues: [smzThemeEditorIssue('unsupported', `O objeto de defineSmzTheme não pôde ser lido: ${parsed.error} (posição ${parsed.index}).`)] };
  }
  const root: SmzTsObjectNode = parsed.node;
  const issues: SmzThemeEditorIssue[] = [];
  const applied: string[] = [];
  const set = (path: string, segments: string[], value: string | number): void => {
    const blockedBy = smzTsSetPath(root, segments, { kind: 'literal', value });
    if (blockedBy != null) {
      issues.push(smzThemeEditorIssue('unsupported', `"${path}" não pôde ser gravado: "${blockedBy.join('.')}" aponta para uma constante, não para um objeto literal.`, { path }));
    }
  };
  const clean = smzCloneDraft(draft);
  for (const path of Object.keys(clean.overrides).sort()) {
    const item = smzFindToken(path);
    if (item == null) {
      issues.push(smzThemeEditorIssue('unknown-token', `Token desconhecido: "${path}".`, { path }));
      continue;
    }
    const layer = SMZ_THEME_LAYER_KEYS[item.layer];
    const segments = path.split('.');
    const override = clean.overrides[path];
    if (override.light != null && override.light === override.dark) {
      for (const mode of SMZ_THEME_MODES) smzTsDeletePath(root, [layer, mode, ...segments]);
      set(path, [layer, ...segments], override.light);
    }
    else {
      for (const mode of SMZ_THEME_MODES) {
        const value = override[mode];
        if (value != null) set(path, [layer, mode, ...segments], value);
      }
      if (override.light != null && override.dark != null) smzTsDeletePath(root, [layer, ...segments]);
    }
    applied.push(path);
  }
  if (clean.density != null) set('density', ['density'], clean.density);
  if (clean.scale != null) set('base.scale', ['base', 'scale'], clean.scale);
  if (issues.length > 0) return { ok: false, issues };

  const rank = (key: string): number => (LAYER_ORDER.includes(key) ? LAYER_ORDER.indexOf(key) : LAYER_ORDER.length);
  root.entries = root.entries.map((entry, index) => ({ entry, index })).sort((a, b) => rank(a.entry.key) - rank(b.entry.key) || a.index - b.index).map(({ entry }) => entry);

  return { ok: true, source: source.slice(0, calls[0]) + smzRenderTsNode(root, lineIndent(source, calls[0])) + source.slice(parsed.end), applied };
}
