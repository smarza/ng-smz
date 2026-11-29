/** No de arvore do ui-kit. Substitui o `TreeNode` do PrimeNG na API publica. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- dados livres do consumidor
export interface SmzUiTreeNode<T = any> {
  key?: string;
  label?: string;
  data?: T;
  icon?: string;
  expandedIcon?: string;
  collapsedIcon?: string;
  type?: string;
  children?: SmzUiTreeNode<T>[];
  parent?: SmzUiTreeNode<T>;
  expanded?: boolean;
  leaf?: boolean;
  selectable?: boolean;
  draggable?: boolean;
  droppable?: boolean;
  partialSelected?: boolean;
  styleClass?: string;
  checked?: boolean;
  loading?: boolean;
  /** Campos extras usados pelo consumidor (ex.: `tooltip`). */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- campos livres
  [extra: string]: any;
}
