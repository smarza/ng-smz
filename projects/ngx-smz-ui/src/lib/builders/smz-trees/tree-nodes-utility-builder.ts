import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { ParentEntity } from '../../common/models/simple-named-entity';
import { SmzTreeNode } from '../../modules/smz-trees/models/tree-node';

export class SmzTreeNodeUtilityBuilder<TBuilder> extends SmzBuilderUtilities<SmzTreeNodeUtilityBuilder<TBuilder>> {
  protected override that = this;
  private isParent = false;

  constructor(private builderRef: TBuilder, private parentDataRef: ParentEntity<string, SmzTreeNode<unknown>>[], private treeNodesRef: SmzTreeNode<unknown>[]) {
    super();

    if ((this.parentDataRef === null || this.parentDataRef === undefined) && (this.treeNodesRef === null || this.treeNodesRef === undefined)) {
      throw Error('You can\'t have a tree utilities without having a parent data nor a tree node data (See: SmzTreeNodeUtilityBuilder)');
    }

    if (parentDataRef !== null && parentDataRef !== undefined) {
      this.isParent = true;
    }

  }

  public resetStylesClassForAllTypes(): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => updateTreeNodeProperty(node, null, 'styleClass', ''));
    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => updateTreeNodeProperty(node, null, 'styleClass', '')));
    return this.that;
  }

  public addToolTipForAllTypes(message: string): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => updateTreeNodeProperty(node, null, 'tooltip', message));
    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => updateTreeNodeProperty(node, null, 'tooltip', message)));
    return this.that;
  }

  public addToolTip(type: string, message: string): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => updateTreeNodeProperty(node, type, 'tooltip', message));
    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => updateTreeNodeProperty(node, type, 'tooltip', message)));
    return this.that;
  }

  public addIcon(type: string, icon: string): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => updateTreeNodeProperty(node, type, 'icon', icon));
    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => updateTreeNodeProperty(node, type, 'icon', icon)));
    return this.that;
  }

  public enableSelectionForAllTypes(applyStyles?: boolean): SmzTreeNodeUtilityBuilder<TBuilder> {
    return this.enableSelection(null, applyStyles);
  }

  public disableSelectionForAllTypes(applyStyles?: boolean): SmzTreeNodeUtilityBuilder<TBuilder> {
    return this.disableSelection(null, applyStyles);
  }

  public enableSelection(type: string, applyStyles?: boolean): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => {

      updateTreeNodeProperty(node, type, 'selectable', true);

      if (applyStyles) {
        updateTreeNodeProperty(node, type, 'styleClass', 'selectable-treenode');
      }

    });

    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => {

      updateTreeNodeProperty(node, type, 'selectable', true);

      if (applyStyles) {
        updateTreeNodeProperty(node, type, 'styleClass', 'selectable-treenode');
      }

    }
    ));

    return this.that;
  }

  public conditionalSelection(callback: (node: SmzTreeNode<unknown>) => boolean | undefined, applyStyles?: boolean): SmzTreeNodeUtilityBuilder<TBuilder> {

    function applyToNodeAndChildren(node: SmzTreeNode<unknown>): void {
      const selectable = callback(node);

      if (selectable !== undefined) {
        if (selectable) {
          updateTreeNodeProperty(node, null, 'selectable', true);

          if (applyStyles) {
            updateTreeNodeProperty(node, null, 'styleClass', 'selectable-treenode');
          }
        }
        else {
          updateTreeNodeProperty(node, null, 'selectable', false);

          if (applyStyles) {
            updateTreeNodeProperty(node, null, 'styleClass', 'not-selectable-treenode');
          }
        }
      }

      if (node.children && node.children.length > 0) {
        node.children.forEach(childNode =>
          applyToNodeAndChildren(childNode));
      }
    }

    this.treeNodesRef?.forEach(node => {
      applyToNodeAndChildren(node);
    });

    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => {
      applyToNodeAndChildren(node);
    }));

    return this.that;
  }

  public forEach<TNodeData>(callback: (node: SmzTreeNode<TNodeData>) => void): SmzTreeNodeUtilityBuilder<TBuilder> {

    function applyToNodeAndChildren(node: SmzTreeNode<TNodeData>): void {
      callback(node);

      if (node.children && node.children.length > 0) {
        node.children.forEach(childNode =>
          applyToNodeAndChildren(childNode));
      }
    }

    this.treeNodesRef?.forEach(node => {
      applyToNodeAndChildren(node as SmzTreeNode<TNodeData>);
    });

    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => {
      applyToNodeAndChildren(node as SmzTreeNode<TNodeData>);
    }));

    return this.that;
  }

  public forEachType<TNodeData>(type: string, callback: (node: SmzTreeNode<TNodeData>) => void): SmzTreeNodeUtilityBuilder<TBuilder> {

    function applyToNodeAndChildren(node: SmzTreeNode<TNodeData>): void {

      if (node.type === type) {
        callback(node);
      }

      if (node.children && node.children.length > 0) {
        node.children.forEach(childNode => {
          applyToNodeAndChildren(childNode);
        }
        );
      }
    }

    this.treeNodesRef?.forEach(node => {
      applyToNodeAndChildren(node as SmzTreeNode<TNodeData>);
    });

    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => {
      applyToNodeAndChildren(node as SmzTreeNode<TNodeData>);
    }));

    return this.that;
  }

  public disableSelection(type: string, applyStyles?: boolean): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => {

      updateTreeNodeProperty(node, type, 'selectable', false);

      if (applyStyles) {
        updateTreeNodeProperty(node, type, 'styleClass', 'not-selectable-treenode');
      }

    });

    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => {

      updateTreeNodeProperty(node, type, 'selectable', false);

      if (applyStyles) {
        updateTreeNodeProperty(node, type, 'styleClass', 'not-selectable-treenode');
      }

    }
    ));

    return this.that;
  }

  public addStylesClass(type: string, styleClass: string): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => updateTreeNodeProperty(node, type, 'styleClass', styleClass));
    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => updateTreeNodeProperty(node, type, 'styleClass', styleClass)));
    return this.that;
  }

  public expandAll(): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => updateTreeNodeProperty(node, null, 'expand', true));
    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => updateTreeNodeProperty(node, null, 'expand', true)));
    return this.that;
  }

  public collapseAll(): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => updateTreeNodeProperty(node, null, 'expand', false));
    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => updateTreeNodeProperty(node, null, 'expand', false)));
    return this.that;
  }

  public expand(type: string): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => updateTreeNodeProperty(node, type, 'expand', true));
    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => updateTreeNodeProperty(node, type, 'expand', true)));
    return this.that;
  }

  public collapse(type: string): SmzTreeNodeUtilityBuilder<TBuilder> {
    this.treeNodesRef?.forEach(node => updateTreeNodeProperty(node, type, 'expand', false));
    this.parentDataRef?.forEach(parentData => parentData.data?.forEach(node => updateTreeNodeProperty(node, type, 'expand', false)));
    return this.that;
  }

  public get tree(): TBuilder {
    return this.builderRef;
  }

}

function updateTreeNodeProperty(node: SmzTreeNode<unknown>, targetType: string | null, propertyName: string, newValue: unknown): void {
  // Verifica se o tipo do nodo atual corresponde ao tipo alvo
  if (targetType === null || targetType === undefined || node.type === targetType) {
    // Se sim, atualiza a propriedade desejada com o novo valor
    node[propertyName] = newValue;
  }

  // Se o nodo atual tem filhos, continua a busca recursivamente
  if (node.children && node.children.length > 0) {
    node.children.forEach(childNode =>
      updateTreeNodeProperty(childNode, targetType, propertyName, newValue));
  }
}