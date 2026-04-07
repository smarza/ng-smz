import { describe, expect, it } from 'vitest';

import { validateSpec } from '../validation/validate-spec';

import { normalizeJsonRenderTreeInput } from './normalize-json-render-tree-input';

const playgroundLoginFixture = {
  version: '0.1.0',
  root: 'login-container',
  elements: {
    'login-container': {
      type: 'Card',
      props: {
        title: 'Login',
        description: 'Welcome',
        maxWidth: 'sm',
        centered: true,
      },
      children: ['login-form'],
    },
    'login-form': {
      type: 'Stack',
      props: {
        direction: 'vertical',
        gap: 'md',
      },
      children: ['email-input', 'password-input', 'remember-checkbox', 'login-button', 'signup-link'],
    },
    'email-input': {
      type: 'Input',
      props: {
        label: 'E-mail',
        name: 'email',
        type: 'email',
        placeholder: 'a@b.c',
        value: { $bindState: '/form/email' },
        checks: [
          { type: 'required', message: 'Required' },
          { type: 'email', message: 'Email' },
        ],
      },
      children: [],
    },
    'password-input': {
      type: 'Input',
      props: {
        label: 'Password',
        name: 'password',
        type: 'password',
        placeholder: '••••',
        value: { $bindState: '/form/password' },
        checks: [
          { type: 'required', message: 'Required' },
          { type: 'minLength', message: 'Min 6', args: { min: 6 } },
        ],
      },
      children: [],
    },
    'remember-checkbox': {
      type: 'Checkbox',
      props: {
        label: 'Remember',
        name: 'remember',
        checked: { $bindState: '/form/remember' },
      },
      children: [],
    },
    'login-button': {
      type: 'Button',
      props: {
        label: 'Log in',
        variant: 'primary',
      },
      on: {
        press: {
          action: 'validateForm',
          params: {
            statePath: '/formValidation',
          },
        },
      },
      children: [],
    },
    'signup-link': {
      type: 'Text',
      props: {
        text: 'Sign up',
        variant: 'caption',
      },
      children: [],
    },
  },
  state: {
    form: {
      email: '',
      password: '',
      remember: false,
    },
    formValidation: {
      valid: false,
      errors: {},
    },
  },
};

describe('normalizeJsonRenderTreeInput', () => {
  it('preserves explicit bindingStatePath on Input under Form (host binding metadata)', () => {
    const spec = {
      version: '1.0.0',
      root: 'f',
      elements: {
        f: {
          type: 'Form',
          props: { formId: 'login-form' },
          children: ['e'],
        },
        e: {
          type: 'Input',
          props: {
            type: 'email',
            name: 'email',
            label: 'Email',
            bindingStatePath: '/form/email',
          },
        },
      },
    };

    const normalized = normalizeJsonRenderTreeInput(spec);

    expect(normalized.root.type).toBe('Form');

    const emailChild = normalized.root.children?.find((c) => c.id === 'e');

    expect(emailChild?.props?.['bindingStatePath']).toBe('/form/email');
  });

  it('converts json-render.dev elements documents to a spec that passes validation', () => {
    const normalized = normalizeJsonRenderTreeInput(playgroundLoginFixture);

    expect(normalized.version).toBe('0.1.0');
    expect(normalized.root.type).toBe('Card');

    const issues = validateSpec(playgroundLoginFixture);

    expect(issues).toEqual([]);
  });

  it('preserves Card props.width on the render tree (not only title/description → Heading)', () => {
    const spec = {
      version: '1',
      root: 'c',
      elements: {
        c: {
          type: 'Card',
          props: { width: 'lg' },
          children: ['f'],
        },
        f: {
          type: 'Form',
          props: { formId: 'x' },
          children: [],
        },
      },
    };

    const normalized = normalizeJsonRenderTreeInput(spec);

    expect(normalized.root.type).toBe('Card');
    expect(normalized.root.props?.['width']).toBe('lg');
  });

  it('preserves Card props.horizontalAlign on the render tree', () => {
    const spec = {
      version: '1',
      root: 'c',
      elements: {
        c: {
          type: 'Card',
          props: { horizontalAlign: 'center' },
          children: ['f'],
        },
        f: {
          type: 'Form',
          props: { formId: 'x' },
          children: [],
        },
      },
    };

    const normalized = normalizeJsonRenderTreeInput(spec);

    expect(normalized.root.type).toBe('Card');
    expect(normalized.root.props?.['horizontalAlign']).toBe('center');
  });
});
