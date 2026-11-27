import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight } from './helpers';

/**
 * Tokens do módulo `smz-gauge` do `@ngx-smz/core` (`smz-ui-gauge`, medidor em SVG).
 *
 * As cores dos limites (`thresholds`) são dado do app e são interpoladas pelo componente: não são tokens.
 * A cor de fundo que o app passa em `withBackgroundColor()` continua valendo sobre `gauge.track.stroke`.
 */
export const GAUGE_TOKENS = {
  title: {
    fontSize: dimension('1.5rem', 'Tamanho de fonte do título do medidor (estilo padrão do `SmzGaugeBuilder`).'),
    lineHeight: dimension('2rem', 'Altura de linha do título do medidor.'),
    fontWeight: fontWeight('700', 'Peso de fonte do título do medidor.'),
  },
  track: {
    stroke: color('#e6e6e6', 'Cor do trilho do medidor (o arco de fundo), quando o app não define a cor de fundo.'),
  },
  arc: {
    stroke: color('#000000', 'Cor do arco de valor do medidor quando o app não define limites (`thresholds`).'),
  },
  value: {
    fill: color('#333', 'Cor do valor no centro do medidor.'),
  },
  minMax: {
    fill: color('#333', 'Cor dos valores mínimo e máximo nas pontas do medidor.'),
  },
} satisfies SmzTokenGroup;
