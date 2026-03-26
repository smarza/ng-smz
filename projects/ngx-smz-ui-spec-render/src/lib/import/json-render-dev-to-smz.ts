import type { SmzJsonRenderSpec, SmzNode, SmzValidatorsConfig } from '../types/json-render-spec.types';

const DEFAULT_FORM_ID = 'login-form';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Native {@link SmzJsonRenderSpec}: nested `root` tree with `smz.*` types and a version string.
 */
export function isNativeSmzJsonRenderSpec(input: unknown): input is SmzJsonRenderSpec {
  if (!isPlainObject(input)) {
    return false;
  }

  if (typeof input['version'] !== 'string' || input['version'] === '') {
    return false;
  }

  const root = input['root'];

  if (!isPlainObject(root)) {
    return false;
  }

  if (typeof root['id'] !== 'string' || typeof root['type'] !== 'string') {
    return false;
  }

  return root['type'].startsWith('smz.');
}

/**
 * json-render.dev / @json-render catalog shape: string `root` id, flat `elements` map, optional `state`.
 */
function isJsonRenderDevElementsDocument(input: unknown): boolean {
  if (!isPlainObject(input)) {
    return false;
  }

  if (typeof input['root'] !== 'string' || input['root'] === '') {
    return false;
  }

  return isPlainObject(input['elements']);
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

interface DevElement {
  type: string;
  props?: Record<string, unknown>;
  children?: unknown[];
  on?: Record<string, unknown>;
}

interface ConversionContext {
  readonly elements: Readonly<Record<string, DevElement>>;
  readonly state: unknown;
}

function childIdsOf(element: DevElement): string[] {
  if (!Array.isArray(element.children)) {
    return [];
  }

  return element.children.filter((child): child is string => typeof child === 'string');
}

function mapStackProps(raw: Record<string, unknown> | undefined): Record<string, unknown> | undefined {
  if (raw === undefined || Object.keys(raw).length === 0) {
    return undefined;
  }

  return { ...raw };
}

function materializeNode(elementId: string, context: ConversionContext): SmzNode {
  const element = context.elements[elementId];

  if (element === undefined || typeof element.type !== 'string') {
    return {
      id: elementId,
      type: 'smz.text',
      props: {
        text: `Unknown element "${elementId}".`,
      },
    };
  }

  switch (element.type) {
  case 'Card':
    return materializeCard(elementId, element, context);
  case 'Stack':
    return materializeStack(elementId, element, context);
  case 'Input':
    return materializeInput(elementId, element);
  case 'Checkbox':
    return materializeCheckbox(elementId, element, context);
  case 'Button':
    return materializeButton(elementId, element);
  case 'Text':
    return materializeText(elementId, element);
  default:
    return {
      id: elementId,
      type: 'smz.text',
      props: {
        text: `Unsupported json-render component "${element.type}" (element "${elementId}").`,
      },
    };
  }
}

function materializeCard(elementId: string, element: DevElement, context: ConversionContext): SmzNode {
  const props = element.props ?? {};
  const title = typeof props['title'] === 'string' ? props['title'] : '';
  const description = typeof props['description'] === 'string' ? props['description'] : undefined;
  const childIdList = childIdsOf(element);
  const innerNodes: SmzNode[] = [];

  if (title !== '') {
    innerNodes.push({
      id: `${elementId}__heading`,
      type: 'smz.heading',
      props: {
        title,
        ...(description !== undefined ? { subtitle: description } : {}),
      },
    });
  }

  for (const childId of childIdList) {
    innerNodes.push(materializeNode(childId, context));
  }

  return {
    id: elementId,
    type: 'smz.card',
    children: innerNodes,
  };
}

const FIELD_NODE_TYPES = new Set<string>([
  'smz.field.email',
  'smz.field.password',
  'smz.field.checkbox',
]);

function materializeStack(elementId: string, element: DevElement, context: ConversionContext): SmzNode {
  const childIdList = childIdsOf(element);
  const materialized = childIdList.map((childId) => materializeNode(childId, context));

  let fieldEnd = 0;

  while (fieldEnd < materialized.length && FIELD_NODE_TYPES.has(materialized[fieldEnd].type)) {
    fieldEnd++;
  }

  const fieldNodes = materialized.slice(0, fieldEnd);
  const remainder = materialized.slice(fieldEnd);
  const buttonNode = remainder.find((node) => node.type === 'smz.button');
  const afterButton = remainder.filter((node) => node.type !== 'smz.button');
  const stackProps = mapStackProps(element.props);

  if (fieldNodes.length > 0 && buttonNode !== undefined) {
    const formNode: SmzNode = {
      id: `${elementId}__form`,
      type: 'smz.form',
      props: {
        formId: DEFAULT_FORM_ID,
      },
      children: [...fieldNodes, buttonNode],
    };

    return {
      id: elementId,
      type: 'smz.stack',
      ...(stackProps !== undefined ? { props: stackProps } : {}),
      children: [formNode, ...afterButton],
    };
  }

  return {
    id: elementId,
    type: 'smz.stack',
    ...(stackProps !== undefined ? { props: stackProps } : {}),
    children: materialized,
  };
}

function materializeInput(elementId: string, element: DevElement): SmzNode {
  const props = element.props ?? {};
  const inputType = props['type'];
  const name = typeof props['name'] === 'string' ? props['name'] : elementId;
  const label = typeof props['label'] === 'string' ? props['label'] : name;
  const placeholder = typeof props['placeholder'] === 'string' ? props['placeholder'] : undefined;
  const validators = checksToValidators(props['checks']);
  const smzType = inputType === 'password' ? 'smz.field.password' : 'smz.field.email';

  return {
    id: elementId,
    type: smzType,
    props: {
      name,
      label,
      ...(placeholder !== undefined ? { placeholder } : {}),
      ...(validators !== undefined ? { validators } : {}),
    },
  };
}

function materializeCheckbox(elementId: string, element: DevElement, context: ConversionContext): SmzNode {
  const props = element.props ?? {};
  const name = typeof props['name'] === 'string' ? props['name'] : elementId;
  const label = typeof props['label'] === 'string' ? props['label'] : name;
  const checkedBind = props['checked'];
  let defaultValue = false;

  if (isPlainObject(checkedBind) && typeof checkedBind['$bindState'] === 'string') {
    const initial = readStateAtPath(context.state, checkedBind['$bindState']);

    if (typeof initial === 'boolean') {
      defaultValue = initial;
    }
  }

  return {
    id: elementId,
    type: 'smz.field.checkbox',
    props: {
      name,
      label,
      defaultValue,
    },
  };
}

function materializeButton(elementId: string, element: DevElement): SmzNode {
  const props = element.props ?? {};
  const label = typeof props['label'] === 'string' ? props['label'] : 'Submit';
  const variant = props['variant'];
  const on = element.on;
  let action: Record<string, unknown> | undefined;

  if (isPlainObject(on) && isPlainObject(on['press'])) {
    const press = on['press'] as Record<string, unknown>;

    if (press['action'] === 'validateForm') {
      action = {
        type: 'submit',
        formId: DEFAULT_FORM_ID,
      };
    }
  }

  return {
    id: elementId,
    type: 'smz.button',
    props: {
      label,
      ...(variant === 'secondary' ? { variant: 'secondary' } : { variant: 'primary' }),
      ...(action !== undefined ? { action } : {}),
    },
  };
}

function materializeText(elementId: string, element: DevElement): SmzNode {
  const props = element.props ?? {};
  const text = typeof props['text'] === 'string' ? props['text'] : '';

  return {
    id: elementId,
    type: 'smz.text',
    props: {
      text,
    },
  };
}

function convertJsonRenderDevElementsDocument(raw: Record<string, unknown>): SmzJsonRenderSpec {
  const rootId = raw['root'] as string;
  const elements = raw['elements'] as Record<string, DevElement>;
  const state = raw['state'];
  const context: ConversionContext = {
    elements,
    state,
  };

  const innerRoot = materializeNode(rootId, context);

  return {
    version: '0.1.0',
    root: {
      id: 'json-render__page',
      type: 'smz.page',
      children: [
        {
          id: 'json-render__centered',
          type: 'smz.centered-container',
          children: [innerRoot],
        },
      ],
    },
  };
}

/**
 * Accepts either a native {@link SmzJsonRenderSpec} or a json-render.dev **elements** document
 * (`root` id + `elements` map) and returns a native spec the renderer can validate and display.
 */
export function normalizeSmzJsonRenderSpecInput(input: unknown): SmzJsonRenderSpec {
  if (isNativeSmzJsonRenderSpec(input)) {
    return input;
  }

  if (isJsonRenderDevElementsDocument(input)) {
    return convertJsonRenderDevElementsDocument(input as Record<string, unknown>);
  }

  return input as SmzJsonRenderSpec;
}
