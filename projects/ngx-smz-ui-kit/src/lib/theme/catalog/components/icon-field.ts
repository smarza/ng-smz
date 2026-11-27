import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/** Tokens de `ui-icon-field`, `ui-input-icon`, `ui-input-group` e `ui-input-group-addon`. */
export const ICON_FIELD_TOKENS = {
  icon: {
    color: color('{color.fg.muted}', 'Cor do ícone sobreposto ao campo.'),
    offset: dimension('0.75rem', 'Distância do ícone até a borda esquerda do campo.'),
  },
  input: {
    padding: dimension('2.25rem', 'Padding esquerdo do campo que tem ícone sobreposto.'),
  },
  group: {
    joined: {
      radius: dimension('0', 'Raio dos cantos em que um item do grupo de input encosta no vizinho.'),
    },
  },
  addon: {
    background: color('{color.surface.3}', 'Fundo do complemento do grupo de input.'),
    color: color('{color.fg.muted}', 'Texto e ícone do complemento do grupo de input.'),
    borderColor: color('{color.line.strong}', 'Borda do complemento do grupo de input.'),
    radius: dimension('{radius.control}', 'Raio do complemento do grupo de input.'),
    paddingX: dimension('{input.paddingX.sm}', 'Padding horizontal do complemento do grupo de input.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do complemento do grupo de input.'),
  },
} satisfies SmzTokenGroup;
