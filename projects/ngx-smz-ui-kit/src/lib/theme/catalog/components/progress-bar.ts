import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration } from './helpers';

/** Tokens de `ui-progress-bar`: o trilho (`track`) e a parte preenchida (`value`). */
export const PROGRESS_BAR_TOKENS = {
  height: dimension('1.25rem', 'Altura da barra de progresso.'),
  track: {
    radius: dimension('{radius.pill}', 'Raio do trilho da barra de progresso.'),
    background: color('{color.surface.3}', 'Fundo do trilho da barra de progresso.'),
  },
  value: {
    radius: dimension('{radius.pill}', 'Raio da parte preenchida da barra de progresso.'),
    background: color('{color.primary.default}', 'Fundo da parte preenchida da barra de progresso.'),
    color: color('{color.primary.contrast}', 'Texto do percentual sobre a parte preenchida da barra de progresso.'),
    fontSize: dimension('{text.xs}', 'Tamanho de fonte do percentual da barra de progresso.'),
    duration: duration('{duration.default}', 'Duração da transição de largura da parte preenchida da barra de progresso.'),
  },
} satisfies SmzTokenGroup;
