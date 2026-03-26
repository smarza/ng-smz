import type { UiSpecificationValidationIssue } from '@ngx-smz/ui-spec';

import { isSupportedUiRenderKind } from './supported-ui-render-kinds';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function pushUnsupportedKindIssue(
  issues: UiSpecificationValidationIssue[],
  elementType: string,
  nodeId: string | undefined,
): void {
  issues.push({
    code: 'UNSUPPORTED_ELEMENT_KIND',
    message: `Element kind "${elementType}" is not supported by the renderer catalog.`,
    nodeId,
  });
}

function collectFromFlatElements(spec: Record<string, unknown>): UiSpecificationValidationIssue[] {
  const issues: UiSpecificationValidationIssue[] = [];
  const elements = spec['elements'];

  if (!isPlainObject(elements)) {
    return issues;
  }

  for (const elementId of Object.keys(elements)) {
    const element = elements[elementId];

    if (!isPlainObject(element)) {
      continue;
    }

    const elementType = element['type'];

    if (typeof elementType !== 'string' || elementType === '') {
      continue;
    }

    if (!isSupportedUiRenderKind(elementType)) {
      pushUnsupportedKindIssue(issues, elementType, elementId);
    }
  }

  return issues;
}

function visitNestedNode(node: Record<string, unknown>, issues: UiSpecificationValidationIssue[]): void {
  const elementType = node['type'];

  if (typeof elementType === 'string' && elementType !== '') {
    if (!isSupportedUiRenderKind(elementType)) {
      const nodeId = typeof node['id'] === 'string' ? node['id'] : undefined;

      pushUnsupportedKindIssue(issues, elementType, nodeId);
    }
  }

  const children = node['children'];

  if (!Array.isArray(children)) {
    return;
  }

  for (const child of children) {
    if (isPlainObject(child)) {
      visitNestedNode(child, issues);
    }
  }
}

function collectFromNestedRoot(root: Record<string, unknown>): UiSpecificationValidationIssue[] {
  const issues: UiSpecificationValidationIssue[] = [];

  visitNestedNode(root, issues);

  return issues;
}

/**
 * Collects catalog issues for kinds not implemented in `@ngx-smz/ui-spec-host` (**FR-014**).
 * Call only after {@link validateUiSpecification} succeeds.
 */
export function collectUnsupportedCatalogKindIssues(normalizedSpecification: unknown): UiSpecificationValidationIssue[] {
  if (!isPlainObject(normalizedSpecification)) {
    return [];
  }

  const root = normalizedSpecification['root'];

  if (typeof root === 'string') {
    return collectFromFlatElements(normalizedSpecification);
  }

  if (isPlainObject(root)) {
    return collectFromNestedRoot(root);
  }

  return [];
}
