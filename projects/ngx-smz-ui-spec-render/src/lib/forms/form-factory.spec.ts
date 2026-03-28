import { describe, expect, it } from 'vitest';

import type { JsonRenderTreeNode } from '../types/json-render-spec.types';
import { createFormGroupFromFormSubtree } from './form-factory';

const loginFormNode: JsonRenderTreeNode = {
  id: 'login-form',
  type: 'Form',
  props: { formId: 'login-form' },
  children: [
    {
      id: 'email',
      type: 'Input',
      props: {
        name: 'email',
        label: 'Email',
        type: 'email',
        validators: { required: true, email: true },
      },
    },
    {
      id: 'password',
      type: 'Input',
      props: {
        name: 'password',
        label: 'Password',
        type: 'password',
        validators: { required: true },
      },
    },
    {
      id: 'rememberMe',
      type: 'Checkbox',
      props: { name: 'rememberMe', label: 'Remember', defaultValue: true },
    },
  ],
};

describe('createFormGroupFromFormSubtree', () => {
  it('starts pristine and untouched with empty required fields invalid', () => {
    const group = createFormGroupFromFormSubtree(loginFormNode);

    expect(group.pristine).toBe(true);
    expect(group.untouched).toBe(true);
    expect(group.dirty).toBe(false);
    expect(group.touched).toBe(false);
    expect(group.valid).toBe(false);
  });

  it('reflects dirty and touched on the group after a control is marked dirty and touched', () => {
    const group = createFormGroupFromFormSubtree(loginFormNode);
    const emailControl = group.get('email');

    emailControl?.markAsDirty();
    emailControl?.markAsTouched();

    expect(group.dirty).toBe(true);
    expect(group.touched).toBe(true);
  });

  it('matches raw values, validity, and dirty or touched flags after user-like edits', () => {
    const group = createFormGroupFromFormSubtree(loginFormNode);

    group.get('email')?.setValue('user@example.com');
    group.get('password')?.setValue('secret');
    group.get('rememberMe')?.setValue(false);
    group.get('email')?.markAsDirty();
    group.get('password')?.markAsDirty();
    group.get('rememberMe')?.markAsDirty();
    group.markAllAsTouched();

    expect(group.valid).toBe(true);
    expect(group.get('email')?.dirty).toBe(true);
    expect(group.get('password')?.dirty).toBe(true);
    expect(group.touched).toBe(true);
    expect(group.getRawValue()).toEqual({
      email: 'user@example.com',
      password: 'secret',
      rememberMe: false,
    });
  });

  it('keeps valid false when required fields stay empty after markAllAsTouched', () => {
    const group = createFormGroupFromFormSubtree(loginFormNode);

    group.markAllAsTouched();

    expect(group.valid).toBe(false);
    expect(group.touched).toBe(true);
  });

  it('uses declarative defaultValue for checkbox when building controls', () => {
    const group = createFormGroupFromFormSubtree(loginFormNode);

    expect(group.get('rememberMe')?.value).toBe(true);
  });

  it('uses declarative defaultValue for email when building controls', () => {
    const node: JsonRenderTreeNode = {
      id: 'login-form',
      type: 'Form',
      props: { formId: 'login-form' },
      children: [
        {
          id: 'email',
          type: 'Input',
          props: {
            name: 'email',
            label: 'Email',
            type: 'email',
            defaultValue: 'initial@example.com',
            validators: { required: true, email: true },
          },
        },
      ],
    };

    const group = createFormGroupFromFormSubtree(node);

    expect(group.get('email')?.value).toBe('initial@example.com');
  });
});
