import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, fontWeight, shadow } from './helpers';

/** Tokens de `ui-drawer`. */
export const DRAWER_TOKENS = {
  width: dimension('20rem', 'Largura do drawer aberto à esquerda ou à direita.'),
  height: dimension('20rem', 'Altura do drawer aberto no topo ou na base.'),
  background: color('{color.surface.2}', 'Fundo do drawer.'),
  color: color('{color.fg.default}', 'Texto do drawer.'),
  borderColor: color('{color.line.default}', 'Borda do drawer no lado voltado para a página.'),
  shadow: shadow('{shadow.overlay}', 'Sombra do drawer.'),
  header: {
    gap: dimension('1rem', 'Espaço entre o título e o botão fechar do drawer.'),
    paddingX: dimension('1rem', 'Padding horizontal do cabeçalho do drawer.'),
    paddingY: dimension('0.75rem', 'Padding vertical do cabeçalho do drawer.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do cabeçalho do drawer.'),
  },
  title: {
    fontSize: dimension('{text.lg}', 'Tamanho de fonte do título do drawer.'),
    fontWeight: fontWeight('500', 'Peso da fonte do título do drawer.'),
  },
  close: {
    radius: dimension('{radius.pill}', 'Raio do botão fechar do drawer.'),
    color: color('{color.fg.muted}', 'Ícone do botão fechar do drawer.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do botão fechar do drawer.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão fechar do drawer sob o ponteiro.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do botão fechar do drawer.'),
    },
  },
  footer: {
    paddingX: dimension('1rem', 'Padding horizontal do rodapé do drawer.'),
    paddingY: dimension('0.75rem', 'Padding vertical do rodapé do drawer.'),
    borderColor: color('{color.line.default}', 'Divisor acima do rodapé do drawer.'),
  },
} satisfies SmzTokenGroup;
