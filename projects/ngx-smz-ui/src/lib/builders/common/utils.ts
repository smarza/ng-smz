import { cloneDeep } from 'lodash-es';
import groupBy from 'lodash-es/groupBy';
import mapValues from 'lodash-es/mapValues';

const cloneDeepTyped = cloneDeep as <T>(value: T) => T;
const groupByTyped = groupBy as <T>(collection: T[], iteratee: (item: T) => string) => Record<string, T[]>;
const mapValuesTyped = mapValues as <T, U>(object: Record<string, T>, callback: (value: T) => U) => Record<string, U>;
import { TreeNode } from 'primeng/api';
import { SimpleEntity, SimpleNamedEntity, SimpleParentEntity } from '../../common/models/simple-named-entity';
import { SmzTreeNode } from '../../modules/smz-trees/models/tree-node';
import { SmzTreeGroupData, SmzTreeGroupNodeConfig, SmzTreeNestedData, SmzTreeOverridesConfig } from '../../modules/smz-trees/models/tree-state';
import { FormGroupConfig } from '../smz-dialogs/dialog-input-conversion';
import { cloneAndRemoveProperties, toSimpleNamedEntity } from '../../common/utils/utils';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';

/*
    Checks if a string is null, undefined or empty
*/
export function isEmpty(str: string): boolean {
  return (!str || 0 === str.length);
}

function fixStringDate(originalDate: string): Date {
  const epochDate = Date.parse(originalDate);
  return new Date(epochDate);
}

function fixEpochDate(epochData: number): Date {
  if (epochData > 99999999999) { // timestamp miliseconds
    return new Date(epochData);
  }
  else { // timestamp seconds
    return new Date(epochData * 1000);
  }
}

export function fixDate(date: FormGroupConfig): Date {
  if (date == null) return null;

  if (typeof date === 'string') {
    return fixStringDate(date);
  }
  else if (typeof date === 'number') {
    return fixEpochDate(date);
  }
  else {
    throw new Error('fixDate(): unsuported date format.');
  }
}

export function groupTreeNode(items: unknown[], endNode: SmzTreeGroupNodeConfig, group: SmzTreeGroupData): SmzTreeNode<unknown>[] {

  const result: SmzTreeNode<unknown>[] = [];

  if (group == null) {

    items.forEach((item: unknown) => {
      const node: SmzTreeNode<unknown> = {
        ...group.nodeOverrides,
        type: group.type,
        label:  SmzObjectUtils.resolveFieldData(item, endNode.labelProperty) as string,
        key: SmzObjectUtils.resolveFieldData(item, endNode.keyPropertyValue) as string,
        data:  item,
        children: [],
      };

      result.push(node);
    });

    return result;

  }

  const grouped = groupByTyped(items, (i: unknown) => SmzObjectUtils.resolveFieldData(i, group.keyPropertyValue) as string);

  mapValuesTyped(grouped, (uniques: unknown[]) => {
    const unique = cloneDeepTyped(uniques[0]) as Record<string, unknown>;

    const node: SmzTreeNode<unknown> = {
      ...group.nodeOverrides,
      type: group.type,
      label: SmzObjectUtils.resolveFieldData(unique, group.labelProperty) as string,
      key:  SmzObjectUtils.resolveFieldData(unique, group.keyPropertyValue) as string,
      data:  SmzObjectUtils.resolveFieldData(unique, group.keyPropertyData) as unknown,
      children: group.group != null ?
        groupTreeNode(uniques, endNode, group.group) :
        uniques.map((x: unknown) => ({
          ...endNode.nodeOverrides,
          type: endNode.type,
          label:  SmzObjectUtils.resolveFieldData(x, endNode.labelProperty) as string,
          key: SmzObjectUtils.resolveFieldData(x, endNode.keyPropertyValue) as string,
          data: x,
          children: null
        })),
    };

    result.push(node);
  });

  // console.log('result', result);

  return result;
}

export function createTreeFromNestedData<T = unknown>(data: T[], config: SmzTreeNestedData): SmzTreeNode<SimpleNamedEntity>[] {

  function createTreeNodes(items: T[], nodeConfig: SmzTreeNestedData): SmzTreeNode<SimpleNamedEntity>[] {
    if (items == null || nodeConfig == null) {
      return [];
    }

    return items.map((item: T) => {

      if (nodeConfig.children == null) {
        // console.warn(nodeConfig);
        throw new Error('createTreeFromNestedData(): You cannot provide an children null.');
      }

      const children: TreeNode<SimpleNamedEntity>[] = [];

      nodeConfig.children.forEach(child => {

        if (child.group.makeChildrenAsGroup) {
          const childKey = SmzObjectUtils.resolveFieldData(item, child.group.key) as string;

          const childData = createTreeData(item, child, nodeConfig);

          children.push({
            ...transformNodeOverride(child.group.nodeOverridesConfig, childData),
            label: child.group.label,
            key: childKey,
            data: childData as SimpleNamedEntity,
            type: child.group.type,
            children: createTreeNodes((SmzObjectUtils.resolveFieldData(item, child.key) as T[] | null) || [], child),
          } as TreeNode<SimpleNamedEntity>);
        }
        else {
          children.push(...createTreeNodes((SmzObjectUtils.resolveFieldData(item, child.key) as T[] | null) || [], child));
        }

      });

      const label = SmzObjectUtils.resolveFieldData(item, nodeConfig.labelKey) as string;
      const key = SmzObjectUtils.resolveFieldData(item, nodeConfig.valueKey) as string;

      const nodeData = createTreeData(item, nodeConfig, nodeConfig);

      return {
        ...transformNodeOverride(nodeConfig.nodeOverridesConfig, nodeData),
        label,
        key,
        data: nodeData as SimpleNamedEntity,
        type: nodeConfig.type,
        children,
      };

    });
  }

  const treeNodes = createTreeNodes(data, config);

  return treeNodes;

}

function transformNodeOverride(config: SmzTreeOverridesConfig, item: unknown): Partial<TreeNode<unknown>> {

  return {
    selectable: config.conditionalSelection(item),
    ...config.nodeOverrides,
  };

}

function createTreeData(item: unknown, nodeConfig: SmzTreeNestedData, parentConfig: SmzTreeNestedData): SimpleNamedEntity | Record<string, unknown> {

  switch (nodeConfig.dataType) {
  case 'simpleNamedEntity':
    return toSimpleNamedEntity(item as Record<string, unknown>, nodeConfig.group.key, nodeConfig.group.label);

  case 'same':
    return item as Record<string, unknown>;

  case 'clean':
    return cloneAndRemoveProperties(item as Record<string, unknown>, parentConfig.children.map(x => x.key));

  default:
    return item as Record<string, unknown>;
  }
}

export function groupSimpleParentEntity<TInput extends { parentId: TResponse, data: SimpleEntity<TResponse> }, TResponse>(items: TInput[]): SimpleParentEntity<TResponse>[] {

  const keyPropertyValue = 'parentId';
  const result: SimpleParentEntity<TResponse>[] = [];

  const grouped = groupByTyped(items, (i: TInput) => SmzObjectUtils.resolveFieldData(i, keyPropertyValue) as string);

  mapValuesTyped(grouped, (uniques: TInput[]) => {
    const unique = cloneDeepTyped(uniques[0]) as TInput;

    const item: SimpleParentEntity<TResponse> = {
      parentId: unique.parentId,
      data: uniques.map((x: TInput) => x.data)
    };

    result.push(item);
  });

  // console.log('result', result);

  return result;
}

export function arrayToTreeNodeWithRoot(items: unknown[], endNode: SmzTreeGroupNodeConfig, rootName: string, overrides: Partial<TreeNode<unknown>> = {}): SmzTreeNode<unknown>[] {

  const rootNode: { type: string; label: string; key: string; data: null; children: SmzTreeNode<unknown>[] } = {
    ...overrides,
    type: 'root',
    label:  rootName,
    key: 'root',
    data:  null,
    children: [],
  };

  const result: SmzTreeNode<unknown>[] = [rootNode];

  items.forEach((item: unknown) => {
    const node: SmzTreeNode<unknown> = {
      ...endNode.nodeOverrides,
      type: endNode.type,
      label:  SmzObjectUtils.resolveFieldData(item, endNode.labelProperty) as string,
      key: SmzObjectUtils.resolveFieldData(item, endNode.keyPropertyValue) as string,
      data:  item,
      children: null,
    };

    rootNode.children.push(node);
  });

  return result;
}

export function arrayToTreeNode(items: unknown[], endNode: SmzTreeGroupNodeConfig): SmzTreeNode<unknown>[] {

  const result: SmzTreeNode<unknown>[] = [];

  items.forEach((item: unknown) => {
    const node: SmzTreeNode<unknown> = {
      ...endNode.nodeOverrides,
      type: endNode.type,
      label:  SmzObjectUtils.resolveFieldData(item, endNode.labelProperty) as string,
      key: SmzObjectUtils.resolveFieldData(item, endNode.keyPropertyValue) as string,
      data:  item,
      children: null,
    };

    result.push(node);
  });

  return result;
}