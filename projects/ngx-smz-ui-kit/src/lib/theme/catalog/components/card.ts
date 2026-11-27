import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight, shadow } from './helpers';

/** Tokens de `ui-card`. */
export const CARD_TOKENS = {
  radius: dimension('{radius.card}', 'Raio do cartão.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte do cartão.'),
  background: color('{color.surface.1}', 'Fundo do cartão.'),
  color: color('{color.fg.default}', 'Texto do cartão.'),
  shadow: shadow('{shadow.card}', 'Sombra do cartão.'),
  body: {
    gap: dimension('0.5rem', 'Espaço entre o título, o subtítulo, o conteúdo e o rodapé do cartão.'),
    padding: dimension('1.25rem', 'Padding do corpo do cartão.'),
  },
  title: {
    fontSize: dimension('{text.xl}', 'Tamanho de fonte do título do cartão.'),
    fontWeight: fontWeight('600', 'Peso da fonte do título do cartão.'),
  },
  subtitle: {
    color: color('{color.fg.muted}', 'Texto do subtítulo do cartão.'),
  },
} satisfies SmzTokenGroup;
