import { describe, expect, it } from 'vitest';

import type { SmzJsonRenderSpec } from '../types/json-render-spec.types';

import { validateSpec } from './validate-spec';

function minimalValidSpec(): SmzJsonRenderSpec {
  return {
    version: '0.1.0',
    root: {
      id: 'page',
      type: 'smz.page',
      children: [
        {
          id: 'form',
          type: 'smz.form',
          props: { formId: 'login-form' },
          children: [
            {
              id: 'email',
              type: 'smz.field.email',
              props: { name: 'email', label: 'Email' },
            },
            {
              id: 'submit',
              type: 'smz.button',
              props: {
                label: 'Sign in',
                action: { type: 'submit', formId: 'login-form' },
              },
            },
            {
              id: 'forgot',
              type: 'smz.link',
              props: {
                label: 'Forgot',
                action: { type: 'navigate', to: '/forgot-password' },
              },
            },
          ],
        },
      ],
    },
  };
}

describe('validateSpec', () => {
  it('returns no issues for a minimal valid login-shaped spec', () => {
    expect(validateSpec(minimalValidSpec())).toEqual([]);
  });

  it('emits INVALID_SPEC_SHAPE when the document is not an object', () => {
    const issues = validateSpec(null);

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
  });

  it('emits MISSING_VERSION when version is missing or empty', () => {
    const missingVersion = validateSpec({
      version: '',
      root: { id: 'a', type: 'smz.page' },
    } as SmzJsonRenderSpec);

    expect(missingVersion.some((i) => i.code === 'MISSING_VERSION')).toBe(true);
  });

  it('emits MISSING_ROOT when root is absent', () => {
    const issues = validateSpec({
      version: '0.1.0',
    } as unknown as SmzJsonRenderSpec);

    expect(issues.some((i) => i.code === 'MISSING_ROOT')).toBe(true);
  });

  it('emits MISSING_NODE_ID when a node id is empty', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: { id: '', type: 'smz.page' },
    } as SmzJsonRenderSpec);

    expect(issues.some((i) => i.code === 'MISSING_NODE_ID')).toBe(true);
  });

  it('emits DUPLICATE_NODE_ID when two nodes share an id', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: {
        id: 'dup',
        type: 'smz.page',
        children: [{ id: 'dup', type: 'smz.text' }],
      },
    } as SmzJsonRenderSpec);

    expect(issues.some((i) => i.code === 'DUPLICATE_NODE_ID')).toBe(true);
  });

  it('emits UNKNOWN_NODE_TYPE for a type outside the MVP catalog', () => {
    const unknownTypeSpec: unknown = {
      version: '0.1.0',
      root: { id: 'x', type: 'smz.not-in-catalog' },
    };

    const issues = validateSpec(unknownTypeSpec);

    expect(issues.some((i) => i.code === 'UNKNOWN_NODE_TYPE')).toBe(true);
  });

  it('emits MISSING_REQUIRED_PROP when smz.heading omits title', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: {
        id: 'h',
        type: 'smz.heading',
        props: {},
      },
    } as SmzJsonRenderSpec);

    expect(issues.some((i) => i.code === 'MISSING_REQUIRED_PROP')).toBe(true);
  });

  it('emits INVALID_ACTION when smz.link uses a submit action', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: {
        id: 'l',
        type: 'smz.link',
        props: {
          label: 'x',
          action: { type: 'submit', formId: 'nope' },
        },
      },
    } as SmzJsonRenderSpec);

    expect(issues.some((i) => i.code === 'INVALID_ACTION')).toBe(true);
  });

  it('emits FORM_NOT_FOUND when submit references a missing form id', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: {
        id: 'b',
        type: 'smz.button',
        props: {
          label: 'Go',
          action: { type: 'submit', formId: 'missing-form' },
        },
      },
    } as SmzJsonRenderSpec);

    expect(issues.some((i) => i.code === 'FORM_NOT_FOUND')).toBe(true);
  });

  it('emits INVALID_NAVIGATE_TARGET when navigate.to is not app-relative', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: {
        id: 'l',
        type: 'smz.link',
        props: {
          label: 'External',
          action: { type: 'navigate', to: 'https://evil.com' },
        },
      },
    } as SmzJsonRenderSpec);

    expect(issues.some((i) => i.code === 'INVALID_NAVIGATE_TARGET')).toBe(true);
  });

  it('emits INVALID_SPEC_SHAPE when props is not a plain object', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: {
        id: 'p',
        type: 'smz.page',
        props: [] as unknown as Record<string, unknown>,
      },
    } as SmzJsonRenderSpec);

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
  });
});
