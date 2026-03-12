/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzTreeNode } from './tree-node';


export interface SmzTreeDragEvent {
  originalEvent: DragEvent;
  dragNode: SmzTreeNode;
  dropNode: SmzTreeNode;
  dropIndex: number;
  index: number;
}

export interface SmzTreeDragNode {
  id: string;
  type: string;
}

export interface SmzTreeDragResult {
  isAllowed: boolean;
  operationType: string;
  dragNode: SmzTreeNode;
  dropNode: SmzTreeNode;
  dropIndex: number;
  originalEvent: any;
  dropPlace: string;
}