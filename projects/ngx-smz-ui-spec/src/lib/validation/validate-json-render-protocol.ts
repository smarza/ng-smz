import type { UiSpecificationValidationIssue } from '../types/ui-specification-validation-issue';

import { validateJsonRenderValue } from './validate-json-render-expressions';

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

export interface ProtocolNestedElementNode {
  readonly id: string;
  readonly type: string;
  readonly props?: Record<string, unknown>;
  readonly children?: unknown[];
  readonly visible?: unknown;
  readonly repeat?: unknown;
  readonly watch?: unknown;
  readonly on?: unknown;
}

export function collectFormIdsFromNestedNodes(nodes: readonly ProtocolNestedElementNode[]): Set<string> {
  const formIds = new Set<string>();

  for (const node of nodes) {
    const props = node.props;

    if (props === undefined) {
      continue;
    }

    const formId = props['formId'];

    if (typeof formId === 'string' && formId !== '') {
      formIds.add(formId);
    }
  }

  return formIds;
}

function validateOptionalRepeat(
  repeat: unknown,
  nodeId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  if (repeat === undefined) {
    return;
  }

  if (!isPlainObject(repeat)) {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'repeat must be an object when present.', nodeId);

    return;
  }

  if (typeof repeat['statePath'] !== 'string' || repeat['statePath'] === '') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'repeat.statePath must be a non-empty string.', nodeId);
  }

  if (typeof repeat['key'] !== 'string' || repeat['key'] === '') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'repeat.key must be a non-empty string.', nodeId);
  }
}

function validateOptionalVisible(
  visible: unknown,
  nodeId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  if (visible === undefined) {
    return;
  }

  if (Array.isArray(visible)) {
    for (const item of visible) {
      validateJsonRenderValue(item, nodeId, issues, 0);
    }

    return;
  }

  validateJsonRenderValue(visible, nodeId, issues, 0);
}

function validateWatchActionEntry(
  entry: unknown,
  nodeId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  if (!isPlainObject(entry)) {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'watch action entry must be an object.', nodeId);

    return;
  }

  if (typeof entry['action'] !== 'string' || entry['action'] === '') {
    pushIssue(issues, 'INVALID_ACTION', 'watch action requires a non-empty action name.', nodeId);
  }

  if (entry['params'] !== undefined) {
    validateJsonRenderValue(entry['params'], nodeId, issues, 0);
  }
}

function validateOptionalWatch(
  watch: unknown,
  nodeId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  if (watch === undefined) {
    return;
  }

  if (!isPlainObject(watch)) {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'watch must be an object when present.', nodeId);

    return;
  }

  for (const value of Object.values(watch)) {
    if (Array.isArray(value)) {
      for (const entry of value) {
        validateWatchActionEntry(entry, nodeId, issues);
      }

      continue;
    }

    validateWatchActionEntry(value, nodeId, issues);
  }
}

function validateOptionalOn(
  on: unknown,
  nodeId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  if (on === undefined) {
    return;
  }

  if (!isPlainObject(on)) {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'on must be an object when present.', nodeId);

    return;
  }

  for (const value of Object.values(on)) {
    validateJsonRenderValue(value, nodeId, issues, 0);
  }
}

function validateSubmitActionAgainstForms(
  props: Record<string, unknown>,
  nodeId: string,
  formIds: Set<string>,
  issues: UiSpecificationValidationIssue[],
): void {
  const action = props['action'];

  if (!isPlainObject(action)) {
    return;
  }

  if (action['type'] !== 'submit') {
    return;
  }

  const formId = action['formId'];

  if (typeof formId !== 'string' || formId === '') {
    return;
  }

  if (!formIds.has(formId)) {
    pushIssue(
      issues,
      'FORM_NOT_FOUND',
      `Submit action references formId "${formId}", but no element declares that formId in props.formId.`,
      nodeId,
    );
  }
}

/**
 * Document-level optional `state` object (flat specs often include initial state).
 */
export function validateOptionalDocumentState(
  state: unknown,
  issues: UiSpecificationValidationIssue[],
): void {
  if (state === undefined) {
    return;
  }

  if (!isPlainObject(state)) {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'state must be a plain object when present.', undefined);

    return;
  }

  validateJsonRenderValue(state, undefined, issues, 0);
}

/**
 * Validates protocol constructs on a nested node after structural checks (**FR-013**).
 */
export function validateProtocolFieldsOnNestedNode(
  node: ProtocolNestedElementNode,
  formIds: Set<string>,
  issues: UiSpecificationValidationIssue[],
): void {
  const nodeId = node.id;

  validateOptionalRepeat(node.repeat, nodeId, issues);
  validateOptionalVisible(node.visible, nodeId, issues);
  validateOptionalWatch(node.watch, nodeId, issues);
  validateOptionalOn(node.on, nodeId, issues);

  if (node.props !== undefined) {
    if (!isPlainObject(node.props)) {
      return;
    }

    validateJsonRenderValue(node.props, nodeId, issues, 0);
    validateSubmitActionAgainstForms(node.props, nodeId, formIds, issues);
  }
}

/**
 * Same as nested, for flat `elements` map entries (element id is the map key).
 */
export function validateProtocolFieldsOnFlatElement(
  element: Record<string, unknown>,
  elementId: string,
  formIds: Set<string>,
  issues: UiSpecificationValidationIssue[],
): void {
  validateOptionalRepeat(element['repeat'], elementId, issues);
  validateOptionalVisible(element['visible'], elementId, issues);

  const watch = element['watch'];

  if (watch !== undefined) {
    validateOptionalWatch(watch, elementId, issues);
  }

  const on = element['on'];

  if (on !== undefined) {
    validateOptionalOn(on, elementId, issues);
  }

  const props = element['props'];

  if (props !== undefined && isPlainObject(props)) {
    validateJsonRenderValue(props, elementId, issues, 0);
    validateSubmitActionAgainstForms(props, elementId, formIds, issues);
  }
}

export function collectFormIdsFromFlatElements(elements: Record<string, unknown>): Set<string> {
  const formIds = new Set<string>();

  for (const element of Object.values(elements)) {
    if (!isPlainObject(element)) {
      continue;
    }

    const props = element['props'];

    if (!isPlainObject(props)) {
      continue;
    }

    const formId = props['formId'];

    if (typeof formId === 'string' && formId !== '') {
      formIds.add(formId);
    }
  }

  return formIds;
}
