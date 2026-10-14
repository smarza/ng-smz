/** No de arvore do ui-kit. Substitui o `TreeNode` do PrimeNG na API publica. */
export interface SmzTreeNode<T = unknown> {
  key?: string;
  label?: string;
  data?: T;
  icon?: string;
  type?: string;
  children?: SmzTreeNode<T>[];
  parent?: SmzTreeNode<T>;
  expanded?: boolean;
  leaf?: boolean;
  selectable?: boolean;
  draggable?: boolean;
  droppable?: boolean;
  partialSelected?: boolean;
  styleClass?: string;
}
