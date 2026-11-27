import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/** Tokens de `ui-toolbar`. */
export const TOOLBAR_TOKENS = {
  gap: dimension('0.5rem', 'Espaço entre os itens da barra de ferramentas.'),
  radius: dimension('{radius.control}', 'Raio da barra de ferramentas.'),
  padding: dimension('0.75rem', 'Padding da barra de ferramentas.'),
  background: color('{color.surface.1}', 'Fundo da barra de ferramentas.'),
  color: color('{color.fg.default}', 'Texto da barra de ferramentas.'),
  borderColor: color('{color.line.default}', 'Borda da barra de ferramentas.'),
} satisfies SmzTokenGroup;
