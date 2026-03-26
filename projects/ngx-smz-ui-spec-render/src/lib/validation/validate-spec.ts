import { validateUiSpecification } from '@ngx-smz/ui-spec';

import { normalizeSmzJsonRenderSpecInput } from '../import/json-render-dev-to-smz';
import type { SmzJsonRenderSpec } from '../types/json-render-spec.types';
import type { SmzNode } from '../types/json-render-spec.types';
import { isSmzNodeType } from '../types/json-render-spec.types';
import type { SmzSpecificationValidationIssue } from '../types/json-render-events.types';
import { validateNavigateTarget } from './navigate-target';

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

function collectNodesDepthFirst(node: unknown, out: SmzNode[]): void {
  if (!isPlainObject(node)) {
    throw new Error('Invalid node');
  }

  out.push(node as unknown as SmzNode);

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
  node: SmzNode,
  issues: SmzSpecificationValidationIssue[],
): void {
  const nodeId = node.id;
  const props = node.props ?? {};

  switch (node.type) {
  case 'smz.heading': {
    const title = getStringProp(props, 'title');

    if (title === undefined || title === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type smz.heading requires a non-empty string props.title.', nodeId),
        nodeId,
      });
    }

    break;
  }

  case 'smz.card': {
    const width = props['width'];

    if (width !== undefined && width !== 'md' && width !== 'lg') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type smz.card expects props.width to be "md" or "lg" when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  case 'smz.text': {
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
          'Node of type smz.text expects props.variant to be one of body, muted, emphasis, danger, or meta when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  case 'smz.tag': {
    const tagLabel = getStringProp(props, 'label');

    if (tagLabel === undefined || tagLabel === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type smz.tag requires a non-empty string props.label.', nodeId),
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
          'Node of type smz.tag expects props.tone to be neutral, info, warning, danger, or success when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  case 'smz.row': {
    const gap = props['gap'];

    if (gap !== undefined && gap !== 'sm' && gap !== 'md' && gap !== 'lg') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode(
          'Node of type smz.row expects props.gap to be "sm", "md", or "lg" when provided.',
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
          'Node of type smz.row expects props.align to be "start", "center", or "stretch" when provided.',
          nodeId,
        ),
        nodeId,
      });
    }

    break;
  }

  case 'smz.form': {
    const formId = getStringProp(props, 'formId');

    if (formId === undefined || formId === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type smz.form requires a non-empty string props.formId.', nodeId),
        nodeId,
      });
    }

    break;
  }

  case 'smz.field.email':
  case 'smz.field.password':
  case 'smz.field.checkbox': {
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

    break;
  }

  case 'smz.button': {
    const label = getStringProp(props, 'label');

    if (label === undefined || label === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type smz.button requires a non-empty string props.label.', nodeId),
        nodeId,
      });
    }

    const action = props['action'];

    if (!isPlainObject(action)) {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type smz.button requires an object props.action.', nodeId),
        nodeId,
      });

      break;
    }

    if (action['type'] !== 'submit') {
      issues.push({
        code: 'INVALID_ACTION',
        message: messageForNode('Node of type smz.button requires props.action.type to be "submit".', nodeId),
        nodeId,
      });

      break;
    }

    {
      const formId = getStringProp(action, 'formId');

      if (formId === undefined || formId === '') {
        issues.push({
          code: 'MISSING_REQUIRED_PROP',
          message: messageForNode('Submit action requires a non-empty string action.formId.', nodeId),
          nodeId,
        });
      }
    }

    break;
  }

  case 'smz.link': {
    const label = getStringProp(props, 'label');

    if (label === undefined || label === '') {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type smz.link requires a non-empty string props.label.', nodeId),
        nodeId,
      });
    }

    const action = props['action'];

    if (!isPlainObject(action)) {
      issues.push({
        code: 'MISSING_REQUIRED_PROP',
        message: messageForNode('Node of type smz.link requires an object props.action.', nodeId),
        nodeId,
      });

      break;
    }

    if (action['type'] !== 'navigate') {
      issues.push({
        code: 'INVALID_ACTION',
        message: messageForNode('Node of type smz.link requires props.action.type to be "navigate".', nodeId),
        nodeId,
      });

      break;
    }

    {
      const to = action['to'];

      if (typeof to !== 'string') {
        issues.push({
          code: 'MISSING_REQUIRED_PROP',
          message: messageForNode('Navigate action requires a string action.to.', nodeId),
          nodeId,
        });
      }
    }

    break;
  }

  default:
    break;
  }
}

function validateNavigateActions(node: SmzNode, issues: SmzSpecificationValidationIssue[]): void {
  if (node.type !== 'smz.link') {
    return;
  }

  const props = node.props ?? {};
  const action = props['action'];

  if (!isPlainObject(action) || action['type'] !== 'navigate') {
    return;
  }

  const to = action['to'];

  if (typeof to !== 'string') {
    return;
  }

  const navigateIssue = validateNavigateTarget(to);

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
 * internal nested model, then applies **SMZ catalog** rules (known `smz.*` kinds, required props, navigate
 * target policy).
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

  let nested: SmzJsonRenderSpec;

  try {
    nested = normalizeSmzJsonRenderSpecInput(spec);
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

  const flat: SmzNode[] = [];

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

    if (typeof node.type !== 'string' || !isSmzNodeType(node.type)) {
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

  const knownNodes = flat.filter((n) => typeof n.type === 'string' && isSmzNodeType(n.type));

  for (const node of knownNodes) {
    validateRequiredProps(node as SmzNode, smzIssues);
  }

  for (const node of knownNodes) {
    validateNavigateActions(node as SmzNode, smzIssues);
  }

  return [...protocolIssues, ...smzIssues];
}
