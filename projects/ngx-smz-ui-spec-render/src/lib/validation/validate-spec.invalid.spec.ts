import { describe, expect, it } from 'vitest';

import { validateSpec } from './validate-spec';

/**
 * Table-driven coverage for SC-003 invalid categories (distinct codes, diagnosable messages).
 */
describe('validateSpec invalid categories (SC-003)', () => {
  const cases = [
    {
      category: 'invalid root (object, not string id)',
      spec: {
        version: '0.1.0',
        root: {
          id: 'dup',
          type: 'smz.page',
          children: [{ id: 'dup', type: 'smz.text' }],
        },
      },
      expectedCode: 'INVALID_SPEC_SHAPE',
      expectedNodeId: undefined as string | undefined,
    },
    {
      category: 'legacy smz flat type not mapped',
      spec: {
        version: '0.1.0',
        root: 'x',
        elements: {
          x: { type: 'smz.not-in-catalog' },
        },
      },
      expectedCode: 'UNSUPPORTED_ELEMENT_KIND',
      expectedNodeId: undefined,
    },
    {
      category: 'missing required property',
      spec: {
        version: '0.1.0',
        root: 'h',
        elements: {
          h: {
            type: 'Heading',
            props: {},
          },
        },
      },
      expectedCode: 'MISSING_REQUIRED_PROP',
      expectedNodeId: 'h',
    },
    {
      category: 'submit references unknown form (bad formId / FORM_NOT_FOUND)',
      spec: {
        version: '0.1.0',
        root: 'b',
        elements: {
          b: {
            type: 'Button',
            props: {
              label: 'Go',
              action: { name: 'submit_form', params: { formId: 'no-such-form' } },
            },
          },
        },
      },
      expectedCode: 'FORM_NOT_FOUND',
      expectedNodeId: 'b',
    },
    {
      category: 'invalid navigate target',
      spec: {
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
      },
      expectedCode: 'INVALID_NAVIGATE_TARGET',
      expectedNodeId: 'l',
    },
  ] as const;

  it.each(cases)(
    'emits $expectedCode for $category',
    ({ spec, expectedCode, expectedNodeId }) => {
      const issues = validateSpec(spec);

      expect(issues.length).toBeGreaterThan(0);
      expect(issues.some((issue) => issue.code === expectedCode)).toBe(true);
      expect(issues.every((issue) => typeof issue.message === 'string' && issue.message.length > 0)).toBe(
        true,
      );

      if (expectedNodeId !== undefined) {
        expect(issues.some((issue) => issue.nodeId === expectedNodeId)).toBe(true);
      }
    },
  );
});
