import { describe, expect, it } from 'vitest';

import { validateSpec } from './validate-spec';

function minimalValidFlatSpec(): Record<string, unknown> {
  return {
    version: '0.1.0',
    root: 'page',
    elements: {
      page: {
        type: 'Page',
        children: ['form'],
      },
      form: {
        type: 'Form',
        props: { formId: 'login-form' },
        children: ['email', 'submit', 'forgot'],
      },
      email: {
        type: 'Input',
        props: { type: 'email', name: 'email', label: 'Email' },
      },
      submit: {
        type: 'Button',
        props: {
          label: 'Sign in',
          action: { name: 'submit_form', params: { formId: 'login-form' } },
        },
      },
      forgot: {
        type: 'Link',
        props: {
          label: 'Forgot',
          action: { name: 'navigate', params: { to: '/forgot-password' } },
        },
      },
    },
  };
}

describe('validateSpec', () => {
  it('returns no issues for a minimal valid login-shaped flat spec', () => {
    expect(validateSpec(minimalValidFlatSpec())).toEqual([]);
  });

  it('emits INVALID_SPEC_SHAPE when the document is not an object', () => {
    const issues = validateSpec(null);

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
  });

  it('emits MISSING_VERSION when version is missing or empty', () => {
    const missingVersion = validateSpec({
      version: '',
      root: 'p',
      elements: {
        p: { type: 'Page', children: [] },
      },
    });

    expect(missingVersion.some((i) => i.code === 'MISSING_VERSION')).toBe(true);
  });

  it('emits MISSING_ROOT when root is absent', () => {
    const invalid: Record<string, unknown> = {
      version: '0.1.0',
    };

    const issues = validateSpec(invalid);

    expect(issues.some((i) => i.code === 'MISSING_ROOT')).toBe(true);
  });

  it('emits INVALID_SPEC_SHAPE when root is not a string element id', () => {
    const invalid: Record<string, unknown> = {
      version: '0.1.0',
      root: { id: 'a', type: 'smz.page' },
    };

    const issues = validateSpec(invalid);

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
  });

  it('emits UNSUPPORTED_ELEMENT_KIND when a legacy smz flat type is not a protocol kind', () => {
    const unknownTypeSpec: unknown = {
      version: '0.1.0',
      root: 'x',
      elements: {
        x: { type: 'smz.not-in-catalog' },
      },
    };

    const issues = validateSpec(unknownTypeSpec);

    expect(issues.some((i) => i.code === 'UNSUPPORTED_ELEMENT_KIND')).toBe(true);
  });

  it('emits MISSING_REQUIRED_PROP when Heading omits title', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: 'h',
      elements: {
        h: {
          type: 'Heading',
          props: {},
        },
      },
    });

    expect(issues.some((i) => i.code === 'MISSING_REQUIRED_PROP')).toBe(true);
  });

  it('emits INVALID_ACTION when Link uses a submit_form action', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: 'l',
      elements: {
        l: {
          type: 'Link',
          props: {
            label: 'x',
            action: { name: 'submit_form', params: { formId: 'login-form' } },
          },
        },
        f: {
          type: 'Form',
          props: { formId: 'login-form' },
          children: [],
        },
      },
    });

    expect(issues.some((i) => i.code === 'INVALID_ACTION')).toBe(true);
  });

  it('emits FORM_NOT_FOUND when submit references a missing form id', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: 'b',
      elements: {
        b: {
          type: 'Button',
          props: {
            label: 'Go',
            action: { name: 'submit_form', params: { formId: 'missing-form' } },
          },
        },
      },
    });

    expect(issues.some((i) => i.code === 'FORM_NOT_FOUND')).toBe(true);
  });

  it('emits INVALID_NAVIGATE_TARGET when navigate params to is not app-relative', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: 'l',
      elements: {
        l: {
          type: 'Link',
          props: {
            label: 'External',
            action: { name: 'navigate', params: { to: 'https://evil.com' } },
          },
        },
      },
    });

    expect(issues.some((i) => i.code === 'INVALID_NAVIGATE_TARGET')).toBe(true);
  });

  it('emits INVALID_SPEC_SHAPE when props is not a plain object', () => {
    const invalidPageElement: Record<string, unknown> = {
      type: 'Page',
      props: [],
    };

    const issues = validateSpec({
      version: '0.1.0',
      root: 'p',
      elements: {
        p: invalidPageElement,
      },
    });

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
  });

  it('emits MISSING_REQUIRED_PROP when Dialog presetId is not a known Smz dialog preset', () => {
    const issues = validateSpec({
      version: '0.1.0',
      root: 'd',
      elements: {
        d: {
          type: 'Dialog',
          props: { presetId: 'NotARealPreset' },
          children: [],
        },
      },
    });

    expect(issues.some((i) => i.code === 'MISSING_REQUIRED_PROP')).toBe(true);
  });

  it('returns no issues for a minimal Dialog with optional presetId', () => {
    expect(
      validateSpec({
        version: '0.1.0',
        root: 'page',
        elements: {
          page: {
            type: 'Page',
            children: ['d'],
          },
          d: {
            type: 'Dialog',
            props: { title: 'Title', presetId: 'Message' },
            children: ['t'],
          },
          t: {
            type: 'Text',
            props: { body: 'Hello' },
          },
        },
      }),
    ).toEqual([]);
  });
});
