import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number } from './helpers';

/** Tokens de `ui-input-mask`. */
export const INPUT_MASK_TOKENS = {
  background: color('{color.surface.1}', 'Fundo do campo com máscara.'),
  color: color('{color.fg.default}', 'Texto digitado no campo com máscara.'),
  borderColor: color('{color.line.strong}', 'Borda do campo com máscara.'),
  radius: dimension('{radius.control}', 'Raio do campo com máscara.'),
  height: dimension('{control.height.md}', 'Altura do campo com máscara.'),
  paddingX: dimension('{input.paddingX.md}', 'Padding horizontal do campo com máscara.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte do campo com máscara.'),
  duration: duration('{duration.default}', 'Duração da transição de cor do campo com máscara.'),
  placeholder: {
    color: color('{color.fg.subtle}', 'Texto de placeholder do campo com máscara.'),
  },
  focus: {
    borderColor: color('{color.focus}', 'Borda do campo com máscara em foco.'),
    ringColor: color('{color.focus}', 'Anel de foco do campo com máscara.'),
  },
  invalid: {
    borderColor: color('{color.danger.default}', 'Borda do campo com máscara quando o controle está inválido e sujo.'),
  },
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade do campo com máscara desabilitado.'),
  },
} satisfies SmzTokenGroup;
