import type { ActionCatalogDefinition } from '../catalog/action-catalog.types';
import { isJsonRenderProtocolElementKind } from '../catalog/json-render-protocol-element-kinds';

import type { UiSpecificationValidationIssue } from '../types/ui-specification-validation-issue';

import {
  collectFormIdsFromFlatElements,
  validateOptionalDocumentState,
  validateProtocolFieldsOnFlatElement,
} from './validate-json-render-protocol';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateFlatSpecification(
  spec: Record<string, unknown>,
  catalog: ActionCatalogDefinition | undefined,
): UiSpecificationValidationIssue[] {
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
    else if (!isJsonRenderProtocolElementKind(element['type'])) {
      issues.push({
        code: 'UNSUPPORTED_ELEMENT_KIND',
        message: `Element "${elementId}" type "${element['type']}" is not a valid json-render protocol element kind.`,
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

    validateProtocolFieldsOnFlatElement(element, elementId, formIds, issues, catalog);
  }

  return issues;
}

/**
 * Optional **versioned catalog** for **UNKNOWN_ACTION**, **ACTION_PARAMS**, and **UNKNOWN_CATALOG_KIND** checks.
 */
export interface ValidateUiSpecificationOptions {
  readonly catalog?: ActionCatalogDefinition;
}

/**
 * Structural and protocol validation for **canonical** json-render documents (string `root` + flat `elements`).
 */
export function validateUiSpecification(
  spec: unknown,
  options?: ValidateUiSpecificationOptions,
): UiSpecificationValidationIssue[] {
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

  if (typeof rootValue !== 'string' || rootValue === '') {
    issues.push({
      code: 'INVALID_SPEC_SHAPE',
      message: 'Specification root must be a non-empty string element id (canonical json-render protocol).',
    });

    return issues;
  }

  issues.push(...validateFlatSpecification(spec, options?.catalog));

  return issues;
}
