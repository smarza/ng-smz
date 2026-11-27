import { SmzTokenGroup } from '../token.models';
import { color, dimension, shadow } from './helpers';

/** Tokens de `ui-popover`. */
export const POPOVER_TOKENS = {
  offset: dimension('8px', 'Distância entre o gatilho e o painel do popover.'),
  padding: dimension('0.75rem', 'Padding do painel do popover.'),
  radius: dimension('{radius.overlay}', 'Raio do painel do popover.'),
  background: color('{color.surface.2}', 'Fundo do painel do popover.'),
  color: color('{color.fg.default}', 'Texto do painel do popover.'),
  borderColor: color('{color.line.default}', 'Borda do painel do popover.'),
  shadow: shadow('{shadow.overlay}', 'Sombra do painel do popover.'),
} satisfies SmzTokenGroup;
