export interface SmzMenuItemCommandEvent {
  originalEvent?: Event;
  item?: SmzMenuItem;
  index?: number;
}

/** Item de menu do ui-kit. Substitui o `MenuItem` do PrimeNG na API publica. */
export interface SmzMenuItem {
  id?: string;
  label?: string;
  icon?: string;
  command?: (event: SmzMenuItemCommandEvent) => void;
  url?: string;
  target?: string;
  routerLink?: string | unknown[];
  queryParams?: Record<string, unknown>;
  fragment?: string;
  replaceUrl?: boolean;
  skipLocationChange?: boolean;
  items?: SmzMenuItem[];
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
  data?: unknown;
}
