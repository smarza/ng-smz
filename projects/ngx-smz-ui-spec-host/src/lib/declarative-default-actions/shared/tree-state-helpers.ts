import type { JsonRenderTreeNode } from '@ngx-smz/ui-spec-render';

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function findFormNodeByFormId(root: JsonRenderTreeNode, formId: string): JsonRenderTreeNode | undefined {
  if (root.type === 'Form' && root.props?.['formId'] === formId) {
    return root;
  }

  for (const child of root.children ?? []) {
    const found = findFormNodeByFormId(child, formId);

    if (found !== undefined) {
      return found;
    }
  }

  return undefined;
}

export function findEnclosingFormIdForButton(root: JsonRenderTreeNode, buttonId: string): string | undefined {
  function walk(node: JsonRenderTreeNode, enclosingFormId: string | undefined): string | undefined {
    if (node.id === buttonId) {
      return enclosingFormId;
    }

    const nextFormId =
      node.type === 'Form' && typeof node.props?.['formId'] === 'string' ? node.props['formId'] : enclosingFormId;

    for (const child of node.children ?? []) {
      const found = walk(child, nextFormId);

      if (found !== undefined) {
        return found;
      }
    }

    return undefined;
  }

  return walk(root, undefined);
}

export function readStateAtPath(state: unknown, path: string): unknown {
  const trimmed = path.replace(/^\//, '');
  const parts = trimmed.split('/').filter((part) => part.length > 0);
  let current: unknown = state;

  for (const part of parts) {
    if (!isPlainObject(current)) {
      return undefined;
    }

    current = current[part];
  }

  return current;
}
