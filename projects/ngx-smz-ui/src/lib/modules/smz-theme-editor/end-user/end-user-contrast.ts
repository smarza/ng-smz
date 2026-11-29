/*
 * Contrast rules of the end-user mode, on top of the contrast module shared with the editor
 * (`../shared/theme-editor-contrast`). `end-user-theme.service.ts` uses `smzEndUserContrastFailures`,
 * `smzEndUserTouchedPairs` and `smzNearestPassingColor` and nothing else.
 */
import { SMZ_CONTRAST_AA, SMZ_THEME_MODES, SMZ_TOKENS, SmzRgba, SmzTheme, SmzThemeMode, smzLiteralTokenValue, smzParseColor } from '@ngx-smz/ui-kit';
import { smzThemeEditorContrastRatio } from '../shared/theme-editor-contrast';
import { SmzEndUserContrastFailure } from './end-user-theme.models';

export interface SmzEndUserContrastPair {
  foreground: string;
  background: string;
}

let catalogPairs: SmzEndUserContrastPair[] | null = null;

/** Text and background pairs the catalog declares with `$contrast`. */
function pairs(): SmzEndUserContrastPair[] {
  catalogPairs ??= SMZ_TOKENS.filter((item) => item.$contrast != null).map((item) => ({ foreground: item.path, background: item.$contrast as string }));

  return catalogPairs;
}

function ratioOf(theme: SmzTheme, pair: SmzEndUserContrastPair, mode: SmzThemeMode): number | null {
  return smzThemeEditorContrastRatio(theme, pair.foreground, pair.background, mode);
}

/**
 * Pairs whose text or background colour differs between the two themes. Trying many values for the same token
 * (`smzNearestPassingColor`) only needs to look at these.
 */
export function smzEndUserTouchedPairs(before: SmzTheme, after: SmzTheme, modes: readonly SmzThemeMode[] = SMZ_THEME_MODES): SmzEndUserContrastPair[] {
  const differs = (path: string): boolean => modes.some((mode) => smzLiteralTokenValue(before, path, mode) !== smzLiteralTokenValue(after, path, mode));

  return pairs().filter((pair) => differs(pair.foreground) || differs(pair.background));
}

/**
 * Pairs that `after` leaves below WCAG AA and that were better in `before`, worst first. A pair the change does not
 * touch, or that was already as bad before it, is not reported: the user is not blamed for the theme of the app.
 */
export function smzEndUserContrastFailures(
  before: SmzTheme,
  after: SmzTheme,
  modes: readonly SmzThemeMode[] = SMZ_THEME_MODES,
  candidates: readonly SmzEndUserContrastPair[] = pairs(),
): SmzEndUserContrastFailure[] {
  const failures: SmzEndUserContrastFailure[] = [];
  for (const pair of candidates) {
    for (const mode of modes) {
      const ratio = ratioOf(after, pair, mode);
      if (ratio == null || ratio >= SMZ_CONTRAST_AA) continue;
      const previous = ratioOf(before, pair, mode);
      if (previous != null && previous <= ratio) continue;
      failures.push({ foreground: pair.foreground, background: pair.background, mode, ratio });
    }
  }

  return failures.sort((a, b) => a.ratio - b.ratio);
}

interface Hsl {
  h: number;
  s: number;
  l: number;
}

function toHsl(color: SmzRgba): Hsl {
  const r = color.r / 255;
  const g = color.g / 255;
  const b = color.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const delta = max - min;
  if (delta === 0) return { h: 0, s: 0, l: l * 100 };
  const s = delta / (1 - Math.abs(2 * l - 1));
  let h = max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  h = (h * 60 + 360) % 360;

  return { h, s: s * 100, l: l * 100 };
}

function toHex(color: Hsl): string {
  const s = color.s / 100;
  const l = color.l / 100;
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const x = chroma * (1 - Math.abs(((color.h / 60) % 2) - 1));
  const m = l - chroma / 2;
  const sector = Math.floor(color.h / 60) % 6;
  const [r, g, b] = [[chroma, x, 0], [x, chroma, 0], [0, chroma, x], [0, x, chroma], [x, 0, chroma], [chroma, 0, x]][sector];
  const channel = (value: number): string => Math.round((value + m) * 255).toString(16).padStart(2, '0');

  return `#${channel(r)}${channel(g)}${channel(b)}`;
}

/** `#rrggbb` of a colour the engine can parse, or `null`. */
export function smzEndUserColorHex(color: string): string | null {
  const parsed = smzParseColor(color);

  return parsed == null ? null : toHex(toHsl(parsed));
}

/**
 * Closest tone of a colour (same hue and saturation, lightness moved one point at a time, darker and lighter) that
 * `passes` accepts. `null` when the colour cannot be parsed or no tone passes.
 */
export function smzNearestPassingColor(color: string, passes: (candidate: string) => boolean): string | null {
  const parsed = smzParseColor(color);
  if (parsed == null) return null;
  const hsl = toHsl(parsed);
  for (let step = 1; step <= 100; step += 1) {
    for (const direction of [-1, 1]) {
      const l = hsl.l + direction * step;
      if (l < 0 || l > 100) continue;
      const candidate = toHex({ ...hsl, l });
      if (passes(candidate)) return candidate;
    }
  }

  return null;
}
