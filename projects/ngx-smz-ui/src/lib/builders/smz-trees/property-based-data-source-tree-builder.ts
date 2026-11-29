/* eslint-disable @typescript-eslint/no-unsafe-assignment -- dynamic property access on unknown item (createTreeFromPropertyBasedConfig, buildNode) */
import { SmzTreeSourceTransform } from '../../modules/smz-trees/models/tree-state';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzDataSourceTreeBuilder } from './data-source-tree-builder';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

export class SmzPropertyBasedDataSourceTreeBuilder<TBuilder> extends SmzBuilderUtilities<SmzPropertyBasedDataSourceTreeBuilder<TBuilder>> {
  protected override that = this;
  private configRef: SmzTreePropertyBasedConfig = {
    labelProperty: 'name',
    keyProperty: 'id',
    includeData: false,
    nodes: [{ property: null, type: 'root', getTypeCallback: null }]
  };
  constructor(private contentRef: SmzTreeSourceTransform, private dataSourceBuilderRef: SmzDataSourceTreeBuilder<TBuilder>) {
    super();
  }

  public addRootRelation(type: string): SmzPropertyBasedDataSourceTreeBuilder<TBuilder> {
    this.configRef.nodes.find(x => x.property === null).type = type;
    return this.that;
  }

  public setLabelProperty(property: string): SmzPropertyBasedDataSourceTreeBuilder<TBuilder> {
    this.configRef.labelProperty = property;
    return this.that;
  }

  public setKeyProperty(property: string): SmzPropertyBasedDataSourceTreeBuilder<TBuilder> {
    this.configRef.keyProperty = property;
    return this.that;
  }

  public includeData(): SmzPropertyBasedDataSourceTreeBuilder<TBuilder> {
    this.configRef.includeData = true;
    return this.that;
  }

  public addRelation(property: string, type: string): SmzPropertyBasedDataSourceTreeBuilder<TBuilder> {

    if (this.configRef.nodes.some(x => x.property === property)) {
      throw Error('You can\'t call addRelation for a property already with relation set.');
    }

    this.configRef.nodes.push({ property, type, getTypeCallback: null });
    return this.that;
  }

  public addConditionalRootRelation<TNodeData>(getTypeCallback: (node: TNodeData) => string): SmzPropertyBasedDataSourceTreeBuilder<TBuilder> {

    const rootConfig = this.configRef.nodes.find(x => x.property === null);

    if (rootConfig.getTypeCallback !== null && getTypeCallback !== undefined) {
      throw Error('You can\'t apply a Conditional Relation more than once to the Root Node.');
    }

    rootConfig.type = null;
    rootConfig.getTypeCallback = getTypeCallback;

    return this.that;
  }

  public addConditionalRelation<TNodeData>(property: string, getTypeCallback: (node: TNodeData) => string, alsoApplyToRoot: boolean = false): SmzPropertyBasedDataSourceTreeBuilder<TBuilder> {

    if (this.configRef.nodes.some(x => x.property === property)) {
      throw Error('You can\'t call addConditionalRelation for a property already with relation set.');
    }

    this.configRef.nodes.push({ property, type: null, getTypeCallback });

    if (alsoApplyToRoot) {

      const rootConfig = this.configRef.nodes.find(x => x.property === null);

      if (rootConfig.getTypeCallback !== null && getTypeCallback !== undefined) {
        throw Error('You can\'t apply a Conditional Relation more than once to the Root Node.');
      }

      rootConfig.getTypeCallback = getTypeCallback;

    }

    return this.that;
  }

  public get dataSource(): SmzDataSourceTreeBuilder<TBuilder> {

    if (this.configRef !== null && this.configRef !== undefined) {

      this.contentRef.dataTransform = (options: unknown[]): SmzUiTreeNode[] => {

        // Mapeia cada item do array para um SmzUiTreeNode usando createTreeFromPropertyBasedConfig
        const trees = options.map(item => createTreeFromPropertyBasedConfig(item, this.configRef)).filter(tree => tree !== null);

        return trees.length > 0 ? trees : [];
      };
    }

    return this.dataSourceBuilderRef;
  }

}

function createTreeFromPropertyBasedConfig(item: unknown, config: SmzTreePropertyBasedConfig): SmzUiTreeNode | null {
  if (!item || typeof item !== 'object') return null; // Garante que o item é um objeto

  let rootNode: SmzUiTreeNode = {};

  const rootNodeConfig = config.nodes.find(x => x.property === null);

  if (rootNodeConfig.getTypeCallback !== null && rootNodeConfig.getTypeCallback !== undefined) {
    rootNode = { label: item[config.labelProperty] ?? 'Unknown', type: rootNodeConfig.getTypeCallback(item), key: item[config.keyProperty], data: config.includeData ? item : undefined, children: [] };
  }
  else {
    rootNode = { label: item[config.labelProperty] ?? 'Unknown', type: rootNodeConfig.type, key: item[config.keyProperty], data: config.includeData ? item : undefined, children: [] };
  }

  // Processa cada configuração de nó para adicionar crianças diretamente sem agrupá-las por tipo
  config.nodes
    .filter(x => x.property !== null && x.property !== undefined)
    .forEach(({ property, type, getTypeCallback }) => {
      const propertyValue = item[property];
      if (Array.isArray(propertyValue)) {
        // Para cada item na propriedade, cria um novo nó
        propertyValue.forEach(subItem => {

          let childNode: SmzUiTreeNode | null = null;

          if (getTypeCallback !== null && getTypeCallback !== undefined) {
            childNode = buildNode(subItem, getTypeCallback(subItem), config); // Aqui usamos property ao invés de type para construir o nó
          }
          else if (type !== null && type !== undefined) {
            childNode = buildNode(subItem, type, config); // Aqui usamos property ao invés de type para construir o nó
          }

          if (childNode) {
            rootNode.children?.push(childNode); // Adiciona o nó filho diretamente ao rootNode
          }
        });
      }
    });

  return rootNode;
}

function buildNode(item: unknown, type: string, config: SmzTreePropertyBasedConfig): SmzUiTreeNode | null {
  if (!item || typeof item !== 'object') return null;

  // Cria um novo SmzUiTreeNode sem levar em conta o type, apenas usa a labelProperty para o rótulo
  const node: SmzUiTreeNode = {
    label: item[config.labelProperty] ?? 'Unknown',
    data: config.includeData ? item : undefined,
    type,
    key: item[config.keyProperty] ?? 'Unknown',
    children: [],
  };

  // Verifica se há mais filhos a serem adicionados com base na configuração
  config.nodes
    .filter(x => x.property !== null && x.property !== undefined)
    .forEach(configItem => {
      const items = item[configItem.property];
      if (Array.isArray(items)) {
        items.forEach(subItem => {

          let childNode: SmzUiTreeNode | null = null;

          if (configItem.getTypeCallback !== null && configItem.getTypeCallback !== undefined) {
            childNode = buildNode(subItem, configItem.getTypeCallback(subItem), config);
          }
          else if (configItem.type !== null && configItem.type !== undefined) {
            childNode = buildNode(subItem, configItem.type, config);
          }

          if (childNode) {
            node.children?.push(childNode);
          }
        });
      }
    });

  return node;
}

export interface SmzTreePropertyBasedConfig {
  labelProperty: string;
  keyProperty: string;
  includeData: boolean;
  nodes: {
    property: string;
    type: string;
    getTypeCallback: (node: SmzUiTreeNode) => string
  }[]
}