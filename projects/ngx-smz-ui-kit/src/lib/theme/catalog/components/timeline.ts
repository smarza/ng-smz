import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/** Tokens de `ui-timeline`. */
export const TIMELINE_TOKENS = {
  color: color('{color.fg.default}', 'Texto da linha do tempo.'),
  marker: {
    radius: dimension('{radius.pill}', 'Raio do marcador padrão da linha do tempo.'),
    background: color('{color.surface.1}', 'Fundo do marcador padrão da linha do tempo.'),
    borderColor: color('{color.primary.default}', 'Borda do marcador padrão da linha do tempo.'),
  },
  connector: {
    background: color('{color.line.default}', 'Linha que liga os marcadores da linha do tempo.'),
  },
  content: {
    paddingX: dimension('1rem', 'Espaço entre a linha e o conteúdo (ou o lado oposto) na linha do tempo vertical.'),
    paddingY: dimension('1rem', 'Espaço abaixo do conteúdo de cada evento na linha do tempo vertical.'),
  },
  horizontal: {
    content: {
      paddingX: dimension('0.5rem', 'Padding horizontal do conteúdo de cada evento na linha do tempo horizontal.'),
      paddingY: dimension('0.5rem', 'Espaço entre a linha e o conteúdo (ou o lado oposto) na linha do tempo horizontal.'),
    },
  },
} satisfies SmzTokenGroup;
