import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/** Tokens de `ui-skeleton`. */
export const SKELETON_TOKENS = {
  background: color('{color.surface.3}', 'Fundo do skeleton.'),
  radius: dimension('{radius.control}', 'Raio do skeleton retangular.'),
  circle: {
    radius: dimension('{radius.pill}', 'Raio do skeleton circular (`shape="circle"`).'),
  },
} satisfies SmzTokenGroup;
