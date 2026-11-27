import { SMZ_CONTRAST_AA, SMZ_TOKENS, SmzTheme, SmzThemeMode, smzContrastRatio, smzLiteralTokenValue, smzParseColor } from '@ngx-smz/ui-kit';

/**
 * Contrast of the text and background pairs declared in the token catalog (`$contrast`), for a theme.
 * Pure functions, free of Angular and of the DOM: the ratio itself is the one of the kit (`smzContrastRatio`).
 */

/** WCAG AA minimum for large text and icons. Normal text uses `SMZ_CONTRAST_AA` (4.5). */
export const SMZ_THEME_EDITOR_CONTRAST_LARGE = 3;

/** `pass`: AA for normal text. `large`: AA only for large text and icons. `fail`: below both. `unknown`: not computable. */
export type SmzThemeEditorContrastLevel = 'pass' | 'large' | 'fail' | 'unknown';

/** A text token and the background token it must be readable on, with the ratio in each mode. */
export interface SmzThemeEditorContrastPair {
  /** Token of the text. */
  text: string;
  /** Token of the background. */
  background: string;
  /** Ratio by mode, from 1 to 21. `null` when a value is not a literal colour (`color-mix(…)`, for instance). */
  ratios: Record<SmzThemeMode, number | null>;
}

/** Ratio between two CSS colours. `null` when one of them is not a literal sRGB colour. */
export function smzThemeEditorColorContrast(text: string, background: string): number | null {
  const front = smzParseColor(text);
  const back = smzParseColor(background);

  return front == null || back == null ? null : smzContrastRatio(front, back);
}

/** Ratio between two tokens of a theme, in one mode. `null` when a value is not a literal colour. */
export function smzThemeEditorContrastRatio(theme: SmzTheme, text: string, background: string, mode: SmzThemeMode): number | null {
  return smzThemeEditorColorContrast(smzLiteralTokenValue(theme, text, mode), smzLiteralTokenValue(theme, background, mode));
}

export function smzThemeEditorContrastLevel(ratio: number | null): SmzThemeEditorContrastLevel {
  if (ratio == null) return 'unknown';
  if (ratio >= SMZ_CONTRAST_AA) return 'pass';

  return ratio >= SMZ_THEME_EDITOR_CONTRAST_LARGE ? 'large' : 'fail';
}

/** Every pair declared in the catalog, in catalog order, with the ratios of the theme. */
export function smzThemeEditorContrastPairs(theme: SmzTheme): SmzThemeEditorContrastPair[] {
  const pairs: SmzThemeEditorContrastPair[] = [];
  for (const item of SMZ_TOKENS) {
    if (item.$contrast == null) continue;
    pairs.push({
      text: item.path,
      background: item.$contrast,
      ratios: {
        light: smzThemeEditorContrastRatio(theme, item.path, item.$contrast, 'light'),
        dark: smzThemeEditorContrastRatio(theme, item.path, item.$contrast, 'dark'),
      },
    });
  }

  return pairs;
}

/** `true` when the pair is below AA for normal text in the mode. A pair that cannot be computed does not fail. */
export function smzThemeEditorContrastFails(pair: SmzThemeEditorContrastPair, mode: SmzThemeMode): boolean {
  const ratio = pair.ratios[mode];

  return ratio != null && ratio < SMZ_CONTRAST_AA;
}

/** Pairs below AA in one mode. */
export function smzThemeEditorContrastFailures(pairs: readonly SmzThemeEditorContrastPair[], mode: SmzThemeMode): SmzThemeEditorContrastPair[] {
  return pairs.filter((pair) => smzThemeEditorContrastFails(pair, mode));
}

/** Pairs sorted from the lowest ratio in the mode to the highest; the ones that cannot be computed go last. */
export function smzThemeEditorSortContrastPairs(pairs: readonly SmzThemeEditorContrastPair[], mode: SmzThemeMode): SmzThemeEditorContrastPair[] {
  return [...pairs].sort((left, right) => (left.ratios[mode] ?? Number.POSITIVE_INFINITY) - (right.ratios[mode] ?? Number.POSITIVE_INFINITY));
}

/** Ratio as text, in pt-BR: `4,52:1`. `n/d` when it cannot be computed. */
export function smzThemeEditorFormatRatio(ratio: number | null): string {
  return ratio == null ? 'n/d' : `${ratio.toFixed(2).replace('.', ',')}:1`;
}

/** Ratio and verdict as text, in pt-BR: `4,52:1 AA`, `3,10:1 só texto grande`, `2,00:1 falha`. */
export function smzThemeEditorContrastLabel(ratio: number | null): string {
  const level = smzThemeEditorContrastLevel(ratio);
  if (level === 'unknown') return smzThemeEditorFormatRatio(ratio);

  return `${smzThemeEditorFormatRatio(ratio)} ${level === 'pass' ? 'AA' : level === 'large' ? 'só texto grande' : 'falha'}`;
}
