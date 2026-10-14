export interface SmzMenuItemCommandEvent {
  originalEvent?: Event;
  item: SmzMenuItem;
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
  items?: SmzMenuItem[];
  separator?: boolean;
  disabled?: boolean;
  visible?: boolean;
  expanded?: boolean;
  badge?: string;
  tooltip?: string;
  styleClass?: string;
  /** Dados livres do consumidor. */
  data?: unknown;
}
