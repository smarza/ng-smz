import { SmzTokenGroup } from '../token.models';
import { SeverityName, alpha, bySeverity, color, dimension, duration, fontWeight, number, shadow } from './helpers';

/** Semânticos de onde cada severidade sólida parte. A secundária usa as superfícies, não uma cor de destaque. */
const SOLID: Record<SeverityName, { background: string; color: string; hover: string; active: string }> = {
  primary: { background: '{color.primary.default}', color: '{color.primary.contrast}', hover: '{color.primary.hover}', active: '{color.primary.active}' },
  secondary: { background: '{color.surface.3}', color: '{color.fg.default}', hover: '{color.line.default}', active: '{color.line.strong}' },
  danger: { background: '{color.danger.default}', color: '{color.danger.contrast}', hover: '{color.danger.hover}', active: '{color.danger.active}' },
  success: { background: '{color.success.default}', color: '{color.success.contrast}', hover: '{color.success.hover}', active: '{color.success.active}' },
  warning: { background: '{color.warning.default}', color: '{color.warning.contrast}', hover: '{color.warning.hover}', active: '{color.warning.active}' },
};

/** Cor do texto, da borda e do fundo sob o ponteiro nas variantes sem preenchimento. */
const PLAIN: Record<SeverityName, { color: string; borderColor: string; hover: string }> = {
  primary: { color: '{color.primary.default}', borderColor: '{color.primary.default}', hover: alpha('{color.primary.default}', 10) },
  secondary: { color: '{color.fg.default}', borderColor: '{color.line.strong}', hover: '{color.surface.3}' },
  danger: { color: '{color.danger.default}', borderColor: '{color.danger.default}', hover: alpha('{color.danger.default}', 10) },
  success: { color: '{color.success.default}', borderColor: '{color.success.default}', hover: alpha('{color.success.default}', 10) },
  warning: { color: '{color.warning.default}', borderColor: '{color.warning.default}', hover: alpha('{color.warning.default}', 10) },
};

const size = (name: 'sm' | 'md' | 'lg', label: string, text: string): SmzTokenGroup => ({
  height: dimension(`{control.height.${name}}`, `Altura do botão ${label}.`),
  paddingX: dimension(`{control.paddingX.${name}}`, `Padding horizontal do botão ${label}.`),
  fontSize: dimension(`{text.${text}}`, `Tamanho de fonte do botão ${label}.`),
  iconOnly: {
    width: dimension(`{control.height.${name}}`, `Largura do botão ${label} que só tem ícone.`),
    height: dimension(`{button.${name}.height}`, `Altura do botão ${label} que só tem ícone (quadrado).`),
    rounded: {
      height: dimension(`{button.${name}.iconOnly.height}`, `Altura do botão ${label} arredondado (\`rounded\`) que só tem ícone. Padrão: a do quadrado.`),
    },
  },
});

/** Tokens de `button[smzButton]`. */
export const BUTTON_TOKENS = {
  radius: dimension('{radius.control}', 'Raio do botão.'),
  rounded: {
    radius: dimension('{radius.pill}', 'Raio do botão arredondado (`rounded`).'),
  },
  raised: {
    shadow: shadow(
      '0 3px 1px -2px rgba(0,0,0,0.2), 0 2px 2px 0 rgba(0,0,0,0.14), 0 1px 5px 0 rgba(0,0,0,0.12)',
      'Sombra do botão elevado (`raised` ou `p-button-raised`).',
    ),
  },
  gap: dimension('0.5rem', 'Espaço entre o ícone e o rótulo do botão.'),
  fontWeight: fontWeight('500', 'Peso da fonte do rótulo do botão.'),
  duration: duration('{duration.default}', 'Duração da transição de cor do botão.'),
  focus: {
    ringColor: color('{color.focus}', 'Cor do anel de foco do botão.'),
  },
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade do botão desabilitado.'),
  },
  loading: {
    opacity: number('0.75', 'Opacidade do botão em carregamento.'),
  },
  spinner: {
    track: {
      opacity: number('0.25', 'Opacidade do trilho do indicador de carregamento do botão.'),
    },
  },
  sm: size('sm', 'pequeno', 'sm'),
  md: size('md', 'padrão', 'md'),
  lg: size('lg', 'grande', 'lg'),
  solid: bySeverity((name, label) => ({
    background: color(SOLID[name].background, `Fundo do botão sólido ${label}.`),
    color: color(SOLID[name].color, `Texto e ícone do botão sólido ${label}.`),
    borderColor: color('transparent', `Borda do botão sólido ${label}.`),
    hover: {
      background: color(SOLID[name].hover, `Fundo do botão sólido ${label} sob o ponteiro.`),
    },
    active: {
      background: color(SOLID[name].active, `Fundo do botão sólido ${label} pressionado.`),
    },
  })),
  outlined: bySeverity((name, label) => ({
    color: color(PLAIN[name].color, `Texto e ícone do botão com contorno ${label}.`),
    borderColor: color(PLAIN[name].borderColor, `Borda do botão com contorno ${label}.`),
    hover: {
      background: color(PLAIN[name].hover, `Fundo do botão com contorno ${label} sob o ponteiro.`),
    },
  })),
  text: bySeverity((name, label) => ({
    color: color(PLAIN[name].color, `Texto e ícone do botão de texto ${label}.`),
    hover: {
      background: color(PLAIN[name].hover, `Fundo do botão de texto ${label} sob o ponteiro.`),
    },
  })),
} satisfies SmzTokenGroup;
