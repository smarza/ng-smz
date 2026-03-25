import type { UiSpecificationValidationIssue } from '../types/ui-specification-validation-issue';

const MAX_EXPRESSION_DEPTH = 28;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function pushIssue(
  issues: UiSpecificationValidationIssue[],
  code: string,
  message: string,
  nodeId: string | undefined,
): void {
  issues.push({
    code,
    message,
    nodeId,
  });
}

function validateExpressionObject(
  obj: Record<string, unknown>,
  nodeId: string | undefined,
  issues: UiSpecificationValidationIssue[],
  depth: number,
): void {
  if ('$state' in obj) {
    if (typeof obj['$state'] !== 'string') {
      pushIssue(issues, 'INVALID_EXPRESSION', '$state requires a JSON Pointer string.', nodeId);
    }

    for (const [key, value] of Object.entries(obj)) {
      if (key === '$state') {
        continue;
      }

      validateJsonRenderValue(value, nodeId, issues, depth + 1);
    }

    return;
  }

  if ('$bindState' in obj) {
    if (typeof obj['$bindState'] !== 'string' || obj['$bindState'] === '') {
      pushIssue(issues, 'INVALID_EXPRESSION', '$bindState requires a non-empty path string.', nodeId);
    }

    return;
  }

  if ('$bindItem' in obj) {
    if (typeof obj['$bindItem'] !== 'string') {
      pushIssue(issues, 'INVALID_EXPRESSION', '$bindItem requires a string field name.', nodeId);
    }

    return;
  }

  if ('$item' in obj) {
    if (typeof obj['$item'] !== 'string') {
      pushIssue(issues, 'INVALID_EXPRESSION', '$item requires a string field name.', nodeId);
    }

    return;
  }

  if ('$index' in obj) {
    if (typeof obj['$index'] !== 'boolean') {
      pushIssue(issues, 'INVALID_EXPRESSION', '$index must be a boolean.', nodeId);
    }

    return;
  }

  if ('$template' in obj) {
    if (typeof obj['$template'] !== 'string') {
      pushIssue(issues, 'INVALID_EXPRESSION', '$template must be a string.', nodeId);
    }

    return;
  }

  if ('$computed' in obj) {
    if (typeof obj['$computed'] !== 'string' || obj['$computed'] === '') {
      pushIssue(issues, 'INVALID_EXPRESSION', '$computed requires a non-empty function name.', nodeId);
    }

    if (obj['args'] !== undefined && !isPlainObject(obj['args'])) {
      pushIssue(issues, 'INVALID_EXPRESSION', '$computed.args must be an object when present.', nodeId);
    }

    if (isPlainObject(obj['args'])) {
      validateJsonRenderValue(obj['args'], nodeId, issues, depth + 1);
    }

    return;
  }

  if ('$cond' in obj) {
    validateJsonRenderValue(obj['$cond'], nodeId, issues, depth + 1);
    validateJsonRenderValue(obj['$then'], nodeId, issues, depth + 1);
    validateJsonRenderValue(obj['$else'], nodeId, issues, depth + 1);

    return;
  }

  for (const value of Object.values(obj)) {
    validateJsonRenderValue(value, nodeId, issues, depth + 1);
  }
}

/**
 * Recursively validates dynamic json-render prop values and expression objects (**FR-013** subset).
 */
export function validateJsonRenderValue(
  value: unknown,
  nodeId: string | undefined,
  issues: UiSpecificationValidationIssue[],
  depth: number,
): void {
  if (depth > MAX_EXPRESSION_DEPTH) {
    pushIssue(
      issues,
      'INVALID_SPEC_SHAPE',
      'Expression or props tree exceeds maximum nesting depth.',
      nodeId,
    );

    return;
  }

  if (value === null || value === undefined) {
    return;
  }

  if (typeof value !== 'object') {
    return;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      validateJsonRenderValue(item, nodeId, issues, depth + 1);
    }

    return;
  }

  const obj = value;

  const keys = Object.keys(obj);

  const hasExpressionKey = keys.some((key) => key.startsWith('$'));

  if (hasExpressionKey) {
    validateExpressionObject(obj as Record<string, unknown>, nodeId, issues, depth);

    return;
  }

  for (const nested of Object.values(obj)) {
    validateJsonRenderValue(nested, nodeId, issues, depth + 1);
  }
}
