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

/**
 * Collects catalog issues for kinds not implemented in `@ngx-smz/ui-spec-host` (**FR-014**).
 * Call only after {@link validateUiSpecification} succeeds on a **canonical** flat document.
 */
export function collectUnsupportedCatalogKindIssues(normalizedSpecification: unknown): UiSpecificationValidationIssue[] {
  if (!isPlainObject(normalizedSpecification)) {
    return [];
  }

  const root = normalizedSpecification['root'];

  if (typeof root !== 'string') {
    return [];
  }

  return collectFromFlatElements(normalizedSpecification);
}
