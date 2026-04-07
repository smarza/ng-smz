import type { JsonRenderTreeNode, SmzValidatorsConfig } from '../types/json-render-spec.types';

/**
 * Nested tree used while mapping **validated** flat protocol documents to the internal render tree.
 * Not a supported public interchange shape.
 */
interface ProtocolNestedNode {
  readonly id: string;
  readonly type: string;
  readonly props?: Readonly<Record<string, unknown>>;
  readonly children?: readonly ProtocolNestedNode[];
  readonly visible?: unknown;
  readonly repeat?: unknown;
  readonly watch?: Readonly<Record<string, unknown>>;
  readonly on?: Readonly<Record<string, unknown>>;
}

const FIELD_NODE_TYPES: ReadonlySet<string> = new Set([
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

const SMZ_TEXT_VARIANTS: ReadonlySet<string> = new Set(['body', 'muted', 'emphasis', 'danger', 'meta']);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readStateAtPath(state: unknown, path: string): unknown {
  const trimmed = path.replace(/^\//, '');
  const parts = trimmed.split('/').filter((part) => part.length > 0);
  let current: unknown = state;

  for (const part of parts) {
    if (!isPlainObject(current)) {
      return undefined;
    }

    current = current[part];
  }

  return current;
}

function checksToValidators(checks: unknown): SmzValidatorsConfig | undefined {
  if (!Array.isArray(checks)) {
    return undefined;
  }

  const config: SmzValidatorsConfig = {};

  for (const item of checks) {
    if (!isPlainObject(item)) {
      continue;
    }

    const type = item['type'];

    if (type === 'required') {
      config.required = true;
    }

    if (type === 'email') {
      config.email = true;
    }

    if (type === 'minLength') {
      const args = item['args'];

      if (isPlainObject(args) && typeof args['min'] === 'number') {
        config.minLength = args['min'];
      }
    }
  }

  return Object.keys(config).length > 0 ? config : undefined;
}

function mapStackProps(raw: Record<string, unknown> | undefined): Record<string, unknown> | undefined {
  if (raw === undefined || Object.keys(raw).length === 0) {
    return undefined;
  }

  return { ...raw };
}

function mapGenericPassthrough(node: ProtocolNestedNode, state: unknown, protocolType: JsonRenderTreeNode['type']): JsonRenderTreeNode {
  const mappedChildren = (node.children ?? []).map((child) => mapNestedProtocolNodeToRenderTreeNode(child, state));
  const props = node.props;

  return {
    id: node.id,
    type: protocolType,
    ...(props !== undefined && Object.keys(props).length > 0 ? { props: { ...props } } : {}),
    ...(mappedChildren.length > 0 ? { children: mappedChildren } : {}),
  };
}

/**
 * **`Modal`** is an authoring alias; the render tree always uses **`Dialog`** (**§3 smz-dialogs**).
 */
function mapDialog(node: ProtocolNestedNode, state: unknown): JsonRenderTreeNode {
  const mappedChildren = (node.children ?? []).map((child) => mapNestedProtocolNodeToRenderTreeNode(child, state));
  const props = node.props;

  return {
    id: node.id,
    type: 'Dialog',
    ...(props !== undefined && Object.keys(props).length > 0 ? { props: { ...props } } : {}),
    ...(mappedChildren.length > 0 ? { children: mappedChildren } : {}),
  };
}

function mapPage(node: ProtocolNestedNode, state: unknown): JsonRenderTreeNode {
  const props = node.props ?? {};
  const title = typeof props['title'] === 'string' ? props['title'] : '';
  const mappedChildren = (node.children ?? []).map((child) => mapNestedProtocolNodeToRenderTreeNode(child, state));

  return {
    id: node.id,
    type: 'Page',
    ...(title !== '' ? { props: { title } } : {}),
    children: mappedChildren,
  };
}

function cardPropsAfterHeadingMaterialization(props: Record<string, unknown>): Record<string, unknown> {
  const passthrough = { ...props };

  delete passthrough['title'];
  delete passthrough['description'];

  return passthrough;
}

function mapCard(node: ProtocolNestedNode, state: unknown): JsonRenderTreeNode {
  const props = node.props ?? {};
  const title = typeof props['title'] === 'string' ? props['title'] : '';
  const description = typeof props['description'] === 'string' ? props['description'] : undefined;
  const innerNodes: JsonRenderTreeNode[] = [];

  if (title !== '') {
    innerNodes.push({
      id: `${node.id}__heading`,
      type: 'Heading',
      props: {
        title,
        ...(description !== undefined ? { subtitle: description } : {}),
      },
    });
  }

  for (const child of node.children ?? []) {
    innerNodes.push(mapNestedProtocolNodeToRenderTreeNode(child, state));
  }

  const cardProps = cardPropsAfterHeadingMaterialization(props);
  const hasCardProps = Object.keys(cardProps).length > 0;

  return {
    id: node.id,
    type: 'Card',
    ...(hasCardProps ? { props: cardProps } : {}),
    children: innerNodes,
  };
}

function mapStack(node: ProtocolNestedNode, state: unknown): JsonRenderTreeNode {
  const materialized = (node.children ?? []).map((child) => mapNestedProtocolNodeToRenderTreeNode(child, state));

  let fieldEnd = 0;

  while (fieldEnd < materialized.length && FIELD_NODE_TYPES.has(materialized[fieldEnd].type)) {
    fieldEnd++;
  }

  const fieldNodes = materialized.slice(0, fieldEnd);
  const remainder = materialized.slice(fieldEnd);
  const buttonNode = remainder.find((n) => n.type === 'Button');
  const afterButton = remainder.filter((n) => n.type !== 'Button');
  const stackProps = mapStackProps(node.props);
  const formId = `${node.id}-form`;

  if (fieldNodes.length > 0 && buttonNode !== undefined) {
    const formNode: JsonRenderTreeNode = {
      id: `${node.id}__form`,
      type: 'Form',
      props: {
        formId,
      },
      children: [
        ...fieldNodes,
        {
          ...buttonNode,
          props: {
            ...buttonNode.props,
            action: {
              name: 'submit_form',
              params: { formId },
            },
          },
        },
      ],
    };

    return {
      id: node.id,
      type: 'Stack',
      ...(stackProps !== undefined ? { props: stackProps } : {}),
      children: [formNode, ...afterButton],
    };
  }

  return {
    id: node.id,
    type: 'Stack',
    ...(stackProps !== undefined ? { props: stackProps } : {}),
    children: materialized,
  };
}

function extractFieldPropsFromProtocol(node: ProtocolNestedNode, state: unknown): Record<string, unknown> {
  const props = node.props ?? {};
  const name = typeof props['name'] === 'string' ? props['name'] : node.id;
  const label = typeof props['label'] === 'string' ? props['label'] : name;
  const validatorsFromChecks = checksToValidators(props['checks']);
  const validatorsFromProps = isPlainObject(props['validators']) ? (props['validators'] as SmzValidatorsConfig) : undefined;
  const validators = validatorsFromProps !== undefined ? validatorsFromProps : validatorsFromChecks;
  const valueProp = props['value'];
  let defaultValue: unknown = undefined;
  let bindingStatePath: string | undefined;

  if (typeof valueProp === 'string' || typeof valueProp === 'number' || typeof valueProp === 'boolean') {
    defaultValue = valueProp;
  }
  else if (Array.isArray(valueProp)) {
    defaultValue = valueProp;
  }
  else if (isPlainObject(valueProp) && typeof valueProp['$bindState'] === 'string') {
    bindingStatePath = valueProp['$bindState'];
    defaultValue = readStateAtPath(state, bindingStatePath);
  }

  if (bindingStatePath === undefined && typeof props['bindingStatePath'] === 'string' && props['bindingStatePath'] !== '') {
    bindingStatePath = props['bindingStatePath'];

    if (defaultValue === undefined) {
      defaultValue = readStateAtPath(state, bindingStatePath);
    }
  }

  const merged: Record<string, unknown> = { ...props, name, label };

  if (validators !== undefined) {
    merged['validators'] = validators;
  }

  if (defaultValue !== undefined) {
    merged['defaultValue'] = defaultValue;
  }

  if (bindingStatePath !== undefined) {
    merged['bindingStatePath'] = bindingStatePath;
  }

  return merged;
}

function mapProtocolFieldPassthrough(node: ProtocolNestedNode, state: unknown, kind: JsonRenderTreeNode['type']): JsonRenderTreeNode {
  return {
    id: node.id,
    type: kind,
    props: extractFieldPropsFromProtocol(node, state),
  };
}

function mapInput(node: ProtocolNestedNode, state: unknown): JsonRenderTreeNode {
  const props = node.props ?? {};
  const protocolInputType = props['type'];
  const rawVariant = props['variant'];
  const merged = extractFieldPropsFromProtocol(node, state);
  let resolvedVariant: 'email' | 'text' | 'password' | 'tel' | 'url' | 'search' = 'email';

  if (protocolInputType === 'password') {
    resolvedVariant = 'password';
  }
  else if (protocolInputType === 'email') {
    resolvedVariant = 'email';
  }
  else if (typeof rawVariant === 'string') {
    if (
      rawVariant === 'text' ||
      rawVariant === 'email' ||
      rawVariant === 'password' ||
      rawVariant === 'tel' ||
      rawVariant === 'url' ||
      rawVariant === 'search'
    ) {
      resolvedVariant = rawVariant;
    }
  }

  merged['variant'] = resolvedVariant;

  if (resolvedVariant === 'password') {
    merged['type'] = 'password';
  }
  else if (protocolInputType === 'email') {
    merged['type'] = 'email';
  }

  return {
    id: node.id,
    type: 'Input',
    props: merged,
  };
}

function mapCheckbox(node: ProtocolNestedNode, state: unknown): JsonRenderTreeNode {
  const props = node.props ?? {};
  const name = typeof props['name'] === 'string' ? props['name'] : node.id;
  const label = typeof props['label'] === 'string' ? props['label'] : name;
  const checkedBind = props['checked'];
  let defaultValue = typeof props['defaultValue'] === 'boolean' ? props['defaultValue'] : false;

  if (isPlainObject(checkedBind) && typeof checkedBind['$bindState'] === 'string') {
    const initial = readStateAtPath(state, checkedBind['$bindState']);

    if (typeof initial === 'boolean') {
      defaultValue = initial;
    }
  }

  const bindingStatePath =
    isPlainObject(checkedBind) && typeof checkedBind['$bindState'] === 'string' ? checkedBind['$bindState'] : undefined;

  return {
    id: node.id,
    type: 'Checkbox',
    props: {
      name,
      label,
      defaultValue,
      ...(bindingStatePath !== undefined ? { bindingStatePath } : {}),
    },
  };
}

function mapButton(node: ProtocolNestedNode): JsonRenderTreeNode {
  const props = node.props ?? {};
  const label = typeof props['label'] === 'string' ? props['label'] : 'Submit';
  const variant = props['variant'];
  const action = props['action'];

  return {
    id: node.id,
    type: 'Button',
    props: {
      label,
      ...(variant === 'secondary' ? { variant: 'secondary' } : { variant: 'primary' }),
      ...(isPlainObject(action) ? { action } : {}),
    },
    ...(node.on !== undefined ? { on: { ...node.on } } : {}),
  };
}

function mapText(node: ProtocolNestedNode): JsonRenderTreeNode {
  const props = node.props ?? {};
  const body = props['body'];
  const text = props['text'];
  const merged: Record<string, unknown> = { ...props };

  if (typeof body === 'string') {
    merged['text'] = body;
  }
  else if (typeof text === 'string') {
    merged['text'] = text;
  }

  if ('body' in merged) {
    delete merged['body'];
  }

  const variant = merged['variant'];

  if (variant !== undefined && typeof variant === 'string' && !SMZ_TEXT_VARIANTS.has(variant)) {
    delete merged['variant'];
  }

  return {
    id: node.id,
    type: 'Text',
    props: merged,
  };
}

/**
 * Builds a nested protocol tree from a validated flat `elements` map (child ids resolved to nested nodes).
 */
export function flatElementsMapToNestedProtocolNode(
  rootId: string,
  elements: Readonly<Record<string, Record<string, unknown>>>,
): ProtocolNestedNode {
  function build(id: string): ProtocolNestedNode {
    const raw = elements[id];

    if (!isPlainObject(raw) || typeof raw['type'] !== 'string') {
      throw new Error(`Missing element "${id}" in elements map.`);
    }

    const childIds = Array.isArray(raw['children'])
      ? raw['children'].filter((child): child is string => typeof child === 'string')
      : [];
    const children = childIds.map(build);

    return {
      id,
      type: raw['type'],
      ...(raw['props'] !== undefined ? { props: raw['props'] as Readonly<Record<string, unknown>> } : {}),
      ...(children.length > 0 ? { children } : {}),
      ...(raw['visible'] !== undefined ? { visible: raw['visible'] } : {}),
      ...(raw['repeat'] !== undefined ? { repeat: raw['repeat'] } : {}),
      ...(raw['watch'] !== undefined ? { watch: raw['watch'] as Readonly<Record<string, unknown>> } : {}),
      ...(raw['on'] !== undefined ? { on: raw['on'] as Readonly<Record<string, unknown>> } : {}),
    };
  }

  return build(rootId);
}

/**
 * Maps a validated nested protocol tree to {@link JsonRenderTreeNode} for the renderer (**protocol `type` preserved**).
 */
export function mapNestedProtocolNodeToRenderTreeNode(node: ProtocolNestedNode, state: unknown): JsonRenderTreeNode {
  switch (node.type) {
  case 'Page': {
    return mapPage(node, state);
  }
  case 'Card': {
    return mapCard(node, state);
  }
  case 'Dialog':
  case 'Modal': {
    return mapDialog(node, state);
  }
  case 'Stack': {
    return mapStack(node, state);
  }
  case 'Input': {
    return mapInput(node, state);
  }
  case 'TextArea': {
    return mapProtocolFieldPassthrough(node, state, 'TextArea');
  }
  case 'MaskInput': {
    return mapProtocolFieldPassthrough(node, state, 'MaskInput');
  }
  case 'ContentMask': {
    return mapProtocolFieldPassthrough(node, state, 'ContentMask');
  }
  case 'Checkbox': {
    return mapCheckbox(node, state);
  }
  case 'CheckboxGroup': {
    return mapProtocolFieldPassthrough(node, state, 'CheckboxGroup');
  }
  case 'Switch': {
    return mapProtocolFieldPassthrough(node, state, 'Switch');
  }
  case 'RadioGroup': {
    return mapProtocolFieldPassthrough(node, state, 'RadioGroup');
  }
  case 'InputNumber': {
    return mapProtocolFieldPassthrough(node, state, 'InputNumber');
  }
  case 'CurrencyInput': {
    return mapProtocolFieldPassthrough(node, state, 'CurrencyInput');
  }
  case 'DatePicker': {
    return mapProtocolFieldPassthrough(node, state, 'DatePicker');
  }
  case 'ColorPicker': {
    return mapProtocolFieldPassthrough(node, state, 'ColorPicker');
  }
  case 'Select': {
    return mapProtocolFieldPassthrough(node, state, 'Select');
  }
  case 'MultiSelect': {
    return mapProtocolFieldPassthrough(node, state, 'MultiSelect');
  }
  case 'LinkedSelect': {
    return mapProtocolFieldPassthrough(node, state, 'LinkedSelect');
  }
  case 'LinkedMultiSelect': {
    return mapProtocolFieldPassthrough(node, state, 'LinkedMultiSelect');
  }
  case 'FileUpload': {
    return mapProtocolFieldPassthrough(node, state, 'FileUpload');
  }
  case 'EditableList': {
    return mapProtocolFieldPassthrough(node, state, 'EditableList');
  }
  case 'TagArea': {
    return mapProtocolFieldPassthrough(node, state, 'TagArea');
  }
  case 'AutocompleteTagArea': {
    return mapProtocolFieldPassthrough(node, state, 'AutocompleteTagArea');
  }
  case 'TreeSelect': {
    return mapProtocolFieldPassthrough(node, state, 'TreeSelect');
  }
  case 'TextButton': {
    return mapProtocolFieldPassthrough(node, state, 'TextButton');
  }
  case 'Button': {
    return mapButton(node);
  }
  case 'Text': {
    return mapText(node);
  }
  case 'CenteredContainer': {
    return mapGenericPassthrough(node, state, 'CenteredContainer');
  }
  case 'Heading': {
    return mapGenericPassthrough(node, state, 'Heading');
  }
  case 'Form': {
    return mapGenericPassthrough(node, state, 'Form');
  }
  case 'Link': {
    return mapGenericPassthrough(node, state, 'Link');
  }
  case 'Row': {
    return mapGenericPassthrough(node, state, 'Row');
  }
  case 'Tag': {
    return mapGenericPassthrough(node, state, 'Tag');
  }
  default: {
    throw new Error(`Cannot map element kind "${node.type}" to render tree nodes.`);
  }
  }
}
