import { describe, expect, it } from 'vitest';

import malformedNestedChildren from '../../testing/negative-fixtures/malformed-nested-children.json';
import invalidExpressionProps from '../../testing/negative-fixtures/invalid-expression-props.json';
import invalidSubmitForm from '../../testing/negative-fixtures/invalid-submit-form.json';
import unknownElementType from '../../testing/negative-fixtures/unknown-element-type.json';

import { validateUiSpecification } from './validate-ui-specification';

describe('negative validation (US2 — SC-003)', () => {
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
});
