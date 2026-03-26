import {
  createFormGroupFromFormSubtree,
  type CollectedFormModels,
  type SmzJsonRenderSpec,
  type SmzNode,
} from '@ngx-smz/ui-spec-render';
import { validateUiSpecification } from '@ngx-smz/ui-spec';
import { describe, expect, it } from 'vitest';

import { convertValidatedUiSpecificationToSmzJsonRenderSpec } from '../catalog/convert-validated-ui-specification-to-smz-spec';
import { collectBindingDescriptorsFromSmzRoot } from './collect-binding-descriptors-from-smz-spec';
import { normalizeUiRenderSpecificationInput } from '../specification-input/ui-render-specification-input';
import { resolveUiRenderSpecificationHostOutcome } from '../specification-input/resolve-ui-render-specification-host-outcome';
import type { UiRenderStateBindingPatchEvent } from './ui-render-state-binding.types';
import { wireUiRenderStateBindingSubscriptions } from './wire-ui-render-state-binding-subscriptions';

/**
 * Nested protocol document: Stack synthesizes `smz.form` with id `stack-form`; fields use `$bindState` paths.
 */
const nestedProtocolWithBindings: unknown = {
  version: '0.1.0',
  state: {
    form: {
      email: 'seed@example.com',
      remember: true,
    },
  },
  root: {
    id: 'page',
    type: 'Page',
    props: { title: 'Bind test' },
    children: [
      {
        id: 'stack',
        type: 'Stack',
        children: [
          {
            id: 'email',
            type: 'Input',
            props: {
              name: 'email',
              label: 'Email',
              type: 'text',
              value: { $bindState: '/form/email' },
              checks: [{ type: 'required' }, { type: 'email' }],
            },
          },
          {
            id: 'remember',
            type: 'Checkbox',
            props: {
              name: 'rememberMe',
              label: 'Remember',
              checked: { $bindState: '/form/remember' },
            },
          },
          {
            id: 'submit',
            type: 'Button',
            props: {
              label: 'Submit',
              variant: 'primary',
            },
          },
        ],
      },
    ],
  },
};

const validLoginSpecification: SmzJsonRenderSpec = {
  version: '0.1.0',
  root: {
    id: 'login-page',
    type: 'smz.page',
    children: [
      {
        id: 'login-container',
        type: 'smz.centered-container',
        children: [
          {
            id: 'login-card',
            type: 'smz.card',
            children: [
              {
                id: 'login-heading',
                type: 'smz.heading',
                props: {
                  title: 'Welcome back',
                  subtitle: 'Sign in',
                },
              },
              {
                id: 'login-form',
                type: 'smz.form',
                props: { formId: 'login-form' },
                children: [
                  {
                    id: 'email',
                    type: 'smz.field.email',
                    props: {
                      name: 'email',
                      label: 'Email',
                      validators: { required: true, email: true },
                    },
                  },
                  {
                    id: 'password',
                    type: 'smz.field.password',
                    props: {
                      name: 'password',
                      label: 'Password',
                      validators: { required: true },
                    },
                  },
                  {
                    id: 'rememberMe',
                    type: 'smz.field.checkbox',
                    props: {
                      name: 'rememberMe',
                      label: 'Remember me',
                      defaultValue: true,
                    },
                  },
                  {
                    id: 'submit',
                    type: 'smz.button',
                    props: {
                      label: 'Sign in',
                      variant: 'primary',
                      action: { type: 'submit', formId: 'login-form' },
                    },
                  },
                  {
                    id: 'forgot-password',
                    type: 'smz.link',
                    props: {
                      label: 'Forgot password?',
                      action: { type: 'navigate', to: '/forgot-password' },
                    },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
};

function collectReactiveFormModelsOnly(root: SmzNode): CollectedFormModels {
  const reactiveFormByFormId = new Map<string, ReturnType<typeof createFormGroupFromFormSubtree>>();

  function readFormId(node: SmzNode): string | undefined {
    const raw = node.props?.['formId'];

    if (typeof raw !== 'string' || raw === '') {
      return undefined;
    }

    return raw;
  }

  function walk(node: SmzNode): void {
    if (node.type === 'smz.form') {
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

function cloneLoginWithEmailBindingPath(): SmzJsonRenderSpec {
  const cloned = JSON.parse(JSON.stringify(validLoginSpecification)) as SmzJsonRenderSpec;
  const emailNode = cloned.root.children[0].children[0].children[1].children[0];

  if (emailNode.props !== undefined) {
    emailNode.props['bindingStatePath'] = '/form/email';
  }

  return cloned;
}

describe('Bindings and actions (US3b)', () => {
  it('nested protocol fixture validates and resolves to a renderable outcome', () => {
    const normalized = normalizeUiRenderSpecificationInput(nestedProtocolWithBindings);

    expect(validateUiSpecification(normalized)).toEqual([]);
    expect(resolveUiRenderSpecificationHostOutcome(normalized).status).toBe('specification_valid');
  });

  it('maps $bindState fields to SMZ nodes carrying bindingStatePath for host sync', () => {
    const normalized = normalizeUiRenderSpecificationInput(nestedProtocolWithBindings);
    const smzSpec = convertValidatedUiSpecificationToSmzJsonRenderSpec(normalized);
    const bindings = collectBindingDescriptorsFromSmzRoot(smzSpec.root);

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
    const smzSpec = convertValidatedUiSpecificationToSmzJsonRenderSpec(normalized);
    const forms = collectReactiveFormModelsOnly(smzSpec.root);
    const bindings = collectBindingDescriptorsFromSmzRoot(smzSpec.root);
    const received: UiRenderStateBindingPatchEvent[] = [];
    const stop = wireUiRenderStateBindingSubscriptions(forms, bindings, (event) => {
      received.push(event);
    });

    forms.reactiveFormByFormId.get('login-form')?.get('email')?.setValue('next@example.com');

    stop();

    expect(received).toContainEqual({
      type: 'state_patch',
      path: '/form/email',
      value: 'next@example.com',
    });
  });

  it('builds a reactive login form that matches submit payload shape for matrix-supported controls', () => {
    const normalized = normalizeUiRenderSpecificationInput(validLoginSpecification);
    const smzSpec = convertValidatedUiSpecificationToSmzJsonRenderSpec(normalized);
    const forms = collectReactiveFormModelsOnly(smzSpec.root);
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
});
