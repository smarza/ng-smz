import { describe, expect, it } from 'vitest';

import { uiRenderHostOutcomeFromValidationIssues } from './ui-render-host-outcome.types';

describe('uiRenderHostOutcomeFromValidationIssues', () => {
  it('returns specification_valid when there are no issues', () => {
    const outcome = uiRenderHostOutcomeFromValidationIssues([]);

    expect(outcome).toEqual({ status: 'specification_valid' });
  });

  it('returns specification_invalid when issues are present', () => {
    const outcome = uiRenderHostOutcomeFromValidationIssues([
      {
        code: 'MISSING_VERSION',
        message: 'Specification must include a non-empty string version.',
      },
    ]);

    expect(outcome.status).toBe('specification_invalid');

    if (outcome.status === 'specification_invalid') {
      expect(outcome.issues.length).toBe(1);
    }
  });
});
