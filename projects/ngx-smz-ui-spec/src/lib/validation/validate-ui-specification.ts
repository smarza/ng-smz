import type { UiSpecificationValidationIssue } from '../types/ui-specification-validation-issue';

import {
  collectFormIdsFromFlatElements,
  collectFormIdsFromNestedNodes,
  type ProtocolNestedElementNode,
  validateOptionalDocumentState,
  validateProtocolFieldsOnFlatElement,
  validateProtocolFieldsOnNestedNode,
} from './validate-json-render-protocol';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function collectNestedNodesDepthFirst(node: unknown, out: ProtocolNestedElementNode[]): void {
  if (!isPlainObject(node)) {
    throw new Error('Invalid node');
  }

  out.push(node as unknown as ProtocolNestedElementNode);

  const children = node['children'];

  if (children === undefined) {
    return;
  }

  if (!Array.isArray(children)) {
    throw new Error('Invalid children');
  }

  for (const child of children) {
    collectNestedNodesDepthFirst(child, out);
  }
}

function validateNestedSpecification(root: Record<string, unknown>): UiSpecificationValidationIssue[] {
  const issues: UiSpecificationValidationIssue[] = [];
  const flat: ProtocolNestedElementNode[] = [];

  try {
    collectNestedNodesDepthFirst(root, flat);
  }
  catch {
    return [
      {
        code: 'INVALID_SPEC_SHAPE',
        message: 'Specification tree could not be traversed (invalid children structure).',
      },
    ];
  }

  const seenIds = new Map<string, string>();

  for (const node of flat) {
    if (typeof node.id !== 'string' || node.id === '') {
      issues.push({
        code: 'MISSING_NODE_ID',
        message: 'Every node must have a non-empty string id.',
      });

      continue;
    }

    if (seenIds.has(node.id)) {
      issues.push({
        code: 'DUPLICATE_NODE_ID',
        message: `Duplicate node id "${node.id}".`,
        nodeId: node.id,
      });
    }
    else {
      seenIds.set(node.id, node.id);
    }

    if (typeof node.type !== 'string' || node.type === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: 'Every node must have a non-empty string type.',
        nodeId: node.id,
      });
    }

    if (node.props !== undefined && !isPlainObject(node.props)) {
      issues.push({
        code: 'INVALID_SPEC_SHAPE',
        message: 'Node props, when present, must be a plain object.',
        nodeId: node.id,
      });
    }

    if (node.children !== undefined && !Array.isArray(node.children)) {
      issues.push({
        code: 'INVALID_SPEC_SHAPE',
        message: 'Node children, when present, must be an array.',
        nodeId: node.id,
      });
    }
  }

  const formIds = collectFormIdsFromNestedNodes(flat);

  for (const node of flat) {
    if (typeof node.id !== 'string' || node.id === '') {
      continue;
    }

    if (typeof node.type !== 'string' || node.type === '') {
      continue;
    }

    validateProtocolFieldsOnNestedNode(node, formIds, issues);
  }

  return issues;
}

function validateFlatSpecification(spec: Record<string, unknown>): UiSpecificationValidationIssue[] {
  const issues: UiSpecificationValidationIssue[] = [];
  const rootId = spec['root'];

  if (typeof rootId !== 'string' || rootId === '') {
    issues.push({
      code: 'INVALID_SPEC_SHAPE',
      message: 'Flat specification root must be a non-empty string element id.',
    });

    return issues;
  }

  const elements = spec['elements'];

  if (!isPlainObject(elements)) {
    issues.push({
      code: 'INVALID_SPEC_SHAPE',
      message: 'Flat specification must include an elements object when root is a string id.',
    });

    return issues;
  }

  const elementsMap = elements;

  if (!(rootId in elementsMap)) {
    issues.push({
      code: 'MISSING_ROOT',
      message: `Root element id "${rootId}" is not present in elements.`,
    });

    return issues;
  }

  const seen = new Set<string>();

  function visitElementId(elementId: string): void {
    if (seen.has(elementId)) {
      return;
    }

    seen.add(elementId);

    const element = elementsMap[elementId];

    if (!isPlainObject(element)) {
      issues.push({
        code: 'INVALID_SPEC_SHAPE',
        message: `Element "${elementId}" must be an object.`,
        nodeId: elementId,
      });

      return;
    }

    if (typeof element['type'] !== 'string' || element['type'] === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: `Element "${elementId}" must include a non-empty string type.`,
        nodeId: elementId,
      });
    }

    if (element['props'] !== undefined && !isPlainObject(element['props'])) {
      issues.push({
        code: 'INVALID_SPEC_SHAPE',
        message: `Element "${elementId}" props, when present, must be a plain object.`,
        nodeId: elementId,
      });
    }

    const children = element['children'];

    if (children === undefined) {
      return;
    }

    if (!Array.isArray(children)) {
      issues.push({
        code: 'INVALID_SPEC_SHAPE',
        message: `Element "${elementId}" children must be an array of child element ids.`,
        nodeId: elementId,
      });

      return;
    }

    for (const childId of children) {
      if (typeof childId !== 'string' || childId === '') {
        issues.push({
          code: 'INVALID_SPEC_SHAPE',
          message: `Element "${elementId}" lists an invalid child id.`,
          nodeId: elementId,
        });

        continue;
      }

      if (!(childId in elementsMap)) {
        issues.push({
          code: 'INVALID_SPEC_SHAPE',
          message: `Element "${elementId}" references unknown child id "${childId}".`,
          nodeId: elementId,
        });

        continue;
      }

      visitElementId(childId);
    }
  }

  visitElementId(rootId);

  const formIds = collectFormIdsFromFlatElements(elementsMap);

  for (const elementId of Object.keys(elementsMap)) {
    const element = elementsMap[elementId];

    if (!isPlainObject(element)) {
      continue;
    }

    validateProtocolFieldsOnFlatElement(element, elementId, formIds, issues);
  }

  return issues;
}

/**
 * Structural and protocol validation for json-render-shaped UI specifications (**FR-013**): nested roots,
 * flat `root` + `elements`, expressions in props, repeat/visible/watch, and submit/form references.
 */
export function validateUiSpecification(spec: unknown): UiSpecificationValidationIssue[] {
  if (!isPlainObject(spec)) {
    return [
      {
        code: 'INVALID_SPEC_SHAPE',
        message: 'Specification must be a non-null object.',
      },
    ];
  }

  const issues: UiSpecificationValidationIssue[] = [];

  if (typeof spec['version'] !== 'string' || spec['version'] === '') {
    issues.push({
      code: 'MISSING_VERSION',
      message: 'Specification must include a non-empty string version.',
    });
  }

  if (spec['root'] === undefined || spec['root'] === null) {
    issues.push({
      code: 'MISSING_ROOT',
      message: 'Specification must include a root entry.',
    });

    return issues;
  }

  if (spec['state'] !== undefined) {
    validateOptionalDocumentState(spec['state'], issues);
  }

  const rootValue = spec['root'];

  if (typeof rootValue === 'string') {
    issues.push(...validateFlatSpecification(spec));

    return issues;
  }

  if (isPlainObject(rootValue)) {
    issues.push(...validateNestedSpecification(rootValue));

    return issues;
  }

  issues.push({
    code: 'INVALID_SPEC_SHAPE',
    message: 'Specification root must be a string element id or an element object.',
  });

  return issues;
}
