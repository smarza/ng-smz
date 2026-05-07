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

const FORM_GROUP_LAYOUT_BREAKPOINTS = new Set([
  'EXTRA_SMALL',
  'SMALL',
  'MEDIUM',
  'LARGE',
  'EXTRA_LARGE',
]);

const FORM_GROUP_LAYOUT_COLS = new Set([
  'col-1',
  'col-2',
  'col-3',
  'col-4',
  'col-5',
  'col-6',
  'col-7',
  'col-8',
  'col-9',
  'col-10',
  'col-11',
  'col-12',
]);

const FIELD_ELEMENT_TYPES_WITH_COMMON_PROPS = new Set([
  'Input',
  'TextArea',
  'MaskInput',
  'ContentMask',
  'Checkbox',
  'CheckboxGroup',
  'Switch',
  'RadioGroup',
  'InputNumber',
  'CurrencyInput',
  'DatePicker',
  'ColorPicker',
  'Select',
  'MultiSelect',
  'LinkedSelect',
  'LinkedMultiSelect',
  'FileUpload',
  'EditableList',
  'TagArea',
  'AutocompleteTagArea',
  'TreeSelect',
  'TextButton',
]);

/**
 * Optional `Form` props mapping to `SmzFormGroupBuilder` (layout, styles, visibility).
 */
function validateFormProtocolProps(
  props: Record<string, unknown>,
  elementId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  if (props['groupShowHeading'] !== undefined && typeof props['groupShowHeading'] !== 'boolean') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'Form.props.groupShowHeading must be a boolean when present.', elementId);
  }

  if (props['groupHidden'] !== undefined && typeof props['groupHidden'] !== 'boolean') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'Form.props.groupHidden must be a boolean when present.', elementId);
  }

  const groupHeading = props['groupHeading'];
  if (groupHeading !== undefined && typeof groupHeading !== 'string') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'Form.props.groupHeading must be a string when present.', elementId);
  }

  const groupKey = props['groupKey'];
  if (groupKey !== undefined && typeof groupKey !== 'string') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'Form.props.groupKey must be a string when present.', elementId);
  }

  const layoutBp = props['groupLayoutBreakpoint'];
  const layoutCol = props['groupLayoutCol'];
  const hasLayoutPair =
    (layoutBp !== undefined && layoutBp !== null) || (layoutCol !== undefined && layoutCol !== null);

  if (hasLayoutPair) {
    if (typeof layoutBp !== 'string' || !FORM_GROUP_LAYOUT_BREAKPOINTS.has(layoutBp)) {
      pushIssue(
        issues,
        'INVALID_SPEC_SHAPE',
        'Form.props.groupLayoutBreakpoint must be EXTRA_SMALL, SMALL, MEDIUM, LARGE, or EXTRA_LARGE when group layout is set.',
        elementId,
      );
    }

    if (typeof layoutCol !== 'string' || !FORM_GROUP_LAYOUT_COLS.has(layoutCol)) {
      pushIssue(
        issues,
        'INVALID_SPEC_SHAPE',
        'Form.props.groupLayoutCol must be col-1 … col-12 when group layout is set.',
        elementId,
      );
    }
  }

  const groupStyleClass = props['groupStyleClass'];
  if (groupStyleClass !== undefined && typeof groupStyleClass !== 'string') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'Form.props.groupStyleClass must be a string when present.', elementId);
  }

  const groupInputStyleClass = props['groupInputStyleClass'];
  if (groupInputStyleClass !== undefined && typeof groupInputStyleClass !== 'string') {
    pushIssue(
      issues,
      'INVALID_SPEC_SHAPE',
      'Form.props.groupInputStyleClass must be a string when present.',
      elementId,
    );
  }
}

function validateCommonFieldProtocolProps(
  props: Record<string, unknown>,
  elementId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  if (props['isDisabled'] !== undefined && typeof props['isDisabled'] !== 'boolean') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'Field props.isDisabled must be a boolean when present.', elementId);
  }

  if (props['isVisible'] !== undefined && typeof props['isVisible'] !== 'boolean') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'Field props.isVisible must be a boolean when present.', elementId);
  }

  if (props['hideLabel'] !== undefined && typeof props['hideLabel'] !== 'boolean') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'Field props.hideLabel must be a boolean when present.', elementId);
  }

  if (props['inputStyleClass'] !== undefined && typeof props['inputStyleClass'] !== 'string') {
    pushIssue(issues, 'INVALID_SPEC_SHAPE', 'Field props.inputStyleClass must be a string when present.', elementId);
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

    if (elementType === 'Form') {
      validateFormProtocolProps(props, elementId, issues);
    }

    if (elementType !== undefined && FIELD_ELEMENT_TYPES_WITH_COMMON_PROPS.has(elementType)) {
      validateCommonFieldProtocolProps(props, elementId, issues);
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
