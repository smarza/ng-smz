import { isCatalogSubmitFormActionName, validateUiSpecification } from '@ngx-smz/ui-spec';

import { isJsonRenderProtocolElementKind } from '../catalog/json-render-protocol-element-kinds';
import { normalizeJsonRenderTreeInput } from '../import/normalize-json-render-tree-input';
import type { JsonRenderTreeNode, JsonRenderTreeSpec } from '../types/json-render-spec.types';
import type { SmzSpecificationValidationIssue } from '../types/json-render-events.types';
import { isSmzJsonDialogPresetId } from '../nodes/smz-json-dialog-presets';
import { resolveNavigateDestinationFromParams, validateNavigateTarget } from './navigate-target';

/**
 * Stable `issue.code` values aligned with the public API contract (machine-readable codes) and SC-003.
 *
 * Document-level (no `nodeId`): `INVALID_SPEC_SHAPE`, `MISSING_VERSION`, `MISSING_ROOT`, `MISSING_NODE_ID`.
 * Node-level: `DUPLICATE_NODE_ID`, `UNKNOWN_NODE_TYPE`, `MISSING_REQUIRED_PROP`, `INVALID_ACTION`, `FORM_NOT_FOUND`, `INVALID_NAVIGATE_TARGET`.
 */

/**
 * Appends `(nodeId: "...")` when the message does not already reference that id (FR-011 diagnosable context).
 */
function messageForNode(baseMessage: string, nodeId: string): string {
  if (baseMessage.includes(`"${nodeId}"`) || baseMessage.includes(`'${nodeId}'`)) {
    return baseMessage;
  }

  return `${baseMessage} (nodeId: "${nodeId}")`;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getStringProp(props: Record<string, unknown> | undefined, key: string): string | undefined {
  if (props === undefined) {
    return undefined;
  }

  const value = props[key];

  if (typeof value !== 'string') {
    return undefined;
  }

  return value;
}

function isJsonRenderTreeNodeShape(value: unknown): value is JsonRenderTreeNode {
  if (!isPlainObject(value)) {
    return false;
  }

  return typeof value['id'] === 'string' && typeof value['type'] === 'string';
}

function collectNodesDepthFirst(node: unknown, out: JsonRenderTreeNode[]): void {
  if (!isJsonRenderTreeNodeShape(node)) {
    throw new Error('Invalid node');
  }

  out.push(node);

  const children = node['children'];

  if (children === undefined) {
    return;
  }

  if (!Array.isArray(children)) {
    throw new Error('Invalid children');
  }

  for (const child of children) {
    collectNodesDepthFirst(child, out);
  }
}

function validateRequiredProps(
  node: JsonRenderTreeNode,
  issues: SmzSpecificationValidationIssue[],
): void {
  const nodeId = node.id;
  const props = node.props ?? {};

  switch (node.type) {
  case 'Heading': {
    const title = getStringProp(props, 'title');

    if (title === undefined || title === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type Heading requires a non-empty string props.title.', nodeId),
        nodeId,
      });
    }

    const textAlign = props['textAlign'];

    if (textAlign !== undefined && textAlign !== 'start' && textAlign !== 'center') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Heading expects props.textAlign to be "start" or "center" when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  case 'Card': {
    const width = props['width'];

    if (width !== undefined && width !== 'md' && width !== 'lg') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Card expects props.width to be "md" or "lg" when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    const horizontalAlign = props['horizontalAlign'];

    if (
      horizontalAlign !== undefined &&
      horizontalAlign !== 'start' &&
      horizontalAlign !== 'center'
    ) {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Card expects props.horizontalAlign to be "start" or "center" when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  case 'Text': {
    const variant = props['variant'];

    if (
      variant !== undefined &&
      variant !== 'body' &&
      variant !== 'muted' &&
      variant !== 'emphasis' &&
      variant !== 'danger' &&
      variant !== 'meta'
    ) {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Text expects props.variant to be one of body, muted, emphasis, danger, or meta when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  case 'Tag': {
    const tagLabel = getStringProp(props, 'label');

    if (tagLabel === undefined || tagLabel === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type Tag requires a non-empty string props.label.', nodeId),
        nodeId,
      });
    }

    const tone = props['tone'];

    if (
      tone !== undefined &&
      tone !== 'neutral' &&
      tone !== 'info' &&
      tone !== 'warning' &&
      tone !== 'danger' &&
      tone !== 'success'
    ) {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Tag expects props.tone to be neutral, info, warning, danger, or success when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  case 'Row': {
    const gap = props['gap'];

    if (gap !== undefined && gap !== 'sm' && gap !== 'md' && gap !== 'lg') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Row expects props.gap to be "sm", "md", or "lg" when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    const align = props['align'];

    if (align !== undefined && align !== 'start' && align !== 'center' && align !== 'stretch') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Row expects props.align to be "start", "center", or "stretch" when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  case 'Form': {
    const formId = getStringProp(props, 'formId');

    if (formId === undefined || formId === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type Form requires a non-empty string props.formId.', nodeId),
        nodeId,
      });
    }

    break;
  }

  case 'Input':
  case 'TextArea':
  case 'MaskInput':
  case 'ContentMask':
  case 'Checkbox':
  case 'CheckboxGroup':
  case 'Switch':
  case 'RadioGroup':
  case 'InputNumber':
  case 'CurrencyInput':
  case 'DatePicker':
  case 'ColorPicker':
  case 'Select':
  case 'MultiSelect':
  case 'LinkedSelect':
  case 'LinkedMultiSelect':
  case 'FileUpload':
  case 'EditableList':
  case 'TagArea':
  case 'AutocompleteTagArea':
  case 'TreeSelect':
  case 'TextButton': {
    const name = getStringProp(props, 'name');
    const label = getStringProp(props, 'label');

    if (name === undefined || name === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(`Node of type ${node.type} requires a non-empty string props.name.`, nodeId),
        nodeId,
      });
    }

    if (label === undefined || label === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(`Node of type ${node.type} requires a non-empty string props.label.`, nodeId),
        nodeId,
      });
    }

    if (node.type === 'MaskInput') {
      const mask = props['mask'];

      if (typeof mask !== 'string' || mask === '') {
        issues.push({
          code: 'MISSING_REQUIRED_PROP',
          message: messageForNode('Node of type MaskInput requires a non-empty string props.mask.', nodeId),
          nodeId,
        });
      }
    }

    if (node.type === 'Input') {
      const variant = props['variant'];

      if (
        variant !== undefined &&
        variant !== 'text' &&
        variant !== 'email' &&
        variant !== 'password' &&
        variant !== 'tel' &&
        variant !== 'url' &&
        variant !== 'search'
      ) {
        issues.push({
          code: 'MISSING_REQUIRED_PROP',
          message: messageForNode(
            'Node of type Input expects props.variant to be text, email, password, tel, url, or search when provided.',
            nodeId,
          ),
          nodeId,
        });
      }

      const legacyType = props['type'];

      if (
        legacyType !== undefined &&
        legacyType !== 'password' &&
        legacyType !== 'email'
      ) {
        issues.push({
          code: 'MISSING_REQUIRED_PROP',
          message: messageForNode(
            'Node of type Input accepts legacy props.type only as "email" or "password"; use props.variant for other modes.',
            nodeId,
          ),
          nodeId,
        });
      }
    }

    if (node.type === 'InputNumber') {
      const numberKind = props['numberKind'];

      if (numberKind !== undefined && numberKind !== 'integer' && numberKind !== 'decimal') {
        issues.push({
          code: 'MISSING_REQUIRED_PROP',
          message: messageForNode(
            'Node of type InputNumber expects props.numberKind to be "integer" or "decimal" when provided.',
            nodeId,
          ),
          nodeId,
        });
      }
    }

    if (node.type === 'LinkedSelect' || node.type === 'LinkedMultiSelect') {
      const dependsOn = props['dependsOnPropertyName'];

      if (typeof dependsOn !== 'string' || dependsOn === '') {
        issues.push({
          code: 'MISSING_REQUIRED_PROP',
          message: messageForNode(
            `Node of type ${node.type} requires a non-empty string props.dependsOnPropertyName.`,
            nodeId,
          ),
          nodeId,
        });
      }
    }

    break;
  }

  case 'Button': {
    const label = getStringProp(props, 'label');

    if (label === undefined || label === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type Button requires a non-empty string props.label.', nodeId),
        nodeId,
      });
    }

    const action = props['action'];

    if (!isPlainObject(action)) {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type Button requires an object props.action.', nodeId),
        nodeId,
      });

      break;
    }

    if ('type' in action) {
      issues.push({
        code: 'INVALID_ACTION',
        message: messageForNode(
          'Button props.action must use catalog shape { name, params } only (legacy `type` is not supported).',
          nodeId,
        ),
        nodeId,
      });

      break;
    }

    const actionName = typeof action['name'] === 'string' ? action['name'] : '';

    if (actionName === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Button props.action.name must be a non-empty catalog action name.', nodeId),
        nodeId,
      });

      break;
    }

    if (isCatalogSubmitFormActionName(actionName)) {
      const params = isPlainObject(action['params']) ? action['params'] : undefined;
      const formId = typeof params?.['formId'] === 'string' ? params['formId'] : '';

      if (formId === '') {
        issues.push({
          code: 'MISSING_REQUIRED_PROP',
          message: messageForNode('submit_form requires params.formId (non-empty string).', nodeId),
          nodeId,
        });
      }
    }

    break;
  }

  case 'Link': {
    const label = getStringProp(props, 'label');

    if (label === undefined || label === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type Link requires a non-empty string props.label.', nodeId),
        nodeId,
      });
    }

    const action = props['action'];

    if (!isPlainObject(action)) {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type Link requires an object props.action.', nodeId),
        nodeId,
      });

      break;
    }

    if ('type' in action) {
      issues.push({
        code: 'INVALID_ACTION',
        message: messageForNode(
          'Link props.action must use catalog shape { name, params } only (legacy `type` is not supported).',
          nodeId,
        ),
        nodeId,
      });

      break;
    }

    const actionName = typeof action['name'] === 'string' ? action['name'] : '';

    if (actionName !== 'navigate') {
      issues.push({
        code: 'INVALID_ACTION',
        message: messageForNode('Link props.action.name must be "navigate".', nodeId),
        nodeId,
      });

      break;
    }

    {
      const params = isPlainObject(action['params']) ? action['params'] : undefined;
      const destination = resolveNavigateDestinationFromParams(params);

      if (destination === undefined) {
        issues.push({
          code: 'MISSING_REQUIRED_PROP',
          message: messageForNode('navigate requires params.to or params.url (non-empty string).', nodeId),
          nodeId,
        });
      }
    }

    break;
  }

  case 'Dialog': {
    const presetId = props['presetId'];

    if (
      presetId !== undefined &&
      (typeof presetId !== 'string' || presetId === '' || !isSmzJsonDialogPresetId(presetId))
    ) {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Dialog expects props.presetId to be a known Smz dialog preset id (Message, Confirmation, …) when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    const startVisible = props['startVisible'];

    if (startVisible !== undefined && typeof startVisible !== 'boolean') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Dialog expects props.startVisible to be a boolean when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    const modal = props['modal'];

    if (modal !== undefined && typeof modal !== 'boolean') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Dialog expects props.modal to be a boolean when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    const dismissableMask = props['dismissableMask'];

    if (dismissableMask !== undefined && typeof dismissableMask !== 'boolean') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Dialog expects props.dismissableMask to be a boolean when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    const title = props['title'];

    if (title !== undefined && typeof title !== 'string') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Dialog expects props.title to be a string when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    const width = props['width'];

    if (width !== undefined && (typeof width !== 'string' || width === '')) {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type Dialog expects props.width to be a non-empty CSS width string when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  default:
    break;
  }
}

function validateNavigateActions(node: JsonRenderTreeNode, issues: SmzSpecificationValidationIssue[]): void {
  if (node.type !== 'Link') {
    return;
  }

  const props = node.props ?? {};
  const action = props['action'];

  if (!isPlainObject(action) || 'type' in action) {
    return;
  }

  if (typeof action['name'] !== 'string' || action['name'] !== 'navigate') {
    return;
  }

  const params = isPlainObject(action['params']) ? action['params'] : undefined;
  const destination = resolveNavigateDestinationFromParams(params);

  if (destination === undefined) {
    return;
  }

  const navigateIssue = validateNavigateTarget(destination);

  if (navigateIssue !== null) {
    issues.push({
      code: navigateIssue.code,
      message: messageForNode(navigateIssue.message, node.id),
      nodeId: node.id,
    });
  }
}

function mapUiSpecificationIssuesToSmzIssues(
  issues: ReadonlyArray<{ readonly code: string; readonly message: string; readonly nodeId?: string }>,
): SmzSpecificationValidationIssue[] {
  const out: SmzSpecificationValidationIssue[] = [];

  for (const issue of issues) {
    const entry: SmzSpecificationValidationIssue = {
      code: issue.code,
      message: issue.message,
    };

    if (issue.nodeId !== undefined) {
      entry.nodeId = issue.nodeId;
    }

    out.push(entry);
  }

  return out;
}

/**
 * Validates a JSON render specification (FR-010): delegates structural and protocol checks to
 * **`@ngx-smz/ui-spec`** (`validateUiSpecification`), normalizes the **canonical** flat document to the
 * internal nested model, then applies **protocol catalog** rules (known element kinds, required props,
 * navigate target policy).
 */
export function validateSpec(spec: unknown): SmzSpecificationValidationIssue[] {
  const protocolIssues = mapUiSpecificationIssuesToSmzIssues(validateUiSpecification(spec));

  if (protocolIssues.length > 0) {
    return protocolIssues;
  }

  if (!isPlainObject(spec) || typeof spec['root'] !== 'string' || spec['root'] === '') {
    return [
      {
        code: 'INVALID_SPEC_SHAPE',
        message: 'Specification must be a non-null object with a non-empty string root element id.',
      },
    ];
  }

  let nested: JsonRenderTreeSpec;

  try {
    nested = normalizeJsonRenderTreeInput(spec);
  }
  catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Could not normalize specification for catalog validation.';

    return [
      {
        code: 'INVALID_SPEC_SHAPE',
        message,
      },
    ];
  }

  const root = nested.root;

  const flat: JsonRenderTreeNode[] = [];

  try {
    collectNodesDepthFirst(root, flat);
  }
  catch {
    return protocolIssues;
  }

  const smzIssues: SmzSpecificationValidationIssue[] = [];

  for (const node of flat) {
    if (typeof node.id !== 'string' || node.id === '') {
      continue;
    }

    if (typeof node.type !== 'string' || !isJsonRenderProtocolElementKind(node.type)) {
      smzIssues.push({
        code: 'UNKNOWN_NODE_TYPE',
        message: messageForNode(
          `Unknown node type "${String((node as { type?: unknown }).type)}".`,
          node.id,
        ),
        nodeId: node.id,
      });
    }
  }

  const knownNodes = flat.filter((n) => typeof n.type === 'string' && isJsonRenderProtocolElementKind(n.type));

  for (const node of knownNodes) {
    validateRequiredProps(node as JsonRenderTreeNode, smzIssues);
  }

  for (const node of knownNodes) {
    validateNavigateActions(node as JsonRenderTreeNode, smzIssues);
  }

  return [...protocolIssues, ...smzIssues];
}
