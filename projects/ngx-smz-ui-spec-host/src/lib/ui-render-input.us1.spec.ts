import { validateUiSpecification } from '@ngx-smz/ui-spec';
import { describe, expect, it } from 'vitest';

import loginSpecPlayground from '../../../ngx-smz-ui-spec/src/testing/fixtures/login-spec-playground.json';

import { resolveUiRenderSpecificationHostOutcome } from './specification-input/resolve-ui-render-specification-host-outcome';
import { normalizeUiRenderSpecificationInput } from './specification-input/ui-render-specification-input';

/**
 * Stands in for a fluent `Build()` result until User Story 2 builders ship; must match JSON interchangeability.
 */
function buildLoginSpecPlaygroundLikeBuilderOutput(): unknown {
  return JSON.parse(JSON.stringify(loginSpecPlayground)) as unknown;
}

describe('UiRenderSpecificationInput (US1 — JSON vs Build() interchange)', () => {
  it('treats parsed JSON and builder-shaped values identically for validation', () => {
    const fromJson: unknown = JSON.parse(JSON.stringify(loginSpecPlayground)) as unknown;
    const fromBuild = buildLoginSpecPlaygroundLikeBuilderOutput();

    const issuesFromJson = validateUiSpecification(normalizeUiRenderSpecificationInput(fromJson));
    const issuesFromBuild = validateUiSpecification(normalizeUiRenderSpecificationInput(fromBuild));

    expect(issuesFromJson).toEqual(issuesFromBuild);
  });

  it('surfaces specification_valid on the host channel for the reference fixture', () => {
    const spec: unknown = loginSpecPlayground;
    const outcome = resolveUiRenderSpecificationHostOutcome(spec);

    expect(outcome).toEqual({ status: 'specification_valid' });
  });

  it('surfaces specification_invalid with issues when the document is structurally invalid', () => {
    const outcome = resolveUiRenderSpecificationHostOutcome({
      version: '1.0.0',
      root: 'only-root',
      elements: {
        'only-root': {
          type: '',
          children: [],
        },
      },
    });

    expect(outcome.status).toBe('specification_invalid');

    if (outcome.status === 'specification_invalid') {
      expect(outcome.issues.length).toBeGreaterThan(0);
    }
  });
});
