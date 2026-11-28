import { SmzTokenGroup } from '../token.models';
import { dimension } from './helpers';

/**
 * Tokens da troca de tenant do `@ngx-smz/core` (`smz-tenant-switch`), o seletor que a topbar da casca recebe por
 * `menuItems[].component`. O seletor em si é o `ui-select` do kit (`select.*`).
 */
export const TENANT_SWITCH_TOKENS = {
  minWidth: dimension('auto', 'Largura mínima da troca de tenant (o seletor encolhe até o nome do tenant mais longo sem ela).'),
} satisfies SmzTokenGroup;
