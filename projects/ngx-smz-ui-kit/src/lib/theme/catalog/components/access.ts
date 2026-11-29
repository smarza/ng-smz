import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight, shadow } from './helpers';

/**
 * Tokens do módulo `smz-access` do `@ngx-smz/core`: páginas de usuários, perfis, claims e tenants.
 * As tabelas, os diálogos e os formulários dessas páginas leem os tokens de `table`, `dynamicDialog` e `form`.
 */
export const ACCESS_TOKENS = {
  icon: {
    fontSize: dimension('{text.xl}', 'Tamanho dos ícones de situação nas colunas das tabelas de acesso.'),
    lineHeight: dimension('1.75rem', 'Altura de linha dos ícones de situação nas colunas das tabelas de acesso.'),
    success: {
      color: color('#22c55e', 'Ícone de situação positiva: usuário confirmado, claim desprotegido.'),
    },
    danger: {
      color: color('#ef4444', 'Ícone de situação restritiva: claim protegido.'),
    },
    warning: {
      color: color('#f59e0b', 'Ícone de situação pendente: usuário não confirmado.'),
    },
  },
  user: {
    avatar: {
      width: dimension('3.5rem', 'Largura da foto do usuário na tabela de usuários.'),
    },
  },
  role: {
    name: {
      fontWeight: fontWeight('700', 'Peso da fonte do nome do perfil na tabela de perfis.'),
    },
    more: {
      radius: dimension('0.375rem', 'Raio do botão "Ver mais" dos claims de um perfil.'),
      paddingX: dimension('0.625rem', 'Padding horizontal do botão "Ver mais" dos claims de um perfil.'),
      paddingY: dimension('0.375rem', 'Padding vertical do botão "Ver mais" dos claims de um perfil.'),
      fontSize: dimension('{text.md}', 'Tamanho de fonte do botão "Ver mais" dos claims de um perfil.'),
      lineHeight: dimension('1.25rem', 'Altura de linha do botão "Ver mais" dos claims de um perfil.'),
      fontWeight: fontWeight('600', 'Peso da fonte do botão "Ver mais" dos claims de um perfil.'),
      background: color('#fbbf24', 'Fundo do botão "Ver mais" dos claims de um perfil.'),
      color: color('#000000', 'Texto do botão "Ver mais" dos claims de um perfil.'),
      shadow: shadow('0 1px 2px 0 rgb(0 0 0 / 0.05)', 'Sombra do botão "Ver mais" dos claims de um perfil.'),
      hover: {
        background: color('#fcd34d', 'Fundo do botão "Ver mais" dos claims de um perfil sob o ponteiro.'),
      },
      focus: {
        outlineColor: color('#f59e0b', 'Contorno de foco do botão "Ver mais" dos claims de um perfil.'),
      },
    },
  },
  claim: {
    allow: {
      color: color('#1a9c2a', 'Ícone do claim liberado na lista de claims do usuário.'),
    },
    block: {
      color: color('#9c1a1a', 'Ícone do claim bloqueado na lista de claims do usuário.'),
    },
  },
} satisfies SmzTokenGroup;
