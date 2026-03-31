import {
  createFormGroupFromFormSubtree,
  type CollectedFormModels,
  type JsonRenderTreeNode,
} from '@ngx-smz/ui-spec-render';
import { validateUiSpecification } from '@ngx-smz/ui-spec';
import { describe, expect, it } from 'vitest';

import { normalizeValidatedUiSpecificationToJsonRenderTree } from '../catalog/normalize-validated-ui-specification-to-json-render-tree';
import { collectBindingDescriptorsFromSmzRoot } from './collect-binding-descriptors-from-smz-spec';
import { normalizeUiRenderSpecificationInput } from '../specification-input/ui-render-specification-input';
import { resolveUiRenderSpecificationHostOutcome } from '../specification-input/resolve-ui-render-specification-host-outcome';
import type { UiRenderStateBindingPatchEvent } from './ui-render-state-binding.types';
import { wireUiRenderStateBindingSubscriptions } from './wire-ui-render-state-binding-subscriptions';

/**
 * Flat protocol document: Stack synthesizes `Form` with id `stack-form`; fields use `$bindState` paths.
 */
const flatProtocolWithBindings: unknown = {
  version: '0.1.0',
  state: {
    form: {
      email: 'seed@example.com',
      remember: true,
    },
  },
  root: 'page',
  elements: {
    page: { type: 'Page', props: { title: 'Bind test' }, children: ['stack'] },
    stack: {
      type: 'Stack',
      children: ['email', 'remember', 'submit'],
    },
    email: {
      type: 'Input',
      props: {
        name: 'email',
        label: 'Email',
        variant: 'text',
        value: { $bindState: '/form/email' },
        checks: [{ type: 'required' }, { type: 'email' }],
      },
    },
    remember: {
      type: 'Checkbox',
      props: {
        name: 'rememberMe',
        label: 'Remember',
        checked: { $bindState: '/form/remember' },
      },
    },
    submit: {
      type: 'Button',
      props: {
        label: 'Submit',
        variant: 'primary',
      },
    },
  },
};

const validLoginSpecificationFlat: unknown = {
  version: '0.1.0',
  root: 'login-page',
  elements: {
    'login-page': {
      type: 'Page',
      props: { title: 'Login' },
      children: ['login-container'],
    },
    'login-container': {
      type: 'CenteredContainer',
      children: ['login-card'],
    },
    'login-card': {
      type: 'Card',
      children: ['login-heading', 'login-form'],
    },
    'login-heading': {
      type: 'Heading',
      props: {
        title: 'Welcome back',
        subtitle: 'Sign in',
      },
    },
    'login-form': {
      type: 'Form',
      props: { formId: 'login-form' },
      children: ['email', 'password', 'rememberMe', 'submit', 'forgot-password'],
    },
    email: {
      type: 'Input',
      props: {
        type: 'email',
        name: 'email',
        label: 'Email',
        validators: { required: true, email: true },
      },
    },
    password: {
      type: 'Input',
      props: {
        type: 'password',
        name: 'password',
        label: 'Password',
        validators: { required: true },
      },
    },
    rememberMe: {
      type: 'Checkbox',
      props: {
        name: 'rememberMe',
        label: 'Remember me',
        defaultValue: true,
      },
    },
    submit: {
      type: 'Button',
      props: {
        label: 'Sign in',
        variant: 'primary',
        action: { name: 'submit_form', params: { formId: 'login-form' } },
      },
    },
    'forgot-password': {
      type: 'Link',
      props: {
        label: 'Forgot password?',
        action: { name: 'navigate', params: { to: '/forgot-password' } },
      },
    },
  },
};

function collectReactiveFormModelsOnly(root: JsonRenderTreeNode): CollectedFormModels {
  const reactiveFormByFormId = new Map<string, ReturnType<typeof createFormGroupFromFormSubtree>>();

  function readFormId(node: JsonRenderTreeNode): string | undefined {
    const raw = node.props?.['formId'];

    if (typeof raw !== 'string' || raw === '') {
      return undefined;
    }

    return raw;
  }

  function walk(node: JsonRenderTreeNode): void {
    if (node.type === 'Form') {
      const formId = readFormId(node);

      if (formId !== undefined) {
        reactiveFormByFormId.set(formId, createFormGroupFromFormSubtree(node));
      }
    }

    for (const child of node.children ?? []) {
      walk(child);
    }
  }

  walk(root);

  return {
    smzFormByFormId: new Map(),
    reactiveFormByFormId,
  };
}

function cloneLoginWithEmailBindingPath(): unknown {
  const cloned = JSON.parse(JSON.stringify(validLoginSpecificationFlat)) as Record<string, unknown>;

  cloned['state'] = {
    form: {
      email: 'seed@example.com',
      password: '',
      remember: false,
    },
  };

  const elements = cloned['elements'] as Record<string, Record<string, unknown>>;
  const emailNode = elements['email'];
  const props = emailNode['props'] as Record<string, unknown>;

  props['value'] = { $bindState: '/form/email' };

  return cloned;
}

describe('Bindings and actions (US3b)', () => {
  it('flat protocol fixture validates and resolves to a renderable outcome', () => {
    const normalized = normalizeUiRenderSpecificationInput(flatProtocolWithBindings);

    expect(validateUiSpecification(normalized)).toEqual([]);
    expect(resolveUiRenderSpecificationHostOutcome(normalized).status).toBe('specification_valid');
  });

  it('maps $bindState fields to render tree nodes carrying bindingStatePath for host sync', () => {
    const normalized = normalizeUiRenderSpecificationInput(flatProtocolWithBindings);
    const jsonRenderTreeSpec = normalizeValidatedUiSpecificationToJsonRenderTree(normalized);
    const bindings = collectBindingDescriptorsFromSmzRoot(jsonRenderTreeSpec.root);

    expect(bindings.length).toBeGreaterThan(0);
    expect(bindings).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          formId: 'stack-form',
          controlName: 'email',
          statePath: '/form/email',
        }),
        expect.objectContaining({
          formId: 'stack-form',
          controlName: 'rememberMe',
          statePath: '/form/remember',
        }),
      ]),
    );
  });

  it('forwards reactive form changes to state patches for bindingStatePath metadata', () => {
    const spec = cloneLoginWithEmailBindingPath();
    const normalized = normalizeUiRenderSpecificationInput(spec);
    const jsonRenderTreeSpec = normalizeValidatedUiSpecificationToJsonRenderTree(normalized);
    const forms = collectReactiveFormModelsOnly(jsonRenderTreeSpec.root);
    const bindings = collectBindingDescriptorsFromSmzRoot(jsonRenderTreeSpec.root);
    const received: UiRenderStateBindingPatchEvent[] = [];
    const stop = wireUiRenderStateBindingSubscriptions(
      forms,
      bindings,
      (event) => {
        received.push(event);
      },
      { debounceMilliseconds: 0 },
    );

    forms.reactiveFormByFormId.get('login-form')?.get('email')?.setValue('next@example.com');

    stop();

    expect(received).toContainEqual({
      type: 'state_patch',
      path: '/form/email',
      value: 'next@example.com',
    });
  });

  it('builds a reactive login form that matches submit payload shape for matrix-supported controls', () => {
    const normalized = normalizeUiRenderSpecificationInput(validLoginSpecificationFlat);
    const jsonRenderTreeSpec = normalizeValidatedUiSpecificationToJsonRenderTree(normalized);
    const forms = collectReactiveFormModelsOnly(jsonRenderTreeSpec.root);
    const group = forms.reactiveFormByFormId.get('login-form');

    expect(group).not.toBeUndefined();

    group?.patchValue({
      email: 'user@example.com',
      password: 'secret',
      rememberMe: false,
    });

    expect(group?.getRawValue()).toEqual({
      email: 'user@example.com',
      password: 'secret',
      rememberMe: false,
    });
  });

  it('maps Button and Link nodes to catalog named action props on the render tree (US2)', () => {
    const normalized = normalizeUiRenderSpecificationInput(validLoginSpecificationFlat);
    const jsonRenderTreeSpec = normalizeValidatedUiSpecificationToJsonRenderTree(normalized);

    function findFirstNode(
      root: (typeof jsonRenderTreeSpec)['root'],
      predicate: (n: (typeof jsonRenderTreeSpec)['root']) => boolean,
    ): (typeof jsonRenderTreeSpec)['root'] | undefined {
      if (predicate(root)) {
        return root;
      }

      for (const child of root.children ?? []) {
        const found = findFirstNode(child, predicate);

        if (found !== undefined) {
          return found;
        }
      }

      return undefined;
    }

    const submitButton = findFirstNode(jsonRenderTreeSpec.root, (n) => n.type === 'Button' && n.id === 'submit');
    const forgotLink = findFirstNode(jsonRenderTreeSpec.root, (n) => n.type === 'Link' && n.id === 'forgot-password');

    expect(submitButton?.props?.['action']).toEqual({
      name: 'submit_form',
      params: { formId: 'login-form' },
    });
    expect(forgotLink?.props?.['action']).toEqual({
      name: 'navigate',
      params: { to: '/forgot-password' },
    });
  });
});
