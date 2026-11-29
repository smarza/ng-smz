import { SmzUiMenuItem, SmzUiTreeNode } from '@ngx-smz/ui-kit';

export interface SmzTreeMenuItem {
  unallowedTypes?: string[];
  allowedTypes?: string[];
  label?: string;
  icon?: string;
  callback?: (node?: SmzUiTreeNode) => void;
  redirect?: string[];
  items?: SmzUiMenuItem[];
  disabled?: boolean;
  visible?: boolean;
  separator?: boolean;
  tooltip?: string;
}