function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isEveryNestedNodeSmzNative(root: Record<string, unknown>): boolean {
  function visit(node: Record<string, unknown>): boolean {
    const elementType = node['type'];

    if (typeof elementType !== 'string' || !elementType.startsWith('smz.')) {
      return false;
    }

    const children = node['children'];

    if (!Array.isArray(children)) {
      return true;
    }

    for (const child of children) {
      if (!isPlainObject(child)) {
        return false;
      }

      if (!visit(child as Record<string, unknown>)) {
        return false;
      }
    }

    return true;
  }

  return visit(root);
}

export type UiSpecificationDocumentShape = 'flat' | 'native_nested' | 'protocol_nested';

/**
 * Detects whether the document uses flat `elements`, an all-`smz.*` nested tree, or protocol vocabulary.
 */
export function detectUiSpecificationDocumentShape(spec: Record<string, unknown>): UiSpecificationDocumentShape {
  const root = spec['root'];

  if (typeof root === 'string') {
    return 'flat';
  }

  if (isPlainObject(root) && isEveryNestedNodeSmzNative(root)) {
    return 'native_nested';
  }

  return 'protocol_nested';
}
