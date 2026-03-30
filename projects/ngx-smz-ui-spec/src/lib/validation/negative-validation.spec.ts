import { describe, expect, it } from 'vitest';

import malformedNestedChildren from '../../testing/negative-fixtures/malformed-nested-children.json';
import invalidExpressionProps from '../../testing/negative-fixtures/invalid-expression-props.json';
import invalidSubmitForm from '../../testing/negative-fixtures/invalid-submit-form.json';
import unknownElementType from '../../testing/negative-fixtures/unknown-element-type.json';

import { validateUiSpecification } from './validate-ui-specification';

/**
 * Overflow negatives: protocol + document edges **not** covered by the primary matrix in
 * `validate-catalog-actions.spec.ts` (SC-003 — keep fixtures disjoint where possible).
 */
describe('negative validation overflow (US1 — SC-003)', () => {
  it('reports structural failure for malformed nested children', () => {
    const issues = validateUiSpecification(malformedNestedChildren);

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
  });

  it('reports INVALID_EXPRESSION for bad $state binding', () => {
    const issues = validateUiSpecification(invalidExpressionProps);

    expect(issues.some((i) => i.code === 'INVALID_EXPRESSION')).toBe(true);
  });

  it('reports FORM_NOT_FOUND for submit action without matching form', () => {
    const issues = validateUiSpecification(invalidSubmitForm);

    expect(issues.some((i) => i.code === 'FORM_NOT_FOUND')).toBe(true);
  });

  it('reports MISSING_REQUIRED_PROP when element type is not a string (unknown kind shape)', () => {
    const issues = validateUiSpecification(unknownElementType);

    expect(issues.some((i) => i.code === 'MISSING_REQUIRED_PROP')).toBe(true);
  });

  it('reports INVALID_SPEC_SHAPE when repeat.key is empty', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'e1',
      elements: {
        e1: {
          type: 'Text',
          props: { content: 'Hi' },
          repeat: {
            statePath: '/items',
            key: '',
          },
        },
      },
    });

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
  });

  it('reports INVALID_ACTION when watch entry action name is empty', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'e1',
      elements: {
        e1: {
          type: 'Text',
          props: { content: 'Hi' },
          watch: {
            region: {
              action: '',
              params: {},
            },
          },
        },
      },
    });

    expect(issues.some((i) => i.code === 'INVALID_ACTION')).toBe(true);
  });

  it('reports INVALID_SPEC_SHAPE when top-level state is not a plain object', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'e1',
      state: [] as unknown,
      elements: {
        e1: {
          type: 'Text',
          props: { content: 'Hi' },
        },
      },
    } as unknown as Parameters<typeof validateUiSpecification>[0]);

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
  });
});
