import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, duration, fontWeight, number } from './helpers';

/** Tokens de `ui-paginator`. O seletor de linhas por página usa os tokens de `ui-select`. */
export const PAGINATOR_TOKENS = {
  gap: dimension('0.25rem', 'Espaço entre os botões do paginador.'),
  paddingY: dimension('0.5rem', 'Padding vertical do paginador.'),
  fontSize: dimension('{text.sm}', 'Tamanho de fonte do paginador.'),
  color: color('{color.fg.default}', 'Texto do paginador.'),
  report: {
    color: color('{color.fg.muted}', 'Texto do relatório de página do paginador.'),
  },
  button: {
    height: dimension('{control.height.lg}', 'Altura dos botões de página e de navegação do paginador.'),
    radius: dimension('{radius.pill}', 'Raio dos botões do paginador.'),
    paddingX: dimension('0.5rem', 'Padding horizontal dos botões do paginador.'),
    fontSize: dimension('{text.sm}', 'Tamanho de fonte dos botões do paginador.'),
    color: color('{color.fg.default}', 'Texto e ícone dos botões do paginador.'),
    duration: duration('{duration.default}', 'Duração da transição de cor dos botões do paginador.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão do paginador sob o ponteiro.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do botão do paginador.'),
    },
    disabled: {
      opacity: number('0.4', 'Opacidade do botão de navegação desabilitado do paginador.'),
    },
  },
  page: {
    current: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo do botão da página atual do paginador.'),
      color: color('{color.primary.default}', 'Texto do botão da página atual do paginador.'),
      fontWeight: fontWeight('500', 'Peso da fonte do botão da página atual do paginador.'),
    },
  },
} satisfies SmzTokenGroup;
