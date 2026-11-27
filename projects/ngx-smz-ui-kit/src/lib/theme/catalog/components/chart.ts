import { SmzTokenGroup } from '../token.models';
import { color } from './helpers';

/**
 * Tokens do módulo `smz-charts` do `@ngx-smz/core` (`smz-ui-chart`, sobre o Chart.js).
 *
 * O gráfico é desenhado em um canvas, que não lê CSS. Por isso cada token é aplicado a uma propriedade CSS real de
 * um elemento do componente (a cor de texto do host, do contêiner e do canvas; a cor de borda do contêiner) e o
 * componente lê o estilo computado ao desenhar, redesenhando quando o tema ou o modo mudam. Uma cor que o app passa
 * nas opções do gráfico (`plugins.title.color`, `color`, `borderColor`…) continua valendo sobre o token.
 *
 * As cores das séries não são tokens de componente: vêm das paletas primitivas `chart.<paleta>.<n>`.
 */
export const CHART_TOKENS = {
  title: {
    color: color('#666', 'Cor do título do gráfico.'),
  },
  legend: {
    color: color('#666', 'Cor do texto da legenda do gráfico.'),
  },
  axis: {
    color: color('#666', 'Cor dos rótulos e dos títulos dos eixos do gráfico.'),
  },
  grid: {
    color: color('rgba(0, 0, 0, 0.1)', 'Cor das linhas de grade e da linha dos eixos do gráfico.'),
  },
} satisfies SmzTokenGroup;
