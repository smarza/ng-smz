import type { ActionCatalogDefinition } from '../catalog/action-catalog.types';
import type { UiSpecificationValidationIssue } from '../types/ui-specification-validation-issue';

import {
  validateActionAllowedOnInteractiveElementKinds,
  validateCatalogElementKindAllowlist,
  validatePropsCatalogNamedActions,
} from './validate-catalog-actions';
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

function validateInputProtocolProps(
  props: Record<string, unknown>,
  elementId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  const variant = props['variant'];

  if (
    variant !== undefined &&
    (typeof variant !== 'string' ||
      (variant !== 'text' &&
        variant !== 'email' &&
        variant !== 'password' &&
        variant !== 'tel' &&
        variant !== 'url' &&
        variant !== 'search'))
  ) {
    pushIssue(
      issues,
      'INVALID_SPEC_SHAPE',
      'Input.props.variant must be text, email, password, tel, url, or search when present.',
      elementId,
    );
  }

  const legacyType = props['type'];

  if (legacyType !== undefined && legacyType !== 'password' && legacyType !== 'email') {
    pushIssue(
      issues,
      'INVALID_SPEC_SHAPE',
      'Input.props.type supports only legacy values "email" or "password"; use props.variant for other modes.',
      elementId,
    );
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
 * Validates protocol constructs on flat `elements` map entries (element id is the map key).
 */
export function validateProtocolFieldsOnFlatElement(
  element: Record<string, unknown>,
  elementId: string,
  formIds: Set<string>,
  issues: UiSpecificationValidationIssue[],
  catalog?: ActionCatalogDefinition,
): void {
  const elementType =
    typeof element['type'] === 'string' && element['type'] !== '' ? element['type'] : undefined;

  if (catalog !== undefined && elementType !== undefined) {
    validateCatalogElementKindAllowlist(elementType, elementId, catalog, issues);
  }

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
    validateActionAllowedOnInteractiveElementKinds(elementType, props, elementId, issues);
    validatePropsCatalogNamedActions(props, elementId, formIds, catalog, issues, elementType);

    if (elementType === 'Input') {
      validateInputProtocolProps(props, elementId, issues);
    }

    validateJsonRenderValue(props, elementId, issues, 0);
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
