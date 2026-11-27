import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, fontWeight, number, shadow } from './helpers';

/** Tokens de `ui-menu` (em linha e popup). */
export const MENU_TOKENS = {
  minWidth: dimension('12rem', 'Largura mínima do menu.'),
  padding: dimension('0.25rem', 'Padding do menu.'),
  radius: dimension('{radius.overlay}', 'Raio do menu.'),
  background: color('{color.surface.2}', 'Fundo do menu.'),
  color: color('{color.fg.default}', 'Texto do menu.'),
  borderColor: color('{color.line.default}', 'Borda do menu.'),
  popup: {
    offset: dimension('4px', 'Distância entre o gatilho e o menu popup.'),
    shadow: shadow('{shadow.overlay}', 'Sombra do menu popup.'),
  },
  item: {
    gap: dimension('0.5rem', 'Espaço entre o ícone, o rótulo e o selo do item do menu.'),
    radius: dimension('{radius.control}', 'Raio do item do menu.'),
    paddingX: dimension('0.75rem', 'Padding horizontal do item do menu.'),
    paddingY: dimension('0.5rem', 'Padding vertical do item do menu.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do item do menu.'),
    color: color('{color.fg.default}', 'Texto e ícone do item do menu.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do item do menu.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do item do menu sob o ponteiro.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do item do menu.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade do item desabilitado do menu.'),
    },
  },
  badge: {
    radius: dimension('{radius.pill}', 'Raio do selo do item do menu.'),
    paddingX: dimension('0.375rem', 'Padding horizontal do selo do item do menu.'),
    fontSize: dimension('{text.xs}', 'Tamanho de fonte do selo do item do menu.'),
    background: color('{color.primary.default}', 'Fundo do selo do item do menu.'),
    color: color('{color.primary.contrast}', 'Texto do selo do item do menu.'),
  },
  group: {
    paddingX: dimension('0.75rem', 'Padding horizontal do rótulo de grupo do menu.'),
    paddingY: dimension('0.375rem', 'Padding vertical do rótulo de grupo do menu.'),
    fontSize: dimension('{text.xs}', 'Tamanho de fonte do rótulo de grupo do menu.'),
    fontWeight: fontWeight('500', 'Peso da fonte do rótulo de grupo do menu.'),
    color: color('{color.fg.muted}', 'Texto do rótulo de grupo do menu.'),
  },
  separator: {
    background: color('{color.line.default}', 'Cor do separador do menu.'),
  },
} satisfies SmzTokenGroup;
