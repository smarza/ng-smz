import { SmzCatalogToken, SmzRgba, SmzTokenLayer, SmzTokenType } from '@ngx-smz/ui-kit';

/**
 * Pure helpers of the per-type controls: which control a token gets, and parsing and formatting of the values the
 * controls read and write. No Angular and no DOM here.
 */

/** Control shown for a token. `text` is the plain value field every control also has. */
export type SmzTokenControlKind =
  | 'color'
  | 'borderColor'
  | 'radius'
  | 'fontSize'
  | 'borderWidth'
  | 'dimension'
  | 'opacity'
  | 'lineHeight'
  | 'fontWeight'
  | 'fontFamily'
  | 'boxShadow'
  | 'duration'
  | 'text';

const KIND_BY_TYPE: Record<SmzTokenType, SmzTokenControlKind> = {
  color: 'color',
  dimension: 'dimension',
  fontFamily: 'fontFamily',
  fontWeight: 'fontWeight',
  number: 'text',
  shadow: 'boxShadow',
  duration: 'duration',
  string: 'text',
};

export const SMZ_TOKEN_TYPE_LABELS: Record<SmzTokenType, string> = {
  color: 'cor',
  dimension: 'dimensão',
  fontFamily: 'família de fonte',
  fontWeight: 'peso de fonte',
  number: 'número',
  shadow: 'sombra',
  duration: 'duração',
  string: 'texto',
};

export const SMZ_TOKEN_LAYER_LABELS: Record<SmzTokenLayer, string> = {
  primitive: 'primitivo',
  semantic: 'semântico',
  component: 'componente',
};

const LAYER_ORDER: Record<SmzTokenLayer, number> = { primitive: 0, semantic: 1, component: 2 };

/** Picks the control from the token type and, for dimensions and numbers, from what the path says the value is. */
export function smzTokenControlKind(token: Pick<SmzCatalogToken, 'path' | '$type'>): SmzTokenControlKind {
  const path = token.path;
  if (token.$type === 'color') return /borderColor$/.test(path) ? 'borderColor' : 'color';
  if (token.$type === 'dimension') {
    if (/(?:border|ring)Width$/.test(path)) return 'borderWidth';
    if (/radius/i.test(path)) return 'radius';
    if (/fontSize$|^text\.(?:xs|sm|md|lg|xl)$/.test(path)) return 'fontSize';

    return 'dimension';
  }
  if (token.$type === 'number') {
    if (/opacity/i.test(path)) return 'opacity';
    if (/lineHeight$|leading$/.test(path)) return 'lineHeight';

    return 'text';
  }

  return KIND_BY_TYPE[token.$type];
}

/**
 * Modes an edit of the token is written to. A primitive has one value for both modes. A token whose value differs
 * between the modes is edited in the mode on screen only, so the other mode keeps its own value.
 */
export function smzTokenEditScope(token: Pick<SmzCatalogToken, 'layer'>, rawLight: string, rawDark: string, mode: 'light' | 'dark'): 'light' | 'dark' | 'both' {
  return token.layer === 'primitive' || rawLight === rawDark ? 'both' : mode;
}

/** Range of the slider of a numeric control, in the unit the control writes. */
export interface SmzTokenRange {
  min: number;
  max: number;
  step: number;
  unit: 'rem' | 'px' | 'ms' | '';
}

export function smzTokenRange(kind: SmzTokenControlKind, path: string = ''): SmzTokenRange | null {
  if (kind === 'radius') return { min: 0, max: 2, step: 0.0625, unit: 'rem' };
  if (kind === 'fontSize') return { min: 0.625, max: 2.5, step: 0.0625, unit: 'rem' };
  if (kind === 'borderWidth') return { min: 0, max: 8, step: 1, unit: 'px' };
  if (kind === 'dimension') return /height|size$/i.test(path) ? { min: 1.5, max: 5, step: 0.125, unit: 'rem' } : { min: 0, max: 2.5, step: 0.0625, unit: 'rem' };
  if (kind === 'opacity') return { min: 0, max: 1, step: 0.05, unit: '' };
  if (kind === 'lineHeight') return { min: 1, max: 2, step: 0.05, unit: '' };
  if (kind === 'duration') return { min: 0, max: 600, step: 10, unit: 'ms' };

  return null;
}

const LENGTH = /^(-?(?:\d+\.?\d*|\.\d+))(rem|px)?$/;
const TIME = /^((?:\d+\.?\d*|\.\d+))(ms|s)$/;
const ROOT_FONT_SIZE = 16;

/** Trims a number to four decimals, without trailing zeros: `0.30000000000000004` -> `0.3`. */
export function smzFormatNumber(value: number): string {
  return String(Math.round(value * 10000) / 10000);
}

/** A length in `rem` or `px` as a number of rem. `null` for anything else (`%`, `calc()`, a keyword). */
export function smzToRem(value: string): number | null {
  const match = LENGTH.exec(value.trim());
  if (match == null) return null;
  if (match[2] == null) return Number(match[1]) === 0 ? 0 : null;

  return match[2] === 'px' ? Number(match[1]) / ROOT_FONT_SIZE : Number(match[1]);
}

/** A length in `rem` or `px` as a number of pixels. `null` for anything else. */
export function smzToPx(value: string): number | null {
  const rem = smzToRem(value);

  return rem == null ? null : rem * ROOT_FONT_SIZE;
}

/** A time in `ms` or `s` as milliseconds. `null` for anything else. */
export function smzToMs(value: string): number | null {
  const text = value.trim();
  if (text === '0') return 0;
  const match = TIME.exec(text);
  if (match == null) return null;

  return match[2] === 's' ? Number(match[1]) * 1000 : Number(match[1]);
}

/** Position of a resolved value on the slider of its control, or `null` when the value does not fit the slider. */
export function smzTokenSliderValue(value: string, range: SmzTokenRange): number | null {
  const text = value.trim();
  let position: number | null;
  if (range.unit === 'rem') position = smzToRem(text);
  else if (range.unit === 'px') position = smzToPx(text);
  else if (range.unit === 'ms') position = smzToMs(text);
  else position = /^-?(?:\d+\.?\d*|\.\d+)$/.test(text) ? Number(text) : null;

  return position == null || position < range.min || position > range.max ? null : position;
}

/** Value a slider position writes to the token: `0.5` -> `0.5rem`. */
export function smzTokenSliderText(position: number, range: SmzTokenRange): string {
  return `${smzFormatNumber(position)}${range.unit}`;
}

// ---- Colour ----

const hexPair = (channel: number): string => Math.max(0, Math.min(255, Math.round(channel))).toString(16).padStart(2, '0');

/** Six-digit hexadecimal of a colour, without the alpha: what the native colour picker takes. */
export function smzColorHex(color: SmzRgba): string {
  return `#${hexPair(color.r)}${hexPair(color.g)}${hexPair(color.b)}`;
}

/** The colour in functional notation, with the alpha when it is below one. */
export function smzColorRgbText(color: SmzRgba): string {
  const channels = `${Math.round(color.r)} ${Math.round(color.g)} ${Math.round(color.b)}`;

  return color.a >= 1 ? `rgb(${channels})` : `rgb(${channels} / ${smzFormatNumber(Math.round(color.a * 100) / 100)})`;
}

/** Value written to a colour token: hexadecimal when opaque, functional notation when it has transparency. */
export function smzColorText(color: SmzRgba): string {
  return color.a >= 1 ? smzColorHex(color) : smzColorRgbText(color);
}

/** A resolved colour ready for a style binding: bare channels (`37 99 235`) are wrapped in the functional notation. */
export function smzCssColor(value: string): string {
  const text = value.trim();

  return /^[\d.]+\s+[\d.]+\s+[\d.]+$/.test(text) ? `rgb(${text})` : text;
}

// ---- References ----

const SINGLE_REFERENCE = /^\{([^{}]+)\}$/;
const MAX_CHAIN = 12;

/** Path the value points to, when the whole value is one reference (`{blue.600}`); `null` otherwise. */
export function smzSingleReference(raw: string): string | null {
  return SINGLE_REFERENCE.exec(raw.trim())?.[1] ?? null;
}

/**
 * How a value is resolved, step by step: the raw value, each reference it goes through and the final literal.
 * `{color.primary.default}` -> `{blue.600}` -> the hexadecimal of the primitive.
 */
export function smzReferenceChain(path: string, rawOf: (path: string) => string, resolvedOf: (path: string) => string): string[] {
  const chain = [rawOf(path)];
  const seen = new Set<string>([path]);
  for (let step = 0; step < MAX_CHAIN; step += 1) {
    const reference = smzSingleReference(chain[chain.length - 1]);
    if (reference == null || seen.has(reference)) break;
    const next = rawOf(reference);
    if (next === '') break;
    seen.add(reference);
    chain.push(next);
  }
  const literal = resolvedOf(path);
  if (literal !== '' && literal !== chain[chain.length - 1]) chain.push(literal);

  return chain;
}

function distance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    previous = current;
  }

  return previous[b.length];
}

/** Closest known path to a mistyped one (at most three edits away), or `null`. */
export function smzSuggestTokenPath(input: string, candidates: readonly string[]): string | null {
  let best: string | null = null;
  let bestDistance = 4;
  for (const candidate of candidates) {
    if (Math.abs(candidate.length - input.length) >= bestDistance) continue;
    const current = distance(input, candidate);
    if (current < bestDistance) {
      best = candidate;
      bestDistance = current;
    }
  }

  return best;
}

/** `true` when `token` may point to `target`: same type, not itself, and not a token of a later layer. */
export function smzCanReference(token: Pick<SmzCatalogToken, 'path' | '$type' | 'layer'>, target: Pick<SmzCatalogToken, 'path' | '$type' | 'layer'>): boolean {
  return target.path !== token.path && target.$type === token.$type && LAYER_ORDER[target.layer] <= LAYER_ORDER[token.layer];
}

export type SmzReferenceInput = { value: string; message?: undefined } | { value?: undefined; message: string };

/**
 * Reads what was typed in the "reference to another token" field. Accepts the path with or without braces.
 * Gives the value to write (`{blue.600}`) or the message to show, with the closest valid path when there is one.
 */
export function smzReadReferenceInput(token: SmzCatalogToken, text: string, tokens: readonly SmzCatalogToken[]): SmzReferenceInput {
  const name = text.trim().replace(/^\{/, '').replace(/\}$/, '').trim();
  const value = `{${name}}`;
  const target = tokens.find((item) => item.path === name);
  if (target != null && smzCanReference(token, target)) return { value };
  const allowed = tokens.filter((item) => smzCanReference(token, item)).map((item) => item.path);
  const near = name === '' ? null : smzSuggestTokenPath(name, allowed);
  const hint = `${near != null ? ` Você quis dizer {${near}}?` : ''} O valor anterior foi mantido.`;
  if (target == null) return { message: `A referência ${value} não existe no catálogo.${hint}` };
  if (target.path === token.path) return { message: `Um token não pode referenciar a si mesmo.${hint}` };
  if (target.$type !== token.$type) {
    return { message: `O token ${value} é do tipo ${SMZ_TOKEN_TYPE_LABELS[target.$type]}, e este espera ${SMZ_TOKEN_TYPE_LABELS[token.$type]}.${hint}` };
  }

  return { message: `Um token ${SMZ_TOKEN_LAYER_LABELS[token.layer]} não pode referenciar ${value}, que é ${SMZ_TOKEN_LAYER_LABELS[target.layer]}.${hint}` };
}

// ---- Layered values (box-shadow) ----

/** One layer of a box-shadow value. Lengths are kept as written. */
export interface SmzShadowLayer {
  inset: boolean;
  x: string;
  y: string;
  blur: string;
  spread: string;
  color: string;
}

/** Splits a CSS value on a separator found outside parentheses: commas between layers, spaces between parts. */
export function smzSplitTopLevel(value: string, separator: ',' | ' '): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of value) {
    if (char === '(') depth += 1;
    if (char === ')') depth -= 1;
    const isSeparator = depth === 0 && (separator === ',' ? char === ',' : /\s/.test(char));
    if (isSeparator) {
      if (current.trim() !== '') parts.push(current.trim());
      current = '';
    }
    else {
      current += char;
    }
  }
  if (current.trim() !== '') parts.push(current.trim());

  return parts;
}

const LAYER_LENGTH = /^-?(?:\d+\.?\d*|\.\d+)(?:px|rem|em)?$/;

/**
 * Reads a box-shadow value layer by layer. `none` is an empty list. `null` when a layer is not made of two to four
 * lengths and a colour (a reference, a `var()`), in which case only the full value can be edited.
 */
export function smzParseShadowLayers(value: string): SmzShadowLayer[] | null {
  const text = value.trim();
  if (text === '') return null;
  if (text.toLowerCase() === 'none') return [];
  const layers: SmzShadowLayer[] = [];
  for (const layerText of smzSplitTopLevel(text, ',')) {
    const parts = smzSplitTopLevel(layerText, ' ');
    const inset = parts.some((part) => part.toLowerCase() === 'inset');
    const rest = parts.filter((part) => part.toLowerCase() !== 'inset');
    const lengths = rest.filter((part) => LAYER_LENGTH.test(part));
    const colors = rest.filter((part) => !LAYER_LENGTH.test(part));
    if (lengths.length < 2 || lengths.length > 4 || colors.length > 1) return null;
    layers.push({ inset, x: lengths[0], y: lengths[1], blur: lengths[2] ?? '0', spread: lengths[3] ?? '0', color: colors[0] ?? 'currentColor' });
  }

  return layers;
}

/** Writes the layers back as a box-shadow value. No layers is `none`. */
export function smzFormatShadowLayers(layers: readonly SmzShadowLayer[]): string {
  if (layers.length === 0) return 'none';

  return layers
    .map((layer) => `${layer.inset ? 'inset ' : ''}${layer.x} ${layer.y} ${layer.blur} ${layer.spread} ${layer.color}`.trim())
    .join(', ');
}
