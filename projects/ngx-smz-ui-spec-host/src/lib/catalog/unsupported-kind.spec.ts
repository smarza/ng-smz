import { describe, expect, it } from 'vitest';

import { resolveUiRenderSpecificationHostOutcome } from '../specification-input/resolve-ui-render-specification-host-outcome';

describe('unsupported catalog kinds (US3)', () => {
  it('surfaces render_unsupported with structured issues for unknown element kinds', () => {
    const specification: unknown = {
      version: '1.0.0',
      root: 'root',
      elements: {
        root: {
          type: 'Metric',
          props: {
            label: 'Revenue',
            value: '$1',
          },
          children: [],
        },
      },
    };

    const outcome = resolveUiRenderSpecificationHostOutcome(specification);

    expect(outcome.status).toBe('render_unsupported');

    if (outcome.status === 'render_unsupported') {
      expect(outcome.issues.length).toBeGreaterThan(0);
      expect(outcome.issues[0]?.code).toBe('UNSUPPORTED_ELEMENT_KIND');
      expect(outcome.issues[0]?.message).toContain('Metric');
    }
  });
});
