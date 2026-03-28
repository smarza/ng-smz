import { describe, expect, it } from 'vitest';

import { resolveUiRenderSpecificationHostOutcome } from '../specification-input/resolve-ui-render-specification-host-outcome';

describe('unsupported catalog kinds (US3)', () => {
  it('surfaces specification_invalid when element type is not a json-render protocol kind', () => {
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

    expect(outcome.status).toBe('specification_invalid');

    if (outcome.status === 'specification_invalid') {
      expect(outcome.issues.length).toBeGreaterThan(0);
      expect(outcome.issues.some((i) => i.code === 'UNSUPPORTED_ELEMENT_KIND')).toBe(true);
      expect(outcome.issues.some((i) => i.message.includes('Metric'))).toBe(true);
    }
  });
});
