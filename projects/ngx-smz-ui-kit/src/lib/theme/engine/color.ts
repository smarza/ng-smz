/** Cor sRGB com alfa, canais de 0 a 255. */
export interface SmzRgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

const NAMED: Record<string, string> = { white: '#ffffff', black: '#000000' };

const clamp = (value: number, max: number): number => Math.min(max, Math.max(0, value));

const channel = (raw: string): number => (raw.endsWith('%') ? (parseFloat(raw) / 100) * 255 : parseFloat(raw));

const alpha = (raw: string | undefined): number => {
  if (raw == null || raw === '') return 1;

  return clamp(raw.endsWith('%') ? parseFloat(raw) / 100 : parseFloat(raw), 1);
};

/**
 * Lê uma cor literal sRGB: hexadecimal (3, 4, 6 ou 8 dígitos), `rgb()`/`rgba()` (vírgula ou espaço) e canais soltos
 * (`37 99 235`). Devolve `null` para o que só o navegador resolve (`var()`, `color-mix()`, `oklch()`, nomes).
 */
export function smzParseColor(input: string): SmzRgba | null {
  const value = (NAMED[input.trim().toLowerCase()] ?? input).trim();
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(value);
  if (hex) {
    const digits = hex[1].length <= 4 ? hex[1].split('').map((digit) => digit + digit).join('') : hex[1];
    const number = parseInt(digits.slice(0, 6), 16);

    return {
      r: Math.floor(number / 65536) % 256,
      g: Math.floor(number / 256) % 256,
      b: number % 256,
      a: digits.length === 8 ? parseInt(digits.slice(6), 16) / 255 : 1,
    };
  }
  const fn = /^rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)\s*(?:[,/]\s*([\d.]+%?)\s*)?\)$/i.exec(value);
  const bare = fn ?? /^([\d.]+)\s+([\d.]+)\s+([\d.]+)$/.exec(value);
  if (bare) {
    return {
      r: clamp(Math.round(channel(bare[1])), 255),
      g: clamp(Math.round(channel(bare[2])), 255),
      b: clamp(Math.round(channel(bare[3])), 255),
      a: alpha(bare[4]),
    };
  }

  return null;
}

/** Canais RGB separados por espaço (`37 99 235`), o formato das variáveis legadas `--smz-color-*`. */
export function smzToChannels(color: SmzRgba): string {
  return `${color.r} ${color.g} ${color.b}`;
}

const linear = (value: number): number => {
  const unit = value / 255;

  return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
};

/** Luminância relativa (WCAG 2.x). */
export function smzLuminance(color: SmzRgba): number {
  return 0.2126 * linear(color.r) + 0.7152 * linear(color.g) + 0.0722 * linear(color.b);
}

/** Compõe uma cor com alfa sobre um fundo opaco. */
export function smzComposite(foreground: SmzRgba, background: SmzRgba): SmzRgba {
  const mix = (front: number, back: number): number => Math.round(front * foreground.a + back * (1 - foreground.a));

  return { r: mix(foreground.r, background.r), g: mix(foreground.g, background.g), b: mix(foreground.b, background.b), a: 1 };
}

/** Razão de contraste WCAG entre texto e fundo (de 1 a 21). O texto com alfa é composto sobre o fundo. */
export function smzContrastRatio(foreground: SmzRgba, background: SmzRgba): number {
  const front = smzLuminance(foreground.a < 1 ? smzComposite(foreground, background) : foreground);
  const back = smzLuminance(background);
  const [lighter, darker] = front >= back ? [front, back] : [back, front];

  return (lighter + 0.05) / (darker + 0.05);
}

/** Mínimo WCAG AA para texto normal. */
export const SMZ_CONTRAST_AA = 4.5;
