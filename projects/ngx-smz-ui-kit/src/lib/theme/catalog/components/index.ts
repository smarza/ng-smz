import { SmzTokenGroup } from '../token.models';
import { BUTTON_TOKENS } from './button';

/**
 * Camada de componente: cada parte e estado de cada componente, um arquivo por componente neste diretório.
 * O padrão de todo token daqui é uma referência a um token semântico ou um literal sem variação por modo.
 * A chave é o id do componente na galeria de referência (`select-button` -> `selectButton`).
 */
export const SMZ_COMPONENT_TOKENS = {
  button: BUTTON_TOKENS,
} satisfies SmzTokenGroup;
