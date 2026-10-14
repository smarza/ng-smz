/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Observable } from 'rxjs';
import { SmzTreeState } from '../../smz-trees/models/tree-state';
import { SmzTreeWithDetailsLocale } from './tree-with-details-locale';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

export interface SmzTreeWithDetailsState {
  isDebug: boolean;
  items$: Observable<SmzUiTreeNode[]> | any;
  tree: {
    state: SmzTreeState;
    styleClass: string;
    selectableTypes: string[];
    allowAllNodesToBeClicked: boolean;
  }

  context: {
    selectedNode: SmzUiTreeNode;
  }

  behavior: {
    emitDetailsAfterCycle: boolean;
  }
  styleClass: {
    content: string;
  }

  layout: {
    detailsStyleClass: string;
  }

  locale: SmzTreeWithDetailsLocale;
}