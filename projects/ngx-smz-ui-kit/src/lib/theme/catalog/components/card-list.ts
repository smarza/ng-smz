import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, fontWeight } from './helpers';

/**
 * Tokens do módulo `smz-cards` do `@ngx-smz/core` (`smz-ui-cards` e o `SmzCardsBuilder`).
 *
 * São os estilos padrão dos modelos de cartão, usados quando o app não informa os seus pelo builder
 * (`setStyles`, `setCardStyles`…): o que o app informa é dado e não passa por aqui. O contêiner é o
 * `ui-data-view` do kit (tokens `dataView.*`); nenhum modelo usa o `ui-card`.
 */
export const CARD_LIST_TOKENS = {
  header: {
    title: {
      fontSize: dimension('{text.xl}', 'Tamanho de fonte do título da lista de cartões.'),
      lineHeight: dimension('1.75rem', 'Altura de linha do título da lista de cartões.'),
    },
  },
  divider: {
    borderColor: color('{color.surface.3}', 'Divisor entre os itens da lista de cartões na visão em lista.'),
  },
  item: {
    title: {
      fontWeight: fontWeight('700', 'Peso da fonte do título do cartão.'),
    },
    subtitle: {
      fontSize: dimension('{text.md}', 'Tamanho de fonte do subtítulo do cartão.'),
      lineHeight: dimension('1.25rem', 'Altura de linha do subtítulo do cartão.'),
    },
    text: {
      fontSize: dimension('{text.md}', 'Tamanho de fonte dos textos e das informações do cartão.'),
      lineHeight: dimension('1.25rem', 'Altura de linha dos textos e das informações do cartão.'),
    },
    caption: {
      fontSize: dimension('{text.xs}', 'Tamanho de fonte da legenda do título e das informações do cartão.'),
      lineHeight: dimension('1rem', 'Altura de linha da legenda do título e das informações do cartão.'),
      color: color('{color.fg.muted}', 'Texto da legenda do título e das informações do cartão.'),
    },
    tag: {
      paddingX: dimension('0.5rem', 'Padding horizontal da etiqueta do cartão.'),
      paddingY: dimension('0.25rem', 'Padding vertical da etiqueta do cartão.'),
      radius: dimension('0.25rem', 'Raio da etiqueta do cartão.'),
      fontSize: dimension('{text.md}', 'Tamanho de fonte da etiqueta do cartão.'),
      lineHeight: dimension('1.25rem', 'Altura de linha da etiqueta do cartão.'),
      background: color('#e5e7eb', 'Fundo da etiqueta do cartão.'),
      color: color('#f8fafc', 'Texto da etiqueta do cartão.'),
    },
    bullet: {
      size: dimension('1rem', 'Largura e altura do marcador de cada informação do cartão.'),
      radius: dimension('1rem', 'Raio do marcador de cada informação do cartão.'),
      background: color('#e5e7eb', 'Fundo do marcador de cada informação do cartão.'),
    },
    image: {
      height: dimension('15rem', 'Altura da imagem do cartão de imagem com detalhes.'),
      radius: dimension('{radius.control}', 'Raio da imagem do cartão de imagem com detalhes.'),
    },
  },
  info: {
    radius: dimension('{radius.control}', 'Raio do cartão de informações (modelo info A).'),
    padding: dimension('0.75rem', 'Padding do cartão de informações (modelo info A).'),
    bar: {
      borderWidth: dimension('8px', 'Largura da barra lateral do cartão de informações (modelo info A).'),
    },
  },
  flip: {
    duration: duration('200ms', 'Duração da virada do cartão que vira (flip card).'),
  },
} satisfies SmzTokenGroup;
