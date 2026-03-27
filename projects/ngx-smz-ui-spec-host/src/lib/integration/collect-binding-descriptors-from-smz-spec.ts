import type { JsonRenderTreeNode } from '@ngx-smz/ui-spec-render';

import type { UiRenderStateBindingDescriptor } from './ui-render-state-binding.types';

const FIELD_TYPES: ReadonlySet<string> = new Set(['Input', 'Checkbox']);

function readFormId(node: JsonRenderTreeNode): string | undefined {
  const raw = node.props?.['formId'];

  if (typeof raw !== 'string' || raw === '') {
    return undefined;
  }

  return raw;
}

function collectFromFormSubtree(formNode: JsonRenderTreeNode, collected: UiRenderStateBindingDescriptor[]): void {
  const formId = readFormId(formNode);

  if (formId === undefined) {
    return;
  }

  for (const child of formNode.children ?? []) {
    if (!FIELD_TYPES.has(child.type)) {
      continue;
    }

    const path = child.props?.['bindingStatePath'];

    if (typeof path !== 'string' || path === '') {
      continue;
    }

    const name = child.props?.['name'];

    if (typeof name !== 'string' || name === '') {
      continue;
    }

    collected.push({
      formId,
      controlName: name,
      statePath: path,
    });
  }
}

function walk(node: JsonRenderTreeNode, collected: UiRenderStateBindingDescriptor[]): void {
  if (node.type === 'Form') {
    collectFromFormSubtree(node, collected);
  }

  for (const child of node.children ?? []) {
    walk(child, collected);
  }
}

/**
 * Collects `{ "$bindState": ... }` targets carried on field props as `bindingStatePath` after nested protocol
 * normalization.
 */
export function collectBindingDescriptorsFromSmzRoot(root: JsonRenderTreeNode): UiRenderStateBindingDescriptor[] {
  const collected: UiRenderStateBindingDescriptor[] = [];

  walk(root, collected);

  return collected;
}
