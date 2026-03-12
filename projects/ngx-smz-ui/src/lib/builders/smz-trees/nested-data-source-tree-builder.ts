import { SmzTreeNestedData, SmzTreeSourceTransform } from '../../modules/smz-trees/models/tree-state';
import { createTreeFromNestedData } from '../common/utils';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzDataSourceTreeBuilder } from './data-source-tree-builder';

export class SmzNestedDataSourceTreeBuilder<TBuilder> extends SmzBuilderUtilities<SmzNestedDataSourceTreeBuilder<TBuilder>> {
  protected override that = this;
  private nestedConfigRef: SmzTreeNestedData = null;
  constructor(private contentRef: SmzTreeSourceTransform, private dataSourceBuilderRef: SmzDataSourceTreeBuilder<TBuilder>, type: string) {
    super();

    this.nestedConfigRef = {
      type,
      labelKey: 'name',
      valueKey: 'id',
      nodeOverridesConfig: {
        nodeOverrides: {},
        conditionalSelection: (): undefined => undefined
      },
      group: {
        makeChildrenAsGroup: false,
        label: null,
        key: null,
        type: null,
        nodeOverridesConfig: {
          nodeOverrides: {},
          conditionalSelection: (): undefined => undefined
        },
      },
      dataType: 'same',
      children: []
    };

  }

  public addChild(key: string): SmzNestedChildTreeBuilder<SmzNestedDataSourceTreeBuilder<TBuilder>> {

    const child: SmzTreeNestedData = {
      key,
      type: key,
      labelKey: 'name',
      valueKey: 'id',
      nodeOverridesConfig: {
        nodeOverrides: {},
        conditionalSelection: (): undefined => undefined
      },
      group: {
        makeChildrenAsGroup: false,
        label: null,
        key: null,
        type: null,
        nodeOverridesConfig: {
          nodeOverrides: {},
          conditionalSelection: (): undefined => undefined
        },
      },
      dataType: 'same',
      children: []
    };

    this.nestedConfigRef.children.push(child);

    return new SmzNestedChildTreeBuilder(this.that, child);
  }

  public makeAsGroup(label: string): SmzNestedGroupTreeBuilder<SmzNestedDataSourceTreeBuilder<TBuilder>> {
    return new SmzNestedGroupTreeBuilder<SmzNestedDataSourceTreeBuilder<TBuilder>>(this.that, this.nestedConfigRef, label);
  }

  public setIcon(icon: string): SmzNestedDataSourceTreeBuilder<TBuilder> {
    this.nestedConfigRef.nodeOverridesConfig.nodeOverrides.icon = icon;
    return this.that;
  }

  public setType(type: string): SmzNestedDataSourceTreeBuilder<TBuilder> {
    this.nestedConfigRef.type = type;
    return this.that;
  }

  public setDataAsSimpleNamedEntity(): SmzNestedDataSourceTreeBuilder<TBuilder> {
    this.nestedConfigRef.dataType = 'simpleNamedEntity';
    return this.that;
  }

  public disableSelection(): SmzNestedDataSourceTreeBuilder<TBuilder> {
    this.nestedConfigRef.nodeOverridesConfig.nodeOverrides.selectable = false;
    return this.that;
  }

  public conditionalSelection(callback: (item: unknown) => boolean): SmzNestedDataSourceTreeBuilder<TBuilder> {
    this.nestedConfigRef.nodeOverridesConfig.conditionalSelection = callback;
    return this.that;
  }

  public get dataSource(): SmzDataSourceTreeBuilder<TBuilder> {

    if (this.nestedConfigRef !== null && this.nestedConfigRef !== undefined) {
      this.contentRef.dataTransform = (items: unknown[]): ReturnType<typeof createTreeFromNestedData> => createTreeFromNestedData(items, this.nestedConfigRef);
    }

    return this.dataSourceBuilderRef;
  }

}

export class SmzNestedChildTreeBuilder<TBuilder> extends SmzBuilderUtilities<SmzNestedChildTreeBuilder<TBuilder>> {
  protected override that = this;
  constructor(private builderRef: TBuilder, private nestedConfigRef: SmzTreeNestedData) {
    super();
  }

  public addChild(key: string): SmzNestedChildTreeBuilder<SmzNestedChildTreeBuilder<TBuilder>> {

    const child: SmzTreeNestedData = {
      key,
      type: key,
      labelKey: 'name',
      valueKey: 'id',
      nodeOverridesConfig: {
        nodeOverrides: {},
        conditionalSelection: (): undefined => undefined
      },
      group: {
        makeChildrenAsGroup: false,
        label: null,
        key: null,
        type: null,
        nodeOverridesConfig: {
          nodeOverrides: {},
          conditionalSelection: (): undefined => undefined
        },
      },
      dataType: 'same',
      children: []
    };

    this.nestedConfigRef.children.push(child);

    return new SmzNestedChildTreeBuilder<SmzNestedChildTreeBuilder<TBuilder>>(this.that, child);
  }

  public makeAsGroup(label: string): SmzNestedGroupTreeBuilder<SmzNestedChildTreeBuilder<TBuilder>> {
    return new SmzNestedGroupTreeBuilder<SmzNestedChildTreeBuilder<TBuilder>>(this.that, this.nestedConfigRef, label);
  }

  public setDataAsSimpleNamedEntity(): SmzNestedChildTreeBuilder<TBuilder> {
    this.nestedConfigRef.dataType = 'simpleNamedEntity';
    return this.that;
  }

  public removeParentPropertiesFromData(): SmzNestedChildTreeBuilder<TBuilder> {
    this.nestedConfigRef.dataType = 'clean';
    return this.that;
  }

  public setIcon(icon: string): SmzNestedChildTreeBuilder<TBuilder> {
    this.nestedConfigRef.nodeOverridesConfig.nodeOverrides.icon = icon;
    return this.that;
  }

  public setType(type: string): SmzNestedChildTreeBuilder<TBuilder> {
    this.nestedConfigRef.type = type;
    return this.that;
  }

  public disableSelection(): SmzNestedChildTreeBuilder<TBuilder> {
    this.nestedConfigRef.nodeOverridesConfig.nodeOverrides.selectable = false;
    return this.that;
  }

  public conditionalSelection(callback: (item: unknown) => boolean): SmzNestedChildTreeBuilder<TBuilder> {
    this.nestedConfigRef.nodeOverridesConfig.conditionalSelection = callback;
    return this.that;
  }

  public get back(): TBuilder {
    return this.builderRef;
  }

}

export class SmzNestedGroupTreeBuilder<TBuilder> extends SmzBuilderUtilities<SmzNestedGroupTreeBuilder<TBuilder>> {
  protected override that = this;
  constructor(private builderRef: TBuilder, private nestedConfigRef: SmzTreeNestedData, private label: string) {
    super();

    nestedConfigRef.group.makeChildrenAsGroup = true;
    this.nestedConfigRef.group.label = label;
  }

  public setKey(key: string): SmzNestedGroupTreeBuilder<TBuilder> {
    this.nestedConfigRef.group.key = key;
    return this.that;
  }

  public setType(type: string): SmzNestedGroupTreeBuilder<TBuilder> {
    this.nestedConfigRef.group.type = type;
    return this.that;
  }

  public setIcon(icon: string): SmzNestedGroupTreeBuilder<TBuilder> {
    this.nestedConfigRef.group.nodeOverridesConfig.nodeOverrides.icon = icon;
    return this.that;
  }

  public setDataAsSimpleNamedEntity(): SmzNestedGroupTreeBuilder<TBuilder> {
    this.nestedConfigRef.dataType = 'simpleNamedEntity';
    return this.that;
  }

  public disableSelection(): SmzNestedGroupTreeBuilder<TBuilder> {
    this.nestedConfigRef.group.nodeOverridesConfig.nodeOverrides.selectable = false;
    return this.that;
  }

  public conditionalSelection(callback: (item: unknown) => boolean): SmzNestedGroupTreeBuilder<TBuilder> {
    this.nestedConfigRef.group.nodeOverridesConfig.conditionalSelection = callback;
    return this.that;
  }

  public get child(): TBuilder {
    return this.builderRef;
  }

}