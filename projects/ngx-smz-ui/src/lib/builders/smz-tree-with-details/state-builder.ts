import { SmzTreeWithDetailsState } from '../../modules/smz-tree-with-details/models/tree-with-details-state';
import { SmzTreeState } from '../../modules/smz-trees/models/tree-state';
import { Observable } from 'rxjs';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

export class SmzTreeWithDetailsBuilder {
  public treeWithDetailsState: SmzTreeWithDetailsState = {
    isDebug: false,
    items$: null,
    tree: {
      state: null,
      styleClass: '',
      selectableTypes: [],
      allowAllNodesToBeClicked: false
    },
    context: {
      selectedNode: null
    },
    behavior: {
      emitDetailsAfterCycle: true
    },
    styleClass: {
      content: 'gap-3 p-6 overflow-y-auto'
    },
    layout: {
      detailsStyleClass: 'p-2 lg:w-6/12 flex-none'
    },
    locale: null,
  };

  constructor() {
    this.setLocale('pt-BR');
  }

  public setTree(treeState: SmzTreeState): SmzTreeWithDetailsBuilder {
    this.treeWithDetailsState.tree.state = treeState;
    return this;
  }

  public setSource(items$: Observable<unknown>): SmzTreeWithDetailsBuilder {
    this.treeWithDetailsState.items$ = items$;
    return this;
  }

  public addSelectableTypes(...types: string[]): SmzTreeWithDetailsBuilder {

    types.forEach(type => {
      this.treeWithDetailsState.tree.selectableTypes.push(type);
    });

    return this;
  }

  public allowAllNodesToBeClicked(): SmzTreeWithDetailsBuilder {
    this.treeWithDetailsState.tree.allowAllNodesToBeClicked = true;
    return this;
  }

  public setSelectedNode(node: SmzUiTreeNode): SmzTreeWithDetailsBuilder {
    this.treeWithDetailsState.context.selectedNode = node;
    return this;
  }

  public overrideTreeContainerStyles(styleClass: string): SmzTreeWithDetailsBuilder {
    this.treeWithDetailsState.tree.styleClass = styleClass;
    return this;
  }

  public overridePageContainerStyles(styleClass: string): SmzTreeWithDetailsBuilder {
    this.treeWithDetailsState.styleClass.content = styleClass;
    return this;
  }

  public overrideDetailsContainerStyles(styleClass: string): SmzTreeWithDetailsBuilder {
    this.treeWithDetailsState.layout.detailsStyleClass = styleClass;
    return this;
  }

  public setLocale(language: 'pt-BR' | 'en-US'): SmzTreeWithDetailsBuilder {

    switch (language) {
    case 'pt-BR':
      this.treeWithDetailsState.locale = {
        code: language,
      };

      break;

    case 'en-US':

      this.treeWithDetailsState.locale = {
        code: language,
      };

      break;

    default:
      break;
    }

    return this;
  }


  public debugMode(): SmzTreeWithDetailsBuilder {
    this.treeWithDetailsState.isDebug = true;
    return this;
  }

  public build(): SmzTreeWithDetailsState {

    if (this.treeWithDetailsState.tree === null || this.treeWithDetailsState.tree === undefined) {
      throw Error('[Smz Tree With Details Builer] No tree state configured on SmzTreeWithDetailsState.');
    }

    if (this.treeWithDetailsState.isDebug) {
      // eslint-disable-next-line no-console -- debug only
      console.log(this.treeWithDetailsState);
    }

    return this.treeWithDetailsState;
  }
}