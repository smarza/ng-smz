import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number, shadow } from './helpers';

/** Tokens de `ui-toggle-switch`. */
export const TOGGLE_SWITCH_TOKENS = {
  width: dimension('2.75rem', 'Largura do trilho do interruptor.'),
  height: dimension('1.5rem', 'Altura do trilho do interruptor.'),
  radius: dimension('{radius.pill}', 'Raio do trilho do interruptor.'),
  background: color('{color.line.strong}', 'Fundo do trilho do interruptor desligado.'),
  borderColor: color('transparent', 'Borda do trilho do interruptor.'),
  duration: duration('{duration.default}', 'Duração da transição do trilho e do pino do interruptor.'),
  checked: {
    background: color('{color.primary.default}', 'Fundo do trilho do interruptor ligado.'),
  },
  focus: {
    ringColor: color('{color.focus}', 'Cor do anel de foco do interruptor.'),
  },
  invalid: {
    borderColor: color('{color.danger.default}', 'Borda do trilho do interruptor quando o controle está inválido e sujo.'),
  },
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade do interruptor desabilitado.'),
  },
  thumb: {
    size: dimension('1.25rem', 'Largura e altura do pino do interruptor.'),
    radius: dimension('{radius.pill}', 'Raio do pino do interruptor.'),
    background: color('{color.surface.1}', 'Fundo do pino do interruptor.'),
    shadow: shadow('{shadow.card}', 'Sombra do pino do interruptor.'),
  },
} satisfies SmzTokenGroup;
