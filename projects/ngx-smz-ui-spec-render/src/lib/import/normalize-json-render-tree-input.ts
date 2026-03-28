import type { JsonRenderProtocolElementKind } from '../catalog/json-render-protocol-element-kinds';
import type { JsonRenderTreeNode, JsonRenderTreeSpec } from '../types/json-render-spec.types';
import { flatElementsMapToNestedProtocolNode, mapNestedProtocolNodeToRenderTreeNode } from '../protocol/build-protocol-render-tree';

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

function isJsonRenderTreeSpec(value: unknown): value is JsonRenderTreeSpec {
  if (!isPlainObject(value)) {
    return false;
  }

  if (typeof value['version'] !== 'string') {
    return false;
  }

  const root = value['root'];

  if (!isPlainObject(root)) {
    return false;
  }

  if (typeof root['id'] !== 'string' || typeof root['type'] !== 'string') {
    return false;
  }

  return true;
}

/**
 * Malformed flat documents (missing root entry or invalid root element) are passed through so downstream
 * validation can surface issues; runtime shape may not match {@link JsonRenderTreeSpec}.
 */
function malformedFlatPassThrough(input: Record<string, unknown>): JsonRenderTreeSpec {
  return input as unknown as JsonRenderTreeSpec;
}

function mapLegacySmzFlatElementTypeToProtocolKind(
  rawType: string,
  element: Record<string, unknown>,
): { kind: JsonRenderProtocolElementKind; mergedProps?: Record<string, unknown> } {
  const baseProps = isPlainObject(element['props']) ? { ...(element['props'] as Record<string, unknown>) } : {};

  switch (rawType) {
  case 'smz.page': {
    return { kind: 'Page', mergedProps: baseProps };
  }
  case 'smz.centered-container': {
    return { kind: 'CenteredContainer', mergedProps: baseProps };
  }
  case 'smz.stack': {
    return { kind: 'Stack', mergedProps: baseProps };
  }
  case 'smz.row': {
    return { kind: 'Row', mergedProps: baseProps };
  }
  case 'smz.card': {
    return { kind: 'Card', mergedProps: baseProps };
  }
  case 'smz.heading': {
    return { kind: 'Heading', mergedProps: baseProps };
  }
  case 'smz.text': {
    return { kind: 'Text', mergedProps: baseProps };
  }
  case 'smz.tag': {
    return { kind: 'Tag', mergedProps: baseProps };
  }
  case 'smz.form': {
    return { kind: 'Form', mergedProps: baseProps };
  }
  case 'smz.field.email': {
    return { kind: 'Input', mergedProps: { ...baseProps, type: 'email' } };
  }
  case 'smz.field.password': {
    return { kind: 'Input', mergedProps: { ...baseProps, type: 'password' } };
  }
  case 'smz.field.checkbox': {
    return { kind: 'Checkbox', mergedProps: baseProps };
  }
  case 'smz.button': {
    return { kind: 'Button', mergedProps: baseProps };
  }
  case 'smz.link': {
    return { kind: 'Link', mergedProps: baseProps };
  }
  default: {
    throw new Error(`Unsupported legacy flat element type "${rawType}".`);
  }
  }
}

/**
 * Converts a validated flat document whose `elements` use legacy `smz.*` catalog types into a nested
 * {@link JsonRenderTreeSpec} tree with **protocol** `type` strings.
 *
 * Use this only for **explicit migration** of stored documents. The default {@link normalizeJsonRenderTreeInput}
 * accepts **protocol** flat documents only; it does not auto-convert `smz.*` types.
 */
export function migrateLegacySmzFlatSpecification(raw: Record<string, unknown>): JsonRenderTreeSpec {
  const rootId = raw['root'] as string;
  const elements = raw['elements'] as Record<string, Record<string, unknown>>;

  function buildNode(id: string): JsonRenderTreeNode {
    const el = elements[id];

    if (!isPlainObject(el) || typeof el['type'] !== 'string') {
      return {
        id,
        type: 'Text',
        props: {
          text: `Missing element "${id}".`,
        },
      };
    }

    const rawType = el['type'];
    const mapped = mapLegacySmzFlatElementTypeToProtocolKind(rawType, el);
    const props =
      mapped.mergedProps !== undefined && Object.keys(mapped.mergedProps).length > 0 ? mapped.mergedProps : undefined;
    const childIds = Array.isArray(el['children'])
      ? el['children'].filter((child): child is string => typeof child === 'string')
      : [];
    const children = childIds.map(buildNode);

    return {
      id,
      type: mapped.kind,
      ...(props !== undefined ? { props } : {}),
      ...(children.length > 0 ? { children } : {}),
    };
  }

  return {
    version: typeof raw['version'] === 'string' ? raw['version'] : '0.0.0',
    root: buildNode(rootId),
  };
}

/**
 * Normalizes a **canonical** flat json-render document (`root` id + `elements` map with **protocol** `type`
 * strings) to the nested internal {@link JsonRenderTreeSpec} used by the renderer.
 *
 * Legacy `smz.*` element types are **not** accepted; use {@link migrateLegacySmzFlatSpecification} for
 * one-off migration of old documents.
 */
export function normalizeJsonRenderTreeInput(input: unknown): JsonRenderTreeSpec {
  if (!isPlainObject(input)) {
    throw new Error('normalizeJsonRenderTreeInput: expected a plain object specification.');
  }

  if (isJsonRenderElementsDocument(input)) {
    const elements = input['elements'] as Record<string, Record<string, unknown>>;
    const rootId = input['root'] as string;
    const rootEl = elements[rootId];

    if (!isPlainObject(rootEl) || typeof rootEl['type'] !== 'string') {
      return malformedFlatPassThrough(input);
    }

    if (rootEl['type'].startsWith('smz.')) {
      throw new Error(
        'Legacy smz.* flat element types are not accepted by normalizeJsonRenderTreeInput. ' +
          'Convert the document to json-render protocol types, or call migrateLegacySmzFlatSpecification(...) for one-off migration.',
      );
    }

    const nested = flatElementsMapToNestedProtocolNode(rootId, elements);

    return {
      version: typeof input['version'] === 'string' ? input['version'] : '0.0.0',
      root: mapNestedProtocolNodeToRenderTreeNode(nested, input['state']),
    };
  }

  if (isJsonRenderTreeSpec(input)) {
    return input;
  }

  throw new Error('normalizeJsonRenderTreeInput: unsupported specification shape.');
}
