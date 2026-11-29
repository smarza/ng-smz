/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Pipe, PipeTransform } from '@angular/core';
import { SmzTreeWithDetailsState } from '../models/tree-with-details-state';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

@Pipe({
  name: 'treeItems',
  standalone: false
})

export class TreeItemsPipe implements PipeTransform {
  transform(tree: SmzUiTreeNode[], state: SmzTreeWithDetailsState): SmzUiTreeNode[] {

    const keys: string[] = [];

    if (tree == null) {return null;}

    tree.forEach(node => {
      const selectable = state.tree.allowAllNodesToBeClicked ? undefined :
        (state.tree.selectableTypes.some(x => x === node.type) ? true : false);

      node.selectable = selectable;

      keys.push(node.key);

      if (node.children != null) {
        this.resolveNodes(node.children, state, keys);
      }
    });

    if (state.context.selectedNode != null && !keys.includes(state.context.selectedNode.key)) {
      state.context.selectedNode = null;
    }

    return tree;
  }

  private resolveNodes(nodes: SmzUiTreeNode[], state: SmzTreeWithDetailsState, keys: string[]): void {
    nodes.forEach(node => {
      const selectable = state.tree.allowAllNodesToBeClicked ? null :
        (state.tree.selectableTypes.some(x => x === node.type) ? true : false);

      node.selectable = selectable;

      keys.push(node.key);

      if (node.children != null) {
        this.resolveNodes(node.children, state, keys);
      }
    });
  }
}