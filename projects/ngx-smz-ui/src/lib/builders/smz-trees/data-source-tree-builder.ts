import { SmzTreeGroup, SmzTreeSourceTransform } from '../../modules/smz-trees/models/tree-state';
import { arrayToTreeNode, arrayToTreeNodeWithRoot, groupTreeNode } from '../common/utils';
import { SmzNestedDataSourceTreeBuilder } from './nested-data-source-tree-builder';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzPropertyBasedDataSourceTreeBuilder } from './property-based-data-source-tree-builder';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

export class SmzDataSourceTreeBuilder<TBuilder> extends SmzBuilderUtilities<SmzDataSourceTreeBuilder<TBuilder>> {
  protected override that = this;

  constructor(private builderRef: TBuilder, private contentRef: SmzTreeSourceTransform) {
    super();
  }

  public grouping(data: SmzTreeGroup): SmzDataSourceTreeBuilder<TBuilder> {
    this.contentRef.dataTransform = (items: unknown[]): SmzUiTreeNode[] => {
      const root = groupTreeNode(items, data.endNode, data.group);
      return root;
    };
    return this.that;
  }

  public flat(keyPropertyValue: string, labelProperty: string, overrides: Partial<SmzUiTreeNode<unknown>> = {}): SmzDataSourceTreeBuilder<TBuilder> {
    this.contentRef.dataTransform = (items: unknown[]): SmzUiTreeNode[] => {
      const root = arrayToTreeNode(items, {
        keyPropertyValue,
        labelProperty,
        type: 'item',
        nodeOverrides: overrides,
      });
      return root;
    };
    return this;
  }

  public flatWithRoot(rootName: string, keyPropertyValue: string, labelProperty: string, rootOverrides: Partial<SmzUiTreeNode<unknown>> = {}, itemOverrides: Partial<SmzUiTreeNode<unknown>> = {}): SmzDataSourceTreeBuilder<TBuilder> {
    this.contentRef.dataTransform = (items: unknown[]): SmzUiTreeNode[] => {
      const root = arrayToTreeNodeWithRoot(items, {
        keyPropertyValue,
        labelProperty,
        type: 'item',
        nodeOverrides: itemOverrides,
      }
      , rootName, rootOverrides);
      return root;
    };
    return this;
  }

  public nested(type: string): SmzNestedDataSourceTreeBuilder<TBuilder> {
    return new SmzNestedDataSourceTreeBuilder<TBuilder>(this.contentRef, this, type);
  }

  public propertyBased(): SmzPropertyBasedDataSourceTreeBuilder<TBuilder> {
    return new SmzPropertyBasedDataSourceTreeBuilder<TBuilder>(this.contentRef, this);
  }

  public get tree(): TBuilder {
    return this.builderRef;
  }

}