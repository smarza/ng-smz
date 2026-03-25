import { describe, expect, it } from 'vitest';

import loginSpecPlayground from '../../testing/fixtures/login-spec-playground.json';

import { validateUiSpecification } from './validate-ui-specification';

describe('validateUiSpecification (US1 — playground login fixture)', () => {
  it('accepts the reference nested login specification', () => {
    const spec: unknown = loginSpecPlayground;
    const issues = validateUiSpecification(spec);

    expect(issues).toEqual([]);
  });
});
