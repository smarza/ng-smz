import type { JsonRenderNestedElementNode } from '@ngx-smz/ui-spec';
import type { SmzNode, SmzValidatorsConfig } from '@ngx-smz/ui-spec-render';

const FIELD_NODE_TYPES: ReadonlySet<string> = new Set([
  'smz.field.email',
  'smz.field.password',
  'smz.field.checkbox',
]);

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

function mapNativeNestedToSmzNode(node: JsonRenderNestedElementNode, state: unknown): SmzNode {
  const mappedChildren = (node.children ?? []).map((child) =>
    mapNestedSpecificationNodeToSmzNode(child as JsonRenderNestedElementNode, state),
  );

  return {
    id: node.id,
    type: node.type as SmzNode['type'],
    ...(node.props !== undefined && Object.keys(node.props).length > 0 ? { props: { ...node.props } } : {}),
    ...(mappedChildren.length > 0 ? { children: mappedChildren } : {}),
  };
}

function mapPage(node: JsonRenderNestedElementNode, state: unknown): SmzNode {
  const props = node.props ?? {};
  const title = typeof props['title'] === 'string' ? props['title'] : '';
  const mappedChildren = (node.children ?? []).map((child) =>
    mapNestedSpecificationNodeToSmzNode(child as JsonRenderNestedElementNode, state),
  );

  return {
    id: node.id,
    type: 'smz.page',
    ...(title !== '' ? { props: { title } } : {}),
    children: mappedChildren,
  };
}

function mapCard(node: JsonRenderNestedElementNode, state: unknown): SmzNode {
  const props = node.props ?? {};
  const title = typeof props['title'] === 'string' ? props['title'] : '';
  const description = typeof props['description'] === 'string' ? props['description'] : undefined;
  const innerNodes: SmzNode[] = [];

  if (title !== '') {
    innerNodes.push({
      id: `${node.id}__heading`,
      type: 'smz.heading',
      props: {
        title,
        ...(description !== undefined ? { subtitle: description } : {}),
      },
    });
  }

  for (const child of node.children ?? []) {
    innerNodes.push(mapNestedSpecificationNodeToSmzNode(child as JsonRenderNestedElementNode, state));
  }

  return {
    id: node.id,
    type: 'smz.card',
    children: innerNodes,
  };
}

function mapStack(node: JsonRenderNestedElementNode, state: unknown): SmzNode {
  const materialized = (node.children ?? []).map((child) =>
    mapNestedSpecificationNodeToSmzNode(child as JsonRenderNestedElementNode, state),
  );

  let fieldEnd = 0;

  while (fieldEnd < materialized.length && FIELD_NODE_TYPES.has(materialized[fieldEnd].type)) {
    fieldEnd++;
  }

  const fieldNodes = materialized.slice(0, fieldEnd);
  const remainder = materialized.slice(fieldEnd);
  const buttonNode = remainder.find((n) => n.type === 'smz.button');
  const afterButton = remainder.filter((n) => n.type !== 'smz.button');
  const stackProps = mapStackProps(node.props);
  const formId = `${node.id}-form`;

  if (fieldNodes.length > 0 && buttonNode !== undefined) {
    const formNode: SmzNode = {
      id: `${node.id}__form`,
      type: 'smz.form',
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
              type: 'submit',
              formId,
            },
          },
        },
      ],
    };

    return {
      id: node.id,
      type: 'smz.stack',
      ...(stackProps !== undefined ? { props: stackProps } : {}),
      children: [formNode, ...afterButton],
    };
  }

  return {
    id: node.id,
    type: 'smz.stack',
    ...(stackProps !== undefined ? { props: stackProps } : {}),
    children: materialized,
  };
}

function mapInput(node: JsonRenderNestedElementNode, state: unknown): SmzNode {
  const props = node.props ?? {};
  const inputType = props['type'];
  const name = typeof props['name'] === 'string' ? props['name'] : node.id;
  const label = typeof props['label'] === 'string' ? props['label'] : name;
  const placeholder = typeof props['placeholder'] === 'string' ? props['placeholder'] : undefined;
  const validators = checksToValidators(props['checks']);
  const smzType = inputType === 'password' ? 'smz.field.password' : 'smz.field.email';
  const valueProp = props['value'];
  let defaultValue: string | undefined;
  let bindingStatePath: string | undefined;

  if (typeof valueProp === 'string') {
    defaultValue = valueProp;
  }
  else if (isPlainObject(valueProp) && typeof valueProp['$bindState'] === 'string') {
    bindingStatePath = valueProp['$bindState'];
    const initial = readStateAtPath(state, bindingStatePath);

    defaultValue = typeof initial === 'string' ? initial : '';
  }

  return {
    id: node.id,
    type: smzType,
    props: {
      name,
      label,
      ...(placeholder !== undefined ? { placeholder } : {}),
      ...(validators !== undefined ? { validators } : {}),
      ...(defaultValue !== undefined ? { defaultValue } : {}),
      ...(bindingStatePath !== undefined ? { bindingStatePath } : {}),
    },
  };
}

function mapCheckbox(node: JsonRenderNestedElementNode, state: unknown): SmzNode {
  const props = node.props ?? {};
  const name = typeof props['name'] === 'string' ? props['name'] : node.id;
  const label = typeof props['label'] === 'string' ? props['label'] : name;
  const checkedBind = props['checked'];
  let defaultValue = false;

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
    type: 'smz.field.checkbox',
    props: {
      name,
      label,
      defaultValue,
      ...(bindingStatePath !== undefined ? { bindingStatePath } : {}),
    },
  };
}

function mapButton(node: JsonRenderNestedElementNode): SmzNode {
  const props = node.props ?? {};
  const label = typeof props['label'] === 'string' ? props['label'] : 'Submit';
  const variant = props['variant'];
  const action = props['action'];

  return {
    id: node.id,
    type: 'smz.button',
    props: {
      label,
      ...(variant === 'secondary' ? { variant: 'secondary' } : { variant: 'primary' }),
      ...(isPlainObject(action) ? { action } : {}),
    },
  };
}

function mapText(node: JsonRenderNestedElementNode): SmzNode {
  const props = node.props ?? {};
  const body = props['body'];
  const text = props['text'];
  let content = '';

  if (typeof body === 'string') {
    content = body;
  }
  else if (typeof text === 'string') {
    content = text;
  }

  return {
    id: node.id,
    type: 'smz.text',
    props: {
      text: content,
    },
  };
}

/**
 * Maps a validated nested protocol or mixed native/protocol tree to {@link SmzNode} for the SMZ renderer.
 */
export function mapNestedSpecificationNodeToSmzNode(node: JsonRenderNestedElementNode, state: unknown): SmzNode {
  if (node.type.startsWith('smz.')) {
    return mapNativeNestedToSmzNode(node, state);
  }

  switch (node.type) {
  case 'Page': {
    return mapPage(node, state);
  }
  case 'Card': {
    return mapCard(node, state);
  }
  case 'Stack': {
    return mapStack(node, state);
  }
  case 'Input': {
    return mapInput(node, state);
  }
  case 'Checkbox': {
    return mapCheckbox(node, state);
  }
  case 'Button': {
    return mapButton(node);
  }
  case 'Text': {
    return mapText(node);
  }
  default: {
    throw new Error(`Cannot map element kind "${node.type}" to SMZ nodes.`);
  }
  }
}
