import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number } from './helpers';

/** Tokens de `ui-password`. */
export const PASSWORD_TOKENS = {
  background: color('{input.background}', 'Fundo do campo de senha.'),
  color: color('{input.color}', 'Texto digitado no campo de senha.'),
  borderColor: color('{input.borderColor}', 'Borda do campo de senha.'),
  radius: dimension('{input.radius}', 'Raio do campo de senha.'),
  height: dimension('{input.md.height}', 'Altura do campo de senha.'),
  paddingX: dimension('{input.md.paddingX}', 'Padding horizontal do campo de senha.'),
  fontSize: dimension('{input.md.fontSize}', 'Tamanho de fonte do campo de senha.'),
  duration: duration('{input.duration}', 'Duração da transição de cor do campo de senha.'),
  placeholder: {
    color: color('{input.placeholder.color}', 'Texto de placeholder do campo de senha.'),
  },
  focus: {
    borderColor: color('{input.focus.borderColor}', 'Borda do campo de senha em foco.'),
    ringColor: color('{input.focus.ringColor}', 'Anel de foco do campo de senha.'),
  },
  invalid: {
    borderColor: color('{input.invalid.borderColor}', 'Borda do campo de senha quando o controle está inválido e sujo.'),
  },
  disabled: {
    opacity: number('{input.disabled.opacity}', 'Opacidade do campo de senha desabilitado.'),
    background: color('{input.disabled.background}', 'Fundo do campo de senha desabilitado.'),
    color: color('{input.disabled.color}', 'Texto do campo de senha desabilitado.'),
    borderColor: color('{input.disabled.borderColor}', 'Borda do campo de senha desabilitado.'),
  },
  toggle: {
    radius: dimension('{radius.control}', 'Raio do lado direito do botão que mostra ou oculta a senha.'),
    color: color('{color.fg.muted}', 'Ícone do botão que mostra ou oculta a senha.'),
    hover: {
      color: color('{color.fg.default}', 'Ícone do botão que mostra ou oculta a senha sob o ponteiro.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade do botão que mostra ou oculta a senha no campo desabilitado.'),
    },
  },
  meter: {
    height: dimension('0.25rem', 'Altura do medidor de força da senha.'),
    radius: dimension('{radius.pill}', 'Raio do trilho e do preenchimento do medidor de força da senha.'),
    background: color('{color.surface.3}', 'Fundo do trilho do medidor de força da senha.'),
    duration: duration('{duration.default}', 'Duração da transição do preenchimento do medidor de força da senha.'),
    weak: {
      background: color('{color.danger.default}', 'Preenchimento do medidor de força para senha fraca.'),
    },
    medium: {
      background: color('{color.warning.default}', 'Preenchimento do medidor de força para senha média.'),
    },
    strong: {
      background: color('{color.success.default}', 'Preenchimento do medidor de força para senha forte.'),
    },
  },
  label: {
    color: color('{color.fg.muted}', 'Texto do rótulo abaixo do medidor de força da senha.'),
    fontSize: dimension('{text.xs}', 'Tamanho de fonte do rótulo abaixo do medidor de força da senha.'),
  },
} satisfies SmzTokenGroup;
