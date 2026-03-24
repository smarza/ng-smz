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

function collectFormIds(nodes: SmzNode[]): Set<string> {
  const formIds = new Set<string>();

  for (const node of nodes) {
    if (node.type !== 'smz.form') {
      continue;
    }

    const formId = getStringProp(node.props, 'formId');

    if (formId !== undefined && formId !== '') {
      formIds.add(formId);
    }
  }

  return formIds;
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

function validateActionsAgainstForms(
  node: SmzNode,
  formIds: Set<string>,
  issues: SmzSpecificationValidationIssue[],
): void {
  if (node.type !== 'smz.button') {
    return;
  }

  const props = node.props ?? {};
  const action = props['action'];

  if (!isPlainObject(action) || action['type'] !== 'submit') {
    return;
  }

  const formId = getStringProp(action, 'formId');

  if (formId === undefined || formId === '') {
    return;
  }

  if (!formIds.has(formId)) {
    issues.push({
      code: 'FORM_NOT_FOUND',
      message: messageForNode(
        `Submit action references formId "${formId}", but no smz.form declares that formId.`,
        node.id,
      ),
      nodeId: node.id,
    });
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

/**
 * Validates a JSON render specification (FR-010): root, unique ids, known types, required props,
 * submit form references, and navigate targets.
 */
export function validateSpec(spec: unknown): SmzSpecificationValidationIssue[] {
  const issues: SmzSpecificationValidationIssue[] = [];

  if (!isPlainObject(spec)) {
    return [
      {
        code: 'INVALID_SPEC_SHAPE',
        message: 'Specification must be a non-null object.',
      },
    ];
  }

  if (typeof spec['version'] !== 'string' || spec['version'] === '') {
    issues.push({
      code: 'MISSING_VERSION',
      message: 'Specification must include a non-empty string version.',
    });
  }

  if (spec['root'] === undefined || spec['root'] === null) {
    issues.push({
      code: 'MISSING_ROOT',
      message: 'Specification must include a root node.',
    });

    return issues;
  }

  const root = spec['root'];

  if (!isPlainObject(root)) {
    issues.push({
      code: 'INVALID_SPEC_SHAPE',
      message: 'Specification root must be an object.',
    });

    return issues;
  }

  const flat: SmzNode[] = [];

  try {
    collectNodesDepthFirst(root, flat);
  }
  catch {
    issues.push({
      code: 'INVALID_SPEC_SHAPE',
      message: 'Specification tree could not be traversed (invalid children structure).',
    });

    return issues;
  }

  const seenIds = new Map<string, string>();

  for (const node of flat) {
    if (typeof node.id !== 'string' || node.id === '') {
      issues.push({
        code: 'MISSING_NODE_ID',
        message: 'Every node must have a non-empty string id.',
      });

      continue;
    }

    if (seenIds.has(node.id)) {
      issues.push({
        code: 'DUPLICATE_NODE_ID',
        message: `Duplicate node id "${node.id}".`,
        nodeId: node.id,
      });
    }
    else {
      seenIds.set(node.id, node.id);
    }

    if (typeof node.type !== 'string' || !isSmzNodeType(node.type)) {
      issues.push({
        code: 'UNKNOWN_NODE_TYPE',
        message: messageForNode(
          `Unknown node type "${String((node as { type?: unknown }).type)}".`,
          node.id,
        ),
        nodeId: node.id,
      });
    }

    if (node.props !== undefined && !isPlainObject(node.props as unknown)) {
      issues.push({
        code: 'INVALID_SPEC_SHAPE',
        message: messageForNode('Node props, when present, must be a plain object.', node.id),
        nodeId: node.id,
      });
    }

    if (node.children !== undefined && !Array.isArray(node.children)) {
      issues.push({
        code: 'INVALID_SPEC_SHAPE',
        message: messageForNode('Node children, when present, must be an array.', node.id),
        nodeId: node.id,
      });
    }
  }

  const knownNodes = flat.filter((n) => typeof n.type === 'string' && isSmzNodeType(n.type));

  for (const node of knownNodes) {
    validateRequiredProps(node as SmzNode, issues);
  }

  const formIds = collectFormIds(knownNodes as SmzNode[]);

  for (const node of knownNodes) {
    validateActionsAgainstForms(node as SmzNode, formIds, issues);
    validateNavigateActions(node as SmzNode, issues);
  }

  return issues;
}
