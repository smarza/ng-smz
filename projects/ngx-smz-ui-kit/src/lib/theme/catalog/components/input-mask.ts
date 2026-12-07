import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number } from './helpers';

/** Tokens de `ui-input-mask`. */
export const INPUT_MASK_TOKENS = {
  background: color('{input.background}', 'Fundo do campo com máscara.'),
  color: color('{input.color}', 'Texto digitado no campo com máscara.'),
  borderColor: color('{input.borderColor}', 'Borda do campo com máscara.'),
  radius: dimension('{input.radius}', 'Raio do campo com máscara.'),
  height: dimension('{input.md.height}', 'Altura do campo com máscara.'),
  paddingX: dimension('{input.md.paddingX}', 'Padding horizontal do campo com máscara.'),
  fontSize: dimension('{input.md.fontSize}', 'Tamanho de fonte do campo com máscara.'),
  duration: duration('{input.duration}', 'Duração da transição de cor do campo com máscara.'),
  placeholder: {
    color: color('{input.placeholder.color}', 'Texto de placeholder do campo com máscara.'),
  },
  focus: {
    borderColor: color('{input.focus.borderColor}', 'Borda do campo com máscara em foco.'),
    ringColor: color('{input.focus.ringColor}', 'Anel de foco do campo com máscara.'),
  },
  invalid: {
    borderColor: color('{input.invalid.borderColor}', 'Borda do campo com máscara quando o controle está inválido e sujo.'),
  },
  disabled: {
    opacity: number('{input.disabled.opacity}', 'Opacidade do campo com máscara desabilitado.'),
    background: color('{input.disabled.background}', 'Fundo do campo com máscara desabilitado.'),
    color: color('{input.disabled.color}', 'Texto do campo com máscara desabilitado.'),
    borderColor: color('{input.disabled.borderColor}', 'Borda do campo com máscara desabilitado.'),
  },
} satisfies SmzTokenGroup;
