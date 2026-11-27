import { SmzTokenGroup } from '../token.models';
import { SeverityName, alpha, bySeverity, color, dimension, fontWeight, shadow } from './helpers';

/** Semânticos de cada severidade do balão. `success` usa o tom `hover` (mais escuro) para manter o contraste do texto. */
const SEVERITY: Record<SeverityName, { background: string; color: string; borderColor: string }> = {
  primary: { background: '{color.primary.default}', color: '{color.primary.contrast}', borderColor: 'transparent' },
  secondary: { background: '{color.surface.3}', color: '{color.fg.default}', borderColor: '{color.line.strong}' },
  danger: { background: '{color.danger.default}', color: '{color.danger.contrast}', borderColor: 'transparent' },
  success: { background: '{color.success.hover}', color: '{color.success.contrast}', borderColor: 'transparent' },
  warning: { background: '{color.warning.default}', color: '{color.warning.contrast}', borderColor: 'transparent' },
};

/** Tokens do balão de `[smzTooltip]`. */
export const TOOLTIP_TOKENS = {
  maxWidth: dimension('min(280px, calc(100vw - 16px))', 'Largura máxima do tooltip.'),
  radius: dimension('{radius.control}', 'Raio do tooltip.'),
  paddingX: dimension('0.625rem', 'Padding horizontal do tooltip só com texto.'),
  paddingY: dimension('0.375rem', 'Padding vertical do tooltip só com texto.'),
  fontSize: dimension('{text.sm}', 'Tamanho de fonte do tooltip.'),
  shadow: shadow('{shadow.overlay}', 'Sombra do tooltip.'),
  gap: dimension('0.625rem', 'Espaço entre o texto e o atalho de teclado do tooltip.'),
  rich: {
    paddingX: dimension('0.75rem', 'Padding horizontal do tooltip com título ou conteúdo livre.'),
    paddingY: dimension('0.5rem', 'Padding vertical do tooltip com título ou conteúdo livre.'),
  },
  title: {
    fontWeight: fontWeight('600', 'Peso da fonte do título do tooltip.'),
  },
  shortcut: {
    gap: dimension('3px', 'Espaço entre as teclas do atalho no tooltip.'),
  },
  key: {
    radius: dimension('0.25rem', 'Raio da tecla de atalho no tooltip.'),
    paddingX: dimension('5px', 'Padding horizontal da tecla de atalho no tooltip.'),
    fontSize: dimension('11px', 'Tamanho de fonte da tecla de atalho no tooltip.'),
    lineHeight: dimension('18px', 'Altura de linha da tecla de atalho no tooltip.'),
  },
  dark: {
    background: color('{color.fg.default}', 'Fundo do tooltip escuro.'),
    color: color('{color.surface.1}', 'Texto do tooltip escuro.'),
    borderColor: color('transparent', 'Borda do tooltip escuro.'),
    description: {
      color: color(alpha('{color.surface.1}', 75), 'Texto de descrição (abaixo do título) do tooltip escuro.'),
    },
    key: {
      background: color(alpha('{color.surface.1}', 15), 'Fundo da tecla de atalho no tooltip escuro.'),
    },
  },
  light: {
    background: color('{color.surface.2}', 'Fundo do tooltip claro.'),
    color: color('{color.fg.default}', 'Texto do tooltip claro.'),
    borderColor: color('{color.line.strong}', 'Borda do tooltip claro.'),
    description: {
      color: color('{color.fg.muted}', 'Texto de descrição (abaixo do título) do tooltip claro.'),
    },
    key: {
      background: color('{color.surface.3}', 'Fundo da tecla de atalho no tooltip claro.'),
    },
  },
  severity: {
    key: {
      background: color('rgb(0 0 0 / 0.15)', 'Fundo da tecla de atalho nos tooltips com severidade.'),
    },
  },
  ...bySeverity((name, label) => ({
    background: color(SEVERITY[name].background, `Fundo do tooltip ${label}.`),
    color: color(SEVERITY[name].color, `Texto do tooltip ${label}.`),
    borderColor: color(SEVERITY[name].borderColor, `Borda do tooltip ${label}.`),
  })),
} satisfies SmzTokenGroup;
