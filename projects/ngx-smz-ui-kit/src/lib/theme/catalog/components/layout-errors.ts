import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight } from './helpers';

/**
 * Tokens das páginas de erro do `@ngx-smz/layout` (`app-error`, `app-access` e `app-notfound`): painel de texto à
 * esquerda, com título, barra de destaque, textos e, na página não encontrada, a lista de atalhos. Os botões leem
 * os tokens de `button`.
 */
export const LAYOUT_ERRORS_TOKENS = {
  background: color('{color.surface.0}', 'Fundo do painel de texto das páginas de erro.'),
  color: color('{color.fg.default}', 'Texto das páginas de erro.'),
  title: {
    fontSize: dimension('5em', 'Tamanho de fonte do destaque das páginas de erro: o título, ou o código na página não encontrada.'),
    fontWeight: fontWeight('700', 'Peso de fonte do destaque das páginas de erro.'),
  },
  accent: {
    width: dimension('30%', 'Largura da barra de destaque abaixo do título das páginas de erro.'),
    borderWidth: dimension('4px', 'Espessura da barra de destaque das páginas de erro.'),
    borderColor: color('#f44336', 'Cor da barra de destaque das páginas de erro.'),
    radius: dimension('0.25rem', 'Raio da barra de destaque das páginas de erro.'),
    margin: dimension('2em', 'Espaço abaixo da barra de destaque das páginas de erro.'),
  },
  subtitle: {
    fontSize: dimension('1.4em', 'Tamanho de fonte da mensagem das páginas de erro e de acesso, e do título da página não encontrada.'),
    fontWeight: fontWeight('500', 'Peso de fonte da mensagem das páginas de erro e de acesso, e do título da página não encontrada.'),
    margin: dimension('2em', 'Espaço abaixo da mensagem das páginas de erro e de acesso.'),
  },
  text: {
    fontSize: dimension('1rem', 'Tamanho de fonte da mensagem da página não encontrada.'),
    fontWeight: fontWeight('500', 'Peso de fonte da mensagem da página não encontrada.'),
  },
  link: {
    borderColor: color('{color.line.default}', 'Cor da linha entre os atalhos da página não encontrada.'),
    fontSize: dimension('1.25rem', 'Tamanho de fonte do título e da descrição de um atalho da página não encontrada, em telas largas.'),
    fontWeight: fontWeight('500', 'Peso de fonte do título de um atalho da página não encontrada.'),
    description: {
      color: color('{color.fg.muted}', 'Texto da descrição de um atalho da página não encontrada.'),
    },
    icon: {
      borderColor: color('{color.primary.default}', 'Cor da borda da caixa do ícone de um atalho da página não encontrada.'),
      color: color('{color.primary.default}', 'Ícone de um atalho da página não encontrada.'),
      radius: dimension('0.5rem', 'Raio da caixa do ícone de um atalho da página não encontrada.'),
      fontSize: dimension('1.5rem', 'Tamanho do ícone de um atalho da página não encontrada.'),
    },
  },
} satisfies SmzTokenGroup;
