export interface SmzUiMenuItemCommandEvent {
  originalEvent?: Event;
  item?: SmzUiMenuItem;
  index?: number;
}

/** Item de menu do ui-kit. Substitui o `MenuItem` do PrimeNG na API publica. */
export interface SmzUiMenuItem {
  id?: string;
  label?: string;
  icon?: string;
  command?: (event: SmzUiMenuItemCommandEvent) => void;
  url?: string;
  target?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- aceita string ou array de comandos
  routerLink?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- parametros de rota livres
  queryParams?: any;
  fragment?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- opcoes do RouterLinkActive
  routerLinkActiveOptions?: any;
  queryParamsHandling?: 'merge' | 'preserve' | '';
  preserveFragment?: boolean;
  relativeTo?: unknown;
  replaceUrl?: boolean;
  skipLocationChange?: boolean;
  items?: SmzUiMenuItem[];
  separator?: boolean;
  disabled?: boolean;
  visible?: boolean;
  expanded?: boolean;
  badge?: string;
  badgeStyleClass?: string;
  tooltip?: string;
  tooltipOptions?: unknown;
  title?: string;
  /** Quando `false`, o label e interpretado como HTML. */
  escape?: boolean;
  automationId?: unknown;
  styleClass?: string;
  iconClass?: string;
  labelStyleClass?: string;
  state?: Record<string, unknown>;
  /** Dados livres do consumidor. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- dados livres do consumidor
  data?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- campos livres (ex.: `class`)
  [extra: string]: any;
}
