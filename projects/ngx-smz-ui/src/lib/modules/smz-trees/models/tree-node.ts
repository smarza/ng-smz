import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

export interface SmzTreeNode<TNodeData = unknown> extends SmzUiTreeNode {
  isNew?: boolean;
  data?: TNodeData;
  children?: SmzTreeNode<TNodeData>[];
}