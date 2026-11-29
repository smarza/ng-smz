import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, fontWeight } from './helpers';

/** Tokens de `ui-panel`. */
export const PANEL_TOKENS = {
  radius: dimension('{radius.card}', 'Raio do painel.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte do painel.'),
  background: color('{color.surface.1}', 'Fundo do painel.'),
  color: color('{color.fg.default}', 'Texto do painel.'),
  borderColor: color('{color.line.default}', 'Borda do painel.'),
  header: {
    gap: dimension('0.5rem', 'Espaço entre o título e os ícones do cabeçalho do painel.'),
    paddingX: dimension('1rem', 'Padding horizontal do cabeçalho do painel.'),
    paddingY: dimension('0.75rem', 'Padding vertical do cabeçalho do painel.'),
    background: color('{color.surface.1}', 'Fundo do cabeçalho do painel.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do cabeçalho do painel.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do cabeçalho do painel sob o ponteiro, quando o cabeçalho inteiro recolhe o painel.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do cabeçalho do painel, quando o cabeçalho inteiro recolhe o painel.'),
    },
  },
  title: {
    fontWeight: fontWeight('600', 'Peso da fonte do título do painel.'),
  },
  icons: {
    gap: dimension('0.25rem', 'Espaço entre os ícones do cabeçalho do painel.'),
  },
  toggler: {
    radius: dimension('{radius.pill}', 'Raio do botão de recolher do painel.'),
    color: color('{color.fg.muted}', 'Seta do botão de recolher do painel.'),
    duration: duration('{duration.default}', 'Duração da transição de cor e do giro da seta do botão de recolher do painel.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de recolher do painel sob o ponteiro.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do botão de recolher do painel.'),
    },
  },
  content: {
    padding: dimension('1rem', 'Padding do conteúdo do painel.'),
  },
  footer: {
    paddingX: dimension('1rem', 'Padding horizontal do rodapé do painel.'),
    paddingY: dimension('0.75rem', 'Padding vertical do rodapé do painel.'),
    borderColor: color('{color.line.default}', 'Divisor acima do rodapé do painel.'),
  },
} satisfies SmzTokenGroup;
