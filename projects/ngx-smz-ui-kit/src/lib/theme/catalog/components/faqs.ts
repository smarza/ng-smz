import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, shadow } from './helpers';

/**
 * Tokens do módulo `smz-faqs` do `@ngx-smz/core`: botão flutuante de ajuda, painel lateral e fundo escurecido.
 * A busca, o acordeão e o formulário de dentro do painel leem os tokens dos componentes do kit e de `form`.
 */
export const FAQS_TOKENS = {
  fontSize: dimension('{text.md}', 'Tamanho de fonte do painel de perguntas frequentes.'),
  dimmer: {
    background: color('rgba(0, 0, 0, 0.35)', 'Fundo escurecido atrás do painel de perguntas frequentes.'),
  },
  panel: {
    width: dimension('550px', 'Largura do painel de perguntas frequentes.'),
    background: color('{color.surface.1}', 'Fundo do painel de perguntas frequentes.'),
    color: color('{color.fg.default}', 'Texto do painel de perguntas frequentes.'),
    shadow: shadow('0 2px 10px 0 rgba(0, 0, 0, 0.24)', 'Sombra do painel de perguntas frequentes.'),
    duration: duration('0.4s', 'Duração do deslize de abrir e fechar o painel de perguntas frequentes.'),
    padding: dimension('2rem', 'Padding lateral e inferior do conteúdo do painel de perguntas frequentes.'),
  },
  button: {
    size: dimension('52px', 'Largura e altura do botão flutuante de ajuda.'),
    background: color('{color.primary.default}', 'Fundo do botão flutuante de ajuda.'),
    color: color('{color.primary.contrast}', 'Ícone do botão flutuante de ajuda.'),
    radius: dimension('3px', 'Raio do botão flutuante de ajuda.'),
    shadow: shadow(
      '0 5px 5px -3px rgba(0, 0, 0, 0.2), 0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12)',
      'Sombra do botão flutuante de ajuda.',
    ),
    icon: {
      fontSize: dimension('26px', 'Tamanho do ícone do botão flutuante de ajuda.'),
    },
  },
  close: {
    size: dimension('25px', 'Largura e altura do botão de fechar do painel de perguntas frequentes.'),
    background: color('{color.primary.default}', 'Fundo do botão de fechar do painel de perguntas frequentes.'),
    color: color('{color.primary.contrast}', 'Ícone do botão de fechar do painel de perguntas frequentes.'),
    radius: dimension('50%', 'Raio do botão de fechar do painel de perguntas frequentes.'),
    icon: {
      fontSize: dimension('14px', 'Tamanho do ícone do botão de fechar do painel de perguntas frequentes.'),
    },
  },
} satisfies SmzTokenGroup;
