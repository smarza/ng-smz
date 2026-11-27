import { SmzRgba, SmzThemeMode, smzParseColor } from '@ngx-smz/ui-kit';
import { SmzThemeEditorTokenEdit } from '../theme-editor.models';

/**
 * Palette generator of the theme editor: 11 tones from one colour, and the token edits that make three of them the
 * primary colour and its states. Pure functions, free of Angular and of the DOM.
 */

/** Steps of a palette, lightest first (the same scale of the primitive palettes of the catalog). */
export const SMZ_THEME_EDITOR_PALETTE_STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] as const;

export type SmzThemeEditorPaletteStep = typeof SMZ_THEME_EDITOR_PALETTE_STEPS[number];

/** States of the primary colour a tone can be assigned to. */
export const SMZ_THEME_EDITOR_PALETTE_ROLES = ['default', 'hover', 'active'] as const;

export type SmzThemeEditorPaletteRole = typeof SMZ_THEME_EDITOR_PALETTE_ROLES[number];

export type SmzThemeEditorPaletteRoles = Record<SmzThemeEditorPaletteRole, SmzThemeEditorPaletteStep>;

export interface SmzThemeEditorShade {
  step: SmzThemeEditorPaletteStep;
  /** Hexadecimal colour, lower case, six digits. */
  color: string;
  /** `true` for the tone that holds the seed colour itself. */
  base: boolean;
}

/** Lightness (HSL, 0 to 100) of each step for a seed of medium lightness. */
const LIGHTNESS = [97, 93, 86, 76, 65, 54, 45, 37, 29, 22, 13];
/** The two lightest tones lose some saturation, so they read as a tint and not as a pastel of the colour. */
const TINT_SATURATION = 0.85;
/** Steps over which the distance between the seed and its nearest step fades out. */
const SPREAD = 4;

interface Hsl {
  h: number;
  s: number;
  l: number;
}

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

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
  const h = max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;

  return { h: (h * 60 + 360) % 360, s: s * 100, l: l * 100 };
}

function fromHsl(hsl: Hsl): SmzRgba {
  const s = hsl.s / 100;
  const l = hsl.l / 100;
  const a = s * Math.min(l, 1 - l);
  const channel = (n: number): number => {
    const k = (n + hsl.h / 30) % 12;

    return Math.round((l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255);
  };

  return { r: channel(0), g: channel(8), b: channel(4), a: 1 };
}

/** Hexadecimal text of a colour (alpha dropped): six lower-case digits after the hash sign. */
export function smzThemeEditorToHex(color: SmzRgba): string {
  const digits = [color.r, color.g, color.b].map((value) => clamp(Math.round(value), 0, 255).toString(16).padStart(2, '0'));

  return `#${digits.join('')}`;
}

/**
 * Reads the seed typed or picked by the user: any literal colour the kit parses, with or without the hash sign
 * (the colour picker of the kit emits the digits only). Returns the hexadecimal text, or `null` when it is not a colour.
 */
export function smzThemeEditorParseSeed(input: string | null | undefined): string | null {
  const text = (input ?? '').trim();
  if (text === '') return null;
  const color = smzParseColor(text) ?? (/^[0-9a-f]+$/i.test(text) ? smzParseColor(`#${text}`) : null);

  return color == null ? null : smzThemeEditorToHex(color);
}

/**
 * Palette of 11 tones from a seed colour: keeps the hue, spreads the lightness and places the seed itself in the
 * step whose lightness is nearest. An invalid seed gives an empty list.
 */
export function smzThemeEditorPalette(seed: string): SmzThemeEditorShade[] {
  const hex = smzThemeEditorParseSeed(seed);
  const parsed = hex == null ? null : smzParseColor(hex);
  if (hex == null || parsed == null) return [];
  const hsl = toHsl(parsed);
  let nearest = 0;
  LIGHTNESS.forEach((lightness, index) => {
    if (Math.abs(lightness - hsl.l) < Math.abs(LIGHTNESS[nearest] - hsl.l)) nearest = index;
  });
  const offset = hsl.l - LIGHTNESS[nearest];

  return SMZ_THEME_EDITOR_PALETTE_STEPS.map((step, index) => {
    if (index === nearest) return { step, color: hex, base: true };
    const lightness = clamp(LIGHTNESS[index] + offset * Math.max(0, 1 - Math.abs(index - nearest) / SPREAD), 3, 98);

    return { step, color: smzThemeEditorToHex(fromHsl({ h: hsl.h, s: hsl.s * (index < 2 ? TINT_SATURATION : 1), l: lightness })), base: false };
  });
}

/**
 * Tones suggested for the primary colour and its states: the seed is the default; hover and active are the next two
 * tones, darker in light mode and lighter in dark mode (the direction the default preset uses).
 */
export function smzThemeEditorPaletteRoles(shades: readonly SmzThemeEditorShade[], mode: SmzThemeMode): SmzThemeEditorPaletteRoles {
  const last = SMZ_THEME_EDITOR_PALETTE_STEPS.length - 1;
  const base = Math.max(0, shades.findIndex((shade) => shade.base));
  const direction = mode === 'light' ? 1 : -1;
  // At the end of the scale there is no further tone in that direction: the states go the other way.
  const step = base + 2 * direction > last || base + 2 * direction < 0 ? -direction : direction;
  const at = (index: number): SmzThemeEditorPaletteStep => SMZ_THEME_EDITOR_PALETTE_STEPS[clamp(index, 0, last)];

  return { default: at(base), hover: at(base + step), active: at(base + 2 * step) };
}

/** Role assigned to a step, if any (`default` wins when two roles share the tone). */
export function smzThemeEditorPaletteRoleOf(roles: SmzThemeEditorPaletteRoles, step: SmzThemeEditorPaletteStep): SmzThemeEditorPaletteRole | null {
  return SMZ_THEME_EDITOR_PALETTE_ROLES.find((role) => roles[role] === step) ?? null;
}

/**
 * Token edits that apply the palette to the primary colour in one mode: `color.primary.default`, `.hover` and
 * `.active`, plus `color.focus` when asked. Feed them to `setTokens` as one history entry. Empty for an empty palette.
 */
export function smzThemeEditorPaletteEdits(
  shades: readonly SmzThemeEditorShade[],
  roles: SmzThemeEditorPaletteRoles,
  mode: SmzThemeMode,
  options: { focus?: boolean } = {},
): SmzThemeEditorTokenEdit[] {
  const colorOf = (step: SmzThemeEditorPaletteStep): string | undefined => shades.find((shade) => shade.step === step)?.color;
  const edits: SmzThemeEditorTokenEdit[] = [];
  for (const role of SMZ_THEME_EDITOR_PALETTE_ROLES) {
    const value = colorOf(roles[role]);
    if (value == null) return [];
    edits.push({ path: `color.primary.${role}`, value, scope: mode });
  }
  const focus = colorOf(roles.default);
  if (options.focus && focus != null) edits.push({ path: 'color.focus', value: focus, scope: mode });

  return edits;
}
