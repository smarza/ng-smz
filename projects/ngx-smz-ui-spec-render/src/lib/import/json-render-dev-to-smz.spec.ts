import { describe, expect, it } from 'vitest';

import { validateSpec } from '../validation/validate-spec';

import { isNativeSmzJsonRenderSpec, normalizeSmzJsonRenderSpecInput } from './json-render-dev-to-smz';

const playgroundLoginFixture = {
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

describe('normalizeSmzJsonRenderSpecInput', () => {
  it('returns native SMZ specs unchanged', () => {
    const native = {
      version: '0.1.0',
      root: {
        id: 'p',
        type: 'smz.page',
        children: [],
      },
    };

    expect(isNativeSmzJsonRenderSpec(native)).toBe(true);
    expect(normalizeSmzJsonRenderSpecInput(native)).toBe(native);
  });

  it('converts json-render.dev elements documents to a spec that passes validation', () => {
    const normalized = normalizeSmzJsonRenderSpecInput(playgroundLoginFixture);

    expect(normalized.version).toBe('0.1.0');
    expect(normalized.root.type).toBe('smz.page');

    const issues = validateSpec(normalized);

    expect(issues).toEqual([]);
  });
});
