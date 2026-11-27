/*
 * Paletas que o configurador oferece. As cores moram na camada primitiva do catálogo de tokens do Design System
 * (`<paleta>.<tom>`, por exemplo `emerald.500`), e não mais neste arquivo: aqui ficam só os nomes e o papel de
 * cada tom. O tema do app troca um tom em `defineSmzTheme({ primitive: { emerald: { 500: '…' } } })`.
 */

/** Tons de uma paleta do catálogo. */
export const PALETTE_SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

/** Paletas do seletor de cor primária, na ordem em que aparecem. */
export const PRIMARY_PALETTE_NAMES = [
  'emerald', 'green', 'lime', 'orange', 'amber', 'yellow', 'teal', 'cyan',
  'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
] as const;

/** Paletas do seletor de superfície, na ordem em que aparecem. */
export const SURFACE_PALETTE_NAMES = ['slate', 'gray', 'zinc', 'neutral', 'stone', 'soho', 'viva', 'ocean'] as const;

/** Opção de cor primária sem paleta própria: usa os tons escuros (modo claro) ou claros (modo escuro) de `slate`. */
export const NOIR_PALETTE_NAME = 'noir';

/** Valor de um token por modo, com referências ao catálogo (`{emerald.500}`). */
export interface PaletteRole {
  light: string;
  dark: string;
}

/** Caminho, no catálogo de tokens, de um tom de uma paleta: `emerald.500`. */
export const paletteTokenPath = (name: string, shade: number): string => `${name}.${shade}`;

const reference = (name: string, shade: number): string => `{${paletteTokenPath(name, shade)}}`;
const role = (name: string, light: number, dark: number): PaletteRole => ({ light: reference(name, light), dark: reference(name, dark) });

/**
 * Os tons de uma paleta com as referências resolvidas. `resolve` é o `SmzThemeService.resolve` (tema aplicado).
 * As paletas de superfície levam também o tom `0`, que é o branco do catálogo.
 */
export function resolvePalette(name: string, resolve: (path: string) => string, withWhite: boolean = false): Record<number, string> {
  const palette: Record<number, string> = withWhite ? { 0: resolve('white') } : {};
  for (const shade of PALETTE_SHADES) palette[shade] = resolve(paletteTokenPath(name, shade));

  return palette;
}

/**
 * Tokens semânticos que uma escolha de cor primária define, por caminho. Modo claro: tons 500/600/700;
 * modo escuro: 400/300/200. O texto sobre a primária volta ao padrão do catálogo (branco no claro, `slate.900` no escuro).
 */
export function primaryPaletteRoles(name: string | undefined): Record<string, PaletteRole> {
  if (name == null || (name !== NOIR_PALETTE_NAME && !(PRIMARY_PALETTE_NAMES as readonly string[]).includes(name))) return {};
  const noir = name === NOIR_PALETTE_NAME;
  const base = noir ? role('slate', 900, 50) : role(name, 500, 400);

  return {
    'color.primary.default': base,
    'color.primary.hover': noir ? role('slate', 800, 200) : role(name, 600, 300),
    'color.primary.active': noir ? role('slate', 700, 300) : role(name, 700, 200),
    'color.primary.contrast': { light: '{white}', dark: reference('slate', 900) },
    'color.focus': base,
  };
}

/** Tokens semânticos que uma escolha de superfície define, por caminho: fundos, texto e bordas saem da mesma paleta. */
export function surfacePaletteRoles(name: string | undefined): Record<string, PaletteRole> {
  if (name == null || !(SURFACE_PALETTE_NAMES as readonly string[]).includes(name)) return {};

  return {
    'color.surface.0': role(name, 50, 950),
    'color.surface.1': { light: '{white}', dark: reference(name, 900) },
    'color.surface.2': { light: '{white}', dark: reference(name, 800) },
    'color.surface.3': role(name, 100, 700),
    'color.fg.default': role(name, 900, 50),
    'color.fg.muted': role(name, 600, 300),
    'color.fg.subtle': role(name, 400, 400),
    'color.line.default': role(name, 200, 700),
    'color.line.strong': role(name, 300, 600),
  };
}
