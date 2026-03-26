import type { SmzJsonRenderSpec, SmzNode } from '../types/json-render-spec.types';

import { flatElementsMapToNestedProtocolNode, mapNestedSpecificationNodeToSmzNode } from '../protocol/map-protocol-to-smz-tree';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isJsonRenderElementsDocument(input: unknown): boolean {
  if (!isPlainObject(input)) {
    return false;
  }

  if (typeof input['root'] !== 'string' || input['root'] === '') {
    return false;
  }

  return isPlainObject(input['elements']);
}

/**
 * Converts a validated flat document whose `elements` use **`smz.*`** catalog types into the nested internal
 * {@link SmzJsonRenderSpec} tree.
 */
function flatSmzElementsToNestedSmzSpec(raw: Record<string, unknown>): SmzJsonRenderSpec {
  const rootId = raw['root'] as string;
  const elements = raw['elements'] as Record<string, Record<string, unknown>>;

  function buildNode(id: string): SmzNode {
    const el = elements[id];

    if (!isPlainObject(el) || typeof el['type'] !== 'string') {
      return {
        id,
        type: 'smz.text',
        props: {
          text: `Missing element "${id}".`,
        },
      };
    }

    const type = el['type'];
    const props = isPlainObject(el['props']) ? el['props'] : undefined;
    const childIds = Array.isArray(el['children'])
      ? el['children'].filter((child): child is string => typeof child === 'string')
      : [];
    const children = childIds.map(buildNode);

    return {
      id,
      type: type as SmzNode['type'],
      ...(props !== undefined && Object.keys(props).length > 0 ? { props } : {}),
      ...(children.length > 0 ? { children } : {}),
    };
  }

  return {
    version: typeof raw['version'] === 'string' ? raw['version'] : '0.0.0',
    root: buildNode(rootId),
  };
}

/**
 * Normalizes a **canonical** flat json-render document (`root` id + `elements` map) to the nested internal
 * {@link SmzJsonRenderSpec} used by the renderer (**not** a second public interchange format).
 */
export function normalizeSmzJsonRenderSpecInput(input: unknown): SmzJsonRenderSpec {
  if (!isPlainObject(input)) {
    return input as unknown as SmzJsonRenderSpec;
  }

  if (isJsonRenderElementsDocument(input)) {
    const elements = input['elements'] as Record<string, Record<string, unknown>>;
    const rootId = input['root'] as string;
    const rootEl = elements[rootId];

    if (!isPlainObject(rootEl) || typeof rootEl['type'] !== 'string') {
      return input as unknown as SmzJsonRenderSpec;
    }

    if (rootEl['type'].startsWith('smz.')) {
      return flatSmzElementsToNestedSmzSpec(input);
    }

    const nested = flatElementsMapToNestedProtocolNode(rootId, elements);

    return {
      version: typeof input['version'] === 'string' ? input['version'] : '0.0.0',
      root: mapNestedSpecificationNodeToSmzNode(nested, input['state']),
    };
  }

  return input as unknown as SmzJsonRenderSpec;
}
