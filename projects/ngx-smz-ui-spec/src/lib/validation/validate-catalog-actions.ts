import type { ActionCatalogDefinition } from '../catalog/action-catalog.types';
import type { UiSpecificationValidationIssue } from '../types/ui-specification-validation-issue';
import { UiSpecificationValidationIssueCode } from '../types/ui-specification-validation-issue';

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

/**
 * Catalog and product doc treat **`submit_form`** and **`submitForm`** as aliases for form submission.
 */
export function isCatalogSubmitFormActionName(name: string): boolean {
  return name === 'submit_form' || name === 'submitForm';
}

/**
 * **`props.action`** (catalog named actions) is only valid on protocol **`Button`** and **`Link`** elements (**FR-003**, product §5.3).
 */
export function validateActionAllowedOnInteractiveElementKinds(
  elementType: string | undefined,
  props: Record<string, unknown>,
  elementId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  if (props['action'] === undefined) {
    return;
  }

  if (elementType === 'Button' || elementType === 'Link') {
    return;
  }

  const label = elementType === undefined ? 'unknown element type' : `"${elementType}"`;

  pushIssue(
    issues,
    UiSpecificationValidationIssueCode.UNSUPPORTED_ACTION_ON_ELEMENT,
    `props.action is only supported on Button and Link elements (json-render protocol); got ${label}.`,
    elementId,
  );
}

/**
 * Validates **`props.action`** when present: only **`{ name, params }`** (**FR-003**).
 *
 * @returns `true` when `action` is a valid wire object (narrowed for callers).
 */
export function validateCatalogNamedActionWireShape(
  action: unknown,
  nodeId: string,
  issues: UiSpecificationValidationIssue[],
): action is { readonly name: string; readonly params?: Readonly<Record<string, unknown>> } {
  if (!isPlainObject(action)) {
    pushIssue(
      issues,
      UiSpecificationValidationIssueCode.INVALID_ACTION_WIRE_SHAPE,
      'props.action must be an object using catalog shape { name, params }.',
      nodeId,
    );

    return false;
  }

  if ('type' in action) {
    pushIssue(
      issues,
      UiSpecificationValidationIssueCode.INVALID_ACTION_WIRE_SHAPE,
      'Legacy action wire `type` is not supported; use `name` and `params` only.',
      nodeId,
    );

    return false;
  }

  if (typeof action['name'] !== 'string' || action['name'] === '') {
    pushIssue(
      issues,
      UiSpecificationValidationIssueCode.INVALID_ACTION_WIRE_SHAPE,
      'props.action.name must be a non-empty string (catalog action name).',
      nodeId,
    );

    return false;
  }

  for (const key of Object.keys(action)) {
    if (key !== 'name' && key !== 'params') {
      pushIssue(
        issues,
        UiSpecificationValidationIssueCode.INVALID_ACTION_WIRE_SHAPE,
        `props.action must only contain "name" and "params"; unexpected key "${key}".`,
        nodeId,
      );

      return false;
    }
  }

  if (action['params'] !== undefined && !isPlainObject(action['params'])) {
    pushIssue(
      issues,
      UiSpecificationValidationIssueCode.ACTION_PARAMS,
      'props.action.params, when present, must be a plain object.',
      nodeId,
    );

    return false;
  }

  return true;
}

/**
 * Catalog **`navigate`** accepts **`params.to`** or **`params.url`** as documented aliases for the destination.
 */
function navigateDestinationPresent(params: Readonly<Record<string, unknown>> | undefined): boolean {
  const to = params?.['to'];
  const url = params?.['url'];

  return (typeof to === 'string' && to !== '') || (typeof url === 'string' && url !== '');
}

function validateSubmitFormActionAgainstForms(
  actionName: string,
  params: Readonly<Record<string, unknown>> | undefined,
  nodeId: string,
  formIds: Set<string>,
  issues: UiSpecificationValidationIssue[],
): void {
  if (!isCatalogSubmitFormActionName(actionName)) {
    return;
  }

  const formId = params?.['formId'];

  if (typeof formId !== 'string' || formId === '') {
    pushIssue(
      issues,
      UiSpecificationValidationIssueCode.ACTION_PARAMS,
      'submit_form requires params.formId (non-empty string).',
      nodeId,
    );

    return;
  }

  if (!formIds.has(formId)) {
    pushIssue(
      issues,
      'FORM_NOT_FOUND',
      `submit_form references formId "${formId}", but no element declares that formId in props.formId.`,
      nodeId,
    );
  }
}

function validateActionAgainstCatalogDefinition(
  actionName: string,
  params: Readonly<Record<string, unknown>> | undefined,
  catalog: ActionCatalogDefinition,
  nodeId: string,
  issues: UiSpecificationValidationIssue[],
): void {
  const contract = catalog.actions[actionName];

  if (contract === undefined) {
    pushIssue(
      issues,
      UiSpecificationValidationIssueCode.UNKNOWN_ACTION,
      `Action name "${actionName}" is not defined in catalog "${catalog.catalogId}" @ ${catalog.catalogVersion}.`,
      nodeId,
    );

    return;
  }

  if (contract.requiredParams === undefined || contract.requiredParams.length === 0) {
    return;
  }

  let requiredKeys = contract.requiredParams;

  if (actionName === 'navigate' && requiredKeys.includes('to')) {
    if (!navigateDestinationPresent(params)) {
      pushIssue(
        issues,
        UiSpecificationValidationIssueCode.ACTION_PARAMS,
        `Action "navigate" requires params.to or params.url (destination) per catalog "${catalog.catalogId}".`,
        nodeId,
      );

      return;
    }

    requiredKeys = requiredKeys.filter((key) => key !== 'to');
  }

  const paramBag = params ?? {};

  for (const key of requiredKeys) {
    if (!(key in paramBag) || paramBag[key] === undefined) {
      pushIssue(
        issues,
        UiSpecificationValidationIssueCode.ACTION_PARAMS,
        `Action "${actionName}" requires params.${key} per catalog "${catalog.catalogId}".`,
        nodeId,
      );
    }
  }
}

/**
 * Validates **`props.action`** on one element: wire shape, **submit_form** ↔ forms, and optional **catalog** contracts.
 * Call **`validateActionAllowedOnInteractiveElementKinds`** first; when **`action`** is present on a non-`Button` / non-`Link` node, this function returns without adding further issues.
 */
export function validatePropsCatalogNamedActions(
  props: Record<string, unknown>,
  elementId: string,
  formIds: Set<string>,
  catalog: ActionCatalogDefinition | undefined,
  issues: UiSpecificationValidationIssue[],
  elementType: string | undefined,
): void {
  const action = props['action'];

  if (action === undefined) {
    return;
  }

  if (elementType !== 'Button' && elementType !== 'Link') {
    return;
  }

  if (!validateCatalogNamedActionWireShape(action, elementId, issues)) {
    return;
  }

  const params = action.params;

  validateSubmitFormActionAgainstForms(action.name, params, elementId, formIds, issues);

  if (catalog !== undefined) {
    validateActionAgainstCatalogDefinition(action.name, params, catalog, elementId, issues);
  }
}

/**
 * When **`catalog.allowedElementKinds`** is set, ensures **`elementType`** is allowlisted.
 */
export function validateCatalogElementKindAllowlist(
  elementType: string,
  elementId: string,
  catalog: ActionCatalogDefinition,
  issues: UiSpecificationValidationIssue[],
): void {
  const allowed = catalog.allowedElementKinds;

  if (allowed === undefined || allowed.length === 0) {
    return;
  }

  if (!allowed.includes(elementType)) {
    pushIssue(
      issues,
      UiSpecificationValidationIssueCode.UNKNOWN_CATALOG_KIND,
      `Element type "${elementType}" is not allowed by catalog "${catalog.catalogId}" @ ${catalog.catalogVersion}.`,
      elementId,
    );
  }
}

/**
 * Walks a flat **`elements`** map and applies catalog allowlist + **`props.action`** checks.
 */
export function validateCatalogActionReferences(
  elements: Record<string, unknown>,
  formIds: Set<string>,
  catalog: ActionCatalogDefinition,
  issues: UiSpecificationValidationIssue[],
): void {
  for (const elementId of Object.keys(elements)) {
    const element = elements[elementId];

    if (!isPlainObject(element)) {
      continue;
    }

    const elementType = element['type'];

    if (typeof elementType === 'string' && elementType !== '') {
      validateCatalogElementKindAllowlist(elementType, elementId, catalog, issues);
    }

    const props = element['props'];

    if (!isPlainObject(props)) {
      continue;
    }

    const elementTypeForProps = typeof elementType === 'string' ? elementType : undefined;

    validateActionAllowedOnInteractiveElementKinds(elementTypeForProps, props, elementId, issues);
    validatePropsCatalogNamedActions(props, elementId, formIds, catalog, issues, elementTypeForProps);
  }
}
